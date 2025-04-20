import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "wouter";
import { ForumPost as ForumPostType, ForumComment, insertForumCommentSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { 
  MessageSquare, 
  ThumbsUp, 
  AlertCircle, 
  ArrowLeft, 
  Edit, 
  Pin, 
  Lock,
  Flag,
  Reply,
  Heart,
  Lightbulb,
  MoreHorizontal,
  Eye
} from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function ForumPost() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [activeComment, setActiveComment] = useState<number | null>(null);
  const postId = parseInt(id);

  // Fetch post details
  const {
    data: post,
    isLoading: isLoadingPost,
    error: postError,
  } = useQuery<ForumPostType>({
    queryKey: [`/api/forum/posts/${id}`],
  });

  // Fetch comments for this post
  const {
    data: comments,
    isLoading: isLoadingComments,
    error: commentsError,
  } = useQuery<ForumComment[]>({
    queryKey: [`/api/forum/posts/${id}/comments`],
    enabled: !isNaN(postId),
  });

  // Form schema for adding a comment
  const commentFormSchema = insertForumCommentSchema.extend({
    content: z.string().min(1, "Comment cannot be empty").max(1000, "Comment is too long"),
  });

  // Form for adding a comment
  const form = useForm<z.infer<typeof commentFormSchema>>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: {
      postId: postId,
      content: "",
      parentId: null,
    },
  });

  // Mutation for adding a comment
  const commentMutation = useMutation({
    mutationFn: async (data: z.infer<typeof commentFormSchema>) => {
      const response = await apiRequest("POST", "/api/forum/comments", data);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Comment added",
        description: "Your comment has been added successfully.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: [`/api/forum/posts/${id}/comments`] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to add comment",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = (data: z.infer<typeof commentFormSchema>) => {
    commentMutation.mutate(data);
  };

  // Mutation for adding a reaction
  const reactionMutation = useMutation({
    mutationFn: async (data: { targetId: number; targetType: "post" | "comment"; reactionType: string }) => {
      const response = await apiRequest("POST", "/api/forum/reactions", data);
      return await response.json();
    },
    onSuccess: () => {
      toast({
        title: "Reaction added",
        description: "Your reaction has been recorded.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/forum/posts/${id}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/forum/posts/${id}/comments`] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to add reaction",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Handle reaction click
  const handleReaction = (targetId: number, targetType: "post" | "comment", reactionType: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to react to posts and comments.",
        variant: "default",
      });
      return;
    }
    
    reactionMutation.mutate({
      targetId,
      targetType,
      reactionType,
    });
  };

  // Set up reply mode
  const handleReply = (commentId: number) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to reply to comments.",
        variant: "default",
      });
      return;
    }
    
    setActiveComment(commentId);
    form.setValue("parentId", commentId);
    
    // Scroll to reply form
    setTimeout(() => {
      document.getElementById(`reply-form-${commentId}`)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Cancel reply
  const handleCancelReply = () => {
    setActiveComment(null);
    form.setValue("parentId", null);
  };

  useEffect(() => {
    if (postError) {
      toast({
        title: "Error fetching post",
        description: "Could not load the post. Please try again.",
        variant: "destructive",
      });
    }

    if (commentsError) {
      toast({
        title: "Error fetching comments",
        description: "Could not load comments for this post. Please try again.",
        variant: "destructive",
      });
    }
  }, [postError, commentsError, toast]);

  if (isLoadingPost) {
    return (
      <div className="container max-w-screen-xl py-6">
        <div className="mb-6">
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-32" />
        </div>
        <Card className="mb-8">
          <CardHeader>
            <Skeleton className="h-7 w-3/4 mb-2" />
            <Skeleton className="h-4 w-48" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
        
        <div className="mb-4">
          <Skeleton className="h-6 w-32 mb-4" />
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="mb-4">
              <CardHeader className="pb-3">
                <Skeleton className="h-5 w-48 mb-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!post && !isLoadingPost) {
    return (
      <div className="container max-w-screen-xl py-6">
        <Card className="py-12">
          <CardContent className="flex flex-col items-center justify-center">
            <AlertCircle className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Post Not Found</h2>
            <p className="text-muted-foreground mb-6 max-w-md text-center">
              The forum post you're looking for doesn't exist or may have been removed.
            </p>
            <Button onClick={() => setLocation("/forums")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Forums
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-screen-xl py-6">
      {/* Navigation */}
      <div className="flex items-center gap-2 mb-4">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/forums")}>
          <ArrowLeft className="h-4 w-4 mr-1" />
          Forums
        </Button>
        <span className="text-muted-foreground">/</span>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => post?.categoryId ? setLocation(`/forums/category/${post.categoryId}`) : null}
        >
          {/* This would display the actual category name in a complete implementation */}
          Category #{post?.categoryId}
        </Button>
      </div>

      {/* Post */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              {post?.isPinned && (
                <Badge variant="secondary">
                  <Pin className="h-3 w-3 mr-1" />
                  Pinned
                </Badge>
              )}
              {post?.isLocked && (
                <Badge variant="outline">
                  <Lock className="h-3 w-3 mr-1" />
                  Locked
                </Badge>
              )}
              <CardTitle>{post?.title}</CardTitle>
            </div>
            
            {/* Post Actions */}
            <div>
              {user && user.id === post?.userId && (
                <Button variant="ghost" size="sm" className="h-8 gap-1">
                  <Edit className="h-4 w-4" />
                  <span className="sr-only sm:not-sr-only">Edit</span>
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <Avatar className="h-6 w-6 mr-2">
              <AvatarFallback>U{post?.userId}</AvatarFallback>
            </Avatar>
            <span className="font-medium mr-2">
              {/* This would display the actual username in a complete implementation */}
              User #{post?.userId}
            </span>
            <span className="mr-2">•</span>
            <span>{formatDate(post?.createdAt)}</span>
            <span className="mr-2 ml-2">•</span>
            <Eye className="h-3.5 w-3.5 mr-1" />
            <span>{post?.viewCount} views</span>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="prose max-w-none">
            <p>{post?.content}</p>
          </div>
        </CardContent>
        
        <CardFooter className="border-t pt-4 flex justify-between items-center">
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1"
              onClick={() => handleReaction(postId, "post", "like")}
            >
              <ThumbsUp className="h-4 w-4" />
              <span>Like</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1"
              onClick={() => handleReaction(postId, "post", "helpful")}
            >
              <Heart className="h-4 w-4" />
              <span>Helpful</span>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-1"
              onClick={() => handleReaction(postId, "post", "insightful")}
            >
              <Lightbulb className="h-4 w-4" />
              <span>Insightful</span>
            </Button>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex items-center gap-1"
          >
            <Flag className="h-4 w-4" />
            <span>Report</span>
          </Button>
        </CardFooter>
      </Card>

      {/* Comments */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">
          <MessageSquare className="inline-block mr-2 h-5 w-5" />
          Comments ({comments?.length || 0})
        </h2>
        
        {isLoadingComments ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="mb-4">
                <CardHeader className="pb-3">
                  <Skeleton className="h-5 w-48 mb-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-16 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : comments && comments.length > 0 ? (
          <div className="space-y-4">
            {comments.filter(comment => !comment.parentId).map((comment) => (
              <div key={comment.id}>
                <Card className="mb-2">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Avatar className="h-6 w-6 mr-2">
                          <AvatarFallback>U{comment.userId}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {/* This would display the actual username in a complete implementation */}
                            User #{comment.userId}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatDate(comment.createdAt)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        {user && user.id === comment.userId && (
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">More options</span>
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-sm">{comment.content}</p>
                  </CardContent>
                  
                  <CardFooter className="pt-1 pb-3 flex justify-between">
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-xs flex items-center gap-1"
                        onClick={() => handleReaction(comment.id, "comment", "like")}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        <span>Like</span>
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 text-xs flex items-center gap-1"
                        onClick={() => handleReply(comment.id)}
                      >
                        <Reply className="h-3 w-3" />
                        <span>Reply</span>
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
                
                {/* Reply Form */}
                {activeComment === comment.id && (
                  <div id={`reply-form-${comment.id}`} className="ml-8 mb-4">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
                        <FormField
                          control={form.control}
                          name="content"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Textarea 
                                  placeholder="Write a reply..." 
                                  className="min-h-20" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <div className="flex justify-end space-x-2">
                          <Button 
                            type="button" 
                            variant="outline" 
                            size="sm"
                            onClick={handleCancelReply}
                          >
                            Cancel
                          </Button>
                          <Button 
                            type="submit" 
                            size="sm"
                            disabled={commentMutation.isPending}
                          >
                            {commentMutation.isPending ? "Posting..." : "Post Reply"}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </div>
                )}
                
                {/* Child Comments (Replies) */}
                {comments.filter(reply => reply.parentId === comment.id).map((reply) => (
                  <Card key={reply.id} className="ml-8 mb-2">
                    <CardHeader className="py-2 px-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Avatar className="h-5 w-5 mr-2">
                            <AvatarFallback>U{reply.userId}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-sm">
                              {/* This would display the actual username in a complete implementation */}
                              User #{reply.userId}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatDate(reply.createdAt)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="py-2 px-3">
                      <p className="text-sm">{reply.content}</p>
                    </CardContent>
                    
                    <CardFooter className="py-1 px-3">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 text-xs"
                        onClick={() => handleReaction(reply.id, "comment", "like")}
                      >
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        Like
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <Card className="py-6">
            <CardContent className="flex flex-col items-center justify-center">
              <MessageSquare className="h-12 w-12 text-muted-foreground mb-3 opacity-20" />
              <p className="text-lg font-medium mb-1">No comments yet</p>
              <p className="text-muted-foreground mb-3 text-center">
                Be the first to comment on this discussion!
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Comment Form */}
      {!post?.isLocked && user ? (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Add a Comment</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea 
                          placeholder="Share your thoughts..." 
                          className="min-h-32" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-end">
                  <Button 
                    type="submit" 
                    disabled={commentMutation.isPending}
                  >
                    {commentMutation.isPending ? "Posting..." : "Post Comment"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : post?.isLocked ? (
        <Card className="bg-muted">
          <CardContent className="py-4 text-center">
            <Lock className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
            <p className="text-muted-foreground">
              This discussion is locked. New comments cannot be posted.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-muted">
          <CardContent className="py-4 text-center">
            <p className="text-muted-foreground mb-3">
              You need to sign in to join the discussion
            </p>
            <Button onClick={() => setLocation("/auth")}>
              Sign In to Comment
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function formatDate(dateString?: string | Date | null) {
  if (!dateString) return "Recently";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).format(date);
}