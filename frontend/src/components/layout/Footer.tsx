import React from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { 
  Mail, 
  Instagram, 
  Twitter, 
  Facebook,
  Shield,
  User,
  BookMarked,
  MessageSquare,
} from 'lucide-react';

const Footer: React.FC = () => {
  const { user } = useAuth();
  const isAuthenticated = !!user;
  
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="col-span-1">
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <div className="bg-gradient-to-r from-[#8a2be2] to-[#20B2AA] w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg mr-2">
                  P
                </div>
                <span className="font-bold text-xl">Preto.ai</span>
              </div>
            </Link>
            <p className="mt-4 text-gray-400">
              Your AI-powered safety companion for solo travelers, providing location-based safety insights and recommendations.
            </p>
            <div className="flex mt-6 space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="mailto:info@preto.ai" className="text-gray-400 hover:text-white">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/search/all">
                  <span className="text-gray-400 hover:text-white cursor-pointer">All Destinations</span>
                </Link>
              </li>
              <li>
                <Link href="/search/europe">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Europe</span>
                </Link>
              </li>
              <li>
                <Link href="/search/asia">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Asia</span>
                </Link>
              </li>
              <li>
                <Link href="/search/americas">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Americas</span>
                </Link>
              </li>
              <li>
                <Link href="/search/africa">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Africa</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">{isAuthenticated ? 'Your Account' : 'About'}</h3>
            <ul className="space-y-2">
              {isAuthenticated ? (
                <>
                  <li>
                    <Link href="/dashboard">
                      <div className="flex items-center text-gray-400 hover:text-white cursor-pointer">
                        <Shield className="h-4 w-4 mr-2" />
                        <span>Dashboard</span>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile">
                      <div className="flex items-center text-gray-400 hover:text-white cursor-pointer">
                        <User className="h-4 w-4 mr-2" />
                        <span>Your Profile</span>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link href="/saved">
                      <div className="flex items-center text-gray-400 hover:text-white cursor-pointer">
                        <BookMarked className="h-4 w-4 mr-2" />
                        <span>Saved Items</span>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link href="/feedback">
                      <div className="flex items-center text-gray-400 hover:text-white cursor-pointer">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        <span>Give Feedback</span>
                      </div>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/about">
                      <span className="text-gray-400 hover:text-white cursor-pointer">Our Mission</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/how-it-works">
                      <span className="text-gray-400 hover:text-white cursor-pointer">How It Works</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/safety-methodology">
                      <span className="text-gray-400 hover:text-white cursor-pointer">Safety Methodology</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/team">
                      <span className="text-gray-400 hover:text-white cursor-pointer">Team</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs">
                      <span className="text-gray-400 hover:text-white cursor-pointer">FAQs</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Travel Safety Blog</span>
                </Link>
              </li>
              <li>
                <Link href="/community">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Community Forum</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Contact Us</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <span className="text-gray-400 hover:text-white cursor-pointer">Terms of Service</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <p className="text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} Preto.ai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;