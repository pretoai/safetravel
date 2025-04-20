import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  ArrowLeft, 
  Home, 
  MessageSquare, 
  Shield, 
  Users, 
  TrendingUp,
  Eye,
  Info,
  AlertCircle,
  FileText,
  Image,
  Link as LinkIcon,
  HelpCircle,
  Lightbulb
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest, queryClient } from "@/lib/queryClient";

// Forum category interface
interface ForumCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  icon: string;
  displayOrder: number;
  createdAt: string;
}

export default function ForumNewPost() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const preselectedCategoryId = searchParams.get("category");
  const [activeTab, setActiveTab] = useState<"text" | "preview">("text");
  const [previewContent, setPreviewContent] = useState("");

  // Redirect if user is not authenticated
  useEffect(() => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "You need to be signed in to create a post.",
        variant: "default",
      });
      setLocation("/auth");
    }
  }, [user, toast, setLocation]);

  // Fetch forum categories
  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/categories"],
  });

  // Form schema
  const postFormSchema = z.object({
    title: z.string()
      .min(5, "Title must be at least 5 characters")
      .max(100, "Title must be at most 100 characters"),
    content: z.string()
      .min(30, "Content must be at least 30 characters")
      .max(10000, "Content must be at most 10,000 characters"),
    categoryId: z.string().transform(val => parseInt(val, 10)),
    isAnonymous: z.boolean().default(false),
    includeLocation: z.boolean().default(true),
  });

  type PostFormValues = z.infer<typeof postFormSchema>;

  // Form setup
  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: "",
      content: "",
      categoryId: preselectedCategoryId ? parseInt(preselectedCategoryId, 10) : 0,
      isAnonymous: false,
      includeLocation: true,
    },
  });

  // Generate preview when tab changes
  useEffect(() => {
    if (activeTab === "preview") {
      setPreviewContent(form.getValues("content"));
    }
  }, [activeTab, form]);

  // Mutation for creating a post
  const createPostMutation = useMutation({
    mutationFn: async (data: PostFormValues) => {
      const response = await apiRequest("POST", "/api/forum/posts", data);
      return await response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Post created",
        description: "Your post has been created successfully.",
      });
      // Redirect to the new post
      setLocation(`/forums/post/${data.id}`);
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ["/api/forum/posts/recent"] });
      if (data.categoryId) {
        queryClient.invalidateQueries({ queryKey: [`/api/forum/categories/${data.categoryId}/posts`] });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to create post",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = (data: PostFormValues) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "You need to be signed in to create a post.",
        variant: "default",
      });
      setLocation("/auth");
      return;
    }
    
    createPostMutation.mutate({
      ...data,
      userId: user.id,
    });
  };

  // Get the selected category name for breadcrumb
  const selectedCategory = categories?.find(
    cat => cat.id === parseInt(form.getValues("categoryId")?.toString() || "0")
  );

  // Show error if categories couldn't be loaded
  useEffect(() => {
    if (categoriesError) {
      toast({
        title: "Error fetching categories",
        description: "Could not load forum categories. Please try again.",
        variant: "destructive",
      });
    }
  }, [categoriesError, toast]);

  // Insert formatting at cursor position in textarea
  const insertFormatting = (prefix: string, suffix: string = "") => {
    const textarea = document.getElementById("content-textarea") as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    
    const beforeCursor = textarea.value.substring(0, start);
    const afterCursor = textarea.value.substring(end);
    
    const newValue = beforeCursor + prefix + selectedText + suffix + afterCursor;
    
    // Update the form value
    form.setValue("content", newValue, { shouldValidate: true });
    
    // Refocus and move cursor to right position
    setTimeout(() => {
      textarea.focus();
      // Place cursor after the inserted text
      const newCursorPos = start + prefix.length + selectedText.length + suffix.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  return (
    <div className="container max-w-screen-xl py-6">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <Button variant="ghost" size="sm" className="h-8" onClick={() => setLocation("/forums")}>
          <Home className="h-3.5 w-3.5 mr-1" />
          Forums
        </Button>
        <span className="text-muted-foreground">/</span>
        {selectedCategory ? (
          <>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8" 
              onClick={() => setLocation(`/forums/category/${selectedCategory.slug}`)}
            >
              {getCategoryIcon(selectedCategory.icon)}
              <span className="ml-1">{selectedCategory.name}</span>
            </Button>
            <span className="text-muted-foreground">/</span>
          </>
        ) : null}
        <span className="font-medium">New Post</span>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Create New Post</CardTitle>
          <CardDescription>
            Share your experiences, ask questions, or start a discussion with the Preto community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form id="post-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Category Select */}
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value.toString()}
                      value={field.value.toString()}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {isLoadingCategories ? (
                          <div className="p-2">
                            <Skeleton className="h-5 w-full" />
                          </div>
                        ) : (
                          categories?.map((category) => (
                            <SelectItem 
                              key={category.id} 
                              value={category.id.toString()}
                            >
                              <div className="flex items-center">
                                {getCategoryIcon(category.icon)}
                                <span className="ml-2">{category.name}</span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Choose the most relevant category for your post
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Title Input */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter a descriptive title" {...field} />
                    </FormControl>
                    <FormDescription>
                      Create a title that clearly summarizes your post (100 characters max)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Rich Text Editor */}
              <div className="border rounded-md">
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "text" | "preview")}>
                  <div className="flex items-center justify-between p-2 border-b">
                    <TabsList className="grid w-48 grid-cols-2">
                      <TabsTrigger value="text">Write</TabsTrigger>
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                    </TabsList>
                    
                    <div className="flex gap-1">
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("**", "**")}
                        title="Bold"
                      >
                        <strong>B</strong>
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("*", "*")}
                        title="Italic"
                      >
                        <em>I</em>
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("[", "](url)")}
                        title="Link"
                      >
                        <LinkIcon className="h-4 w-4" />
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("\n- ")}
                        title="Bullet List"
                      >
                        • 
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("\n1. ")}
                        title="Numbered List"
                      >
                        1.
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("\n> ")}
                        title="Quote"
                      >
                        ""
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => insertFormatting("\n## ")}
                        title="Heading"
                      >
                        H
                      </Button>
                    </div>
                  </div>
                  
                  <TabsContent value="text" className="m-0">
                    <FormField
                      control={form.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea 
                              id="content-textarea"
                              placeholder="Share your experience or ask your question in detail..." 
                              className="min-h-[250px] rounded-t-none border-0 focus-visible:ring-0 focus-visible:ring-transparent" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage className="p-2" />
                        </FormItem>
                      )}
                    />
                  </TabsContent>
                  
                  <TabsContent value="preview" className="m-0">
                    <div className="min-h-[250px] p-3 prose max-w-none">
                      {previewContent ? (
                        <div>
                          {/* This would be converted from markdown in a real implementation */}
                          <p>{previewContent}</p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                          <Eye className="h-10 w-10 mb-2 opacity-20" />
                          <p>Nothing to preview yet</p>
                          <p className="text-sm">Write some content to see the preview</p>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="p-2 border-t text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    <span>Supports Markdown: **bold**, *italic*, [links](url), etc.</span>
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="border rounded-md p-4 space-y-4">
                <h3 className="font-semibold flex items-center mb-3">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Post Settings
                </h3>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="anonymous-mode" className="text-base">Post Anonymously</Label>
                    <p className="text-sm text-muted-foreground">
                      Hide your username from other users
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="isAnonymous"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Switch
                            id="anonymous-mode"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="location-sharing" className="text-base">Include Location Data</Label>
                    <p className="text-sm text-muted-foreground">
                      Share your general location with this post
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="includeLocation"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Switch
                            id="location-sharing"
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Guidelines */}
              <Card className="bg-muted/50">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm flex items-center">
                    <Lightbulb className="h-4 w-4 mr-2" />
                    Posting Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                    <li>Be specific and include relevant details</li>
                    <li>Use a clear title that describes your post</li>
                    <li>Be respectful to other community members</li>
                    <li>Don't share personal contact information publicly</li>
                    <li>Include location details when relevant to safety questions</li>
                  </ul>
                </CardContent>
              </Card>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <Button 
            variant="outline" 
            onClick={() => {
              // Go back to the category if it exists, otherwise return to forums
              if (selectedCategory) {
                setLocation(`/forums/category/${selectedCategory.slug}`);
              } else {
                setLocation("/forums");
              }
            }}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel
          </Button>
          <Button 
            type="submit" 
            form="post-form"
            disabled={createPostMutation.isPending}
            className="min-w-[120px]"
          >
            {createPostMutation.isPending ? "Creating..." : "Create Post"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function getCategoryIcon(iconName: string | undefined) {
  switch (iconName) {
    case "safety":
      return <Shield className="h-5 w-5 text-primary" />;
    case "experiences":
      return <TrendingUp className="h-5 w-5 text-primary" />;
    case "community":
      return <Users className="h-5 w-5 text-primary" />;
    default:
      return <MessageSquare className="h-5 w-5 text-primary" />;
  }
}