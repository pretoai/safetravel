import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AlertTriangle, Phone, X, Share2, ShieldAlert, Check, 
  ChevronRight, MapPin, UserRound, User, Users, Clock, 
  PhoneCall, MessageSquare, Shield, Lock, AlertCircle, Info
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from '@/hooks/use-toast';

interface EmergencyContact {
  id: number;
  name: string;
  phone: string;
  relationship: string;
  priority: number;
  notificationMethods: ('call' | 'sms' | 'app')[];
}

interface EmergencyButtonProps {
  contacts?: EmergencyContact[];
  currentLocation?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  localEmergencyNumbers?: {
    police: string;
    ambulance: string;
    fireService: string;
    general: string;
  };
  embassyContact?: {
    name: string;
    phone: string;
    address: string;
  };
  className?: string;
}

export default function EmergencyButton({ 
  contacts = [],
  currentLocation,
  localEmergencyNumbers,
  embassyContact,
  className 
}: EmergencyButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [cancelCountdown, setCancelCountdown] = useState(0);
  const [sendingAlert, setSendingAlert] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [showEmergencyServices, setShowEmergencyServices] = useState(false);
  const [includeLocation, setIncludeLocation] = useState(true);
  const [customMessage, setCustomMessage] = useState('');
  
  // Handle initial emergency button click
  const handleEmergencyClick = () => {
    setDialogOpen(true);
    setAlertSent(false);
  };
  
  // Handle proceeding to confirmation
  const handleProceedToConfirmation = () => {
    setDialogOpen(false);
    setConfirmationOpen(true);
    startCancelCountdown();
  };
  
  // Handle cancellation of emergency alert
  const handleCancelEmergency = () => {
    setCancelCountdown(0);
    setConfirmationOpen(false);
    
    toast({
      title: "Emergency alert cancelled",
      description: "No notifications have been sent.",
    });
  };
  
  // Start the countdown timer for cancellation
  const startCancelCountdown = () => {
    setCancelCountdown(10); // 10 second countdown
    
    const interval = setInterval(() => {
      setCancelCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          sendEmergencyAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  
  // Send the emergency alert
  const sendEmergencyAlert = () => {
    setSendingAlert(true);
    
    // Simulate sending alert
    setTimeout(() => {
      setSendingAlert(false);
      setAlertSent(true);
      
      toast({
        title: "Emergency alert sent",
        description: "Your emergency contacts have been notified.",
      });
      
      // Close dialog after a delay
      setTimeout(() => {
        setConfirmationOpen(false);
      }, 3000);
    }, 2000);
  };
  
  // Get the location address or coordinates
  const getLocationText = () => {
    if (!currentLocation) return 'Location unavailable';
    if (currentLocation.address) return currentLocation.address;
    return `Lat: ${currentLocation.latitude.toFixed(6)}, Long: ${currentLocation.longitude.toFixed(6)}`;
  };
  
  // Sort contacts by priority
  const sortedContacts = [...contacts].sort((a, b) => a.priority - b.priority);
  
  return (
    <>
      {/* Main Emergency Button */}
      <div 
        className={`${className} ${
          !className?.includes('fixed') ? 'fixed bottom-24 right-5 md:bottom-12 md:right-8 z-30' : ''
        }`}
      >
        <Button 
          variant="destructive"
          className="h-16 w-16 rounded-full shadow-lg flex flex-col items-center justify-center"
          onClick={handleEmergencyClick}
        >
          <AlertTriangle className="h-6 w-6" />
          <span className="text-xs mt-1">SOS</span>
        </Button>
      </div>
      
      {/* Emergency Options Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center text-destructive">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Emergency Assistance
            </DialogTitle>
            <DialogDescription>
              Choose the type of help you need
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-2">
            {/* My Emergency Contacts option */}
            <Card className="cursor-pointer hover:bg-muted/20" onClick={handleProceedToConfirmation}>
              <CardContent className="p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-primary/10 mr-3">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Alert My Emergency Contacts</h3>
                    <p className="text-xs text-gray-500">
                      Send alert to {sortedContacts.length} emergency contact{sortedContacts.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </CardContent>
            </Card>
            
            {/* Local emergency services */}
            <Card 
              className="cursor-pointer hover:bg-muted/20"
              onClick={() => setShowEmergencyServices(true)}
            >
              <CardContent className="p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-red-100 mr-3">
                    <Phone className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">Call Local Emergency Services</h3>
                    <p className="text-xs text-gray-500">
                      {localEmergencyNumbers?.general || 'Emergency services'} - Call direct
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </CardContent>
            </Card>
            
            {/* Embassy Contact option */}
            {embassyContact && (
              <Card className="cursor-pointer hover:bg-muted/20">
                <CardContent className="p-3 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 rounded-full bg-blue-100 mr-3">
                      <Shield className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">Contact {embassyContact.name}</h3>
                      <p className="text-xs text-gray-500">
                        {embassyContact.phone}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </CardContent>
              </Card>
            )}
          </div>
          
          <div className="bg-amber-50 p-3 rounded-md border border-amber-200 text-sm">
            <div className="flex items-start gap-2">
              <Info className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                For immediate, life-threatening emergencies, always call local emergency services directly.
              </div>
            </div>
          </div>
          
          <DialogFooter className="sm:justify-start">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Local Emergency Services Popover */}
      <Dialog open={showEmergencyServices} onOpenChange={setShowEmergencyServices}>
        <DialogContent className="max-w-xs">
          <DialogHeader>
            <DialogTitle className="flex items-center text-destructive">
              <Phone className="h-5 w-5 mr-2" />
              Emergency Numbers
            </DialogTitle>
            <DialogDescription>
              Local emergency services for immediate help
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-2 py-2">
            <a 
              href={`tel:${localEmergencyNumbers?.general || '911'}`}
              className="flex items-center justify-between p-3 rounded-md border hover:bg-gray-50"
            >
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-red-600 mr-2" />
                <span className="font-medium">Emergency (General)</span>
              </div>
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100">
                {localEmergencyNumbers?.general || '911'}
              </Badge>
            </a>
            
            <a 
              href={`tel:${localEmergencyNumbers?.police || '911'}`}
              className="flex items-center justify-between p-3 rounded-md border hover:bg-gray-50"
            >
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium">Police</span>
              </div>
              <Badge className="bg-blue-100 text-blue-600 hover:bg-blue-100">
                {localEmergencyNumbers?.police || '911'}
              </Badge>
            </a>
            
            <a 
              href={`tel:${localEmergencyNumbers?.ambulance || '911'}`}
              className="flex items-center justify-between p-3 rounded-md border hover:bg-gray-50"
            >
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium">Ambulance</span>
              </div>
              <Badge className="bg-green-100 text-green-600 hover:bg-green-100">
                {localEmergencyNumbers?.ambulance || '911'}
              </Badge>
            </a>
            
            <a 
              href={`tel:${localEmergencyNumbers?.fireService || '911'}`}
              className="flex items-center justify-between p-3 rounded-md border hover:bg-gray-50"
            >
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
                <span className="font-medium">Fire Service</span>
              </div>
              <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-100">
                {localEmergencyNumbers?.fireService || '911'}
              </Badge>
            </a>
          </div>
          
          <div className="pt-2 text-xs text-center text-gray-500">
            Tapping a number will initiate an immediate call.
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Emergency Alert Confirmation Dialog */}
      <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            {!alertSent ? (
              <>
                <DialogTitle className="text-red-600 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Confirm Emergency Alert
                </DialogTitle>
                {cancelCountdown > 0 && (
                  <DialogDescription>
                    Sending alert in {cancelCountdown} second{cancelCountdown !== 1 ? 's' : ''}. Click cancel to stop.
                  </DialogDescription>
                )}
              </>
            ) : (
              <DialogTitle className="text-green-600 flex items-center">
                <Check className="h-5 w-5 mr-2" />
                Alert Sent Successfully
              </DialogTitle>
            )}
          </DialogHeader>
          
          {!alertSent ? (
            <div className="space-y-4">
              {/* Alert details */}
              <div className="rounded-md bg-red-50 p-3 border border-red-100">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">Emergency Alert</h3>
                    <Badge variant="destructive" className="bg-red-600">Urgent</Badge>
                  </div>
                  
                  <Separator className="bg-red-200" />
                  
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <span className="font-medium">Location:</span> {getLocationText()}
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <UserRound className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <span className="font-medium">Sent by:</span> You
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <span className="font-medium">Time:</span> {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Countdown progress */}
              {cancelCountdown > 0 && (
                <div className="space-y-1">
                  <Progress value={(cancelCountdown / 10) * 100} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Sending alert...</span>
                    <span>{Math.round((cancelCountdown / 10) * 100)}%</span>
                  </div>
                </div>
              )}
              
              {/* Emergency contacts */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Emergency Contacts ({sortedContacts.length})
                </h3>
                
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {sortedContacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md border">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-500 mr-2" />
                        <div>
                          <div className="font-medium text-sm">{contact.name}</div>
                          <div className="text-xs text-gray-500">{contact.relationship}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        {contact.notificationMethods.includes('call') && (
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            <PhoneCall className="h-3 w-3 mr-1" />
                            Call
                          </Badge>
                        )}
                        
                        {contact.notificationMethods.includes('sms') && (
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            SMS
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Additional options */}
              <div className="space-y-3 bg-gray-50 p-3 rounded-md border">
                <div className="flex items-center justify-between">
                  <Label htmlFor="include-location" className="text-sm flex items-center cursor-pointer">
                    <MapPin className="h-4 w-4 mr-2 text-primary" />
                    Include my current location
                  </Label>
                  <Switch 
                    id="include-location" 
                    checked={includeLocation}
                    onCheckedChange={setIncludeLocation}
                  />
                </div>
                
                <div>
                  <Label htmlFor="custom-message" className="text-sm mb-1 block">
                    Add a custom message (optional)
                  </Label>
                  <Input
                    id="custom-message"
                    placeholder="e.g., I need help with..."
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Security notice */}
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Lock className="h-3 w-3" />
                <span>Your privacy is protected. Location is only shared with your emergency contacts.</span>
              </div>
              
              {/* Action buttons */}
              <DialogFooter className="flex justify-between gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={handleCancelEmergency}
                  disabled={sendingAlert}
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel Alert
                </Button>
                
                <Button 
                  variant="destructive" 
                  className="flex-1"
                  onClick={sendEmergencyAlert}
                  disabled={sendingAlert || cancelCountdown > 0}
                >
                  {sendingAlert ? (
                    <>
                      <span className="animate-pulse">Sending...</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="h-4 w-4 mr-2" />
                      Send Now
                    </>
                  )}
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Success message */}
              <div className="text-center py-4">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                
                <h3 className="text-lg font-medium mb-1">Alert Sent Successfully</h3>
                <p className="text-sm text-gray-600">
                  Your emergency contacts have been notified and will receive your location and alert message.
                </p>
              </div>
              
              {/* Contact details */}
              <div className="rounded-md bg-gray-50 p-3 border">
                <h3 className="text-sm font-medium mb-2">Alert recipients:</h3>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {sortedContacts.slice(0, 3).map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm">{contact.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                        <Check className="h-3 w-3 mr-1" />
                        Notified
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Next steps */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Next steps:</h3>
                <p className="text-sm text-gray-600">
                  Stay in a safe location and wait for your contacts to reach out to you. 
                  If you need immediate assistance, please call emergency services.
                </p>
                
                <Button 
                  variant="default" 
                  className="w-full"
                  onClick={() => setConfirmationOpen(false)}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Got it
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}