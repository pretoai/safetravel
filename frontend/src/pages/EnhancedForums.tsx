import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { ForumCategory } from "@shared/schema";

// Define types for our forum posts
interface ForumPost {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  userId: number;
  userName?: string;
  categoryId?: number;
  categoryName?: string;
  categorySlug?: string;
  categoryIcon?: string;
  likes?: number;
  commentCount?: number;
  isPinned?: boolean;
  isHighlighted?: boolean;
  isVerified?: boolean;
  imageUrl?: string;
}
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
  ChevronRight,
  Home,
  CheckCircle2
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export default function EnhancedForums() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [sortType, setSortType] = useState<"new" | "hot" | "top" | "trending">("hot");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);

  // Create sample categories to use until backend is implemented
  const sampleCategories: ForumCategory[] = [
    {
      id: 1,
      name: "Safety Tips",
      description: "Share your safety advice and precautions for different destinations",
      slug: "safety-tips",
      icon: "shield"
    },
    {
      id: 2,
      name: "Travel Alerts",
      description: "Recent safety incidents, warnings, and alerts for travelers",
      slug: "alerts",
      icon: "alert"
    },
    {
      id: 3,
      name: "Solo Travel",
      description: "Specific advice and experiences for those traveling alone",
      slug: "solo-travel",
      icon: "users"
    },
    {
      id: 4,
      name: "Accommodation Safety",
      description: "Tips about safe accommodations and what to look for",
      slug: "accommodation",
      icon: "globe"
    },
    {
      id: 5,
      name: "Transportation",
      description: "Safety information about different modes of transportation",
      slug: "transportation",
      icon: "trending"
    },
    {
      id: 6,
      name: "Safety Gear",
      description: "Recommendations for safety equipment and gadgets",
      slug: "gear",
      icon: "favorites"
    }
  ];

  // Fetch forum categories
  const {
    data: categories = sampleCategories, // Default to sample data
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useQuery<ForumCategory[]>({
    queryKey: ["/api/forum/categories"],
  });

  // Create sample data to use until backend is implemented
  const samplePosts: ForumPost[] = [
    {
      id: 1,
      title: "Safety tips for solo female travelers in Barcelona",
      content: "I recently traveled to Barcelona and wanted to share some safety tips that might help others. The neighborhood was generally safe during the day, but I'd recommend extra caution at night, especially around Las Ramblas.",
      createdAt: "2025-03-15T14:22:00Z",
      userId: 1,
      userName: "TravelSafely",
      categoryId: 1,
      categoryName: "Safety Tips",
      categorySlug: "safety-tips",
      categoryIcon: "shield",
      likes: 43,
      commentCount: 12,
      isVerified: true
    },
    {
      id: 2,
      title: "Alert: Protests scheduled in downtown Paris next week",
      content: "Just a heads up for anyone traveling to Paris next week - there are major protests scheduled in the city center. Best to avoid these areas if possible.",
      createdAt: "2025-03-29T09:15:00Z",
      userId: 2,
      userName: "ParisExplorer",
      categoryId: 2,
      categoryName: "Alerts",
      categorySlug: "alerts",
      categoryIcon: "alert",
      likes: 27,
      commentCount: 8,
      isPinned: true
    },
    {
      id: 3,
      title: "Your favorite safety apps for travel?",
      content: "I'm looking for recommendations on mobile apps that help with safety while traveling. Which ones do you use and why do you like them?",
      createdAt: "2025-03-27T17:45:00Z",
      userId: 3,
      userName: "TechTraveler",
      categoryId: 3,
      categoryName: "Questions",
      categorySlug: "questions",
      categoryIcon: "chat",
      likes: 18,
      commentCount: 22
    }
  ];

  // Fetch recent posts
  const {
    data: recentPosts = samplePosts, // Default to sample data
    isLoading: isLoadingRecentPosts,
    error: recentPostsError,
  } = useQuery<ForumPost[]>({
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
      {/* Enhanced Header with Banner */}
      <div className="relative mb-8 overflow-hidden rounded-lg bg-gradient-to-r from-primary/80 to-primary shadow-lg">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1935&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
        <div className="relative px-6 py-8 md:px-10">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-white">Preto Community Forums</h1>
          <p className="text-white/90 max-w-xl text-sm md:text-base mb-4">
            Connect with fellow travelers, share safety experiences, and contribute to our growing community knowledge base
          </p>
          
          {/* Key Stats Banner */}
          <div className="flex flex-wrap gap-4 md:gap-6 text-white/90 text-sm">
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              <span>2.3k travelers</span>
            </div>
            <div className="flex items-center">
              <MessageSquare className="h-4 w-4 mr-2" />
              <span>1.8k discussions</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              <span>150+ destinations</span>
            </div>
            <div className="flex items-center">
              <Shield className="h-4 w-4 mr-2" />
              <span>3.4k safety tips</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content with Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar for Navigation and Info */}
        <div className="lg:col-span-3 space-y-4">
          {/* Search and Create */}
          <div className="space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Input
                type="search"
                placeholder="Search forums..."
                className="pr-10"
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
              <Button onClick={() => setLocation("/forums/new-post")} className="w-full justify-between">
                <div className="flex items-center">
                  <Edit className="h-4 w-4 mr-2" />
                  Create Post
                </div>
                <span className="bg-primary/20 text-primary text-xs px-1.5 py-0.5 rounded">+</span>
              </Button>
            ) : (
              <Button onClick={() => setLocation("/auth")} className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Sign In to Post
              </Button>
            )}
          </div>
          
          {/* Navigation Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Forum Navigation</CardTitle>
            </CardHeader>
            <CardContent className="pb-2 pt-0">
              <div className="space-y-1">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start font-normal" 
                  onClick={() => setLocation("/forums")}
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start font-normal" 
                  onClick={() => setLocation("/forums")}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Popular
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start font-normal" 
                  onClick={() => setLocation("/forums")}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Latest
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start font-normal" 
                  onClick={() => setLocation("/forums")}
                >
                  <Star className="h-4 w-4 mr-2" />
                  Saved Posts
                  {user && <Badge className="ml-auto" variant="outline">3</Badge>}
                </Button>
                {user && (
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start font-normal" 
                    onClick={() => setLocation("/forums")}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    My Posts
                    <Badge className="ml-auto" variant="outline">2</Badge>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
          
          {/* Categories Quick Nav */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Categories</CardTitle>
            </CardHeader>
            <CardContent className="pb-2 pt-0">
              {isLoadingCategories ? (
                <div className="space-y-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-1 max-h-[300px] overflow-y-auto pr-2">
                  {categories?.map(category => (
                    <Button
                      key={category.id}
                      variant={activeCategory === category.slug ? "secondary" : "ghost"}
                      className="w-full justify-start font-normal"
                      onClick={() => setLocation(`/forums/category/${category.slug}`)}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center">
                          {getCategoryIcon(category.icon)}
                          <span className="ml-2 truncate">{category.name}</span>
                        </div>
                        <Badge variant="outline" className="ml-2 h-5 min-w-[24px] justify-center">
                          {/* Post count would be fetched in a complete implementation */}
                          {Math.floor(Math.random() * 50) + 5}
                        </Badge>
                      </div>
                    </Button>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className="pt-2">
              <Button variant="ghost" size="sm" className="w-full">
                View All Categories
              </Button>
            </CardFooter>
          </Card>
          
          {/* User Stats & Guidelines */}
          {user && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">My Contribution Stats</CardTitle>
              </CardHeader>
              <CardContent className="pb-3 pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Reputation</span>
                    <Badge variant="outline" className="font-medium bg-primary/5">
                      <Star className="h-3 w-3 mr-1 fill-primary text-primary" />
                      430
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Posts</span>
                    <Badge variant="outline">12</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Contributions</span>
                    <Badge variant="outline">23</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Rank</span>
                    <Badge className="bg-amber-500/90">Trusted Traveler</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Community Guidelines */}
          <Card className="bg-muted/40 border-dashed">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Community Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-xs text-muted-foreground">
              <ul className="space-y-1 list-disc list-inside">
                <li>Be respectful and kind to other members</li>
                <li>Focus on providing helpful safety information</li>
                <li>Verify information before posting when possible</li>
                <li>Respect privacy and don't share personal details</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        {/* Main Content Area */}
        <div className="lg:col-span-9">
          {/* Tabs and Sort Controls */}
          <div className="flex items-center justify-between mb-4">
            <Tabs defaultValue="categories" className="w-full" onValueChange={(value) => {
              if (value === "recent") {
                setSortType("hot");
              }
            }}>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between">
                  <TabsList>
                    <TabsTrigger value="categories">Categories</TabsTrigger>
                    <TabsTrigger value="recent">Recent Activity</TabsTrigger>
                  </TabsList>
                  
                  <div className="flex items-center gap-2 sm:hidden">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="text-xs">
                          <Filter className="h-3 w-3 mr-1" />
                          {sortType.charAt(0).toUpperCase() + sortType.slice(1)}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSortType("hot")}>
                          <Flame className="h-4 w-4 mr-2" />
                          Hot
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortType("new")}>
                          <Clock className="h-4 w-4 mr-2" />
                          New
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortType("top")}>
                          <ThumbsUp className="h-4 w-4 mr-2" />
                          Top
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortType("trending")}>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Trending
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                
                {/* Sort options - Desktop */}
                <div className="hidden sm:flex items-center space-x-1 ml-auto">
                  <span className="text-sm text-muted-foreground mr-2">Sort:</span>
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
                  <Button 
                    variant={sortType === "trending" ? "default" : "ghost"} 
                    size="sm"
                    className="text-xs flex gap-1"
                    onClick={() => setSortType("trending")}
                  >
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </Button>
                </div>
              </div>

              {/* Categories Tab */}
              <TabsContent value="categories" className="mt-4">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {isLoadingCategories ? (
                    // Loading skeletons
                    Array.from({ length: 6 }).map((_, index) => (
                      <Card key={index} className="h-[240px]">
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
                    // Enhanced Category Cards
                    categories?.map((category) => (
                      <Card 
                        key={category.id} 
                        className="overflow-hidden group transition-all hover:shadow-md hover:border-primary/20"
                      >
                        <div className="h-12 bg-gradient-to-r from-primary/80 to-primary/60 flex items-center px-4">
                          <div className="p-1.5 rounded-full bg-white">
                            {getCategoryIcon(category.icon)}
                          </div>
                          <CardTitle className="ml-2 text-white text-base">{category.name}</CardTitle>
                          <Badge variant="secondary" className="ml-auto">
                            <MessageSquare className="h-3 w-3 mr-1" /> 
                            {/* Post count would be fetched in a complete implementation */}
                            {Math.floor(Math.random() * 50) + 5}
                          </Badge>
                        </div>
                        <CardContent className="pt-3 pb-2">
                          <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">Recent activity:</span>
                              <span className="font-medium">{formatTimeAgo('2023-04-01T10:30:00Z')}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">Members:</span>
                              <span className="font-medium">{Math.floor(Math.random() * 500) + 100}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">Safety rating:</span>
                              <div className="flex items-center">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star key={i} className={`h-3 w-3 ${i < 4 ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="pt-0">
                          <Button 
                            className="w-full group-hover:bg-primary group-hover:text-white transition-colors" 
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

              {/* Recent Activity Tab - Reddit Style */}
              <TabsContent value="recent" className="mt-4">
                {isLoadingRecentPosts ? (
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Card key={index} className="overflow-hidden">
                        <div className="flex p-4">
                          <div className="flex flex-col items-center pr-4 mr-4 border-r">
                            <Skeleton className="h-5 w-10 mb-1" />
                            <Skeleton className="h-5 w-10" />
                          </div>
                          <div className="flex-1">
                            <Skeleton className="h-6 w-3/4 mb-3" />
                            <Skeleton className="h-4 w-1/3 mb-2" />
                            <Skeleton className="h-4 w-full mb-3" />
                            <div className="flex gap-2">
                              <Skeleton className="h-8 w-20" />
                              <Skeleton className="h-8 w-20" />
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline" className="cursor-pointer hover:bg-secondary px-3 py-1">
                        All Topics
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-secondary px-3 py-1">
                        <Shield className="h-3 w-3 mr-1" />
                        Safety Tips
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-secondary px-3 py-1">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Alerts
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-secondary px-3 py-1">
                        <CircleHelp className="h-3 w-3 mr-1" />
                        Questions
                      </Badge>
                      <Badge variant="outline" className="cursor-pointer hover:bg-secondary px-3 py-1">
                        <Trophy className="h-3 w-3 mr-1" />
                        Recommendations
                      </Badge>
                    </div>
                    
                    {/* Enhanced Post Cards - Reddit Style */}
                    {recentPosts?.map((post: any) => (
                      <Card 
                        key={post.id} 
                        className="group overflow-hidden border hover:border-primary/20 transition-all"
                      >
                        <div className="flex">
                          {/* Vote column */}
                          <div className="flex flex-col items-center py-4 px-2 bg-muted/30 w-16">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10">
                              <ChevronUp className="h-5 w-5" />
                            </Button>
                            <span className="font-bold text-lg py-1">
                              {post.likes || Math.floor(Math.random() * 100)}
                            </span>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10">
                              <ChevronDown className="h-5 w-5" />
                            </Button>
                          </div>
                          
                          {/* Content column */}
                          <div className="flex-1 p-4">
                            {/* Header row */}
                            <div className="flex items-start">
                              {/* Left: Title and meta */}
                              <div className="flex-1">
                                <div className="flex items-center flex-wrap gap-1.5">
                                  {post.isPinned && (
                                    <Badge variant="secondary" className="text-xs">
                                      <Pin className="h-3 w-3 mr-1" />
                                      Pinned
                                    </Badge>
                                  )}
                                  {post.isHighlighted && (
                                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100 text-xs">
                                      <Sparkles className="h-3 w-3 mr-1" />
                                      Featured
                                    </Badge>
                                  )}
                                  <Link 
                                    href={post.categorySlug ? `/forums/category/${post.categorySlug}` : "/forums"} 
                                    className="text-xs py-0.5 px-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20"
                                  >
                                    {getCategoryIcon(post.categoryIcon || "default")}
                                    <span className="ml-1">{post.categoryName}</span>
                                  </Link>
                                  <span className="text-xs text-muted-foreground">
                                    Posted by{" "}
                                    <Link href="#" className="hover:underline inline-flex items-center">
                                      <Avatar className="h-4 w-4 mr-1 inline">
                                        <AvatarFallback className="text-[8px]">
                                          {post.userName?.[0]?.toUpperCase() || 'U'}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="font-medium">
                                        {post.userName || `User #${post.userId}`}
                                      </span>
                                    </Link>
                                    {post.isVerified && (
                                      <Badge variant="outline" className="ml-1 h-4 px-1 bg-primary/5">
                                        <CheckCircle2 className="h-2.5 w-2.5 text-primary mr-0.5" />
                                        <span className="text-[10px]">Verified</span>
                                      </Badge>
                                    )}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    {formatTimeAgo(post.createdAt)}
                                  </span>
                                </div>
                                
                                <h3 className="text-xl font-semibold mt-1.5 mb-2 group-hover:text-primary transition-colors">
                                  <Link href={`/forums/post/${post.id}`} className="hover:underline">
                                    {post.title}
                                  </Link>
                                </h3>
                                
                                {/* Post preview */}
                                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                  {post.content || "I recently traveled to this area and wanted to share some safety tips that might help others. The neighborhood was generally safe during the day, but I'd recommend extra caution at night, especially around..."}
                                </p>
                              </div>
                              
                              {/* Right: Post thumbnail/preview if available */}
                              {post.imageUrl && (
                                <div className="ml-4 hidden sm:block">
                                  <div 
                                    className="h-20 w-20 rounded bg-muted bg-cover bg-center"
                                    style={{
                                      backgroundImage: `url(${post.imageUrl})`
                                    }}
                                  ></div>
                                </div>
                              )}
                            </div>
                            
                            {/* Action Bar */}
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                <MessageSquare className="h-4 w-4 mr-1.5" />
                                {post.commentCount || Math.floor(Math.random() * 20)} Comments
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                <Share2 className="h-4 w-4 mr-1.5" />
                                Share
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                <Bookmark className="h-4 w-4 mr-1.5" />
                                Save
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 text-muted-foreground ml-auto">
                                <Settings className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}

                    {/* Empty State */}
                    {(!recentPosts || recentPosts.length === 0) && (
                      <div className="text-center py-12 border rounded-lg bg-muted/5">
                        <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground mb-4 opacity-20" />
                        <h3 className="text-xl font-medium mb-2">No discussions yet</h3>
                        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                          Be the first to start a discussion and help build our community knowledge base!
                        </p>
                        {user ? (
                          <Button 
                            onClick={() => setLocation("/forums/new-post")}
                            className="px-6"
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Create New Post
                          </Button>
                        ) : (
                          <div className="space-y-3">
                            <Button 
                              onClick={() => setLocation("/auth")}
                              className="px-6"
                            >
                              <Users className="mr-2 h-4 w-4" />
                              Sign In to Post
                            </Button>
                            <p className="text-xs text-muted-foreground">
                              Join our community to share your experiences and safety tips
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Pagination */}
                    {recentPosts && recentPosts.length > 0 && (
                      <div className="flex justify-center mt-6">
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" disabled>
                            Previous
                          </Button>
                          <Button variant="outline" size="sm" className="w-9 p-0">1</Button>
                          <Button variant="outline" size="sm" className="w-9 p-0">2</Button>
                          <Button variant="outline" size="sm" className="w-9 p-0">3</Button>
                          <Button variant="outline" size="sm">
                            Next
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions from the original Forums.tsx
function getCategoryIcon(iconName: string) {
  switch (iconName) {
    case "globe":
      return <MapPin className="h-4 w-4 text-primary" />;
    case "users":
      return <Users className="h-4 w-4 text-primary" />;
    case "alert":
      return <Shield className="h-4 w-4 text-primary" />;
    case "chat":
      return <MessageSquare className="h-4 w-4 text-primary" />;
    case "trending":
      return <TrendingUp className="h-4 w-4 text-primary" />;
    case "favorites":
      return <Star className="h-4 w-4 text-primary" />;
    default:
      return <MessageSquare className="h-4 w-4 text-primary" />;
  }
}

function formatTimeAgo(dateString: string) {
  if (!dateString) return "recently";
  
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  // Time periods in seconds
  const minute = 60;
  const hour = minute * 60;
  const day = hour * 24;
  const week = day * 7;
  const month = day * 30;
  const year = day * 365;
  
  if (seconds < minute) {
    return seconds === 1 ? "1 second ago" : `${seconds} seconds ago`;
  } else if (seconds < hour) {
    const minutes = Math.floor(seconds / minute);
    return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
  } else if (seconds < day) {
    const hours = Math.floor(seconds / hour);
    return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  } else if (seconds < week) {
    const days = Math.floor(seconds / day);
    return days === 1 ? "1 day ago" : `${days} days ago`;
  } else if (seconds < month) {
    const weeks = Math.floor(seconds / week);
    return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  } else if (seconds < year) {
    const months = Math.floor(seconds / month);
    return months === 1 ? "1 month ago" : `${months} months ago`;
  } else {
    const years = Math.floor(seconds / year);
    return years === 1 ? "1 year ago" : `${years} years ago`;
  }
}