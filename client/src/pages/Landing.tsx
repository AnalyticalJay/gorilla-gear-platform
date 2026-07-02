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
} from 'lucide-react';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/manus-storage/logo-1_2e613ecc.png" alt="Gorilla Gear Nutrition" className="h-12 w-auto" />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-semibold hover:text-red-600 transition">HOME</a>
            <a href="#products" className="text-sm font-semibold hover:text-red-600 transition">PRODUCTS</a>
            <a href="#brands" className="text-sm font-semibold hover:text-red-600 transition">BRANDS</a>
            <a href="#ambassador" className="text-sm font-semibold hover:text-red-600 transition">AMBASSADOR PROGRAM</a>
            <a href="#why" className="text-sm font-semibold hover:text-red-600 transition">WHY US</a>
            <a href="#contact" className="text-sm font-semibold hover:text-red-600 transition">CONTACT</a>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <a href="/admin-dashboard" className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition">
                    ADMIN DASHBOARD
                  </a>
                )}
                {user?.role === 'ambassador' && (
                  <a href="/ambassador-dashboard" className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition">
                    AMBASSADOR DASHBOARD
                  </a>
                )}
                {user?.role === 'customer' && (
                  <a href="/dashboard" className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition">
                    MY DASHBOARD
                  </a>
                )}
              </>
            ) : (
              <>
                <a href={getLoginUrl()} className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition">
                  LOGIN
                </a>
                <a href="/register" className="px-4 py-2 bg-red-600 rounded text-sm font-semibold hover:bg-red-700 transition">
                  APPLY NOW
                </a>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-900 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
          {/* Left Content */}
          <div className="animate-fadeInUp space-y-8">
            <div>
              <p className="text-red-600 text-sm font-bold mb-4 tracking-wider uppercase">
                ⚡ PREMIUM SUPPLEMENTS. UNMATCHED PERFORMANCE.
              </p>
              <h1 className="text-6xl md:text-7xl font-black mb-4 leading-tight">
                FUEL YOUR
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">POTENTIAL</span>
              </h1>
              <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
                BUILT TO PERFORM.
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                High-quality performance nutrition for dedicated athletes and fitness enthusiasts.
              </p>
              <p className="text-gray-400 text-lg">
                Exclusive wholesale pricing for approved members only.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="/register" className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition text-center flex items-center justify-center gap-2 group">
                APPLY FOR MEMBERSHIP
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </a>
              <a href="/catalogue" className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition text-center flex items-center justify-center gap-2">
                BROWSE PRODUCTS
              </a>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="flex gap-3 bg-white/5 p-4 rounded-lg backdrop-blur border border-white/10">
                <Shield className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">EXCLUSIVE ACCESS</p>
                  <p className="text-xs text-gray-400">For approved members only</p>
                </div>
              </div>
              <div className="flex gap-3 bg-white/5 p-4 rounded-lg backdrop-blur border border-white/10">
                <Award className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">PREMIUM QUALITY</p>
                  <p className="text-xs text-gray-400">Trusted global brands</p>
                </div>
              </div>
              <div className="flex gap-3 bg-white/5 p-4 rounded-lg backdrop-blur border border-white/10">
                <Truck className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">FAST DELIVERY</p>
                  <p className="text-xs text-gray-400">Nationwide shipping</p>
                </div>
              </div>
              <div className="flex gap-3 bg-white/5 p-4 rounded-lg backdrop-blur border border-white/10">
                <Headphones className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">DEDICATED SUPPORT</p>
                  <p className="text-xs text-gray-400">We're here to help</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Bodybuilder Image */}
          <div className="relative h-full min-h-96 md:min-h-screen flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-b from-red-600/20 to-transparent rounded-lg"></div>
              
              {/* Bodybuilder image placeholder with premium styling */}
              <div className="relative w-full h-96 md:h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-lg overflow-hidden border border-red-600/30 flex items-center justify-center">
                <img 
                  src="/manus-storage/bodybuilder_fitness_black_white_gym_motivation_c5f7e741.jpg" 
                  alt="Bodybuilder with Gorilla Gear" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                
                {/* Gorilla Gear branding overlay */}
                <div className="absolute bottom-8 right-8 text-right z-10">
                  <p className="text-white text-2xl font-black">GORILLA</p>
                  <p className="text-white text-2xl font-black">GEAR</p>
                  <p className="text-red-600 text-2xl font-black">NUTRITION</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Section */}
      <section id="brands" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold mb-12">TRUSTED PREMIUM BRANDS</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            {['Optimum Nutrition', 'Gold\'s Gym', 'Dymatize', 'Cellucor', 'BSN'].map((brand, i) => (
              <div key={i} className="text-center opacity-70 hover:opacity-100 transition">
                <p className="font-bold text-sm">{brand}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">SHOP TOP CATEGORIES</h2>
            <div className="w-16 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { name: 'PROTEIN', icon: '💪', image: '/manus-storage/protein_powder_supplement_black_bottle_c5f7e741.jpg' },
              { name: 'PRE-WORKOUT', icon: '⚡', image: '/manus-storage/pre_workout_supplement_black_bottle_c5f7e741.jpg' },
              { name: 'CREATINE', icon: '🔥', image: '/manus-storage/creatine_supplement_black_bottle_c5f7e741.jpg' },
              { name: 'ACCESSORIES', icon: '🎯', image: '/manus-storage/gym_accessories_black_c5f7e741.jpg' },
              { name: 'WEIGHT GAINERS', icon: '📈', image: '/manus-storage/mass_gainer_supplement_black_bag_c5f7e741.jpg' },
            ].map((category, i) => (
              <a key={i} href="/catalogue" className="group">
                <div className="relative h-64 bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-white/10 hover:border-red-600/50 transition mb-4">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
                <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                <p className="text-red-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition">
                  View Products <ArrowRight className="w-4 h-4" />
                </p>
              </a>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/catalogue" className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition inline-flex items-center gap-2">
              VIEW ALL PRODUCTS
            </a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">HOW IT WORKS</h2>
            <div className="w-16 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'APPLY', desc: 'Submit your membership application' },
              { step: 2, title: 'APPROVE', desc: 'We verify and approve your account' },
              { step: 3, title: 'BROWSE', desc: 'Access exclusive wholesale products' },
              { step: 4, title: 'ORDER', desc: 'Place orders and track shipments' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-red-600/20 to-red-900/20 border border-red-600/30 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-red-600 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">WHY CHOOSE GORILLA GEAR NUTRITION?</h2>
            <div className="w-16 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
              { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from world\'s leading brands' },
              { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
              { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Our team is here to support your success' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-8 hover:border-red-600/50 transition">
                  <Icon className="w-12 h-12 text-red-600 mb-4" />
                  <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ambassador Program Section */}
      <section id="ambassador" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-900/20 to-black border-y border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red-600 text-sm font-bold mb-4 tracking-wider uppercase">EARN. INSPIRE. GROW.</p>
            <h2 className="text-4xl font-bold mb-6">JOIN OUR AMBASSADOR PROGRAM</h2>
            <p className="text-gray-300 text-lg mb-8">
              Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Zap, text: '5% Commission on every sale' },
                { icon: Link2, text: 'Unique referral links and codes' },
                { icon: Gift, text: 'Free shipping for your referrals' },
                { icon: TrendingUp, text: 'Real-time earnings tracking' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-4">
                    <Icon className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <p className="text-gray-300">{item.text}</p>
                  </div>
                );
              })}
            </div>

            <a href="/register" className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition inline-flex items-center gap-2">
              APPLY NOW
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-red-600/30 flex items-center justify-center">
              <img 
                src="/manus-storage/athlete_fitness_model_black_white_c5f7e741.jpg" 
                alt="Ambassador" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Registration CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">READY TO JOIN?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Apply for membership today and get exclusive access to premium wholesale supplements at unbeatable prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition text-center flex items-center justify-center gap-2 group">
              START YOUR MEMBERSHIP
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </a>
            <a href={getLoginUrl()} className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition text-center">
              ALREADY A MEMBER? LOGIN
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/manus-storage/logo-1_2e613ecc.png" alt="Gorilla Gear Nutrition" className="h-12 w-auto mb-4" />
            <p className="text-gray-400 text-sm">Premium performance nutrition for dedicated athletes and fitness enthusiasts.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-red-600 transition">About Us</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Products</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Ambassador Program</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">SUPPORT</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-red-600 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">FOLLOW US</h4>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-red-600 transition text-sm">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
        </div>
      </footer>
    </div>
  );
}
