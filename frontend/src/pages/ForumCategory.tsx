import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "wouter";
import { ForumCategory, ForumPost } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Users, 
  AlertCircle, 
  ArrowLeft, 
  Edit, 
  Pin, 
  Lock,
  Eye,
  Home,
  Flame, 
  Clock, 
  ThumbsUp,
  Search,
  Heart,
  SlidersHorizontal,
  Filter
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ForumCategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [sortType, setSortType] = useState<"hot" | "new" | "top">("hot");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch category details
  const {
    data: category,
    isLoading: isLoadingCategory,
    error: categoryError,
  } = useQuery<ForumCategory>({
    queryKey: [`/api/forum/categories/slug/${slug}`],
  });

  // Fetch posts in this category
  const {
    data: posts,
    isLoading: isLoadingPosts,
    error: postsError,
  } = useQuery<ForumPost[]>({
    queryKey: [`/api/forum/categories/${category?.id}/posts`],
    enabled: !!category?.id,
  });

  // Handle search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a complete implementation, this would trigger a search API call within the category
    if (searchQuery.trim()) {
      toast({
        title: "Search functionality",
        description: "Category search would be implemented here in the complete version.",
      });
    }
  };

  useEffect(() => {
    if (categoryError) {
      toast({
        title: "Error fetching category",
        description: "Could not load forum category. Please try again.",
        variant: "destructive",
      });
    }

    if (postsError) {
      toast({
        title: "Error fetching posts",
        description: "Could not load posts for this category. Please try again.",
        variant: "destructive",
      });
    }
  }, [categoryError, postsError, toast]);

  if (isLoadingCategory) {
    return (
      <div className="container max-w-screen-xl py-6">
        <div className="mb-6">
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-5 w-96" />
        </div>
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="mb-4">
            <CardHeader className="pb-3">
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!category && !isLoadingCategory) {
    return (
      <div className="container max-w-screen-xl py-6">
        <Card className="py-12">
          <CardContent className="flex flex-col items-center justify-center">
            <AlertCircle className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Category Not Found</h2>
            <p className="text-muted-foreground mb-6 max-w-md text-center">
              The forum category you're looking for doesn't exist or may have been removed.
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
      {/* Navigation Breadcrumb */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <Button variant="ghost" size="sm" className="h-8" onClick={() => setLocation("/forums")}>
          <Home className="h-3.5 w-3.5 mr-1" />
          Forums
        </Button>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">{category?.name}</span>
      </div>
      
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-2 rounded-full bg-primary/10 mr-2">
            {getCategoryIcon(category?.icon || "default")}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{category?.name}</h1>
            <p className="text-muted-foreground">{category?.description}</p>
          </div>
        </div>
      </div>

      {/* Control Panel: Create, Search, Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        {/* Create Post Button */}
        {user ? (
          <Button 
            onClick={() => setLocation(`/forums/new-post?category=${category?.id}`)}
          >
            <Edit className="mr-2 h-4 w-4" />
            Create New Post
          </Button>
        ) : (
          <Button onClick={() => setLocation("/auth")}>
            <Edit className="mr-2 h-4 w-4" />
            Sign In to Post
          </Button>
        )}
        
        {/* Search and Filter Tools */}
        <div className="flex flex-col sm:flex-row gap-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Input
              type="search"
              placeholder={`Search in ${category?.name}...`}
              className="pr-10 w-full sm:w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit" 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1">
                <Filter className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Show All Posts</DropdownMenuItem>
              <DropdownMenuItem>Show Pinned Only</DropdownMenuItem>
              <DropdownMenuItem>Last 24 Hours</DropdownMenuItem>
              <DropdownMenuItem>Last Week</DropdownMenuItem>
              <DropdownMenuItem>Last Month</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Sort options */}
      <div className="flex items-center space-x-1 mb-4">
        <span className="text-sm text-muted-foreground mr-2">Sort by:</span>
        <Button 
          variant={sortType === "hot" ? "default" : "ghost"} 
          size="sm"
          className="text-xs flex gap-1"
          onClick={() => setSortType("hot")}
        >
          <Flame className="h-3 w-3" />
          Hot
        </Button>
        <Button 
          variant={sortType === "new" ? "default" : "ghost"} 
          size="sm"
          className="text-xs flex gap-1"
          onClick={() => setSortType("new")}
        >
          <Clock className="h-3 w-3" />
          New
        </Button>
        <Button 
          variant={sortType === "top" ? "default" : "ghost"} 
          size="sm"
          className="text-xs flex gap-1"
          onClick={() => setSortType("top")}
        >
          <ThumbsUp className="h-3 w-3" />
          Top
        </Button>
      </div>

      {/* Posts List */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Discussions</CardTitle>
              <CardDescription>
                All discussions in the {category?.name} category
              </CardDescription>
            </div>
            <Badge variant="outline">{posts?.length || 0} posts</Badge>
          </div>
        </CardHeader>
        <CardContent>
          {isLoadingPosts ? (
            <div className="space-y-6">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-64" />
                      <Skeleton className="h-4 w-96" />
                    </div>
                    <Skeleton className="h-4 w-24" />
                  </div>
                  <Separator className="my-4" />
                </div>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="space-y-1">
              {posts.map((post) => (
                <div key={post.id} className="group p-3 -mx-3 rounded-md hover:bg-muted/50 transition-colors">
                  <div className="flex items-start gap-3">
                    {/* Vote buttons (Reddit-style) */}
                    <div className="flex flex-col items-center text-xs pt-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up"><path d="m18 15-6-6-6 6"/></svg>
                      </Button>
                      <span className="font-semibold py-1">
                        {Math.floor(Math.random() * 100)}
                      </span>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
                      </Button>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {post.isPinned && (
                          <Badge variant="secondary" className="text-xs px-1 py-0">
                            <Pin className="h-3 w-3 mr-1" />
                            Pinned
                          </Badge>
                        )}
                        {post.isLocked && (
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            <Lock className="h-3 w-3 mr-1" />
                            Locked
                          </Badge>
                        )}
                        <Link 
                          href={`/forums/post/${post.id}`} 
                          className="text-lg font-medium hover:underline"
                        >
                          {post.title}
                        </Link>
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground mt-1">
                        <span>Posted by </span>
                        <Avatar className="h-4 w-4 mx-1">
                          <AvatarFallback className="text-[8px]">
                            {`U${post.userId}`}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium mr-1">
                          {/* This would display the actual username in a complete implementation */}
                          User #{post.userId}
                        </span>
                        <span className="mx-1">•</span>
                        <span>{formatTimeAgo(post.createdAt)}</span>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{Math.floor(Math.random() * 10)} comments</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{Math.floor(Math.random() * 5)}</span>
                      </div>
                    </div>
                  </div>
                  <Separator className="mt-3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-20" />
              <p className="text-lg font-medium">No discussions yet</p>
              <p className="text-muted-foreground mb-6">Be the first to start a discussion in this category!</p>
              {user ? (
                <Button 
                  onClick={() => setLocation(`/forums/new-post?category=${category?.id}`)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Create New Post
                </Button>
              ) : (
                <Button onClick={() => setLocation("/auth")}>
                  Sign In to Post
                </Button>
              )}
            </div>
          )}
        </CardContent>
        
        {/* Paging for a complete implementation */}
        {posts && posts.length > 0 && (
          <div className="border-t pt-4 px-6 pb-6 flex justify-between">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <span className="text-sm text-muted-foreground">Page 1 of 1</span>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        )}
      </Card>
    </div>
  );
}

function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "safety":
      return <MessageSquare className="h-5 w-5 text-primary" />;
    case "experiences":
      return <Users className="h-5 w-5 text-primary" />;
    case "community":
      return <Users className="h-5 w-5 text-primary" />;
    default:
      return <MessageSquare className="h-5 w-5 text-primary" />;
  }
}

function formatDate(dateString: string) {
  if (!dateString) return "Recently";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function formatTimeAgo(dateString: string) {
  if (!dateString) return "Recently";
  
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.round(diffMs / 1000);
  const diffMins = Math.round(diffSecs / 60);
  const diffHours = Math.round(diffMins / 60);
  const diffDays = Math.round(diffHours / 24);
  
  if (diffSecs < 60) {
    return `${diffSecs} seconds ago`;
  } else if (diffMins < 60) {
    return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  } else if (diffDays < 30) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  } else {
    return formatDate(dateString);
  }
}