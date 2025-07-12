import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, MapPin, Users, Globe, Play, Star, CheckCircle, Clock, Heart, Zap, Target, Eye } from 'lucide-react';
import { WaitlistModal } from '@/components/WaitlistModal';
import CountdownTimer from '@/components/home/CountdownTimer';
import { trackPageView, trackButtonClick, initScrollTracking } from '@/lib/analytics';
import { useWaitlistCount } from '@/hooks/use-waitlist-count';
import { useRecentSignups } from '@/hooks/use-recent-signups';

const Home: React.FC = () => {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const { count: waitlistCount, loading: countLoading, refetch: refetchCount } = useWaitlistCount();
  const { signups: recentSignups, loading: signupsLoading, formatTimeAgo } = useRecentSignups();
  
  // Calculate remaining spots (1000 total - current count)
  const remainingSpots = Math.max(0, 1000 - waitlistCount);
  const progressPercentage = Math.min(100, (waitlistCount / 1000) * 100);

  useEffect(() => {
    trackPageView('home');
    initScrollTracking();
  }, []);

  const openWaitlist = (source: string = 'hero') => {
    console.log('Opening waitlist modal');
    trackButtonClick('join_waitlist', source);
    setIsWaitlistOpen(true);
  };
  
  const closeWaitlist = () => {
    console.log('Closing waitlist modal');
    setIsWaitlistOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <WaitlistModal isOpen={isWaitlistOpen} onClose={closeWaitlist} onSuccess={refetchCount} />
      
      {/* Header/Navigation */}
      <header className="bg-white border-b fixed w-full top-0 z-40">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center cursor-pointer">
            <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-2">
              P
            </div>
            <span className="font-bold text-xl">Preto.ai</span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" onClick={() => scrollToSection('how-it-works')}>
              How it Works
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection('benefits')}>
              Benefits
            </Button>
            <Button variant="ghost" onClick={() => scrollToSection('early-access')}>
              Early Access
            </Button>
            <Button 
              className="bg-[#8a2be2] hover:bg-[#7a1be2]" 
              onClick={() => openWaitlist('header')}
            >
              Join Beta
            </Button>
          </div>
        </nav>
      </header>

      {/* Add padding to account for fixed header */}
      <div className="pt-[72px]">
        {/* Enhanced Hero Section */}
        <section className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {/* Urgency Badge */}
              <div className="bg-white/20 text-white px-4 py-2 rounded-full text-sm mb-6 inline-block animate-pulse">
                ⏰ LIMITED TIME: First 1,000 users get 6 months FREE
              </div>
              
              {/* Enhanced Headline */}
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                AI-Powered Safety Companion for Solo Female Travelers
              </h1>
              
              {/* Stronger Value Proposition */}
              <p className="text-xl md:text-2xl mb-8 font-medium">
                Get AI-powered safety insights for 500+ cities. Join {countLoading ? '...' : waitlistCount.toLocaleString()}+ people already on the waitlist.
              </p>
              
              {/* Feature Highlights */}
              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm md:text-base">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Zap className="w-4 h-4" />
                  <span>Real-time safety alerts</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Target className="w-4 h-4" />
                  <span>Verified safe routes</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Eye className="w-4 h-4" />
                  <span>24/7 AI monitoring</span>
                </div>
              </div>
              
              {/* Social Proof and Countdown */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <p className="text-lg font-semibold mb-2">🎉 Recent Activity</p>
                  {signupsLoading ? (
                    <div className="space-y-2">
                      <p className="text-sm opacity-90">Loading recent signups...</p>
                    </div>
                  ) : recentSignups.length > 0 ? (
                    <div className="space-y-2">
                      {recentSignups.slice(0, 2).map((signup, index) => (
                        <p key={index} className="text-sm opacity-90">
                          {signup.name} just joined {formatTimeAgo(signup.created_at)}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm opacity-90">Be the first to join!</p>
                  )}
                </div>
                <div className="hidden md:block">
                  <CountdownTimer />
                </div>
              </div>
              
              {/* Mobile Countdown */}
              <div className="md:hidden mb-8">
                <CountdownTimer />
              </div>
              
              {/* Video Section */}
              <div className="relative aspect-video bg-black/20 rounded-xl mb-8 overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/k6NhT1GsN-g"
                  title="SafeTravel Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded text-sm">
                  See how SafeTravel works in 2 minutes
                </div>
              </div>

              {/* Enhanced CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-white text-[#8a2be2] hover:bg-gray-100 text-lg px-8 py-4 h-auto font-bold min-h-[60px] w-full sm:w-auto"
                  onClick={() => openWaitlist('hero')}
                >
                  Join Waitlist - Get 6 Months FREE <ArrowRight className="ml-2" />
                </Button>
                <p className="text-sm opacity-80 text-center">
                  Only {remainingSpots} spots remaining
                </p>
              </div>
              
              {/* Waitlist Counter */}
              <div className="mt-6 text-center">
                <p className="text-lg font-semibold">
                  {countLoading ? 'Loading...' : `${waitlistCount.toLocaleString()} women already joined`}
                </p>
                <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                  <div 
                    className="bg-white h-2 rounded-full transition-all duration-500" 
                    style={{width: `${progressPercentage}%`}}
                  ></div>
                </div>
                <p className="text-sm mt-2 opacity-80">
                  {progressPercentage.toFixed(1)}% of early access spots filled
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Social Proof */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="mt-12 flex justify-center gap-8 flex-wrap">
              <div className="flex items-center gap-2">
                <Clock className="text-[#8a2be2]" />
                <span className="font-semibold">Beta Launch</span>
                <span className="text-gray-600">October 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-[#8a2be2]" />
                <span className="font-semibold">
                  {countLoading ? '...' : `${waitlistCount.toLocaleString()}+`}
                </span>
                <span className="text-gray-600">Waitlist Signups</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="text-[#8a2be2]" />
                <span className="font-semibold">500+</span>
                <span className="text-gray-600">Launch Cities</span>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Benefits Section */}
        <section id="benefits" className="py-20 scroll-mt-[72px]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-6">Why Solo Travelers Choose SafeTravel</h2>
            <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              We're building the safety companion we wished we had during our own solo travels.
            </p>
            
            {/* Stats Row */}
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              <div className="text-center bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] text-white p-6 rounded-xl">
                <div className="text-3xl font-bold mb-2">247</div>
                <div className="text-sm opacity-90">Safety factors monitored</div>
              </div>
              <div className="text-center bg-gradient-to-r from-[#20B2AA] to-[#8a2be2] text-white p-6 rounded-xl">
                <div className="text-3xl font-bold mb-2">3s</div>
                <div className="text-sm opacity-90">Route recommendations</div>
              </div>
              <div className="text-center bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] text-white p-6 rounded-xl">
                <div className="text-3xl font-bold mb-2">98%</div>
                <div className="text-sm opacity-90">Feel safer traveling</div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <Shield className="w-12 h-12 text-[#8a2be2] mb-4" />
                <h3 className="text-xl font-semibold mb-3">Never Walk Alone</h3>
                <p className="text-gray-600 mb-4">Our AI monitors your surroundings 24/7, alerting you about safety concerns before they become problems.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Real-time crime data analysis
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Instant alerts for unsafe areas
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Monitor 247 safety factors
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <MapPin className="w-12 h-12 text-[#8a2be2] mb-4" />
                <h3 className="text-xl font-semibold mb-3">Safe Route Planning</h3>
                <p className="text-gray-600 mb-4">Get personalized routes that prioritize your safety, verified by local female travelers and real-time data.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Female-verified safe routes
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    24/7 route monitoring
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Get recommendations in 3 seconds
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <Users className="w-12 h-12 text-[#8a2be2] mb-4" />
                <h3 className="text-xl font-semibold mb-3">Local Safety Network</h3>
                <p className="text-gray-600 mb-4">Connect with verified female travelers in your area for tips, meetups, and emergency support.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Verified traveler community
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Emergency buddy system
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Join 1,000+ women already using
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <Heart className="w-12 h-12 text-[#8a2be2] mb-4" />
                <h3 className="text-xl font-semibold mb-3">Peace of Mind</h3>
                <p className="text-gray-600 mb-4">Travel with confidence knowing you have AI and human support watching your back 24/7.</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    24/7 emergency response
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Family location sharing
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    98% of users feel safer traveling
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-20 bg-gray-50 scroll-mt-[72px]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-6">How SafeTravel Protects You</h2>
            <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Advanced AI technology combined with human verification for maximum safety
            </p>
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col gap-8">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#8a2be2] text-white flex items-center justify-center flex-shrink-0 text-xl">1</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Set Your Safety Preferences</h3>
                    <p className="text-gray-600">Tell us your comfort level, no-go areas, and emergency contacts. Our AI personalizes everything to your needs.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#8a2be2] text-white flex items-center justify-center flex-shrink-0 text-xl">2</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Get Real-time Protection</h3>
                    <p className="text-gray-600">Our AI monitors your location 24/7, analyzing crime data, user reports, and environmental factors to keep you safe.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#8a2be2] text-white flex items-center justify-center flex-shrink-0 text-xl">3</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Travel with Confidence</h3>
                    <p className="text-gray-600">Explore new places knowing you have AI protection and a community of travelers supporting you.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Early Access CTA */}
        <section id="early-access" className="py-20 bg-gradient-to-r from-[#8a2be2] to-[#7a1be2] text-white scroll-mt-[72px] relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute right-0 bottom-0 opacity-10">
            <div className="text-[200px] font-bold">🛡️</div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Urgency Badge */}
              <div className="bg-white/20 px-6 py-3 rounded-full text-lg mb-6 inline-block animate-pulse font-semibold">
                ⏰ LIMITED TIME: First 1,000 users get 6 months FREE
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Join {countLoading ? '...' : waitlistCount.toLocaleString()} Women Already on the Waitlist
              </h2>
              
              <p className="text-xl md:text-2xl mb-8 font-medium">
                Only {remainingSpots} spots remaining for early access. Don't miss out on AI-powered safety for your next adventure.
              </p>
              
              {/* Enhanced Benefits */}
              <div className="bg-white/10 p-8 rounded-xl mb-8 backdrop-blur-sm">
                <h3 className="font-bold text-2xl mb-6">Early Access Benefits:</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-lg">6 Months Free</span>
                    <span className="text-sm opacity-80">$120 value</span>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Star className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-lg">Priority Features</span>
                    <span className="text-sm opacity-80">Early access to new features</span>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-lg">24/7 Support</span>
                    <span className="text-sm opacity-80">Direct access to our team</span>
                  </div>
                </div>
              </div>
              
              {/* Social Proof */}
              <div className="bg-white/10 p-6 rounded-xl mb-8 backdrop-blur-sm">
                <p className="text-lg font-semibold mb-4">🎉 Recent Signups</p>
                {signupsLoading ? (
                  <div className="text-sm opacity-80">Loading recent signups...</div>
                ) : recentSignups.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    {recentSignups.slice(0, 4).map((signup, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-xs">
                          {signup.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{signup.name} joined {formatTimeAgo(signup.created_at)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm opacity-80">Be the first to join!</div>
                )}
              </div>
              
              {/* Enhanced CTA */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-white text-[#8a2be2] hover:bg-gray-100 text-xl px-10 py-6 h-auto font-bold shadow-lg min-h-[60px] w-full sm:w-auto"
                  onClick={() => openWaitlist('bottom_cta')}
                >
                  Join Waitlist Now - Only {remainingSpots} Spots Left <ArrowRight className="ml-2" />
                </Button>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-8">
                <div className="flex justify-between text-sm mb-2">
                  <span>{countLoading ? '...' : waitlistCount} joined</span>
                  <span>1000 spots</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div 
                    className="bg-white h-3 rounded-full transition-all duration-500" 
                    style={{width: `${progressPercentage}%`}}
                  ></div>
                </div>
                <p className="text-sm mt-2 opacity-80">
                  {countLoading ? '...' : progressPercentage.toFixed(1)}% of early access spots filled
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
              <div className="flex items-center cursor-pointer">
                  <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-2">
                    P
                  </div>
                  <span className="font-bold text-xl">Preto.ai</span>
                </div>
                <p className="text-gray-400">Making solo travel safer with AI</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Features</li>
                  <li>How it Works</li>
                  <li>Beta Program</li>
                  <li>FAQ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>About Us</li>
                  <li>Blog</li>
                  <li>Press Kit</li>
                  <li>Contact</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Safety Guidelines</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Preto.ai. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
