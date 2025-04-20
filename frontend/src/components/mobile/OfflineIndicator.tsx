import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, Wifi, WifiOff, RefreshCw, Download, 
  Database, Archive, ExternalLink, CircleCheck, AlertCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { toast } from '@/hooks/use-toast';

interface OfflineIndicatorProps {
  onSync?: () => Promise<void>;
  offlineDataSize?: number; // in MB
  lastSyncTime?: string;
  className?: string;
}

export default function OfflineIndicator({ 
  onSync,
  offlineDataSize = 0,
  lastSyncTime,
  className 
}: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncProgress, setSyncProgress] = useState<number>(0);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [offlineCapabilityState, setOfflineCapabilityState] = useState<
    'full' | 'partial' | 'minimal' | 'none'
  >('partial');
  
  // Listen for online/offline events
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast({
        title: "Back online",
        description: "Your connection has been restored. Syncing data...",
      });
      // Auto-sync when coming back online
      if (onSync) handleSync();
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: "You're offline",
        description: "Using cached data. Some features may be limited.",
        variant: "destructive"
      });
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [onSync]);
  
  // Simulate sync process
  const handleSync = async () => {
    if (isSyncing || !onSync) return;
    
    setIsSyncing(true);
    setSyncProgress(0);
    
    // Simulate progress
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
    
    try {
      await onSync();
      
      // Ensure we reach 100%
      setSyncProgress(100);
      
      toast({
        title: "Sync complete",
        description: "Your data is now up to date."
      });
      
    } catch (error) {
      toast({
        title: "Sync failed",
        description: "Unable to synchronize data. Please try again later.",
        variant: "destructive"
      });
    } finally {
      clearInterval(interval);
      setIsSyncing(false);
    }
  };
  
  // Format the storage size
  const formatStorageSize = (sizeMB: number) => {
    if (sizeMB < 1) return `${Math.round(sizeMB * 1000)} KB`;
    return `${sizeMB.toFixed(1)} MB`;
  };
  
  // Format last sync time
  const formatSyncTime = (timeString?: string) => {
    if (!timeString) return 'Never';
    
    const syncTime = new Date(timeString);
    const now = new Date();
    const diffMs = now.getTime() - syncTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    
    return syncTime.toLocaleDateString();
  };
  
  // Get percentage of saved data
  const getSavedDataPercentage = () => {
    switch (offlineCapabilityState) {
      case 'full': return 100;
      case 'partial': return 60;
      case 'minimal': return 30;
      case 'none': return 0;
    }
  };
  
  // Get icon based on offline capability state
  const getOfflineCapabilityIcon = () => {
    switch (offlineCapabilityState) {
      case 'full':
        return <CircleCheck className="h-4 w-4 text-green-500" />;
      case 'partial':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'minimal':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case 'none':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
    }
  };
  
  // Get label based on offline capability state
  const getOfflineCapabilityLabel = () => {
    switch (offlineCapabilityState) {
      case 'full': return 'Full access';
      case 'partial': return 'Partial access';
      case 'minimal': return 'Limited access';
      case 'none': return 'No offline access';
    }
  };
  
  // Get description based on offline capability state
  const getOfflineCapabilityDescription = () => {
    switch (offlineCapabilityState) {
      case 'full':
        return 'All features and data are available offline.';
      case 'partial':
        return 'Most essential features are available offline.';
      case 'minimal':
        return 'Only basic features and saved items are available offline.';
      case 'none':
        return 'No features are available offline. You must be online to use the app.';
    }
  };
  
  return (
    <>
      {/* Main offline indicator */}
      {!isOnline && (
        <div className={`fixed bottom-0 left-0 right-0 mb-16 md:mb-4 px-4 z-40 pointer-events-none ${className}`}>
          <Card className="shadow-lg border-amber-200 pointer-events-auto">
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="bg-amber-100 p-2 rounded-full mr-3">
                    <WifiOff className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">You're offline</h3>
                    <p className="text-xs text-gray-500">Using cached data</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs h-8"
                    onClick={() => setDrawerOpen(true)}
                  >
                    <Database className="h-3 w-3 mr-1" />
                    Manage
                  </Button>
                  
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="text-xs h-8"
                    onClick={() => window.location.reload()}
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Try Again
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      
      {/* Offline data management drawer */}
      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Offline Data Management</DrawerTitle>
            <DrawerDescription>
              Manage your saved data for offline use
            </DrawerDescription>
          </DrawerHeader>
          
          <div className="px-4 py-2">
            <div className="space-y-4">
              {/* Offline status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {isOnline ? (
                    <Wifi className="h-5 w-5 text-green-500 mr-2" />
                  ) : (
                    <WifiOff className="h-5 w-5 text-amber-500 mr-2" />
                  )}
                  <span className="font-medium">
                    {isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
                
                <Badge 
                  variant="outline" 
                  className={`${
                    isOnline ? 'bg-green-50 text-green-600 border-green-200' : 
                    'bg-amber-50 text-amber-600 border-amber-200'
                  }`}
                >
                  {isOnline ? 'Connected' : 'Disconnected'}
                </Badge>
              </div>
              
              {/* Sync status */}
              <div className="bg-gray-50 rounded-md p-3 border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-sm">Data Synchronization</h3>
                  <span className="text-xs text-gray-500">
                    Last sync: {formatSyncTime(lastSyncTime)}
                  </span>
                </div>
                
                {isSyncing && (
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs">Syncing...</span>
                      <span className="text-xs font-medium">{syncProgress}%</span>
                    </div>
                    <Progress value={syncProgress} className="h-1.5" />
                  </div>
                )}
                
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs"
                    disabled={!isOnline || isSyncing}
                    onClick={handleSync}
                  >
                    {isSyncing ? (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                        Syncing...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Sync Now
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="text-xs"
                    disabled={!isOnline || isSyncing}
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Download All Data
                  </Button>
                </div>
              </div>
              
              {/* Storage usage */}
              <div className="bg-gray-50 rounded-md p-3 border">
                <h3 className="font-medium text-sm mb-2">Storage Usage</h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs">Offline data</span>
                      <span className="text-xs font-medium">{formatStorageSize(offlineDataSize)}</span>
                    </div>
                    <Progress value={Math.min(offlineDataSize * 10, 100)} className="h-1.5" />
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span>Storage limit: 100 MB</span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      <Trash2 className="h-3 w-3 mr-1" />
                      Clear All
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Offline capability */}
              <div className="bg-gray-50 rounded-md p-3 border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-sm">Offline Capability</h3>
                  <Badge variant="outline" className="flex items-center gap-1">
                    {getOfflineCapabilityIcon()}
                    {getOfflineCapabilityLabel()}
                  </Badge>
                </div>
                
                <div className="mb-3">
                  <p className="text-xs text-gray-600 mb-2">
                    {getOfflineCapabilityDescription()}
                  </p>
                  
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs">Saved data</span>
                    <span className="text-xs font-medium">{getSavedDataPercentage()}%</span>
                  </div>
                  <Progress value={getSavedDataPercentage()} className="h-1.5" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Destinations</span>
                    <Badge variant="outline" className="text-xs">
                      {offlineCapabilityState === 'full' || offlineCapabilityState === 'partial' ? 'Saved' : 'Not saved'}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Safety Tips</span>
                    <Badge variant="outline" className="text-xs">
                      {offlineCapabilityState === 'full' || offlineCapabilityState === 'partial' ? 'Saved' : 'Not saved'}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Maps</span>
                    <Badge variant="outline" className="text-xs">
                      {offlineCapabilityState === 'full' ? 'Saved' : 'Not saved'}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Images</span>
                    <Badge variant="outline" className="text-xs">
                      {offlineCapabilityState === 'full' ? 'Saved' : 'Not saved'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <DrawerFooter className="pt-2">
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setOfflineCapabilityState(
                  offlineCapabilityState === 'full' ? 'partial' :
                  offlineCapabilityState === 'partial' ? 'minimal' :
                  offlineCapabilityState === 'minimal' ? 'none' : 'full'
                )}
              >
                <Database className="h-4 w-4 mr-2" />
                Change Offline Mode
              </Button>
              
              <DrawerClose asChild>
                <Button variant="default">
                  Close
                </Button>
              </DrawerClose>
            </div>
            
            <p className="text-xs text-center text-gray-500">
              Learn more about <a href="#" className="text-primary underline inline-flex items-center">offline capabilities <ExternalLink className="h-3 w-3 ml-1" /></a>
            </p>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}