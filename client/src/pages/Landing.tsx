import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import {
  Shield,
  Award,
  Truck,
  Headphones,
  Link2,
  Gift,
  TrendingUp,
  ArrowRight,
  Star,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const [, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Premium Navigation with Centered Logo */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-red-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-xs font-semibold hover:text-red-600 transition duration-300">HOME</a>
              <a href="#products" className="text-xs font-semibold hover:text-red-600 transition duration-300">PRODUCTS</a>
              <a href="#brands" className="text-xs font-semibold hover:text-red-600 transition duration-300">BRANDS</a>
            </div>

            {/* Centered Logo - SMALLER */}
            <div className="flex-1 flex justify-center">
              <img 
                src="/manus-storage/logo-1_2e613ecc.png" 
                alt="Gorilla Gear Nutrition" 
                className="h-10 w-auto drop-shadow-lg hover:drop-shadow-xl transition duration-300"
              />
            </div>

            {/* Right Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#ambassador" className="text-xs font-semibold hover:text-red-600 transition duration-300">AMBASSADOR</a>
              <a href="#why" className="text-xs font-semibold hover:text-red-600 transition duration-300">WHY US</a>
              <a href="#contact" className="text-xs font-semibold hover:text-red-600 transition duration-300">CONTACT</a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3 ml-6">
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' && (
                    <a href="/admin-dashboard" className="px-3 py-1 border border-red-600 rounded text-xs font-semibold hover:bg-red-600/10 transition duration-300">
                      ADMIN
                    </a>
                  )}
                  {user?.role === 'ambassador' && (
                    <a href="/ambassador-dashboard" className="px-3 py-1 border border-red-600 rounded text-xs font-semibold hover:bg-red-600/10 transition duration-300">
                      AMBASSADOR
                    </a>
                  )}
                  {user?.role === 'customer' && (
                    <a href="/dashboard" className="px-3 py-1 border border-red-600 rounded text-xs font-semibold hover:bg-red-600/10 transition duration-300">
                      DASHBOARD
                    </a>
                  )}
                </>
              ) : (
                <>
                  <a href={getLoginUrl()} className="px-3 py-1 border border-white/30 rounded text-xs font-semibold hover:border-white transition duration-300">
                    LOGIN
                  </a>
                  <a href="/register" className="px-3 py-1 bg-red-600 rounded text-xs font-semibold hover:bg-red-700 transition duration-300">
                    REGISTER
                  </a>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/10">
              <div className="flex flex-col gap-3 py-4">
                <a href="#home" className="text-xs font-semibold hover:text-red-600 transition">HOME</a>
                <a href="#products" className="text-xs font-semibold hover:text-red-600 transition">PRODUCTS</a>
                <a href="#brands" className="text-xs font-semibold hover:text-red-600 transition">BRANDS</a>
                <a href="#ambassador" className="text-xs font-semibold hover:text-red-600 transition">AMBASSADOR</a>
                <a href="#why" className="text-xs font-semibold hover:text-red-600 transition">WHY US</a>
                <a href="#contact" className="text-xs font-semibold hover:text-red-600 transition">CONTACT</a>
                <div className="flex gap-2 pt-3 border-t border-white/10">
                  {isAuthenticated ? (
                    <>
                      {user?.role === 'customer' && (
                        <a href="/dashboard" className="flex-1 px-2 py-1 border border-red-600 rounded text-xs font-semibold text-center hover:bg-red-600/10">
                          DASHBOARD
                        </a>
                      )}
                    </>
                  ) : (
                    <>
                      <a href={getLoginUrl()} className="flex-1 px-2 py-1 border border-white/30 rounded text-xs font-semibold text-center hover:border-white">
                        LOGIN
                      </a>
                      <a href="/register" className="flex-1 px-2 py-1 bg-red-600 rounded text-xs font-semibold text-center hover:bg-red-700">
                        REGISTER
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-red-600 font-bold text-xs tracking-widest uppercase">PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE</p>
                <h1 className="text-4xl md:text-5xl font-black leading-tight">
                  FUEL YOUR <span className="text-red-600">POTENTIAL</span>
                </h1>
                <h2 className="text-2xl md:text-3xl font-black text-red-600">BUILT TO PERFORM</h2>
              </div>
              <p className="text-base text-gray-300 leading-relaxed">
                High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/register" className="px-6 py-3 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition duration-300 text-center">
                  APPLY FOR MEMBERSHIP
                </a>
                <a href="#products" className="px-6 py-3 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600/10 transition duration-300 text-center">
                  BROWSE PRODUCTS
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-80 md:h-96">
              <img 
                src="/manus-storage/athlete-1_8f4b2c1a.jpg" 
                alt="Premium Athlete" 
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
            </div>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3 hover:border-red-600/50 transition duration-300">
              <Shield className="w-5 h-5 text-red-600 mb-2" />
              <p className="font-bold text-xs">EXCLUSIVE ACCESS</p>
              <p className="text-xs text-gray-400">For approved members only</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3 hover:border-red-600/50 transition duration-300">
              <Award className="w-5 h-5 text-red-600 mb-2" />
              <p className="font-bold text-xs">PREMIUM QUALITY</p>
              <p className="text-xs text-gray-400">Trusted global brands</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3 hover:border-red-600/50 transition duration-300">
              <Truck className="w-5 h-5 text-red-600 mb-2" />
              <p className="font-bold text-xs">FAST DELIVERY</p>
              <p className="text-xs text-gray-400">Nationwide shipping</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3 hover:border-red-600/50 transition duration-300">
              <Headphones className="w-5 h-5 text-red-600 mb-2" />
              <p className="font-bold text-xs">DEDICATED SUPPORT</p>
              <p className="text-xs text-gray-400">Expert assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Section */}
      <section id="brands" className="py-12 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-center mb-8">TRUSTED PREMIUM BRANDS</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center">
            <img src="/manus-storage/brand-1_ok.png" alt="ON" className="h-10 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-2_musashi.png" alt="Musashi" className="h-10 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-3_mk.png" alt="MK" className="h-10 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-4_dymatize.png" alt="Dymatize" className="h-10 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-5_cellucor.png" alt="Cellucor" className="h-10 opacity-70 hover:opacity-100 transition" />
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section id="products" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-3">SHOP TOP CATEGORIES</h2>
          <div className="w-12 h-1 bg-red-600 mx-auto mb-10" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { name: 'PROTEIN', image: '/manus-storage/product-protein.jpg', count: '24 Products' },
              { name: 'PRE-WORKOUT', image: '/manus-storage/product-preworkout.jpg', count: '18 Products' },
              { name: 'CREATINE', image: '/manus-storage/product-creatine.jpg', count: '12 Products' },
              { name: 'ACCESSORIES', image: '/manus-storage/product-accessories.jpg', count: '32 Products' },
              { name: 'WEIGHT GAINERS', image: '/manus-storage/product-gainer.jpg', count: '15 Products' },
            ].map((category, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative h-48 rounded-lg overflow-hidden mb-3 bg-gray-900">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition duration-300" />
                </div>
                <h3 className="font-black text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-gray-400 mb-2">{category.count}</p>
                <a href="#" className="text-red-600 font-bold text-xs hover:text-red-500 transition flex items-center gap-1">
                  View Products <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="/catalogue" className="px-6 py-3 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600 transition duration-300 inline-block">
              VIEW ALL PRODUCTS
            </a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-10">HOW IT WORKS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'APPLY', desc: 'Complete our membership application form' },
              { step: '02', title: 'VERIFY', desc: 'We verify your business details' },
              { step: '03', title: 'APPROVE', desc: 'Get instant access to wholesale pricing' },
              { step: '04', title: 'SHOP', desc: 'Browse and order from our catalogue' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-5 hover:border-red-600/50 transition duration-300 h-full">
                  <div className="text-3xl font-black text-red-600 mb-3">{item.step}</div>
                  <h3 className="font-black text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-red-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-10">WHY CHOOSE GORILLA GEAR NUTRITION?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
              { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from leading brands' },
              { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
              { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Expert team here to support your success' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-3">
                    <Icon className="w-10 h-10 text-red-600" />
                  </div>
                  <h3 className="font-black text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ambassador Program Section */}
      <section id="ambassador" className="py-16 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Image */}
            <div className="relative h-80 md:h-96">
              <img 
                src="/manus-storage/ambassador-1_athlete.jpg" 
                alt="Ambassador" 
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-red-600 font-bold text-xs tracking-widest uppercase">EARN • INSPIRE • GROW</p>
                <h2 className="text-3xl font-black">JOIN OUR AMBASSADOR PROGRAM</h2>
              </div>
              <p className="text-base text-gray-300 leading-relaxed">
                Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3">
                  <div className="text-2xl font-black text-red-600 mb-1">5%</div>
                  <p className="text-xs font-bold">COMMISSION</p>
                  <p className="text-xs text-gray-400">On every sale</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3">
                  <Link2 className="w-5 h-5 text-red-600 mb-1" />
                  <p className="text-xs font-bold">UNIQUE LINK</p>
                  <p className="text-xs text-gray-400">Share your code</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3">
                  <Gift className="w-5 h-5 text-red-600 mb-1" />
                  <p className="text-xs font-bold">FREE SHIPPING</p>
                  <p className="text-xs text-gray-400">For referrals</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-3">
                  <TrendingUp className="w-5 h-5 text-red-600 mb-1" />
                  <p className="text-xs font-bold">REAL-TIME TRACKING</p>
                  <p className="text-xs text-gray-400">Monitor earnings</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/register" className="px-6 py-3 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition duration-300 text-center">
                  APPLY NOW
                </a>
                <a href="#" className="px-6 py-3 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600/10 transition duration-300 text-center">
                  LEARN MORE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-10">WHAT OUR MEMBERS SAY</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'John Smith', role: 'Fitness Coach', text: 'Best wholesale supplier in the industry. Quality products and exceptional service.' },
              { name: 'Sarah Johnson', role: 'Gym Owner', text: 'The ambassador program has been a game-changer for our business. Highly recommended!' },
              { name: 'Mike Davis', role: 'Personal Trainer', text: 'Reliable, professional, and always going the extra mile for their customers.' },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-5 hover:border-red-600/50 transition duration-300">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-red-600 text-red-600" />
                  ))}
                </div>
                <p className="text-gray-300 mb-3 italic text-sm">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-600/20 to-red-600/5 border-y border-red-600/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-3">READY TO FUEL YOUR POTENTIAL?</h2>
          <p className="text-base text-gray-300 mb-6">Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.</p>
          <a href="/register" className="px-6 py-3 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition duration-300 inline-block">
            GET STARTED TODAY
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div>
              <img src="/manus-storage/logo-1_2e613ecc.png" alt="Gorilla Gear" className="h-8 w-auto mb-3" />
              <p className="text-xs text-gray-400">Premium performance nutrition for dedicated athletes and fitness enthusiasts.</p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3">QUICK LINKS</h4>
              <ul className="space-y-1 text-xs text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Products</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Brands</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3">SUPPORT</h4>
              <ul className="space-y-1 text-xs text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition">FAQs</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Returns</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-3">FOLLOW US</h4>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">f</a>
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">𝕏</a>
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">📷</a>
                <a href="#" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">▶</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-400">
            <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
