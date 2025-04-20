import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FeedbackForm } from '@/components/feedback/FeedbackForm';
import { DataReportForm } from '@/components/feedback/DataReportForm';
import { SurveyForm } from '@/components/feedback/SurveyForm';
import { BugReportForm } from '@/components/feedback/BugReportForm';
import { BadgeInfo, Bug, Database, MessageSquareText, BarChart } from 'lucide-react';

export default function FeedbackPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Help Us Improve</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Your feedback and insights help us create a safer travel companion for everyone.
          Whether you've encountered a bug, have an idea for a feature, or noticed inaccurate
          safety information, we'd love to hear from you.
        </p>
      </div>

      <Tabs defaultValue="feedback" className="max-w-3xl mx-auto">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
          <TabsTrigger value="feedback" className="flex items-center gap-1">
            <MessageSquareText className="h-4 w-4" />
            <span className="hidden md:inline">Share Feedback</span>
            <span className="inline md:hidden">Feedback</span>
          </TabsTrigger>
          <TabsTrigger value="report" className="flex items-center gap-1">
            <Database className="h-4 w-4" />
            <span className="hidden md:inline">Report Data Issue</span>
            <span className="inline md:hidden">Data</span>
          </TabsTrigger>
          <TabsTrigger value="bug" className="flex items-center gap-1">
            <Bug className="h-4 w-4" />
            <span className="hidden md:inline">Report a Bug</span>
            <span className="inline md:hidden">Bug</span>
          </TabsTrigger>
          <TabsTrigger value="survey" className="flex items-center gap-1">
            <BarChart className="h-4 w-4" />
            <span className="hidden md:inline">Take Our Survey</span>
            <span className="inline md:hidden">Survey</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="feedback">
          <FeedbackForm />
        </TabsContent>
        
        <TabsContent value="report">
          <DataReportForm />
        </TabsContent>
        
        <TabsContent value="bug">
          <BugReportForm />
        </TabsContent>
        
        <TabsContent value="survey">
          <SurveyForm />
        </TabsContent>
      </Tabs>

      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <BadgeInfo className="h-5 w-5 text-primary" />
          Why Your Input Matters
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-card rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-medium mb-2">Accurate Safety Data</h3>
            <p className="text-muted-foreground">
              Your reports help ensure our safety information remains accurate and up-to-date,
              helping fellow travelers make informed decisions.
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-medium mb-2">Better User Experience</h3>
            <p className="text-muted-foreground">
              Your feedback helps us identify and fix issues, making the app more user-friendly
              and helpful for everyone.
            </p>
          </div>
          <div className="bg-card rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-medium mb-2">New Features</h3>
            <p className="text-muted-foreground">
              Your suggestions inspire new features and improvements that address real needs of
              solo travelers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}