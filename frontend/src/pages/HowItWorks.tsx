import React from 'react';
import { Shield, Map, Compass, Bell, Star, MessageSquare } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">How Preto.ai Works</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Your personal safety companion for stress-free solo travel. Here's how our platform helps you explore the world with confidence.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto mb-16">
        <div>
          <h2 className="text-2xl font-semibold mb-8 flex items-center">
            <span className="bg-primary/10 p-2 rounded-full mr-3">
              <Shield className="h-6 w-6 text-primary" />
            </span>
            Comprehensive Safety Analysis
          </h2>
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Data-Driven Safety Scores</h3>
              <p className="text-muted-foreground">
                We analyze multiple safety factors including crime statistics, walkability, 
                public transport reliability, and harassment reports to generate comprehensive 
                safety scores for each destination.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Neighborhood Breakdown</h3>
              <p className="text-muted-foreground">
                Explore detailed safety information for specific neighborhoods within 
                each destination, helping you make informed decisions about where to 
                stay and visit.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Sentiment Analysis</h3>
              <p className="text-muted-foreground">
                We analyze thousands of reviews and reports from fellow travelers 
                to identify common safety themes and concerns for each location.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-8 flex items-center">
            <span className="bg-primary/10 p-2 rounded-full mr-3">
              <Map className="h-6 w-6 text-primary" />
            </span>
            Personalized Recommendations
          </h2>
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Safe Accommodations</h3>
              <p className="text-muted-foreground">
                Discover accommodations that prioritize guest safety with features like 
                24/7 security, well-lit surroundings, and positive safety reviews from 
                solo travelers.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Vetted Activities</h3>
              <p className="text-muted-foreground">
                Explore activities and experiences that have been reviewed for safety 
                considerations, ensuring you can enjoy your travels with peace of mind.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-sm">
              <h3 className="font-medium mb-2">Community Verified</h3>
              <p className="text-muted-foreground">
                Benefit from the collective wisdom of our community of travelers who 
                continuously contribute reviews, updates, and safety tips.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl p-8 mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Our Core Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="bg-background rounded-full p-4 mb-4 shadow-sm">
              <Compass className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-medium mb-2">Location Search</h3>
            <p className="text-muted-foreground">
              Search for any destination worldwide and get instant safety insights.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-background rounded-full p-4 mb-4 shadow-sm">
              <Bell className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-medium mb-2">Safety Alerts</h3>
            <p className="text-muted-foreground">
              Stay informed about changing safety conditions at your destination.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-background rounded-full p-4 mb-4 shadow-sm">
              <Star className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-medium mb-2">Personalized Recommendations</h3>
            <p className="text-muted-foreground">
              Receive tailored suggestions based on your preferences and safety priorities.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 flex items-center justify-center">
          <span className="bg-primary/10 p-2 rounded-full mr-3">
            <MessageSquare className="h-6 w-6 text-primary" />
          </span>
          Community-Driven Approach
        </h2>
        <p className="text-center text-lg mb-8">
          Preto.ai grows stronger with every user contribution. Share your experiences, 
          report data inaccuracies, and help make travel safer for everyone.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a href="/feedback" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Share Feedback
          </a>
          <a href="/search/all" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Explore Destinations
          </a>
        </div>
      </div>
    </div>
  );
}