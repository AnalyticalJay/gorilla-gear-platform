import { useEffect, useState } from 'react';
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

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* FIXED NAVIGATION - COMPACT */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10 h-16 flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1">
            <a href="#home" className="text-xs font-bold hover:text-red-600 transition">HOME</a>
            <a href="#products" className="text-xs font-bold hover:text-red-600 transition">PRODUCTS</a>
            <a href="#brands" className="text-xs font-bold hover:text-red-600 transition">BRANDS</a>
          </div>

          {/* Center Logo - SMALL */}
          <div className="flex-1 flex justify-center">
            <div className="h-8 w-24 bg-gradient-to-r from-red-600 to-red-700 rounded flex items-center justify-center font-black text-white text-xs">
              GG
            </div>
          </div>

          {/* Right Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-end">
            <a href="#ambassador" className="text-xs font-bold hover:text-red-600 transition">AMBASSADOR</a>
            <a href="#why" className="text-xs font-bold hover:text-red-600 transition">WHY US</a>
            <a href="#contact" className="text-xs font-bold hover:text-red-600 transition">CONTACT</a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2 ml-8">
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <a href="/admin-dashboard" className="px-2 py-1 border border-red-600 rounded text-xs font-bold hover:bg-red-600/10">ADMIN</a>
                )}
                {user?.role === 'ambassador' && (
                  <a href="/ambassador-dashboard" className="px-2 py-1 border border-red-600 rounded text-xs font-bold hover:bg-red-600/10">AMBASSADOR</a>
                )}
                {user?.role === 'customer' && (
                  <a href="/dashboard" className="px-2 py-1 border border-red-600 rounded text-xs font-bold hover:bg-red-600/10">DASHBOARD</a>
                )}
              </>
            ) : (
              <>
                <a href={getLoginUrl()} className="px-2 py-1 border border-white/30 rounded text-xs font-bold hover:border-white">LOGIN</a>
                <a href="/register" className="px-2 py-1 bg-red-600 rounded text-xs font-bold hover:bg-red-700">REGISTER</a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-black border-b border-white/10 md:hidden">
            <div className="px-4 py-3 space-y-2">
              <a href="#home" className="block text-xs font-bold hover:text-red-600">HOME</a>
              <a href="#products" className="block text-xs font-bold hover:text-red-600">PRODUCTS</a>
              <a href="#brands" className="block text-xs font-bold hover:text-red-600">BRANDS</a>
              <a href="#ambassador" className="block text-xs font-bold hover:text-red-600">AMBASSADOR</a>
              <a href="#why" className="block text-xs font-bold hover:text-red-600">WHY US</a>
              <a href="#contact" className="block text-xs font-bold hover:text-red-600">CONTACT</a>
              <div className="flex gap-2 pt-2 border-t border-white/10">
                {isAuthenticated ? (
                  <>
                    {user?.role === 'customer' && (
                      <a href="/dashboard" className="flex-1 px-2 py-1 border border-red-600 rounded text-xs font-bold text-center hover:bg-red-600/10">DASHBOARD</a>
                    )}
                  </>
                ) : (
                  <>
                    <a href={getLoginUrl()} className="flex-1 px-2 py-1 border border-white/30 rounded text-xs font-bold text-center hover:border-white">LOGIN</a>
                    <a href="/register" className="flex-1 px-2 py-1 bg-red-600 rounded text-xs font-bold text-center hover:bg-red-700">REGISTER</a>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* MAIN CONTENT - STARTS BELOW NAV */}
      <main className="pt-16">
        {/* HERO SECTION */}
        <section id="home" className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-600/10 to-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-4">
                <p className="text-red-600 font-bold text-xs tracking-widest">PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE</p>
                <h1 className="text-4xl md:text-5xl font-black leading-tight">
                  FUEL YOUR <span className="text-red-600">POTENTIAL</span>
                </h1>
                <h2 className="text-2xl md:text-3xl font-black text-red-600">BUILT TO PERFORM</h2>
                <p className="text-sm text-gray-300 leading-relaxed">
                  High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a href="/register" className="px-6 py-2 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition text-center">
                    APPLY FOR MEMBERSHIP
                  </a>
                  <a href="#products" className="px-6 py-2 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600/10 transition text-center">
                    BROWSE PRODUCTS
                  </a>
                </div>
              </div>

              {/* Right Image Placeholder */}
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-red-600/20 to-red-600/5 rounded-lg border border-red-600/30 flex items-center justify-center">
                <div className="text-center">
                  <Shield className="w-16 h-16 text-red-600/50 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Premium Athlete Image</p>
                </div>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded p-3 hover:border-red-600/50 transition">
                <Shield className="w-4 h-4 text-red-600 mb-1" />
                <p className="font-bold text-xs">EXCLUSIVE ACCESS</p>
                <p className="text-xs text-gray-400">For approved members</p>
              </div>
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded p-3 hover:border-red-600/50 transition">
                <Award className="w-4 h-4 text-red-600 mb-1" />
                <p className="font-bold text-xs">PREMIUM QUALITY</p>
                <p className="text-xs text-gray-400">Trusted global brands</p>
              </div>
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded p-3 hover:border-red-600/50 transition">
                <Truck className="w-4 h-4 text-red-600 mb-1" />
                <p className="font-bold text-xs">FAST DELIVERY</p>
                <p className="text-xs text-gray-400">Nationwide shipping</p>
              </div>
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded p-3 hover:border-red-600/50 transition">
                <Headphones className="w-4 h-4 text-red-600 mb-1" />
                <p className="font-bold text-xs">DEDICATED SUPPORT</p>
                <p className="text-xs text-gray-400">Expert assistance</p>
              </div>
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section id="brands" className="py-10 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-black text-center mb-6">TRUSTED PREMIUM BRANDS</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center justify-items-center">
              {['ON', 'MUSASHI', 'MK', 'DYMATIZE', 'CELLUCOR'].map((brand, idx) => (
                <div key={idx} className="h-8 w-20 bg-gradient-to-r from-gray-700 to-gray-800 rounded flex items-center justify-center text-xs font-bold text-gray-400 hover:text-red-600 transition">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
        <section id="products" className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black text-center mb-2">SHOP TOP CATEGORIES</h2>
            <div className="w-12 h-1 bg-red-600 mx-auto mb-8" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { name: 'PROTEIN', count: '24 Products' },
                { name: 'PRE-WORKOUT', count: '18 Products' },
                { name: 'CREATINE', count: '12 Products' },
                { name: 'ACCESSORIES', count: '32 Products' },
                { name: 'WEIGHT GAINERS', count: '15 Products' },
              ].map((cat, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative h-40 rounded overflow-hidden mb-2 bg-gradient-to-br from-red-600/20 to-red-600/5 border border-red-600/30 flex items-center justify-center group-hover:border-red-600 transition">
                    <p className="text-gray-400 text-xs">{cat.name}</p>
                  </div>
                  <h3 className="font-black text-xs mb-1">{cat.name}</h3>
                  <p className="text-xs text-gray-400 mb-1">{cat.count}</p>
                  <a href="/catalogue" className="text-red-600 font-bold text-xs hover:text-red-500 flex items-center gap-1">
                    View <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <a href="/catalogue" className="px-6 py-2 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600 transition inline-block">
                VIEW ALL PRODUCTS
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black text-center mb-8">HOW IT WORKS</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { step: '01', title: 'APPLY', desc: 'Complete our membership application form' },
                { step: '02', title: 'VERIFY', desc: 'We verify your business details' },
                { step: '03', title: 'APPROVE', desc: 'Get instant access to wholesale pricing' },
                { step: '04', title: 'SHOP', desc: 'Browse and order from our catalogue' },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-white/5 border border-white/10 rounded p-4 hover:border-red-600/50 transition">
                    <div className="text-2xl font-black text-red-600 mb-2">{item.step}</div>
                    <h3 className="font-black text-sm mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-xs">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                      <ArrowRight className="w-5 h-5 text-red-600" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why" className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black text-center mb-8">WHY CHOOSE GORILLA GEAR NUTRITION?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
                { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from leading brands' },
                { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
                { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Expert team here to support your success' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="text-center">
                    <div className="flex justify-center mb-2">
                      <Icon className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="font-black text-sm mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-xs">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AMBASSADOR PROGRAM */}
        <section id="ambassador" className="py-12 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left Image Placeholder */}
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-red-600/20 to-red-600/5 rounded-lg border border-red-600/30 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 text-red-600/50 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Ambassador Image</p>
                </div>
              </div>

              {/* Right Content */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-red-600 font-bold text-xs tracking-widest">EARN • INSPIRE • GROW</p>
                  <h2 className="text-3xl font-black">JOIN OUR AMBASSADOR PROGRAM</h2>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white/5 border border-white/10 rounded p-2">
                    <div className="text-xl font-black text-red-600 mb-1">5%</div>
                    <p className="text-xs font-bold">COMMISSION</p>
                    <p className="text-xs text-gray-400">On every sale</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded p-2">
                    <Link2 className="w-4 h-4 text-red-600 mb-1" />
                    <p className="text-xs font-bold">UNIQUE LINK</p>
                    <p className="text-xs text-gray-400">Share your code</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded p-2">
                    <Gift className="w-4 h-4 text-red-600 mb-1" />
                    <p className="text-xs font-bold">FREE SHIPPING</p>
                    <p className="text-xs text-gray-400">For referrals</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded p-2">
                    <TrendingUp className="w-4 h-4 text-red-600 mb-1" />
                    <p className="text-xs font-bold">REAL-TIME TRACKING</p>
                    <p className="text-xs text-gray-400">Monitor earnings</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a href="/register" className="px-6 py-2 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition text-center">
                    APPLY NOW
                  </a>
                  <a href="#" className="px-6 py-2 border-2 border-red-600 rounded font-bold text-sm text-white hover:bg-red-600/10 transition text-center">
                    LEARN MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black text-center mb-8">WHAT OUR MEMBERS SAY</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'John Smith', role: 'Fitness Coach', text: 'Best wholesale supplier in the industry. Quality products and exceptional service.' },
                { name: 'Sarah Johnson', role: 'Gym Owner', text: 'The ambassador program has been a game-changer for our business. Highly recommended!' },
                { name: 'Mike Davis', role: 'Personal Trainer', text: 'Reliable, professional, and always going the extra mile for their customers.' },
              ].map((testimonial, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded p-4 hover:border-red-600/50 transition">
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-red-600 text-red-600" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-2 italic text-xs">"{testimonial.text}"</p>
                  <div>
                    <p className="font-bold text-xs">{testimonial.name}</p>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600/20 to-red-600/5 border-y border-red-600/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black mb-2">READY TO FUEL YOUR POTENTIAL?</h2>
            <p className="text-sm text-gray-300 mb-4">Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.</p>
            <a href="/register" className="px-6 py-2 bg-red-600 rounded font-bold text-sm text-white hover:bg-red-700 transition inline-block">
              GET STARTED TODAY
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-black/50 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="h-6 w-16 bg-gradient-to-r from-red-600 to-red-700 rounded flex items-center justify-center font-black text-white text-xs mb-2">
                  GG
                </div>
                <p className="text-xs text-gray-400">Premium performance nutrition for dedicated athletes and fitness enthusiasts.</p>
              </div>
              <div>
                <h4 className="font-bold text-xs mb-2">QUICK LINKS</h4>
                <ul className="space-y-1 text-xs text-gray-400">
                  <li><a href="#" className="hover:text-red-600 transition">About Us</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Products</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Brands</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xs mb-2">SUPPORT</h4>
                <ul className="space-y-1 text-xs text-gray-400">
                  <li><a href="#" className="hover:text-red-600 transition">FAQs</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Returns</a></li>
                  <li><a href="#" className="hover:text-red-600 transition">Terms & Conditions</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-xs mb-2">FOLLOW US</h4>
                <div className="flex gap-2">
                  <a href="#" className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">f</a>
                  <a href="#" className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">𝕏</a>
                  <a href="#" className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">📷</a>
                  <a href="#" className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition text-xs">▶</a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-4 text-center text-xs text-gray-400">
              <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
