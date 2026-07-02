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
  Users,
  CheckCircle,
  ArrowRight,
  Zap,
  Target,
  Flame,
  Star,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const [, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Premium Navigation with Centered Logo */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-red-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-semibold hover:text-red-600 transition duration-300">HOME</a>
              <a href="#products" className="text-sm font-semibold hover:text-red-600 transition duration-300">PRODUCTS</a>
              <a href="#brands" className="text-sm font-semibold hover:text-red-600 transition duration-300">BRANDS</a>
            </div>

            {/* Centered Logo */}
            <div className="flex-1 flex justify-center">
              <img 
                src="/manus-storage/logo-1_2e613ecc.png" 
                alt="Gorilla Gear Nutrition" 
                className="h-16 w-auto drop-shadow-lg hover:drop-shadow-xl transition duration-300"
              />
            </div>

            {/* Right Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#ambassador" className="text-sm font-semibold hover:text-red-600 transition duration-300">AMBASSADOR</a>
              <a href="#why" className="text-sm font-semibold hover:text-red-600 transition duration-300">WHY US</a>
              <a href="#contact" className="text-sm font-semibold hover:text-red-600 transition duration-300">CONTACT</a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4 ml-8">
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' && (
                    <a href="/admin-dashboard" className="px-4 py-2 border border-red-600 rounded text-sm font-semibold hover:bg-red-600/10 transition duration-300">
                      ADMIN
                    </a>
                  )}
                  {user?.role === 'ambassador' && (
                    <a href="/ambassador-dashboard" className="px-4 py-2 border border-red-600 rounded text-sm font-semibold hover:bg-red-600/10 transition duration-300">
                      AMBASSADOR
                    </a>
                  )}
                  {user?.role === 'customer' && (
                    <a href="/dashboard" className="px-4 py-2 border border-red-600 rounded text-sm font-semibold hover:bg-red-600/10 transition duration-300">
                      DASHBOARD
                    </a>
                  )}
                </>
              ) : (
                <>
                  <a href={getLoginUrl()} className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition duration-300">
                    LOGIN
                  </a>
                  <a href="/register" className="px-4 py-2 bg-red-600 rounded text-sm font-semibold hover:bg-red-700 transition duration-300">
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
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/10">
              <div className="flex flex-col gap-4 py-4">
                <a href="#home" className="text-sm font-semibold hover:text-red-600 transition">HOME</a>
                <a href="#products" className="text-sm font-semibold hover:text-red-600 transition">PRODUCTS</a>
                <a href="#brands" className="text-sm font-semibold hover:text-red-600 transition">BRANDS</a>
                <a href="#ambassador" className="text-sm font-semibold hover:text-red-600 transition">AMBASSADOR</a>
                <a href="#why" className="text-sm font-semibold hover:text-red-600 transition">WHY US</a>
                <a href="#contact" className="text-sm font-semibold hover:text-red-600 transition">CONTACT</a>
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  {isAuthenticated ? (
                    <>
                      {user?.role === 'customer' && (
                        <a href="/dashboard" className="flex-1 px-3 py-2 border border-red-600 rounded text-sm font-semibold text-center hover:bg-red-600/10">
                          DASHBOARD
                        </a>
                      )}
                    </>
                  ) : (
                    <>
                      <a href={getLoginUrl()} className="flex-1 px-3 py-2 border border-white/30 rounded text-sm font-semibold text-center hover:border-white">
                        LOGIN
                      </a>
                      <a href="/register" className="flex-1 px-3 py-2 bg-red-600 rounded text-sm font-semibold text-center hover:bg-red-700">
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
      <section id="home" className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fadeInUp">
              <div className="space-y-4">
                <p className="text-red-600 font-bold text-sm tracking-widest uppercase">PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE</p>
                <h1 className="text-5xl md:text-6xl font-black leading-tight">
                  FUEL YOUR <span className="text-red-600">POTENTIAL</span>
                </h1>
                <h2 className="text-3xl md:text-4xl font-black text-red-600">BUILT TO PERFORM</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/register" className="px-8 py-4 bg-red-600 rounded font-bold text-white hover:bg-red-700 transition duration-300 text-center">
                  APPLY FOR MEMBERSHIP
                </a>
                <a href="#products" className="px-8 py-4 border-2 border-red-600 rounded font-bold text-white hover:bg-red-600/10 transition duration-300 text-center">
                  BROWSE PRODUCTS
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 md:h-full animate-fadeInScale">
              <img 
                src="/manus-storage/athlete-1_8f4b2c1a.jpg" 
                alt="Premium Athlete" 
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
            </div>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4 hover:border-red-600/50 transition duration-300">
              <Shield className="w-6 h-6 text-red-600 mb-2" />
              <p className="font-bold text-sm">EXCLUSIVE ACCESS</p>
              <p className="text-xs text-gray-400">For approved members only</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4 hover:border-red-600/50 transition duration-300">
              <Award className="w-6 h-6 text-red-600 mb-2" />
              <p className="font-bold text-sm">PREMIUM QUALITY</p>
              <p className="text-xs text-gray-400">Trusted global brands</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4 hover:border-red-600/50 transition duration-300">
              <Truck className="w-6 h-6 text-red-600 mb-2" />
              <p className="font-bold text-sm">FAST DELIVERY</p>
              <p className="text-xs text-gray-400">Nationwide shipping</p>
            </div>
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4 hover:border-red-600/50 transition duration-300">
              <Headphones className="w-6 h-6 text-red-600 mb-2" />
              <p className="font-bold text-sm">DEDICATED SUPPORT</p>
              <p className="text-xs text-gray-400">Expert assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Section */}
      <section id="brands" className="py-16 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-12">TRUSTED PREMIUM BRANDS</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            <img src="/manus-storage/brand-1_ok.png" alt="ON" className="h-12 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-2_musashi.png" alt="Musashi" className="h-12 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-3_mk.png" alt="MK" className="h-12 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-4_dymatize.png" alt="Dymatize" className="h-12 opacity-70 hover:opacity-100 transition" />
            <img src="/manus-storage/brand-5_cellucor.png" alt="Cellucor" className="h-12 opacity-70 hover:opacity-100 transition" />
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-4">SHOP TOP CATEGORIES</h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mb-12" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { name: 'PROTEIN', image: '/manus-storage/product-protein.jpg', count: '24 Products' },
              { name: 'PRE-WORKOUT', image: '/manus-storage/product-preworkout.jpg', count: '18 Products' },
              { name: 'CREATINE', image: '/manus-storage/product-creatine.jpg', count: '12 Products' },
              { name: 'ACCESSORIES', image: '/manus-storage/product-accessories.jpg', count: '32 Products' },
              { name: 'WEIGHT GAINERS', image: '/manus-storage/product-gainer.jpg', count: '15 Products' },
            ].map((category, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative h-64 rounded-lg overflow-hidden mb-4 bg-gray-900">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition duration-300" />
                </div>
                <h3 className="font-black text-lg mb-1">{category.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{category.count}</p>
                <a href="#" className="text-red-600 font-bold text-sm hover:text-red-500 transition flex items-center gap-2">
                  View Products <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/catalogue" className="px-8 py-4 border-2 border-red-600 rounded font-bold text-white hover:bg-red-600 transition duration-300 inline-block">
              VIEW ALL PRODUCTS
            </a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-12">HOW IT WORKS</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'APPLY', desc: 'Complete our membership application form' },
              { step: '02', title: 'VERIFY', desc: 'We verify your business details' },
              { step: '03', title: 'APPROVE', desc: 'Get instant access to wholesale pricing' },
              { step: '04', title: 'SHOP', desc: 'Browse and order from our catalogue' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-6 hover:border-red-600/50 transition duration-300 h-full">
                  <div className="text-4xl font-black text-red-600 mb-4">{item.step}</div>
                  <h3 className="font-black text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-red-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-12">WHY CHOOSE GORILLA GEAR NUTRITION?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
              { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from leading brands' },
              { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
              { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Expert team here to support your success' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className="w-12 h-12 text-red-600" />
                  </div>
                  <h3 className="font-black text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ambassador Program Section */}
      <section id="ambassador" className="py-20 bg-white/5 backdrop-blur border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative h-96 md:h-full">
              <img 
                src="/manus-storage/ambassador-1_athlete.jpg" 
                alt="Ambassador" 
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-red-600 font-bold text-sm tracking-widest uppercase">EARN • INSPIRE • GROW</p>
                <h2 className="text-4xl font-black">JOIN OUR AMBASSADOR PROGRAM</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed">
                Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4">
                  <div className="text-3xl font-black text-red-600 mb-2">5%</div>
                  <p className="text-sm font-bold">COMMISSION</p>
                  <p className="text-xs text-gray-400">On every sale</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4">
                  <Link2 className="w-6 h-6 text-red-600 mb-2" />
                  <p className="text-sm font-bold">UNIQUE LINK</p>
                  <p className="text-xs text-gray-400">Share your code</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4">
                  <Gift className="w-6 h-6 text-red-600 mb-2" />
                  <p className="text-sm font-bold">FREE SHIPPING</p>
                  <p className="text-xs text-gray-400">For referrals</p>
                </div>
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4">
                  <TrendingUp className="w-6 h-6 text-red-600 mb-2" />
                  <p className="text-sm font-bold">REAL-TIME TRACKING</p>
                  <p className="text-xs text-gray-400">Monitor earnings</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/register" className="px-8 py-4 bg-red-600 rounded font-bold text-white hover:bg-red-700 transition duration-300 text-center">
                  APPLY NOW
                </a>
                <a href="#" className="px-8 py-4 border-2 border-red-600 rounded font-bold text-white hover:bg-red-600/10 transition duration-300 text-center">
                  LEARN MORE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-center mb-12">WHAT OUR MEMBERS SAY</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'John Smith', role: 'Fitness Coach', text: 'Best wholesale supplier in the industry. Quality products and exceptional service.' },
              { name: 'Sarah Johnson', role: 'Gym Owner', text: 'The ambassador program has been a game-changer for our business. Highly recommended!' },
              { name: 'Mike Davis', role: 'Personal Trainer', text: 'Reliable, professional, and always going the extra mile for their customers.' },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-6 hover:border-red-600/50 transition duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-red-600 text-red-600" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600/20 to-red-600/5 border-y border-red-600/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-4">READY TO FUEL YOUR POTENTIAL?</h2>
          <p className="text-lg text-gray-300 mb-8">Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.</p>
          <a href="/register" className="px-8 py-4 bg-red-600 rounded font-bold text-white hover:bg-red-700 transition duration-300 inline-block">
            GET STARTED TODAY
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src="/manus-storage/logo-1_2e613ecc.png" alt="Gorilla Gear" className="h-12 w-auto mb-4" />
              <p className="text-sm text-gray-400">Premium performance nutrition for dedicated athletes and fitness enthusiasts.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">QUICK LINKS</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition">About Us</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Products</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Brands</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition">FAQs</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Returns</a></li>
                <li><a href="#" className="hover:text-red-600 transition">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">FOLLOW US</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition">f</a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition">𝕏</a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition">📷</a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition">▶</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
