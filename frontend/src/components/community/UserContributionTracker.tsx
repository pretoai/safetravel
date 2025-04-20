import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Award, Trophy, Star, Shield, MessageSquare, ThumbsUp, 
  MapPin, Activity, ArrowUpRight, Users, Heart, FileText, 
  AlertTriangle, Camera, Clock, BadgeCheck
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export interface UserContribution {
  id: number;
  type: 'tip' | 'report' | 'forum' | 'rating' | 'photo';
  title: string;
  description?: string;
  createdAt: string;
  destinationName?: string;
  destinationId?: number;
  upvotes: number;
  helpfulCount: number;
  url: string;
}

export interface UserBadge {
  id: number;
  name: string;
  description: string;
  icon: 'trip' | 'rating' | 'tips' | 'forum' | 'reporting' | 'photos' | 'expert' | 'verified';
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
  dateEarned: string;
}

export interface UserStats {
  reputation: number;
  contributionCount: number;
  tipCount: number;
  reportCount: number;
  forumPosts: number;
  ratingCount: number;
  photoCount: number;
  nextLevelPoints: number;
  currentLevelPoints: number;
  helpfulPercentage: number;
  destinations: {
    name: string;
    id: number;
    contributionCount: number;
  }[];
  impactCount: number;
}

interface UserContributionTrackerProps {
  userName: string;
  userAvatar?: string;
  userJoinDate: string;
  stats: UserStats;
  contributions: UserContribution[];
  badges: UserBadge[];
  className?: string;
}

