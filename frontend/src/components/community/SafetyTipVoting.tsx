import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { 
  ThumbsUp, ThumbsDown, MessageSquare, Flag, Bookmark, 
  Award, Shield, MapPin, Calendar, User, Scale
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export interface SafetyTip {
  id: number;
  content: string;
  authorId: number;
  authorName: string;
  authorAvatar?: string;
  authorReputation: number;
  createdAt: string;
  upvotes: number;
  downvotes: number;
  isVerified?: boolean;
  isFeatured?: boolean;
  destinationName?: string;
  destinationId?: number;
  tags: string[];
  helpfulRating: number;
  accuracyRating: number;
  comments: SafetyTipComment[];
}

export interface SafetyTipComment {
  id: number;
  content: string;
  authorId: number;
  authorName: string;
  authorAvatar?: string;
  createdAt: string;
  isVerified?: boolean;
}

interface SafetyTipVotingProps {
  tip: SafetyTip;
  onUpvote?: (tipId: number) => void;
  onDownvote?: (tipId: number) => void;
  onComment?: (content: string, tipId: number) => void;
  onRateHelpfulness?: (tipId: number, rating: number) => void;
  onRateAccuracy?: (tipId: number, rating: number) => void;
  onSave?: (tipId: number) => void;
  isSaved?: boolean;
  className?: string;
}

export default function SafetyTipVoting({ 
  tip, 
  onUpvote,
  onDownvote,
  onComment,
  onRateHelpfulness,
  onRateAccuracy,
  onSave,
  isSaved = false,
  className
}: SafetyTipVotingProps) {
  const [newComment, setNewComment] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [userHelpfulRating, setUserHelpfulRating] = useState<number | null>(null);
  const [userAccuracyRating, setUserAccuracyRating] = useState<number | null>(null);
  
  const handleSubmitComment = () => {
    if (!newComment.trim()) {
      toast({
        title: "Comment cannot be empty",
        description: "Please enter a message before submitting your comment.",
        variant: "destructive"
      });
      return;
    }
    
    onComment?.(newComment, tip.id);
    setNewComment('');
    setIsCommenting(false);
    
    toast({
      title: "Comment submitted",
      description: "Your comment has been added to the safety tip."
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
  
  // Calculate vote percentage
  const getVotePercentage = () => {
    const total = tip.upvotes + tip.downvotes;
    if (total === 0) return 0;
    return Math.round((tip.upvotes / total) * 100);
  };
  
  // Handle rating click for helpfulness
  const handleHelpfulnessRating = (rating: number) => {
    setUserHelpfulRating(rating);
    onRateHelpfulness?.(tip.id, rating);
    
    toast({
      title: "Rated helpfulness",
      description: `You rated this tip ${rating}/5 for helpfulness.`
    });
  };
  
  // Handle rating click for accuracy
  const handleAccuracyRating = (rating: number) => {
    setUserAccuracyRating(rating);
    onRateAccuracy?.(tip.id, rating);
    
    toast({
      title: "Rated accuracy",
      description: `You rated this tip ${rating}/5 for accuracy.`
    });
  };
  
  return (
    <div className={className}>
      <Card className="shadow-sm">
        <CardHeader className="pb-3 space-y-0">
          {/* Safety tip header with author and meta info */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={tip.authorAvatar} alt={tip.authorName} />
                <AvatarFallback>{tip.authorName[0]}</AvatarFallback>
              </Avatar>
              
              <div>
                <div className="font-medium">{tip.authorName}</div>
                <div className="flex items-center text-xs text-gray-500">
                  <User className="h-3 w-3 mr-1" />
                  Reputation: {tip.authorReputation}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="text-xs text-gray-500">
                {formatDate(tip.createdAt)}
              </div>
              
              {tip.isVerified && (
                <Badge className="bg-green-500">
                  <Shield className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              )}
              
              {tip.isFeatured && (
                <Badge className="bg-purple-500">
                  <Award className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Main tip content */}
          <div className="bg-primary/5 p-4 rounded-md">
            <div className="flex items-center mb-2">
              {tip.destinationName && (
                <Badge variant="outline" className="bg-primary/10 text-primary text-xs">
                  <MapPin className="h-3 w-3 mr-1" />
                  {tip.destinationName}
                </Badge>
              )}
            </div>
            
            <p className="text-base leading-relaxed">{tip.content}</p>
            
            <div className="flex flex-wrap gap-1 mt-3">
              {tip.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Voting and rating section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Upvote/Downvote */}
            <div className="flex flex-col bg-gray-50 p-3 rounded-md border">
              <div className="font-medium text-sm mb-2">Community Verdict</div>
              
              <div className="flex items-center justify-center gap-6 mb-2">
                <Button 
                  variant="ghost" 
                  onClick={() => onUpvote?.(tip.id)}
                  className="flex flex-col items-center"
                >
                  <ThumbsUp className={`h-6 w-6 ${tip.upvotes > tip.downvotes ? 'text-green-500' : 'text-gray-400'}`} />
                  <span className="text-xs mt-1">{tip.upvotes}</span>
                </Button>
                
                <Button 
                  variant="ghost"
                  onClick={() => onDownvote?.(tip.id)}
                  className="flex flex-col items-center"
                >
                  <ThumbsDown className={`h-6 w-6 ${tip.downvotes > tip.upvotes ? 'text-red-500' : 'text-gray-400'}`} />
                  <span className="text-xs mt-1">{tip.downvotes}</span>
                </Button>
              </div>
              
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
                <div 
                  className={`h-full ${
                    getVotePercentage() >= 70 ? 'bg-green-500' : 
                    getVotePercentage() >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${getVotePercentage()}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Upvotes: {getVotePercentage()}%</span>
                <span>Downvotes: {100 - getVotePercentage()}%</span>
              </div>
            </div>
            
            {/* Helpfulness Rating */}
            <div className="flex flex-col bg-gray-50 p-3 rounded-md border">
              <div className="font-medium text-sm mb-2 flex items-center">
                <MessageSquare className="h-4 w-4 mr-1 text-primary" />
                Helpfulness
              </div>
              
              <div className="flex items-center mb-2">
                <div className="font-bold text-lg mr-2">
                  {tip.helpfulRating.toFixed(1)}
                </div>
                <div className="flex-1">
                  <Progress value={tip.helpfulRating * 20} className="h-2" /> {/* Convert to percentage */}
                </div>
                <div className="text-sm ml-2">/ 5</div>
              </div>
              
              <div className="text-sm mb-2">Your rating:</div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Button 
                    key={rating} 
                    variant={userHelpfulRating === rating ? "default" : "outline"} 
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => handleHelpfulnessRating(rating)}
                  >
                    {rating}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Accuracy Rating */}
            <div className="flex flex-col bg-gray-50 p-3 rounded-md border">
              <div className="font-medium text-sm mb-2 flex items-center">
                <Scale className="h-4 w-4 mr-1 text-primary" />
                Accuracy
              </div>
              
              <div className="flex items-center mb-2">
                <div className="font-bold text-lg mr-2">
                  {tip.accuracyRating.toFixed(1)}
                </div>
                <div className="flex-1">
                  <Progress value={tip.accuracyRating * 20} className="h-2" /> {/* Convert to percentage */}
                </div>
                <div className="text-sm ml-2">/ 5</div>
              </div>
              
              <div className="text-sm mb-2">Your rating:</div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <Button 
                    key={rating} 
                    variant={userAccuracyRating === rating ? "default" : "outline"} 
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={() => handleAccuracyRating(rating)}
                  >
                    {rating}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Comments section */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-sm flex items-center">
                <MessageSquare className="h-4 w-4 mr-2 text-primary" />
                Comments ({tip.comments.length})
              </h3>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSave?.(tip.id)}
                  className={`text-xs ${isSaved ? 'text-primary' : ''}`}
                >
                  {isSaved ? (
                    <>
                      <Bookmark className="h-4 w-4 mr-1 fill-primary text-primary" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4 mr-1" />
                      Save
                    </>
                  )}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                >
                  <Flag className="h-4 w-4 mr-1" />
                  Report
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs"
                  onClick={() => setIsCommenting(!isCommenting)}
                >
                  <MessageSquare className="h-4 w-4 mr-1" />
                  {isCommenting ? 'Cancel' : 'Comment'}
                </Button>
              </div>
            </div>
            
            {/* Comment form */}
            {isCommenting && (
              <div className="mb-4">
                <Textarea
                  placeholder="Write your comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="mb-2 min-h-[100px]"
                />
                <div className="flex justify-end">
                  <Button onClick={handleSubmitComment}>
                    Post Comment
                  </Button>
                </div>
              </div>
            )}
            
            {/* Existing comments */}
            {tip.comments.length > 0 ? (
              <div className="space-y-3">
                {tip.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3 p-3 bg-gray-50 rounded-md">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.authorAvatar} alt={comment.authorName} />
                      <AvatarFallback>{comment.authorName[0]}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center">
                          <span className="font-medium text-sm">{comment.authorName}</span>
                          {comment.isVerified && (
                            <Badge className="ml-2 bg-green-500 text-xs">
                              <Shield className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">
                          {getTimeSince(comment.createdAt)}
                        </span>
                      </div>
                      
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-4 border border-dashed rounded-md">
                <p className="text-sm text-gray-500">No comments yet. Be the first to comment!</p>
              </div>
            )}
          </div>
        </CardContent>
        
        <CardFooter className="border-t pt-4">
          <div className="flex justify-between items-center w-full">
            <div className="text-xs text-gray-500 flex items-center">
              <Shield className="h-3 w-3 mr-1" />
              Community-verified safety information
            </div>
            
            <div className="text-xs text-gray-500">
              Last updated: {formatDate(tip.createdAt)}
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}