import React, { useState, useRef } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Activity, Accommodation } from '@/lib/types';
import { 
  Calendar, ChevronUp, ChevronDown, Clock, MapPin, 
  MoreHorizontal, Plus, Save, Shield, Sun, Moon, Trash2, 
  Clipboard, Share2, Download, Printer, Car, Train
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from '@/hooks/use-toast';

// Define the itinerary item types
type ItineraryItemType = 'accommodation' | 'activity' | 'transportation' | 'custom';

interface ItineraryItem {
  id: string;
  type: ItineraryItemType;
  name: string;
  time?: string;
  duration?: string;
  notes?: string;
  safetyScore?: number;
  location?: string;
  itemDetails?: Activity | Accommodation | any;
}

interface DayPlan {
  id: string;
  date: string;
  items: ItineraryItem[];
}

interface ItineraryPlannerProps {
  initialDays?: DayPlan[];
  onSave?: (days: DayPlan[]) => void;
  className?: string;
}

export default function ItineraryPlanner({ 
  initialDays, 
  onSave,
  className 
}: ItineraryPlannerProps) {
  const [days, setDays] = useState<DayPlan[]>(initialDays || [
    {
      id: 'day-1',
      date: new Date().toISOString().split('T')[0],
      items: []
    }
  ]);
  const [activeDay, setActiveDay] = useState<string>(days[0]?.id || 'day-1');
  const [newItemType, setNewItemType] = useState<ItineraryItemType>('custom');
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemTime, setNewItemTime] = useState('');
  const [newItemDuration, setNewItemDuration] = useState('');
  const [newItemNotes, setNewItemNotes] = useState('');
  
  // Get the active day object
  const activeDayObj = days.find(day => day.id === activeDay);

  // Add a new day to the itinerary
  const addDay = () => {
    const nextDayIndex = days.length + 1;
    const currentDate = new Date(activeDayObj?.date || new Date());
    currentDate.setDate(currentDate.getDate() + 1);
    
    const newDay: DayPlan = {
      id: `day-${nextDayIndex}`,
      date: currentDate.toISOString().split('T')[0],
      items: []
    };
    
    setDays([...days, newDay]);
    setActiveDay(newDay.id);
  };

  // Remove a day from the itinerary
  const removeDay = (dayId: string) => {
    if (days.length <= 1) {
      toast({
        title: "Cannot remove day",
        description: "Your itinerary must have at least one day.",
        variant: "destructive"
      });
      return;
    }
    
    const newDays = days.filter(day => day.id !== dayId);
    setDays(newDays);
    
    // If we removed the active day, set a new active day
    if (dayId === activeDay) {
      setActiveDay(newDays[0].id);
    }
  };

  // Add a new item to the active day
  const addItem = () => {
    if (!newItemName.trim()) {
      toast({
        title: "Item name required",
        description: "Please enter a name for your itinerary item.",
        variant: "destructive"
      });
      return;
    }
    
    const newItem: ItineraryItem = {
      id: `item-${Date.now()}`,
      type: newItemType,
      name: newItemName,
      time: newItemTime,
      duration: newItemDuration,
      notes: newItemNotes,
      safetyScore: newItemType === 'custom' ? undefined : 80, // Default safety score for demonstration
      location: 'Custom Location'
    };
    
    const updatedDays = days.map(day => {
      if (day.id === activeDay) {
        return {
          ...day,
          items: [...day.items, newItem]
        };
      }
      return day;
    });
    
    setDays(updatedDays);
    resetNewItemForm();
  };

  // Reset the new item form
  const resetNewItemForm = () => {
    setNewItemName('');
    setNewItemTime('');
    setNewItemDuration('');
    setNewItemNotes('');
    setIsAddingItem(false);
  };

  // Remove an item from a day
  const removeItem = (dayId: string, itemId: string) => {
    const updatedDays = days.map(day => {
      if (day.id === dayId) {
        return {
          ...day,
          items: day.items.filter(item => item.id !== itemId)
        };
      }
      return day;
    });
    
    setDays(updatedDays);
  };

  // Handle drag and drop reordering
  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    
    // Dropped outside the list
    if (!destination) return;
    
    // Same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return;
    
    // Find the source and destination days
    const sourceDayId = source.droppableId;
    const destDayId = destination.droppableId;
    
    const sourceDay = days.find(day => day.id === sourceDayId);
    const destDay = days.find(day => day.id === destDayId);
    
    if (!sourceDay || !destDay) return;
    
    // Clone the items arrays
    const sourceItems = [...sourceDay.items];
    const destItems = sourceDayId === destDayId ? sourceItems : [...destDay.items];
    
    // Remove the item from the source
    const [removed] = sourceItems.splice(source.index, 1);
    
    // Insert the item in the destination
    destItems.splice(destination.index, 0, removed);
    
    // Update the days with the new item arrays
    const updatedDays = days.map(day => {
      if (day.id === sourceDayId) {
        return {
          ...day,
          items: sourceItems
        };
      }
      if (day.id === destDayId) {
        return {
          ...day,
          items: destItems
        };
      }
      return day;
    });
    
    setDays(updatedDays);
  };

  // Save the itinerary
  const saveItinerary = () => {
    if (onSave) {
      onSave(days);
    }
    
    toast({
      title: "Itinerary saved",
      description: "Your travel plans have been saved successfully.",
    });
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get safety label and color
  const getSafetyLabel = (score?: number) => {
    if (!score) return null;
    
    let color;
    if (score >= 80) color = 'bg-green-500 text-white';
    else if (score >= 60) color = 'bg-yellow-500 text-white';
    else color = 'bg-red-500 text-white';
    
    return (
      <Badge className={color}>
        <Shield className="h-3 w-3 mr-1" />
        {score}
      </Badge>
    );
  };

  // Get icon for item type
  const getItemTypeIcon = (type: ItineraryItemType) => {
    switch (type) {
      case 'accommodation':
        return <MapPin className="h-4 w-4 text-blue-500" />;
      case 'activity':
        return <Sun className="h-4 w-4 text-orange-500" />;
      case 'transportation':
        return <Car className="h-4 w-4 text-gray-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  // Get item styling based on type
  const getItemStyle = (type: ItineraryItemType) => {
    switch (type) {
      case 'accommodation':
        return 'border-l-4 border-blue-400';
      case 'activity':
        return 'border-l-4 border-orange-400';
      case 'transportation':
        return 'border-l-4 border-gray-400';
      default:
        return '';
    }
  };

  return (
    <div className={className}>
      <Card className="shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Your Itinerary Plan</CardTitle>
              <CardDescription>
                Drag and drop items to organize your trip
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Clipboard className="h-4 w-4 mr-2" />
                    Copy Link
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Download className="h-4 w-4 mr-2" />
                    Export as PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Printer className="h-4 w-4 mr-2" />
                    Print Itinerary
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button onClick={saveItinerary}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Day selector sidebar */}
            <div className="w-full lg:w-64 flex flex-col gap-2">
              <div className="bg-primary/5 rounded-md p-3">
                <h3 className="font-medium text-sm mb-2 flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-primary" />
                  Trip Days
                </h3>
                
                <div className="space-y-2">
                  {days.map((day) => (
                    <div 
                      key={day.id}
                      className={`p-2 rounded-md cursor-pointer flex items-center justify-between ${
                        day.id === activeDay 
                          ? 'bg-primary text-white' 
                          : 'bg-white hover:bg-gray-50'
                      }`}
                      onClick={() => setActiveDay(day.id)}
                    >
                      <div className="flex items-center">
                        <span className="font-medium text-sm">
                          {day.id.replace('day-', 'Day ')}
                        </span>
                        <span className="text-xs ml-2 opacity-80">
                          {formatDate(day.date)}
                        </span>
                      </div>
                      
                      {day.id === activeDay && (
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className="h-6 w-6 text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeDay(day.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full mt-3"
                  size="sm"
                  onClick={addDay}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Day
                </Button>
              </div>
              
              <Card className="border border-dashed bg-gray-50/50">
                <CardHeader className="p-3">
                  <CardTitle className="text-sm">Safety Tips</CardTitle>
                </CardHeader>
                <CardContent className="p-3 pt-0">
                  <ul className="text-xs space-y-2">
                    <li className="flex items-start gap-2">
                      <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Plan activities in daylight hours for better safety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Group transportation options are often safer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Schedule check-ins with contacts at your accommodation</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            {/* Day planner main content */}
            <div className="flex-1">
              {activeDayObj && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">
                        {activeDayObj.id.replace('day-', 'Day ')}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {formatDate(activeDayObj.date)}
                      </p>
                    </div>
                    
                    <Button 
                      onClick={() => setIsAddingItem(!isAddingItem)}
                      size="sm"
                    >
                      {isAddingItem ? 'Cancel' : (
                        <>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Item
                        </>
                      )}
                    </Button>
                  </div>
                  
                  {/* Add item form */}
                  {isAddingItem && (
                    <Card className="border border-dashed bg-muted/20">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-xs font-medium block mb-1">Item Type</label>
                              <Select 
                                defaultValue={newItemType} 
                                onValueChange={(value) => setNewItemType(value as ItineraryItemType)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="accommodation">Accommodation</SelectItem>
                                  <SelectItem value="activity">Activity</SelectItem>
                                  <SelectItem value="transportation">Transportation</SelectItem>
                                  <SelectItem value="custom">Custom</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div>
                              <label className="text-xs font-medium block mb-1">Time</label>
                              <Input 
                                type="time" 
                                value={newItemTime}
                                onChange={(e) => setNewItemTime(e.target.value)}
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label className="text-xs font-medium block mb-1">Name/Description</label>
                            <Input 
                              placeholder="Enter a name for this item" 
                              value={newItemName}
                              onChange={(e) => setNewItemName(e.target.value)}
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-xs font-medium block mb-1">Duration</label>
                              <Input 
                                placeholder="e.g. 2 hours" 
                                value={newItemDuration}
                                onChange={(e) => setNewItemDuration(e.target.value)}
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label className="text-xs font-medium block mb-1">Notes</label>
                            <Textarea 
                              placeholder="Any additional notes" 
                              rows={2}
                              value={newItemNotes}
                              onChange={(e) => setNewItemNotes(e.target.value)}
                            />
                          </div>
                          
                          <div className="flex justify-end">
                            <Button onClick={addItem}>Add to Itinerary</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {/* Day timeline */}
                  <DragDropContext onDragEnd={onDragEnd}>
                    <Droppable droppableId={activeDayObj.id}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className="space-y-3 min-h-[300px]"
                        >
                          {activeDayObj.items.length === 0 ? (
                            <div className="bg-gray-50 border border-dashed rounded-md p-6 text-center">
                              <p className="text-sm text-gray-500">
                                No items yet. Add activities, accommodations, or transportation to your day.
                              </p>
                            </div>
                          ) : (
                            <>
                              {activeDayObj.items.map((item, index) => (
                                <Draggable 
                                  key={item.id} 
                                  draggableId={item.id} 
                                  index={index}
                                >
                                  {(provided) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      className={`bg-white rounded-md border p-3 ${getItemStyle(item.type)}`}
                                    >
                                      <div className="flex justify-between items-start">
                                        <div className="flex items-start gap-3">
                                          <div className="mt-1">
                                            {getItemTypeIcon(item.type)}
                                          </div>
                                          
                                          <div>
                                            <div className="flex items-center gap-2">
                                              <h4 className="font-medium">{item.name}</h4>
                                              {getSafetyLabel(item.safetyScore)}
                                            </div>
                                            
                                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                              {item.time && (
                                                <span className="flex items-center">
                                                  <Clock className="h-3 w-3 mr-1" />
                                                  {item.time}
                                                </span>
                                              )}
                                              
                                              {item.duration && (
                                                <>
                                                  <span className="mx-1">•</span>
                                                  <span>{item.duration}</span>
                                                </>
                                              )}
                                              
                                              {item.location && (
                                                <>
                                                  <span className="mx-1">•</span>
                                                  <span className="flex items-center">
                                                    <MapPin className="h-3 w-3 mr-1" />
                                                    {item.location}
                                                  </span>
                                                </>
                                              )}
                                            </div>
                                            
                                            {item.notes && (
                                              <p className="text-xs text-gray-600 mt-2 bg-gray-50 p-2 rounded">
                                                {item.notes}
                                              </p>
                                            )}
                                          </div>
                                        </div>
                                        
                                        <Button
                                          variant="ghost"
                                          size="icon"
                                          className="h-8 w-8 text-gray-400 hover:text-red-500"
                                          onClick={() => removeItem(activeDayObj.id, item.id)}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                  )}
                                </Draggable>
                              ))}
                            </>
                          )}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </DragDropContext>
                </div>
              )}
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between border-t pt-4">
          <div className="text-xs text-gray-500">
            Drag items to reorder • Changes save automatically
          </div>
          
          <Button onClick={saveItinerary}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}