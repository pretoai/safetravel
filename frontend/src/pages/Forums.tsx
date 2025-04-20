import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { ForumCategory } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Shield, 
  Edit, 
  Flame, 
  Clock, 
  ThumbsUp, 
  ArrowUpRight,
  Search,
  Pin,
  Heart,
  ChevronUp,
  ChevronDown,
  Share2,
  Bookmark,
  Filter,
  Zap,
  MapPin,
  Star,
  Trophy,
  AlertTriangle,
  CircleHelp,
  Settings,
  Bell,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export default function Forums() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [sortType, setSortType] = useState<"new" | "hot" | "top" | "trending">("hot");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);

  // Fetch forum categories
  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/categories"],
  });

  // Fetch recent posts
  const {
    data: recentPosts,
    isLoading: isLoadingRecentPosts,
    error: recentPostsError,
  } = useQuery({
    queryKey: ["/api/forum/posts/recent"],
  });

  // Handle search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a complete implementation, this would trigger a search API call
    if (searchQuery.trim()) {
      toast({
        title: "Search functionality",
        description: "Forum search would be implemented here in the complete version.",
      });
    }
  };

  useEffect(() => {
    if (categoriesError) {
      toast({
        title: "Error fetching categories",
        description: "Could not load forum categories. Please try again.",
        variant: "destructive",
      });
    }

    if (recentPostsError) {
      toast({
        title: "Error fetching recent posts",
        description: "Could not load recent posts. Please try again.",
        variant: "destructive",
      });
    }
  }, [categoriesError, recentPostsError, toast]);

  return (
    <div className="container max-w-screen-xl py-6 space-y-6">
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Preto Community Forums</h1>
            <p className="text-muted-foreground max-w-2xl">
              Connect with fellow travelers, share safety experiences, and contribute to our knowledge base
            </p>
          </div>
          
          {/* Search and create */}
          <div className="flex flex-col sm:flex-row gap-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Input
                type="search"
                placeholder="Search forums..."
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
            
            {user ? (
              <Button onClick={() => setLocation("/forums/new-post")}>
                <Edit className="mr-2 h-4 w-4" />
                Create Post
              </Button>
            ) : (
              <Button onClick={() => setLocation("/auth")}>
                Sign In to Post
              </Button>
            )}
          </div>
        </div>
        
        {/* Main navigation */}
        <Tabs defaultValue="categories" className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="recent">Recent Activity</TabsTrigger>
            </TabsList>
            
            {/* Sort options for Recent Activity tab */}
            <div className="flex items-center space-x-1">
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
          </div>

          {/* Categories Tab */}
          <TabsContent value="categories" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {isLoadingCategories ? (
                // Loading skeletons
                Array.from({ length: 6 }).map((_, index) => (
                  <Card key={index} className="h-64">
                    <CardHeader className="pb-3">
                      <Skeleton className="h-6 w-1/3 mb-2" />
                      <Skeleton className="h-4 w-full" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-24 w-full" />
                    </CardContent>
                    <CardFooter>
                      <Skeleton className="h-9 w-full" />
                    </CardFooter>
                  </Card>
                ))
              ) : (
                // Actual categories
                categories?.map((category) => (
                  <Card 
                    key={category.id} 
                    className="h-64 flex flex-col transition-all hover:shadow-md hover:border-primary/20"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="p-2 rounded-full bg-primary/10">
                            {getCategoryIcon(category.icon)}
                          </div>
                          <CardTitle className="ml-2">{category.name}</CardTitle>
                        </div>
                        <Badge variant="outline" className="ml-2">
                          <MessageSquare className="h-3 w-3 mr-1" /> 
                          {/* Post count would be fetched in a complete implementation */}
                          {Math.floor(Math.random() * 50) + 5}
                        </Badge>
                      </div>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li className="flex items-center gap-1">
                          <ArrowUpRight className="h-3 w-3 text-primary" />
                          <span>Popular topics about {category.name.toLowerCase()}</span>
                        </li>
                        <li className="flex items-center gap-1">
                          <ArrowUpRight className="h-3 w-3 text-primary" />
                          <span>Safety insights and tips</span>
                        </li>
                        <li className="flex items-center gap-1">
                          <ArrowUpRight className="h-3 w-3 text-primary" />
                          <span>Community recommendations</span>
                        </li>
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        onClick={() => setLocation(`/forums/category/${category.slug}`)}
                      >
                        Browse Discussions
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Recent Activity Tab */}
          <TabsContent value="recent" className="mt-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Recent Discussions</CardTitle>
                <CardDescription>
                  The latest activity from across the community
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingRecentPosts ? (
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div className="space-y-2">
                          <Skeleton className="h-5 w-64" />
                          <Skeleton className="h-4 w-96" />
                        </div>
                        <Skeleton className="h-4 w-24" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {recentPosts?.map((post: any) => (
                      <div 
                        key={post.id} 
                        className="group p-3 -mx-3 rounded-md hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          {/* Vote buttons (Reddit-style) */}
                          <div className="flex flex-col items-center text-xs pt-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-up"><path d="m18 15-6-6-6 6"/></svg>
                            </Button>
                            <span className="font-semibold py-1">
                              {post.likes || Math.floor(Math.random() * 100)}
                            </span>
                            <Button variant="ghost" size="icon" className="h-6 w-6">
                              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
                            </Button>
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              {post.isPinned && (
                                <Badge variant="secondary" className="text-xs mr-1 px-1 py-0">
                                  <Pin className="h-3 w-3 mr-1" />
                                  Pinned
                                </Badge>
                              )}
                              <Link 
                                href={`/forums/post/${post.id}`} 
                                className="text-lg font-medium hover:underline"
                              >
                                {post.title}
                              </Link>
                            </div>
                            
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Link 
                                href={post.categorySlug ? `/forums/category/${post.categorySlug}` : "/forums"} 
                                className="p-1 px-2 bg-muted rounded-full text-xs mr-2 hover:bg-primary/10"
                              >
                                {getCategoryIcon(post.categoryIcon || "default")}
                                <span className="ml-1">{post.categoryName}</span>
                              </Link>
                              <span>Posted by </span>
                              <Avatar className="h-4 w-4 mx-1">
                                <AvatarFallback className="text-[8px]">
                                  {post.userName?.[0]?.toUpperCase() || 'U'}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium mr-1">
                                {post.userName || `User #${post.userId}`}
                              </span>
                              <span className="mx-1">•</span>
                              <span>{formatTimeAgo(post.createdAt)}</span>
                            </div>
                          </div>
                          
                          {/* Stats */}
                          <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                            <div className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              <span>{post.commentCount || 0} comments</span>
                            </div>
                            <div className="flex items-center">
                              <Heart className="h-4 w-4 mr-1" />
                              <span>{Math.floor(Math.random() * 5)} helpful</span>
                            </div>
                          </div>
                        </div>
                        <Separator className="mt-3" />
                      </div>
                    ))}

                    {(!recentPosts || recentPosts.length === 0) && (
                      <div className="text-center py-12">
                        <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-3 opacity-20" />
                        <p className="text-lg font-medium">No discussions yet</p>
                        <p className="text-muted-foreground mb-6">Be the first to start a discussion!</p>
                        {user ? (
                          <Button onClick={() => setLocation("/forums/new-post")}>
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
                  </div>
                )}
              </CardContent>
              
              {/* Paging for a complete implementation */}
              {recentPosts && recentPosts.length > 0 && (
                <CardFooter className="border-t pt-4 flex justify-between">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <span className="text-sm text-muted-foreground">Page 1 of 1</span>
                  <Button variant="outline" size="sm" disabled>Next</Button>
                </CardFooter>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </header>
    </div>
  );
}

function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "safety":
      return <Shield className="h-5 w-5 text-primary inline-block" />;
    case "experiences":
      return <TrendingUp className="h-5 w-5 text-primary inline-block" />;
    case "community":
      return <Users className="h-5 w-5 text-primary inline-block" />;
    default:
      return <MessageSquare className="h-5 w-5 text-primary inline-block" />;
  }
}

function formatDate(dateString: string) {
  if (!dateString) return "Recently";
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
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