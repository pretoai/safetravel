import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Camera, Image, Upload, X, AlertCircle, MapPin, Tag, Search,
  Users, Eye, Shield, Send, Info, CheckSquare, Loader2, ExternalLink,
  Crop, Filter, Trash2, RotateCw, Plus, PencilLine, ThumbsUp, Save, ArrowUp
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Destination } from '@/lib/types';

interface PhotoUploaderProps {
  destinations: Destination[];
  onSubmit: (data: PhotoSubmission) => void;
  isLoading?: boolean;
  className?: string;
}

export interface PhotoSubmission {
  files: File[];
  caption: string;
  destinationId: number;
  location: string;
  tags: string[];
  isPublic: boolean;
  showExifData: boolean;
  containsPeople: boolean;
  safetyRelated: boolean;
}

export default function PhotoUploader({ 
  destinations, 
  onSubmit,
  isLoading = false,
  className 
}: PhotoUploaderProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [caption, setCaption] = useState<string>('');
  const [destinationId, setDestinationId] = useState<number | null>(null);
  const [location, setLocation] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [isPublic, setIsPublic] = useState<boolean>(true);
  const [showExifData, setShowExifData] = useState<boolean>(true);
  const [containsPeople, setContainsPeople] = useState<boolean>(false);
  const [safetyRelated, setSafetyRelated] = useState<boolean>(false);
  const [currentTag, setCurrentTag] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
      
      // Generate previews
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            setPreviews(prev => [...prev, e.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };
  
  // Handle file drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const imageFiles = droppedFiles.filter(file => file.type.startsWith('image/'));
      
      if (imageFiles.length === 0) {
        toast({
          title: "Invalid file type",
          description: "Please upload image files only (JPG, PNG, etc.)",
          variant: "destructive"
        });
        return;
      }
      
      setFiles([...files, ...imageFiles]);
      
      // Generate previews
      imageFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            setPreviews(prev => [...prev, e.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };
  
  // Handle drag events
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  // Remove a file
  const removeFile = (index: number) => {
    const newFiles = [...files];
    const newPreviews = [...previews];
    newFiles.splice(index, 1);
    newPreviews.splice(index, 1);
    setFiles(newFiles);
    setPreviews(newPreviews);
    
    if (activeImageIndex >= newFiles.length && newFiles.length > 0) {
      setActiveImageIndex(newFiles.length - 1);
    } else if (newFiles.length === 0) {
      setActiveImageIndex(0);
    }
  };
  
  // Add a tag
  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };
  
  // Remove a tag
  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };
  
  // Handle key press for tag input
  const handleTagKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };
  
  // Handle form submission
  const handleSubmit = () => {
    if (files.length === 0) {
      toast({
        title: "No photos selected",
        description: "Please select at least one photo to upload",
        variant: "destructive"
      });
      return;
    }
    
    if (!destinationId) {
      toast({
        title: "Destination required",
        description: "Please select a destination for these photos",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate upload progress
    setIsUploading(true);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
    
    // Simulate upload completion
    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);
      
      setTimeout(() => {
        onSubmit({
          files,
          caption,
          destinationId: destinationId,
          location,
          tags,
          isPublic,
          showExifData,
          containsPeople,
          safetyRelated
        });
        
        // Reset form
        setFiles([]);
        setPreviews([]);
        setCaption('');
        setDestinationId(null);
        setLocation('');
        setTags([]);
        setCurrentTag('');
        setUploadProgress(0);
        setIsUploading(false);
        
        toast({
          title: "Photos uploaded successfully",
          description: `${files.length} photo${files.length > 1 ? 's' : ''} uploaded successfully.`
        });
      }, 500);
    }, 2000);
  };
  
  // Common tag suggestions
  const tagSuggestions = [
    "safety", "accommodations", "transportation", "food", "nightlife",
    "attractions", "hidden gem", "warning", "tourist trap", "local favorite"
  ];
  
  return (
    <div className={className}>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Camera className="h-5 w-5 mr-2 text-primary" />
            Photo Upload
          </CardTitle>
          <CardDescription>
            Share your travel photos and contribute to our safety community
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-6">
            {/* Photo upload area */}
            {files.length === 0 ? (
              <div 
                className="border-2 border-dashed rounded-lg p-8 text-center bg-gray-50"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
              >
                <Image className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                <h3 className="font-medium mb-1">Upload Photos</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Drag and drop images here, or click to select files
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  Supported formats: JPG, PNG, WEBP, HEIC
                </p>
                <Button 
                  variant="default" 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading || isUploading}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Select Files
                </Button>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  disabled={isLoading || isUploading}
                />
              </div>
            ) : (
              <Tabs defaultValue="preview" className="w-full">
                <div className="flex justify-between items-center mb-4">
                  <TabsList>
                    <TabsTrigger value="preview">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </TabsTrigger>
                    <TabsTrigger value="gallery">
                      <Image className="h-4 w-4 mr-2" />
                      Gallery ({files.length})
                    </TabsTrigger>
                  </TabsList>
                  
                  <div className="flex items-center">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mr-2"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading || isUploading}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add More
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => {
                        setFiles([]);
                        setPreviews([]);
                        setActiveImageIndex(0);
                      }}
                      disabled={isLoading || isUploading}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Clear All
                    </Button>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      disabled={isLoading || isUploading}
                    />
                  </div>
                </div>
                
                <TabsContent value="preview" className="mt-0">
                  <div className="rounded-lg overflow-hidden bg-gray-900 border relative min-h-[350px]">
                    {previews.length > 0 && (
                      <img
                        src={previews[activeImageIndex]}
                        alt={`Preview ${activeImageIndex + 1}`}
                        className="w-full max-h-[400px] object-contain mx-auto"
                      />
                    )}
                    
                    {/* Image controls */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 flex items-center justify-between">
                      <div className="text-white text-sm">
                        {activeImageIndex + 1} of {files.length}
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-white"
                                onClick={() => removeFile(activeImageIndex)}
                                disabled={isLoading || isUploading}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete image</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-white"
                                disabled={true} // Edit functionality would be implemented in a real app
                              >
                                <Crop className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Crop image</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-white"
                                disabled={true} // Filter functionality would be implemented in a real app
                              >
                                <Filter className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Apply filters</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-white"
                                disabled={true} // Rotate functionality would be implemented in a real app
                              >
                                <RotateCw className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Rotate image</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </div>
                  </div>
                  
                  {/* Thumbnail gallery */}
                  {previews.length > 1 && (
                    <ScrollArea className="w-full whitespace-nowrap mt-2 px-1">
                      <div className="flex space-x-1">
                        {previews.map((preview, index) => (
                          <div 
                            key={index}
                            className={`inline-block h-16 w-16 rounded overflow-hidden cursor-pointer transition-all ${
                              index === activeImageIndex ? 'ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
                            }`}
                            onClick={() => setActiveImageIndex(index)}
                          >
                            <img
                              src={preview}
                              alt={`Thumbnail ${index + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </TabsContent>
                
                <TabsContent value="gallery" className="mt-0">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-gray-50 p-2 rounded-lg border">
                    {previews.map((preview, index) => (
                      <div key={index} className="relative rounded overflow-hidden group">
                        <img
                          src={preview}
                          alt={`Gallery ${index + 1}`}
                          className="h-32 w-full object-cover cursor-pointer"
                          onClick={() => {
                            setActiveImageIndex(index);
                            document.querySelector('[data-value="preview"]')?.dispatchEvent(
                              new MouseEvent('click', { bubbles: true })
                            );
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-white"
                            onClick={() => removeFile(index)}
                            disabled={isLoading || isUploading}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="absolute bottom-1 right-1 text-xs bg-black/60 text-white px-1 rounded">
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            )}
            
            {/* Photo information form */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="caption">Caption</Label>
                <Textarea
                  id="caption"
                  placeholder="Add a description for your photos..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="resize-none"
                  rows={3}
                  disabled={isLoading || isUploading}
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="destination">Destination</Label>
                  <Select 
                    onValueChange={(value) => setDestinationId(Number(value))}
                    value={destinationId?.toString()}
                    disabled={isLoading || isUploading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a destination" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations.map((destination) => (
                        <SelectItem key={destination.id} value={destination.id.toString()}>
                          {destination.name}, {destination.country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="location">Specific Location</Label>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <Input
                      id="location"
                      placeholder="e.g. Eiffel Tower, Montmartre neighborhood"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      disabled={isLoading || isUploading}
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <Label htmlFor="tags">Tags</Label>
                <div className="flex items-center mb-1">
                  <Tag className="h-4 w-4 mr-2 text-gray-400" />
                  <Input
                    id="tags"
                    placeholder="Add tags separated by Enter"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyPress={handleTagKeyPress}
                    className="flex-1"
                    disabled={isLoading || isUploading}
                  />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="ml-2"
                    onClick={addTag}
                    disabled={!currentTag.trim() || isLoading || isUploading}
                  >
                    Add
                  </Button>
                </div>
                
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 my-2">
                    {tags.map((tag, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {tag}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-4 w-4 p-0 ml-1"
                          onClick={() => removeTag(tag)}
                          disabled={isLoading || isUploading}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
                
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Suggested tags:</p>
                  <div className="flex flex-wrap gap-1">
                    {tagSuggestions.map((tag, index) => (
                      <Badge 
                        key={index} 
                        variant="outline"
                        className="cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          if (!tags.includes(tag)) {
                            setTags([...tags, tag]);
                          }
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="font-medium text-sm">Photo Settings</h3>
                
                <div className="flex items-center justify-between space-x-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="public-switch" className="text-sm">Public Photo</Label>
                    <p className="text-xs text-gray-500">Allow other users to see these photos</p>
                  </div>
                  <Switch
                    id="public-switch"
                    checked={isPublic}
                    onCheckedChange={setIsPublic}
                    disabled={isLoading || isUploading}
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="exif-switch" className="text-sm">Share EXIF Data</Label>
                    <p className="text-xs text-gray-500">Include camera and location metadata</p>
                  </div>
                  <Switch
                    id="exif-switch"
                    checked={showExifData}
                    onCheckedChange={setShowExifData}
                    disabled={isLoading || isUploading}
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="people-switch" className="text-sm">Contains People</Label>
                    <p className="text-xs text-gray-500">Photos show identifiable individuals</p>
                  </div>
                  <Switch
                    id="people-switch"
                    checked={containsPeople}
                    onCheckedChange={setContainsPeople}
                    disabled={isLoading || isUploading}
                  />
                </div>
                
                <div className="flex items-center justify-between space-x-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="safety-switch" className="text-sm">Safety-Related Photos</Label>
                    <p className="text-xs text-gray-500">Photos relate to travel safety concerns</p>
                  </div>
                  <Switch
                    id="safety-switch"
                    checked={safetyRelated}
                    onCheckedChange={setSafetyRelated}
                    disabled={isLoading || isUploading}
                  />
                </div>
              </div>
              
              {/* Warning for safety-related photos */}
              {safetyRelated && (
                <div className="bg-amber-50 p-3 rounded-md border border-amber-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm">Safety Content Note</h4>
                      <p className="text-xs text-gray-700 mt-1">
                        Safety-related photos will be reviewed by our moderation team and may be used 
                        to alert other travelers about potential safety concerns. Please ensure the 
                        content accurately represents safety conditions.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Upload progress */}
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm">Uploading photos...</Label>
                    <span className="text-xs font-medium">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between border-t pt-4">
          <div className="text-xs text-gray-500 flex items-center">
            <Info className="h-3 w-3 mr-1" />
            Photos may be used to enhance safety information
          </div>
          
          <Button 
            onClick={handleSubmit}
            disabled={files.length === 0 || !destinationId || isLoading || isUploading}
          >
            {isLoading || isUploading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <ArrowUp className="h-4 w-4 mr-2" />
                Upload Photos
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}