import React from 'react';
import { Users, Heart, GraduationCap, Globe, Shield, Clock } from 'lucide-react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">About Preto.ai</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          A safety companion designed specifically for solo female adventure travelers, 
          providing location-based safety insights and recommendations.
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#8a2be2]/20 to-[#20B2AA]/20 rounded-xl p-8 mb-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Our Mission</h2>
        <p className="text-lg mb-6">
          Preto.ai was created with a simple yet powerful mission: to empower travelers with the 
          knowledge they need to explore the world safely and confidently.
        </p>
        <p className="text-lg">
          We believe that safety concerns shouldn't limit adventure. Instead, access to reliable, 
          up-to-date safety information can open up more possibilities for everyone to experience 
          the joy of discovering new places and cultures.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-16">
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <span className="bg-primary/10 p-2 rounded-full mr-3">
              <Users className="h-6 w-6 text-primary" />
            </span>
            Who We Are
          </h2>
          <p className="text-lg mb-4">
            We are a team of passionate travelers, technologists, and safety advocates who recognize 
            the unique challenges faced by solo travelers, particularly women.
          </p>
          <p className="text-lg mb-4">
            Our diverse team combines expertise in travel safety, data analysis, and user experience 
            design to create a platform that addresses real needs with practical solutions.
          </p>
          <p className="text-lg">
            We continuously collaborate with travel safety experts, tourism boards, and most importantly, 
            our community of users to ensure our information remains relevant and helpful.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <span className="bg-primary/10 p-2 rounded-full mr-3">
              <Heart className="h-6 w-6 text-primary" />
            </span>
            Our Values
          </h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Safety First</h3>
                <p className="text-muted-foreground">
                  We prioritize providing accurate, actionable safety information that helps users make informed decisions.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Inclusivity</h3>
                <p className="text-muted-foreground">
                  We strive to make travel safer and more accessible for everyone, regardless of background or experience.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Education</h3>
                <p className="text-muted-foreground">
                  We believe in empowering users through knowledge, not fear.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="mr-3 mt-1">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Continuous Improvement</h3>
                <p className="text-muted-foreground">
                  We constantly update our data and features based on user feedback and changing safety conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-8 max-w-4xl mx-auto shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-center">Our Approach to Safety Data</h2>
        <div className="space-y-6">
          <p className="text-lg">
            At Preto.ai, we take a comprehensive approach to gathering and presenting safety information:
          </p>
          
          <div className="space-y-3">
            <h3 className="font-medium">Multiple Data Sources</h3>
            <p className="text-muted-foreground">
              We combine official statistics, reports from trusted travel safety organizations, and verified 
              user experiences to create a well-rounded view of safety conditions.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium">Context-Aware Analysis</h3>
            <p className="text-muted-foreground">
              We understand that safety is nuanced and can vary by neighborhood, time of day, and individual 
              circumstances. Our platform aims to provide context, not just ratings.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium">Community Verification</h3>
            <p className="text-muted-foreground">
              Our user community helps keep information current by reporting inaccuracies and sharing recent experiences.
            </p>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-medium">Regular Updates</h3>
            <p className="text-muted-foreground">
              Safety conditions can change. We regularly update our information to reflect current realities.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-16">
        <h2 className="text-2xl font-semibold mb-4">Join Our Journey</h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          We're constantly evolving and improving. We invite you to join us in our mission 
          to make travel safer for everyone by sharing your experiences and feedback.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="/feedback" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Share Your Feedback
          </a>
          <a href="/search/all" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            Explore Destinations
          </a>
        </div>
      </div>
    </div>
  );
}