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
} from 'lucide-react';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      navigate('/admin-dashboard');
    } else if (isAuthenticated && user?.role === 'ambassador') {
      navigate('/ambassador-dashboard');
    } else if (isAuthenticated && user?.role === 'customer') {
      navigate('/dashboard');
    }
  }, [isAuthenticated, user, navigate]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold text-white text-sm">
              GG
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">GORILLA</span>
              <span className="font-bold text-sm">GEAR</span>
              <span className="text-red-600 text-xs font-bold">NUTRITION</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">HOME</a>
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">PRODUCTS</a>
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">BRANDS</a>
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">AMBASSADOR PROGRAM</a>
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">ABOUT US</a>
            <a href="#" className="text-sm font-semibold hover:text-red-600 transition">CONTACT</a>
          </div>

          <div className="flex items-center gap-4">
            <a href={getLoginUrl()} className="px-4 py-2 border border-white/30 rounded text-sm font-semibold hover:border-white transition">
              LOGIN
            </a>
            <a href="/register" className="px-4 py-2 bg-red-600 rounded text-sm font-semibold hover:bg-red-700 transition">
              APPLY NOW
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fadeInUp">
            <p className="text-red-600 text-sm font-bold mb-4 tracking-wider">
              PREMIUM SUPPLEMENTS. UNMATCHED PERFORMANCE.
            </p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              FUEL YOUR
              <br />
              POTENTIAL.
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
              BUILT TO PERFORM.
            </h2>
            <p className="text-gray-400 text-lg mb-2">
              High-quality performance nutrition for dedicated athletes and fitness enthusiasts.
            </p>
            <p className="text-gray-400 text-lg mb-8">
              Exclusive wholesale pricing for approved members.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="/register" className="px-6 py-3 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition text-center">
                APPLY FOR MEMBERSHIP
              </a>
              <a href="/catalogue" className="px-6 py-3 border-2 border-white text-white font-bold rounded hover:border-red-600 hover:text-red-600 transition text-center">
                BROWSE PRODUCTS
              </a>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">EXCLUSIVE WHOLESALE</p>
                  <p className="text-gray-400 text-xs">For approved members only</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Award className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">PREMIUM QUALITY</p>
                  <p className="text-gray-400 text-xs">Trusted global brands</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Truck className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">FAST & RELIABLE</p>
                  <p className="text-gray-400 text-xs">Nationwide delivery</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sm">SECURE & PRIVATE</p>
                  <p className="text-gray-400 text-xs">Your data is protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Gorilla Image */}
          <div className="hidden md:flex items-center justify-center relative h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-50" />
            <div className="relative z-10">
              <img src="/manus-storage/AOqU8XSNdlMf_72fd5b35.jpg" alt="Gorilla Lifting" className="h-96 object-cover rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-2xl font-bold mb-12 tracking-wider">TRUSTED PREMIUM BRANDS</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
            {['ON', 'BSN', 'DYMATIZE', 'CELLUCOR', 'OPTIMUM'].map((brand, i) => (
              <div key={i} className="text-gray-600 font-bold text-lg hover:text-white transition">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Top Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">SHOP TOP CATEGORIES</h2>
            <div className="w-16 h-1 bg-red-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            {[
              { name: 'PROTEIN', img: '/manus-storage/cis8gqmt0zYJ_740a22ae.png' },
              { name: 'PRE-WORKOUT', img: '/manus-storage/VS8RfE2VnxYV_68c78b90.webp' },
              { name: 'CREATINE', img: '/manus-storage/xXdpbK8KPJbp_2e0d0c71.jpg' },
              { name: 'ACCESSORIES', img: '/manus-storage/rVf7WPIw3zBq_2812cd38.jpg' },
              { name: 'WEIGHT GAINERS', img: '/manus-storage/cis8gqmt0zYJ_740a22ae.png' },
            ].map((cat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-6 hover:border-red-600 transition cursor-pointer group">
                <img src={cat.img} alt={cat.name} className="h-32 w-full object-cover rounded mb-4" />
                <p className="font-bold mb-2">{cat.name}</p>
                <p className="text-red-600 text-sm font-semibold group-hover:text-red-500">View Products →</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="/catalogue" className="px-8 py-3 border-2 border-white text-white font-bold rounded hover:border-red-600 hover:text-red-600 transition inline-block">
              VIEW ALL PRODUCTS
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/50 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl font-bold mb-16">WHY CHOOSE GORILLA GEAR NUTRITION?</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only.' },
              { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from the world\'s leading brands.' },
              { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep.' },
              { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Our team is here to support your success.' },
            ].map((item, i) => (
              <div key={i} className="text-center animate-fadeInUp" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex justify-center mb-4">
                  <item.icon className="w-12 h-12 text-red-600" />
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassador Program Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Ambassador Image */}
          <div className="flex items-center justify-center">
            <img src="/manus-storage/rVf7WPIw3zBq_2812cd38.jpg" alt="Ambassador" className="h-96 object-cover rounded-lg shadow-2xl" />
          </div>

          {/* Right Content */}
          <div className="animate-slideInRight">
            <p className="text-red-600 text-sm font-bold mb-4 tracking-wider">
              EARN. INSPIRE. GROW.
            </p>
            <h2 className="text-4xl font-bold mb-6">JOIN OUR AMBASSADOR PROGRAM</h2>
            <p className="text-gray-400 mb-8">
              Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { icon: TrendingUp, title: '5%', desc: 'Commission on every sale' },
                { icon: Link2, title: 'UNIQUE REFERRAL LINK', desc: 'Share your link' },
                { icon: Gift, title: 'FREE SHIPPING', desc: 'For your referrals' },
                { icon: Users, title: 'REAL-TIME TRACKING', desc: 'Monitor your earnings' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-3">
                    <item.icon className="w-8 h-8 text-red-600" />
                  </div>
                  <p className="font-bold text-sm">{item.title}</p>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/register" className="px-6 py-3 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition text-center">
                APPLY NOW
              </a>
              <a href="#" className="px-6 py-3 text-red-600 font-bold hover:text-red-500 transition text-center">
                Learn more →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center font-bold text-white text-sm">
                GG
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-xs">GORILLA</span>
                <span className="text-red-600 text-xs font-bold">NUTRITION</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Premium performance nutrition for dedicated athletes and fitness enthusiasts.</p>
            <div className="flex gap-4 mt-4">
              {['f', 'ig', 'yt', 'tt'].map((icon, i) => (
                <a key={i} href="#" className="text-gray-400 hover:text-red-600 transition">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: 'QUICK LINKS',
              links: ['About Us', 'Products', 'Brands', 'Ambassador Program', 'Contact'],
            },
            {
              title: 'HELP & SUPPORT',
              links: ['FAQs', 'Shipping & Delivery', 'Returns & Refunds', 'Terms & Conditions', 'Privacy Policy'],
            },
            {
              title: 'ACCOUNT',
              links: ['Login', 'Apply for Membership', 'Track Order', 'My Quotes'],
            },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-bold mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="text-gray-400 text-sm hover:text-red-600 transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-bold mb-4">NEWSLETTER</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for updates, new products and special offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-red-600"
              />
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 transition">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
          <p>© 2026 Gorilla Gear Nutrition. All rights reserved.</p>
          <p className="mt-2">Powered by Strength. Backed by Quality.</p>
        </div>
      </footer>
    </div>
  );
}
