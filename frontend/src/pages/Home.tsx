import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, MapPin, Users, Globe, Play, Star, CheckCircle, Clock, Heart } from 'lucide-react';
import { WaitlistModal } from '@/components/WaitlistModal';

const Home: React.FC = () => {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  const openWaitlist = () => {
    console.log('Opening waitlist modal');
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
      <WaitlistModal isOpen={isWaitlistOpen} onClose={closeWaitlist} />
      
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
              onClick={openWaitlist}
            >
              Join Beta
            </Button>
          </div>
        </nav>
      </header>

      {/* Add padding to account for fixed header */}
      <div className="pt-[72px]">
        {/* Hero Section with Video */}
        <section className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm mb-4 inline-block">Coming Soon - Join the Waitlist</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                AI-Powered Safety for Solo Female Travelers
              </h1>
              <p className="text-xl mb-6">
                Never feel alone or unsafe while traveling. Get real-time safety alerts, verified safe routes, and 24/7 AI monitoring - all in one app.
              </p>
              <p className="text-lg mb-8 bg-white/10 p-4 rounded-lg inline-block">
                🚀 Early Access: First 1000 users get 6 months free + priority features
              </p>
              
              {/* Video Section */}
              <div className="relative aspect-video bg-black/20 rounded-xl mb-8 cursor-pointer group">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-[#8a2be2] ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded text-sm">
                  See how SafeTravel works in 2 minutes
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-[#8a2be2] hover:bg-gray-100"
                  onClick={openWaitlist}
                >
                  Join Waitlist Now <ArrowRight className="ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            {/* <div className="text-center mb-8">
              <p className="text-gray-600">Featured In</p>
            </div>
            <div className="flex justify-center gap-12 flex-wrap opacity-50">
              <div className="text-xl font-serif">TechCrunch</div>
              <div className="text-xl font-sans">Forbes</div>
              <div className="text-xl font-serif">Travel + Leisure</div>
              <div className="text-xl">Lonely Planet</div>
            </div> */}
            <div className="mt-12 flex justify-center gap-8 flex-wrap">
              <div className="flex items-center gap-2">
                <Clock className="text-[#8a2be2]" />
                <span className="font-semibold">Beta Launch</span>
                <span className="text-gray-600">July 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-[#8a2be2]" />
                <span className="font-semibold">500+</span>
                <span className="text-gray-600">Waitlist Signups</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="text-[#8a2be2]" />
                <span className="font-semibold">25+</span>
                <span className="text-gray-600">Launch Cities</span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-20 scroll-mt-[72px]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-6">Why Solo Travelers Choose SafeTravel</h2>
            <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              We're building the safety companion we wished we had during our own solo travels.
            </p>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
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
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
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
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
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
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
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

        {/* Early Access CTA */}
        <section id="early-access" className="py-20 bg-[#8a2be2] text-white scroll-mt-[72px]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="bg-white/20 px-4 py-1 rounded-full text-sm mb-4 inline-block">Limited Time Offer</span>
              <h2 className="text-4xl font-bold mb-4">Join Our Exclusive Beta Launch</h2>
              <p className="text-xl mb-6">Be one of the first 1000 users to experience the future of safe solo travel.</p>
              <div className="bg-white/10 p-6 rounded-xl mb-8">
                <h3 className="font-semibold text-xl mb-4">Early Access Benefits:</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>6 Months Free</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Priority Features</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-white text-[#8a2be2] hover:bg-gray-100"
                onClick={openWaitlist}
              >
                Secure Your Spot Now <ArrowRight className="ml-2" />
              </Button>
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
