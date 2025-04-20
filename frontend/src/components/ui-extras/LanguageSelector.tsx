import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { Globe, Check, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  direction?: 'ltr' | 'rtl';
}

interface LanguageSelectorProps {
  currentLanguage?: string;
  onLanguageChange?: (languageCode: string) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dropdown' | 'drawer';
  className?: string;
}

export default function LanguageSelector({ 
  currentLanguage = 'en', 
  onLanguageChange,
  size = 'md',
  variant = 'dropdown',
  className 
}: LanguageSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // List of supported languages
  const languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇦🇪', direction: 'rtl' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
    { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
    { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
    { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
  ];
  
  // Handle language change
  const handleLanguageChange = (languageCode: string) => {
    onLanguageChange?.(languageCode);
    setIsDrawerOpen(false);
    
    toast({
      title: "Language changed",
      description: `Language has been changed to ${languages.find(lang => lang.code === languageCode)?.name}.`,
    });
  };
  
  // Get current language data
  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === currentLanguage) || languages[0];
  };
  
  // Filter languages by search query
  const filteredLanguages = languages.filter(lang => {
    const query = searchQuery.toLowerCase();
    return (
      lang.name.toLowerCase().includes(query) ||
      lang.nativeName.toLowerCase().includes(query) ||
      lang.code.toLowerCase().includes(query)
    );
  });
  
  // Mobile detection for choosing the appropriate variant
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768 && variant === 'dropdown') {
        // setVariant('drawer'); // Uncomment if you want to automatically switch to drawer on mobile
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => window.removeEventListener('resize', handleResize);
  }, [variant]);
  
  // Dropdown variant of the language selector
  const DropdownVariant = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'default'}
          className={className}
        >
          <span className="mr-1">{getCurrentLanguage().flag}</span>
          {size !== 'sm' && <span className="ml-1">{getCurrentLanguage().code.toUpperCase()}</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Select Language</DropdownMenuLabel>
        <div className="px-2 py-2">
          <Input
            placeholder="Search languages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-1 h-8"
          />
        </div>
        <DropdownMenuSeparator />
        <ScrollArea className="h-72">
          {filteredLanguages.map(language => (
            <DropdownMenuItem
              key={language.code}
              className={`cursor-pointer ${language.code === currentLanguage ? 'bg-primary/10' : ''}`}
              onClick={() => handleLanguageChange(language.code)}
            >
              <div className="flex items-center w-full">
                <span className="mr-2 text-base">{language.flag}</span>
                <span className="flex-1">
                  <span className="font-medium">{language.name}</span>
                  <span className="text-xs text-gray-500 block">
                    {language.nativeName}
                  </span>
                </span>
                {language.code === currentLanguage && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </div>
            </DropdownMenuItem>
          ))}
          
          {filteredLanguages.length === 0 && (
            <div className="py-2 px-2 text-center text-sm text-gray-500">
              No languages found for "{searchQuery}"
            </div>
          )}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
  
  // Drawer variant of the language selector (better for mobile)
  const DrawerVariant = () => (
    <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <DrawerTrigger asChild>
        <Button 
          variant="outline"
          size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'default'}
          className={className}
        >
          <span className="mr-1">{getCurrentLanguage().flag}</span>
          {size !== 'sm' && <span className="ml-1">{getCurrentLanguage().code.toUpperCase()}</span>}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Select Language</DrawerTitle>
          <DrawerDescription>
            Choose from available languages
          </DrawerDescription>
        </DrawerHeader>
        
        <div className="px-4 py-2">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search languages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
            {searchQuery && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-1 top-1 h-8 w-8"
                onClick={() => setSearchQuery('')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto pb-4">
            {filteredLanguages.map(language => (
              <div
                key={language.code}
                className={`flex items-center p-3 rounded-md cursor-pointer ${
                  language.code === currentLanguage 
                    ? 'bg-primary/10 border border-primary/30' 
                    : 'border hover:bg-gray-50'
                }`}
                onClick={() => handleLanguageChange(language.code)}
              >
                <span className="text-xl mr-3">{language.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{language.name}</div>
                  <div className="text-sm text-gray-500">
                    {language.nativeName}
                  </div>
                </div>
                {language.code === currentLanguage && (
                  <Badge className="bg-primary/20 text-primary">
                    <Check className="h-3 w-3 mr-1" />
                    Selected
                  </Badge>
                )}
              </div>
            ))}
            
            {filteredLanguages.length === 0 && (
              <div className="col-span-full py-4 text-center text-gray-500">
                No languages found for "{searchQuery}"
              </div>
            )}
          </div>
        </div>
        
        <DrawerFooter>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setSearchQuery('')}
              className="flex-1"
              disabled={!searchQuery}
            >
              Clear Search
            </Button>
            <DrawerClose asChild>
              <Button className="flex-1">Close</Button>
            </DrawerClose>
          </div>
          <p className="text-xs text-center text-gray-500">
            Content and features may vary by language
          </p>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
  
  return (
    <>
      {variant === 'dropdown' ? <DropdownVariant /> : <DrawerVariant />}
    </>
  );
}