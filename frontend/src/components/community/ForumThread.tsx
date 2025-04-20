import React, { useState } from 'react';
import { Link } from 'wouter';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { 
  ThumbsUp, ThumbsDown, MessageSquare, Flag, Share2, 
  PenSquare, MoreHorizontal, AlertTriangle, Shield, MapPin, 
  Calendar, User, Eye, Reply, Copy
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';

export interface ForumPost {
  id: number;
  title: string;
  content: string;
  authorId: number;
  authorName: string;
  authorAvatar?: string;
  authorReputation: number;
  createdAt: string;
  updatedAt?: string;
  viewCount: number;
  upvotes: number;
  downvotes: number;
  isFeatured?: boolean;
  isPinned?: boolean;
  isVerified?: boolean;
  tags: string[];
  destinationName?: string;
  destinationId?: number;
  responses: ForumResponse[];
}

export interface ForumResponse {
  id: number;
  content: string;
  authorId: number;
  authorName: string;
  authorAvatar?: string;
  authorReputation: number;
  createdAt: string;
  updatedAt?: string;
  upvotes: number;
  downvotes: number;
  isVerified?: boolean;
  isAuthorResponse?: boolean;
}

interface ForumThreadProps {
  post: ForumPost;
  onUpvote?: (postId: number) => void;
  onDownvote?: (postId: number) => void;
  onUpvoteResponse?: (responseId: number) => void;
  onDownvoteResponse?: (responseId: number) => void;
  onReply?: (content: string, postId: number) => void;
  className?: string;
}

export default function ForumThread({ 
  post, 
  onUpvote,
  onDownvote,
  onUpvoteResponse,
  onDownvoteResponse,
  onReply,
  className
}: ForumThreadProps) {
  const [replyContent, setReplyContent] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  
  const handleSubmitReply = () => {
    if (!replyContent.trim()) {
      toast({
        title: "Reply cannot be empty",
        description: "Please enter a message before submitting your reply.",
        variant: "destructive"
      });
      return;
    }
    
    onReply?.(replyContent, post.id);
    setReplyContent('');
    setIsReplying(false);
    
    toast({
      title: "Reply submitted",
      description: "Your response has been added to the discussion."
    });
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Calculate time since post
  const getTimeSince = (dateString: string) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInSeconds = Math.floor((now.getTime() - postDate.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return formatDate(dateString);
  };
  
  return (
    <div className={className}>
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          {/* Post header with title and meta info */}
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                {post.title}
                {post.isPinned && (
                  <Badge variant="outline" className="ml-2 text-xs">Pinned</Badge>
                )}
                {post.isFeatured && (
                  <Badge className="bg-primary text-xs">Featured</Badge>
                )}
              </CardTitle>
              
              <CardDescription className="mt-1">
                {post.destinationName && (
                  <span className="inline-flex items-center mr-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    <Link href={`/destination/${post.destinationId}`}>
                      <span className="hover:underline">{post.destinationName}</span>
                    </Link>
                  </span>
                )}
                
                <span className="inline-flex items-center mr-3">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(post.createdAt)}
                </span>
                
                <span className="inline-flex items-center mr-3">
                  <Eye className="h-3 w-3 mr-1" />
                  {post.viewCount} views
                </span>
                
                <span className="inline-flex items-center">
                  <MessageSquare className="h-3 w-3 mr-1" />
                  {post.responses.length} responses
                </span>
              </CardDescription>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-2">
                {post.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Flag className="h-4 w-4 mr-2" />
                  Report Post
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Link
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Main post content */}
          <div className="flex gap-4">
            {/* Author info */}
            <div className="flex flex-col items-center">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.authorAvatar} alt={post.authorName} />
                <AvatarFallback>{post.authorName[0]}</AvatarFallback>
              </Avatar>
              
              <div className="text-center mt-1">
                <div className="text-xs font-medium">{post.authorName}</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  <User className="h-3 w-3 mr-1" />
                  {post.authorReputation}
                </Badge>
                {post.isVerified && (
                  <Badge className="mt-1 bg-blue-500 text-xs">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
            </div>
            
            {/* Post content */}
            <div className="flex-1">
              <div className="prose prose-sm max-w-none">
                <p>{post.content}</p>
              </div>
              
              {/* Post actions */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2 text-green-600"
                    onClick={() => onUpvote?.(post.id)}
                  >
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    {post.upvotes}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-8 px-2 text-red-600"
                    onClick={() => onDownvote?.(post.id)}
                  >
                    <ThumbsDown className="h-4 w-4 mr-1" />
                    {post.downvotes}
                  </Button>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8"
                  onClick={() => setIsReplying(!isReplying)}
                >
                  <Reply className="h-4 w-4 mr-1" />
                  Reply
                </Button>
              </div>
            </div>
          </div>
          
          {/* Reply form */}
          {isReplying && (
            <div className="pt-4 pl-14">
              <Textarea
                placeholder="Write your reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className="mb-2 min-h-[100px]"
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsReplying(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitReply}>
                  Submit Reply
                </Button>
              </div>
            </div>
          )}
          
          {/* Responses section */}
          {post.responses.length > 0 && (
            <div className="pt-4">
              <Separator className="mb-4" />
              
              <div className="space-y-4">
                {post.responses.map((response, index) => (
                  <div key={response.id} className="flex gap-4 pl-4 border-l-2 border-gray-100">
                    {/* Response author info */}
                    <div className="flex flex-col items-center">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={response.authorAvatar} alt={response.authorName} />
                        <AvatarFallback>{response.authorName[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                    
                    {/* Response content */}
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <span className="text-sm font-medium mr-2">{response.authorName}</span>
                        {response.isAuthorResponse && (
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            <PenSquare className="h-3 w-3 mr-1" />
                            Author
                          </Badge>
                        )}
                        {response.isVerified && (
                          <Badge className="ml-1 text-xs bg-green-500">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        <span className="text-xs text-gray-500 ml-auto">
                          {getTimeSince(response.createdAt)}
                        </span>
                      </div>
                      
                      <div className="text-sm">{response.content}</div>
                      
                      {/* Response actions */}
                      <div className="flex items-center gap-3 mt-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2 text-xs text-green-600"
                          onClick={() => onUpvoteResponse?.(response.id)}
                        >
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {response.upvotes}
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2 text-xs text-red-600"
                          onClick={() => onDownvoteResponse?.(response.id)}
                        >
                          <ThumbsDown className="h-3 w-3 mr-1" />
                          {response.downvotes}
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 text-xs"
                          onClick={() => setIsReplying(true)}
                        >
                          <Reply className="h-3 w-3 mr-1" />
                          Reply
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 text-xs ml-auto"
                        >
                          <Flag className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
        
        <CardFooter className="border-t pt-4">
          <div className="text-xs text-gray-500 flex items-center">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Remember to be respectful and follow our community guidelines
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}