export default function UserContributionTracker({ 
  userName, 
  userAvatar,
  userJoinDate,
  stats,
  contributions,
  badges,
  className 
}: UserContributionTrackerProps) {
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };
  
  // Get badge icon
  const getBadgeIcon = (icon: string) => {
    switch (icon) {
      case 'trip':
        return <MapPin className="h-4 w-4" />;
      case 'rating':
        return <Star className="h-4 w-4" />;
      case 'tips':
        return <AlertTriangle className="h-4 w-4" />;
      case 'forum':
        return <MessageSquare className="h-4 w-4" />;
      case 'reporting':
        return <FileText className="h-4 w-4" />;
      case 'photos':
        return <Camera className="h-4 w-4" />;
      case 'expert':
        return <Award className="h-4 w-4" />;
      case 'verified':
        return <BadgeCheck className="h-4 w-4" />;
      default:
        return <Trophy className="h-4 w-4" />;
    }
  };
  
  // Get badge color
  const getBadgeColor = (level: string) => {
    switch (level) {
      case 'bronze':
        return 'bg-amber-700';
      case 'silver':
        return 'bg-gray-400';
      case 'gold':
        return 'bg-yellow-500';
      case 'platinum':
        return 'bg-cyan-600';
      default:
        return 'bg-zinc-700';
    }
  };
  
  // Get level progress percentage
  const getLevelProgressPercentage = () => {
    if (stats.nextLevelPoints === stats.currentLevelPoints) return 100;
    const totalPointsForLevel = stats.nextLevelPoints;
    const currentPoints = stats.currentLevelPoints;
    return Math.round((currentPoints / totalPointsForLevel) * 100);
  };
  
  // Get reputation level
  const getReputationLevel = (rep: number) => {
    if (rep >= 1000) return 'Expert';
    if (rep >= 500) return 'Trusted';
    if (rep >= 200) return 'Established';
    if (rep >= 100) return 'Member';
    return 'Newcomer';
  };
  
  return (
    <div className={className}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User profile summary card */}
        <Card className="lg:col-span-1">
          <CardHeader className="text-center pb-2">
            <div className="flex flex-col items-center">
              <Avatar className="h-20 w-20 mb-2">
                <AvatarImage src={userAvatar} alt={userName} />
                <AvatarFallback className="text-2xl">{userName[0]}</AvatarFallback>
              </Avatar>
              
              <CardTitle className="text-xl">{userName}</CardTitle>
              <CardDescription>
                Member since {formatDate(userJoinDate)}
              </CardDescription>
              
              <div className="flex items-center justify-center mt-2 gap-1">
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  <Trophy className="h-3 w-3 mr-1" />
                  {getReputationLevel(stats.reputation)}
                </Badge>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Badge variant="outline" className="cursor-help">
                        <Shield className="h-3 w-3 mr-1" />
                        {stats.reputation} Rep
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        Reputation points are earned through helpful contributions
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {/* Reputation level progress */}
              <div className="bg-primary/5 rounded-lg p-3">
                <div className="flex justify-between items-center mb-1 text-sm">
                  <span className="font-medium">Next Level Progress</span>
                  <span>{getLevelProgressPercentage()}%</span>
                </div>
                <Progress value={getLevelProgressPercentage()} className="h-2" />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <div>{stats.currentLevelPoints} points</div>
                  <div>{stats.nextLevelPoints} points needed</div>
                </div>
              </div>
              
              {/* Stats summary */}
              <div className="bg-primary/5 rounded-lg p-3">
                <h3 className="font-medium text-sm mb-2">Contribution Summary</h3>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded border">
                    <div className="text-gray-500 flex items-center text-xs mb-1">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Safety Tips
                    </div>
                    <div className="font-bold">{stats.tipCount}</div>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded border">
                    <div className="text-gray-500 flex items-center text-xs mb-1">
                      <FileText className="h-3 w-3 mr-1" />
                      Reports
                    </div>
                    <div className="font-bold">{stats.reportCount}</div>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded border">
                    <div className="text-gray-500 flex items-center text-xs mb-1">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Forum Posts
                    </div>
                    <div className="font-bold">{stats.forumPosts}</div>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center p-2 bg-white rounded border">
                    <div className="text-gray-500 flex items-center text-xs mb-1">
                      <Star className="h-3 w-3 mr-1" />
                      Ratings
                    </div>
                    <div className="font-bold">{stats.ratingCount}</div>
                  </div>
                </div>
                
                <div className="mt-3 text-center">
                  <div className="bg-primary/10 rounded p-2 flex flex-col items-center">
                    <div className="text-primary text-xs mb-1 flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      People Helped
                    </div>
                    <div className="font-bold text-lg">{stats.impactCount}</div>
                  </div>
                </div>
              </div>
              
              {/* Top destinations */}
              <div className="bg-primary/5 rounded-lg p-3">
                <h3 className="font-medium text-sm mb-2">Top Destinations</h3>
                
                <div className="space-y-2">
                  {stats.destinations.slice(0, 3).map((destination) => (
                    <div key={destination.id} className="flex items-center justify-between p-2 bg-white rounded border">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-primary" />
                        <span className="text-sm">{destination.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {destination.contributionCount} contributions
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Contributions tab */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Contributions & Achievements</CardTitle>
                <CardDescription>
                  View your contributions and earned badges
                </CardDescription>
              </div>
              
              <Button variant="outline" size="sm" className="text-xs">
                <Activity className="h-4 w-4 mr-1" />
                View Impact Report
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="contributions">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="contributions">
                  <FileText className="h-4 w-4 mr-2" />
                  Contributions
                </TabsTrigger>
                <TabsTrigger value="badges">
                  <Trophy className="h-4 w-4 mr-2" />
                  Badges & Achievements
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="contributions" className="space-y-4">
                {/* Recent contributions list */}
                <div className="space-y-3">
                  {contributions.map((contribution) => (
                    <div key={contribution.id} className="flex items-start p-3 bg-gray-50 rounded-md border">
                      <div className="p-2 rounded-full bg-primary/10 mr-3">
                        {contribution.type === 'tip' && <AlertTriangle className="h-5 w-5 text-primary" />}
                        {contribution.type === 'report' && <FileText className="h-5 w-5 text-primary" />}
                        {contribution.type === 'forum' && <MessageSquare className="h-5 w-5 text-primary" />}
                        {contribution.type === 'rating' && <Star className="h-5 w-5 text-primary" />}
                        {contribution.type === 'photo' && <Camera className="h-5 w-5 text-primary" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{contribution.title}</h4>
                            
                            <div className="flex items-center text-xs text-gray-500 mt-1">
                              <Clock className="h-3 w-3 mr-1" />
                              {formatDate(contribution.createdAt)}
                              
                              {contribution.destinationName && (
                                <>
                                  <span className="mx-1">•</span>
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {contribution.destinationName}
                                </>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Badge variant="outline" className="text-xs flex items-center">
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              {contribution.upvotes}
                            </Badge>
                            
                            <Badge variant="outline" className="text-xs flex items-center">
                              <Heart className="h-3 w-3 mr-1" />
                              {contribution.helpfulCount}
                            </Badge>
                          </div>
                        </div>
                        
                        {contribution.description && (
                          <p className="text-sm text-gray-600 mt-1">{contribution.description}</p>
                        )}
                        
                        <div className="mt-2">
                          <Button variant="ghost" size="sm" className="h-7 text-xs">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <Button variant="outline" size="sm">
                    View All Contributions
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="badges" className="space-y-4">
                {/* Badges grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {badges.map((badge) => (
                    <div 
                      key={badge.id} 
                      className={`p-3 rounded-md border flex flex-col items-center text-center ${
                        badge.level === 'platinum' ? 'bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200' :
                        badge.level === 'gold' ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200' :
                        badge.level === 'silver' ? 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200' :
                        'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200'
                      }`}
                    >
                      <div className={`h-12 w-12 rounded-full flex items-center justify-center mb-2 ${getBadgeColor(badge.level)}`}>
                        <div className="text-white">
                          {getBadgeIcon(badge.icon)}
                        </div>
                      </div>
                      
                      <h4 className="font-medium text-sm">{badge.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                      
                      <Badge variant="outline" className="mt-2 text-xs">
                        {badge.level.charAt(0).toUpperCase() + badge.level.slice(1)}
                      </Badge>
                      
                      <div className="text-xs text-gray-500 mt-2">
                        Earned: {formatDate(badge.dateEarned)}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <Button variant="outline" size="sm">
                    View All Badges
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          
          <CardFooter className="border-t pt-4">
            <div className="w-full flex justify-between items-center">
              <div className="text-xs text-gray-500">
                Your contributions help make Preto.ai better for everyone
              </div>
              
              <Button size="sm">
                Create New Contribution
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}