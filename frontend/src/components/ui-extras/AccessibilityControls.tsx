import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Eye, EyeOff, MousePointer, Type, Volume2, ZoomIn, 
  PanelLeftClose, RotateCcw, Check, Monitor, Keyboard,
  Minus, Plus, FolderOpen, Save, ScreenShare, Sun, Moon
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReader: boolean;
  textSpacing: boolean;
  fontName: string;
  fontSize: number;
  colorTheme: 'default' | 'high-contrast' | 'dark-high-contrast' | 'light-high-contrast';
  cursorSize: 'default' | 'large' | 'extra-large';
}

interface AccessibilityControlsProps {
  initialSettings?: Partial<AccessibilitySettings>;
  onSettingsChange?: (settings: AccessibilitySettings) => void;
  variant?: 'button' | 'popover' | 'full';
  className?: string;
}

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  largeText: false,
  reducedMotion: false,
  screenReader: false,
  textSpacing: false,
  fontName: 'system-ui',
  fontSize: 16,
  colorTheme: 'default',
  cursorSize: 'default',
};

export default function AccessibilityControls({ 
  initialSettings,
  onSettingsChange,
  variant = 'popover',
  className
}: AccessibilityControlsProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    ...defaultSettings,
    ...initialSettings
  });
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  
  // Update settings when initialSettings change
  useEffect(() => {
    if (initialSettings) {
      setSettings({
        ...settings,
        ...initialSettings
      });
    }
  }, [initialSettings]);
  
  // Apply settings to the document
  useEffect(() => {
    // Apply font size
    document.documentElement.style.fontSize = `${settings.fontSize}px`;
    
    // Apply high contrast
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    
    // Apply large text
    if (settings.largeText) {
      document.documentElement.classList.add('large-text');
    } else {
      document.documentElement.classList.remove('large-text');
    }
    
    // Apply reduced motion
    if (settings.reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    } else {
      document.documentElement.classList.remove('reduced-motion');
    }
    
    // Apply text spacing
    if (settings.textSpacing) {
      document.documentElement.classList.add('increased-spacing');
    } else {
      document.documentElement.classList.remove('increased-spacing');
    }
    
    // Apply font family
    document.documentElement.style.fontFamily = settings.fontName;
    
    // Apply color theme
    document.documentElement.classList.remove('theme-default', 'theme-high-contrast', 'theme-dark-high-contrast', 'theme-light-high-contrast');
    document.documentElement.classList.add(`theme-${settings.colorTheme}`);
    
    // Apply cursor size
    document.documentElement.classList.remove('cursor-default', 'cursor-large', 'cursor-extra-large');
    document.documentElement.classList.add(`cursor-${settings.cursorSize}`);
    
    // Notify parent component about settings change
    onSettingsChange?.(settings);
  }, [settings, onSettingsChange]);
  
  // Update a single setting
  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K, 
    value: AccessibilitySettings[K]
  ) => {
    setSettings({
      ...settings,
      [key]: value
    });
  };
  
  // Reset settings to default
  const resetSettings = () => {
    setSettings(defaultSettings);
    
    toast({
      title: "Settings reset",
      description: "Accessibility settings have been reset to default."
    });
  };
  
  // Save settings
  const saveSettings = () => {
    // In a real app, this would save to localStorage or user preferences
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
    
    toast({
      title: "Settings saved",
      description: "Your accessibility preferences have been saved."
    });
    
    setIsPopoverOpen(false);
  };
  
  // Simple accessibility button
  const AccessibilityButton = () => (
    <Button
      variant="outline"
      size="sm"
      className={className}
      onClick={() => {
        updateSetting('highContrast', !settings.highContrast);
        
        toast({
          title: settings.highContrast ? "High contrast disabled" : "High contrast enabled",
          description: settings.highContrast ? "Standard contrast is now active" : "High contrast mode is now active"
        });
      }}
    >
      <Eye className="h-4 w-4 mr-2" />
      Accessibility
    </Button>
  );
  
  // Popover version with quick toggles
  const AccessibilityPopover = () => (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={className}
        >
          <Eye className="h-4 w-4 mr-2" />
          Accessibility
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Accessibility Settings</h3>
            <Button variant="ghost" size="sm" onClick={resetSettings}>
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="high-contrast" className="flex items-center cursor-pointer">
                <Eye className="h-4 w-4 mr-2 text-primary" />
                High Contrast
              </Label>
              <Switch
                id="high-contrast"
                checked={settings.highContrast}
                onCheckedChange={(checked) => updateSetting('highContrast', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="large-text" className="flex items-center cursor-pointer">
                <Type className="h-4 w-4 mr-2 text-primary" />
                Large Text
              </Label>
              <Switch
                id="large-text"
                checked={settings.largeText}
                onCheckedChange={(checked) => updateSetting('largeText', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="reduced-motion" className="flex items-center cursor-pointer">
                <PanelLeftClose className="h-4 w-4 mr-2 text-primary" />
                Reduced Motion
              </Label>
              <Switch
                id="reduced-motion"
                checked={settings.reducedMotion}
                onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="text-spacing" className="flex items-center cursor-pointer">
                <Type className="h-4 w-4 mr-2 text-primary" />
                Increased Spacing
              </Label>
              <Switch
                id="text-spacing"
                checked={settings.textSpacing}
                onCheckedChange={(checked) => updateSetting('textSpacing', checked)}
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <Label htmlFor="font-size-slider" className="text-sm">Font Size</Label>
            <div className="flex items-center">
              <Minus className="h-4 w-4 mr-2 text-gray-400" />
              <Slider
                id="font-size-slider"
                value={[settings.fontSize]}
                min={12}
                max={24}
                step={1}
                onValueChange={(value) => updateSetting('fontSize', value[0])}
                className="flex-1"
              />
              <Plus className="h-4 w-4 ml-2 text-gray-400" />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Small</span>
              <span>{settings.fontSize}px</span>
              <span>Large</span>
            </div>
          </div>
          
          <div className="flex justify-between">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 mr-2"
              onClick={() => setIsPopoverOpen(false)}
            >
              Close
            </Button>
            <Button
              variant="default"
              size="sm"
              className="flex-1"
              onClick={saveSettings}
            >
              <Save className="h-4 w-4 mr-1" />
              Save Settings
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
  
  // Full accessibility control panel
  const FullAccessibilityControls = () => (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Accessibility Controls</CardTitle>
        <CardDescription>
          Customize your experience to make the site more accessible
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Tabs defaultValue="display">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="display">
              <Monitor className="h-4 w-4 mr-2" />
              Display
            </TabsTrigger>
            <TabsTrigger value="text">
              <Type className="h-4 w-4 mr-2" />
              Text
            </TabsTrigger>
            <TabsTrigger value="controls">
              <Keyboard className="h-4 w-4 mr-2" />
              Controls
            </TabsTrigger>
          </TabsList>
          
          {/* Display Tab */}
          <TabsContent value="display" className="space-y-4 pt-4">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Color Theme</h3>
              <RadioGroup 
                value={settings.colorTheme}
                onValueChange={(value) => updateSetting('colorTheme', value as AccessibilitySettings['colorTheme'])}
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="default" id="theme-default" />
                    <Label htmlFor="theme-default" className="flex items-center cursor-pointer">
                      <div className="w-4 h-4 bg-primary rounded-full mr-2"></div>
                      Default
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="high-contrast" id="theme-high-contrast" />
                    <Label htmlFor="theme-high-contrast" className="flex items-center cursor-pointer">
                      <div className="w-4 h-4 bg-black rounded-full mr-2"></div>
                      High Contrast
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dark-high-contrast" id="theme-dark-high-contrast" />
                    <Label htmlFor="theme-dark-high-contrast" className="flex items-center cursor-pointer">
                      <div className="w-4 h-4 bg-gray-800 rounded-full mr-2 border border-gray-400"></div>
                      Dark Contrast
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light-high-contrast" id="theme-light-high-contrast" />
                    <Label htmlFor="theme-light-high-contrast" className="flex items-center cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full mr-2 border border-gray-400"></div>
                      Light Contrast
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Display Preferences</h3>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="high-contrast-full" className="flex items-center cursor-pointer">
                    <Eye className="h-4 w-4 mr-2 text-primary" />
                    High Contrast
                  </Label>
                  <Switch
                    id="high-contrast-full"
                    checked={settings.highContrast}
                    onCheckedChange={(checked) => updateSetting('highContrast', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="reduced-motion-full" className="flex items-center cursor-pointer">
                    <PanelLeftClose className="h-4 w-4 mr-2 text-primary" />
                    Reduced Motion & Animations
                  </Label>
                  <Switch
                    id="reduced-motion-full"
                    checked={settings.reducedMotion}
                    onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="dark-mode" className="flex items-center cursor-pointer">
                  <Moon className="h-4 w-4 mr-2 text-primary" />
                  Dark Mode
                </Label>
                <Switch
                  id="dark-mode"
                  checked={settings.colorTheme.includes('dark')}
                  onCheckedChange={(checked) => updateSetting('colorTheme', checked ? 'dark-high-contrast' : 'default')}
                />
              </div>
            </div>
          </TabsContent>
          
          {/* Text Tab */}
          <TabsContent value="text" className="space-y-4 pt-4">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Text Size</h3>
              <div className="space-y-1">
                <div className="flex items-center">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => updateSetting('fontSize', Math.max(12, settings.fontSize - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Slider
                    value={[settings.fontSize]}
                    min={12}
                    max={24}
                    step={1}
                    onValueChange={(value) => updateSetting('fontSize', value[0])}
                    className="mx-4 flex-1"
                  />
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => updateSetting('fontSize', Math.min(24, settings.fontSize + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Small (12px)</span>
                  <span>Current: {settings.fontSize}px</span>
                  <span>Large (24px)</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Text Preferences</h3>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="large-text-full" className="flex items-center cursor-pointer">
                  <Type className="h-4 w-4 mr-2 text-primary" />
                  Large Text Everywhere
                </Label>
                <Switch
                  id="large-text-full"
                  checked={settings.largeText}
                  onCheckedChange={(checked) => updateSetting('largeText', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="text-spacing-full" className="flex items-center cursor-pointer">
                  <Type className="h-4 w-4 mr-2 text-primary" />
                  Increased Text Spacing
                </Label>
                <Switch
                  id="text-spacing-full"
                  checked={settings.textSpacing}
                  onCheckedChange={(checked) => updateSetting('textSpacing', checked)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Font Family</h3>
              <RadioGroup 
                value={settings.fontName}
                onValueChange={(value) => updateSetting('fontName', value)}
              >
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="system-ui" id="font-system" />
                    <Label htmlFor="font-system" className="cursor-pointer font-normal">System Default</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="'Open Sans', sans-serif" id="font-open-sans" />
                    <Label htmlFor="font-open-sans" className="cursor-pointer font-normal" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                      Open Sans
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="'Roboto Mono', monospace" id="font-roboto-mono" />
                    <Label htmlFor="font-roboto-mono" className="cursor-pointer font-normal" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      Roboto Mono
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="'Dyslexie', sans-serif" id="font-dyslexic" />
                    <Label htmlFor="font-dyslexic" className="cursor-pointer font-normal">
                      Dyslexie (Dyslexia-friendly)
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </TabsContent>
          
          {/* Controls Tab */}
          <TabsContent value="controls" className="space-y-4 pt-4">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Input & Control</h3>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="screen-reader" className="flex items-center cursor-pointer">
                    <Volume2 className="h-4 w-4 mr-2 text-primary" />
                    Screen Reader Optimization
                  </Label>
                  <Switch
                    id="screen-reader"
                    checked={settings.screenReader}
                    onCheckedChange={(checked) => updateSetting('screenReader', checked)}
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Cursor Size</h3>
              <RadioGroup 
                value={settings.cursorSize}
                onValueChange={(value) => updateSetting('cursorSize', value as AccessibilitySettings['cursorSize'])}
              >
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="default" id="cursor-default" />
                    <Label htmlFor="cursor-default" className="flex items-center cursor-pointer">
                      <MousePointer className="h-4 w-4 mr-1" />
                      Default
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="large" id="cursor-large" />
                    <Label htmlFor="cursor-large" className="flex items-center cursor-pointer">
                      <MousePointer className="h-5 w-5 mr-1" />
                      Large
                    </Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="extra-large" id="cursor-extra-large" />
                    <Label htmlFor="cursor-extra-large" className="flex items-center cursor-pointer">
                      <MousePointer className="h-6 w-6 mr-1" />
                      Extra Large
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>
            
            <div className="p-4 bg-primary/5 rounded-md border border-primary/20">
              <h3 className="text-sm font-medium mb-2 flex items-center">
                <Keyboard className="h-4 w-4 mr-2 text-primary" />
                Keyboard Navigation
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Press Tab to navigate between elements and Enter to activate buttons and links. 
                Use arrow keys to navigate inside components.
              </p>
              <Button variant="outline" size="sm">
                <Check className="h-4 w-4 mr-2" />
                Keyboard Navigation is Active
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t pt-4">
        <Button variant="outline" onClick={resetSettings}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset to Default
        </Button>
        
        <Button variant="default" onClick={saveSettings}>
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </CardFooter>
    </Card>
  );
  
  // Render the appropriate variant
  switch (variant) {
    case 'button':
      return <AccessibilityButton />;
    case 'popover':
      return <AccessibilityPopover />;
    case 'full':
      return <FullAccessibilityControls />;
    default:
      return <AccessibilityPopover />;
  }
}