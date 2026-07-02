import { useState } from 'react';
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

  // Brand colors from design system
  const colors = {
    primary: '#000000',      // Matte Black (primary)
    accent: '#FFFFFF',       // White (accent for text on dark)
    background: '#FFFFFF',   // White background for sections
    dark: '#000000',         // Dark text
    lightGrey: '#F5F5F5',    // Light grey for alternating sections
    border: '#E0E0E0',       // Light border
  };

  return (
    <div style={{ background: '#FFFFFF', color: '#000000' }}>
      {/* FIXED NAVIGATION */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: '#FFFFFF',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        height: '72px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          width: '100%',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Left Nav */}
          <div style={{ display: 'flex', gap: '40px', flex: 1 }}>
            <a href="#home" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>HOME</a>
            <a href="#products" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>PRODUCTS</a>
            <a href="#brands" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>BRANDS</a>
          </div>

          {/* Center Logo */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <img src="/manus-storage/logo_extracted_4b89a541.png" alt="Gorilla Gear Nutrition" style={{
              height: '48px',
              width: 'auto',
              objectFit: 'contain'
            }} />
          </div>

          {/* Right Nav */}
          <div style={{ display: 'flex', gap: '40px', flex: 1, justifyContent: 'flex-end' }}>
            <a href="#ambassador" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>AMBASSADOR</a>
            <a href="#why" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>WHY US</a>
            <a href="#contact" style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>CONTACT</a>
          </div>

          {/* Auth Buttons */}
          <div style={{ display: 'flex', gap: '8px', marginLeft: '40px' }}>
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <a href="/admin-dashboard" style={{
                    padding: '8px 16px',
                    border: '1.5px solid #000000',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    color: '#000000',
                    letterSpacing: '0.5px'
                  }}>ADMIN</a>
                )}
                {user?.role === 'ambassador' && (
                  <a href="/ambassador-dashboard" style={{
                    padding: '8px 16px',
                    border: '1.5px solid #000000',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    color: '#000000',
                    letterSpacing: '0.5px'
                  }}>AMBASSADOR</a>
                )}
                {user?.role === 'customer' && (
                  <a href="/dashboard" style={{
                    padding: '8px 16px',
                    border: '1.5px solid #000000',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    color: '#000000',
                    letterSpacing: '0.5px'
                  }}>DASHBOARD</a>
                )}
              </>
            ) : (
              <>
                <a href={getLoginUrl()} style={{
                  padding: '8px 16px',
                  border: '1.5px solid #000000',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  color: '#000000',
                  letterSpacing: '0.5px'
                }}>LOGIN</a>
                <a href="/register" style={{
                  padding: '8px 16px',
                  background: '#000000',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  color: '#FFFFFF',
                  letterSpacing: '0.5px'
                }}>REGISTER</a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#000000',
            cursor: 'pointer'
          }}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{ paddingTop: '72px' }}>
        {/* HERO SECTION */}
        <section id="home" style={{
          padding: '80px 24px',
          background: '#FFFFFF'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center'
            }}>
              {/* Left Content */}
              <div>
                <p style={{ color: '#666666', fontWeight: '600', fontSize: '13px', letterSpacing: '1.5px', marginBottom: '24px', textTransform: 'uppercase' }}>
                  PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE
                </p>
                <h1 style={{ fontSize: '56px', fontWeight: '900', marginBottom: '16px', lineHeight: '1.1', color: '#000000' }}>
                  FUEL YOUR <span style={{ color: '#000000' }}>POTENTIAL</span>
                </h1>
                <h2 style={{ fontSize: '36px', fontWeight: '700', color: '#000000', marginBottom: '24px' }}>
                  BUILT TO PERFORM
                </h2>
                <p style={{ fontSize: '16px', color: '#666666', marginBottom: '32px', lineHeight: '1.8', maxWidth: '500px' }}>
                  High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
                </p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <a href="/register" style={{
                    padding: '14px 32px',
                    background: '#000000',
                    color: '#FFFFFF',
                    fontWeight: '700',
                    fontSize: '14px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    textAlign: 'center',
                    letterSpacing: '0.5px',
                    cursor: 'pointer'
                  }}>
                    APPLY FOR MEMBERSHIP
                  </a>
                  <a href="#products" style={{
                    padding: '14px 32px',
                    border: '2px solid #000000',
                    color: '#000000',
                    fontWeight: '700',
                    fontSize: '14px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    textAlign: 'center',
                    letterSpacing: '0.5px'
                  }}>
                    BROWSE PRODUCTS
                  </a>
                </div>
              </div>

              {/* Right Image Placeholder */}
              <div style={{
                height: '400px',
                background: '#F5F5F5',
                borderRadius: '8px',
                border: '1px solid #E0E0E0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <Shield size={80} style={{ color: '#CCCCCC', margin: '0 auto 16px' }} />
                  <p style={{ color: '#999999', fontSize: '16px' }}>Premium Athlete Image</p>
                </div>
              </div>
            </div>

            {/* Feature Pills */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
              marginTop: '60px'
            }}>
              {[
                { icon: '/manus-storage/icon-exclusive-access_2b26e5b5.png', title: 'EXCLUSIVE ACCESS', desc: 'For approved members' },
                { icon: '/manus-storage/icon-premium-quality_5556386c.png', title: 'PREMIUM QUALITY', desc: 'Trusted global brands' },
                { icon: '/manus-storage/icon-fast-delivery_e653eca4.png', title: 'FAST DELIVERY', desc: 'Nationwide shipping' },
                { icon: '/manus-storage/icon-dedicated-support_41a8de40.png', title: 'DEDICATED SUPPORT', desc: 'Expert assistance' }
              ].map((item, idx) => {
                return (
                  <div key={idx} style={{
                    background: '#F5F5F5',
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px',
                    padding: '20px',
                    transition: 'all 200ms'
                  }}>
                    <img src={item.icon} alt={item.title} style={{ height: '40px', width: '40px', marginBottom: '12px', objectFit: 'contain' }} />
                    <p style={{ fontWeight: '700', fontSize: '13px', marginBottom: '6px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</p>
                    <p style={{ fontSize: '13px', color: '#999999' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section id="brands" style={{
          padding: '60px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '700', textAlign: 'center', marginBottom: '48px', color: '#000000' }}>
              TRUSTED PREMIUM BRANDS
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '20px'
            }}>
              {['ON', 'MUSASHI', 'MK', 'DYMATIZE', 'CELLUCOR'].map((brand, idx) => (
                <div key={idx} style={{
                  height: '80px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#666666'
                }}>
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
        <section id="products" style={{ padding: '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: '#000000' }}>
              SHOP TOP CATEGORIES
            </h2>
            <div style={{
              width: '60px',
              height: '3px',
              background: '#000000',
              margin: '0 auto 60px'
            }} />
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '20px'
            }}>
              {[
                { name: 'PROTEIN', count: '24 Products' },
                { name: 'PRE-WORKOUT', count: '18 Products' },
                { name: 'CREATINE', count: '12 Products' },
                { name: 'ACCESSORIES', count: '32 Products' },
                { name: 'WEIGHT GAINERS', count: '15 Products' }
              ].map((cat, idx) => (
                <div key={idx}>
                  <div style={{
                    height: '200px',
                    background: '#F5F5F5',
                    borderRadius: '8px',
                    border: '1px solid #E0E0E0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                    fontSize: '13px',
                    color: '#999999',
                    fontWeight: '600'
                  }}>
                    {cat.name}
                  </div>
                  <h3 style={{ fontWeight: '700', fontSize: '14px', marginBottom: '6px', color: '#000000', letterSpacing: '0.5px' }}>{cat.name}</h3>
                  <p style={{ fontSize: '13px', color: '#999999', marginBottom: '12px' }}>{cat.count}</p>
                  <a href="/catalogue" style={{
                    color: '#000000',
                    fontWeight: '700',
                    fontSize: '13px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    letterSpacing: '0.5px'
                  }}>
                    View <ArrowRight size={14} />
                  </a>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '60px' }}>
              <a href="/catalogue" style={{
                padding: '14px 32px',
                border: '2px solid #000000',
                color: '#000000',
                fontWeight: '700',
                fontSize: '14px',
                borderRadius: '4px',
                textDecoration: 'none',
                display: 'inline-block',
                letterSpacing: '0.5px'
              }}>
                VIEW ALL PRODUCTS
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{
          padding: '80px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '60px', color: '#000000' }}>
              HOW IT WORKS
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px'
            }}>
              {[
                { icon: '/manus-storage/icon-how-it-works-1_5abc1e0d.png', title: 'APPLY', desc: 'Complete our membership application form' },
                { icon: '/manus-storage/icon-how-it-works-2_10caf63c.png', title: 'VERIFY', desc: 'We verify your business details' },
                { icon: '/manus-storage/icon-how-it-works-3_242953de.png', title: 'APPROVE', desc: 'Get instant access to wholesale pricing' },
                { icon: '/manus-storage/icon-how-it-works-4_f4f70bda.png', title: 'SHOP', desc: 'Browse and order from our catalogue' }
              ].map((item, idx) => (
                <div key={idx} style={{
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  padding: '28px',
                  textAlign: 'center'
                }}>
                  <img src={item.icon} alt={item.title} style={{ height: '48px', width: '48px', margin: '0 auto 16px', objectFit: 'contain' }} />
                  <h3 style={{ fontWeight: '700', fontSize: '14px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</h3>
                  <p style={{ fontSize: '13px', color: '#999999' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why" style={{ padding: '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '60px', color: '#000000' }}>
              WHY CHOOSE GORILLA GEAR NUTRITION?
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px'
            }}>
              {[
                { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
                { icon: Award, title: 'PREMIUM QUALITY', desc: '100% authentic products from leading brands' },
                { icon: Truck, title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
                { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Expert team here to support your success' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                      <Icon size={40} style={{ color: '#000000' }} />
                    </div>
                    <h3 style={{ fontWeight: '700', fontSize: '14px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</h3>
                    <p style={{ fontSize: '13px', color: '#999999' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AMBASSADOR PROGRAM */}
        <section id="ambassador" style={{
          padding: '80px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center'
            }}>
              {/* Left Image Placeholder */}
              <div style={{
                height: '400px',
                background: '#FFFFFF',
                borderRadius: '8px',
                border: '1px solid #E0E0E0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <TrendingUp size={80} style={{ color: '#CCCCCC', margin: '0 auto 16px' }} />
                  <p style={{ color: '#999999', fontSize: '16px' }}>Ambassador Image</p>
                </div>
              </div>

              {/* Right Content */}
              <div>
                <p style={{ color: '#666666', fontWeight: '600', fontSize: '13px', letterSpacing: '1.5px', marginBottom: '12px', textTransform: 'uppercase' }}>
                  EARN • INSPIRE • GROW
                </p>
                <h2 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '20px', color: '#000000' }}>
                  JOIN OUR AMBASSADOR PROGRAM
                </h2>
                <p style={{ fontSize: '16px', color: '#666666', marginBottom: '24px', lineHeight: '1.8' }}>
                  Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '24px'
                }}>
                  {[
                    { icon: null, title: '5%', subtitle: 'COMMISSION', desc: 'On every sale' },
                    { icon: Link2, title: 'UNIQUE LINK', subtitle: '', desc: 'Share your code' },
                    { icon: Gift, title: 'FREE SHIPPING', subtitle: '', desc: 'For referrals' },
                    { icon: TrendingUp, title: 'REAL-TIME TRACKING', subtitle: '', desc: 'Monitor earnings' }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} style={{
                        background: '#FFFFFF',
                        border: '1px solid #E0E0E0',
                        borderRadius: '8px',
                        padding: '16px'
                      }}>
                        {Icon && <Icon size={18} style={{ color: '#000000', marginBottom: '8px' }} />}
                        <div style={{ fontSize: '18px', fontWeight: '700', color: '#000000', marginBottom: '4px' }}>
                          {item.title}
                        </div>
                        <p style={{ fontSize: '11px', fontWeight: '600', color: '#000000', letterSpacing: '0.5px' }}>{item.subtitle}</p>
                        <p style={{ fontSize: '12px', color: '#999999' }}>{item.desc}</p>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                  <a href="/register" style={{
                    padding: '14px 32px',
                    background: '#000000',
                    color: '#FFFFFF',
                    fontWeight: '700',
                    fontSize: '14px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    textAlign: 'center',
                    letterSpacing: '0.5px'
                  }}>
                    APPLY NOW
                  </a>
                  <a href="#" style={{
                    padding: '14px 32px',
                    border: '2px solid #000000',
                    color: '#000000',
                    fontWeight: '700',
                    fontSize: '14px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    textAlign: 'center',
                    letterSpacing: '0.5px'
                  }}>
                    LEARN MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '60px', color: '#000000' }}>
              WHAT OUR MEMBERS SAY
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px'
            }}>
              {[
                { name: 'John Smith', role: 'Fitness Coach', text: 'Best wholesale supplier in the industry. Quality products and exceptional service.' },
                { name: 'Sarah Johnson', role: 'Gym Owner', text: 'The ambassador program has been a game-changer for our business. Highly recommended!' },
                { name: 'Mike Davis', role: 'Personal Trainer', text: 'Reliable, professional, and always going the extra mile for their customers.' }
              ].map((testimonial, idx) => (
                <div key={idx} style={{
                  background: '#F5F5F5',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  padding: '24px'
                }}>
                  <img src="/manus-storage/icon-testimonial_c01f3218.png" alt="Quote" style={{ height: '24px', width: '24px', marginBottom: '12px', objectFit: 'contain' }} />
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} style={{ fill: '#000000', color: '#000000' }} />
                    ))}
                  </div>
                  <p style={{ fontSize: '14px', color: '#666666', marginBottom: '16px', fontStyle: 'italic', lineHeight: '1.6' }}>
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '13px', color: '#000000', letterSpacing: '0.5px' }}>{testimonial.name}</p>
                    <p style={{ fontSize: '12px', color: '#999999' }}>{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          padding: '80px 24px',
          background: '#000000',
          color: '#FFFFFF'
        }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '12px', color: '#FFFFFF' }}>
              READY TO FUEL YOUR POTENTIAL?
            </h2>
            <p style={{ fontSize: '16px', color: '#CCCCCC', marginBottom: '24px' }}>
              Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.
            </p>
            <a href="/register" style={{
              padding: '14px 32px',
              background: '#FFFFFF',
              color: '#000000',
              fontWeight: '700',
              fontSize: '14px',
              borderRadius: '4px',
              textDecoration: 'none',
              display: 'inline-block',
              letterSpacing: '0.5px'
            }}>
              GET STARTED TODAY
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          background: '#F5F5F5',
          border: '1px solid #E0E0E0',
          padding: '48px 24px'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '40px',
              marginBottom: '24px'
            }}>
              <div>
                <img src="/manus-storage/logo_extracted_4b89a541.png" alt="Gorilla Gear Nutrition" style={{
                  height: '36px',
                  width: 'auto',
                  objectFit: 'contain',
                  marginBottom: '12px'
                }} />
                <p style={{ fontSize: '13px', color: '#999999', lineHeight: '1.6' }}>
                  Premium performance nutrition for dedicated athletes and fitness enthusiasts.
                </p>
              </div>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '13px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>QUICK LINKS</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>About Us</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Products</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Brands</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '13px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>SUPPORT</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>FAQs</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Shipping Info</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Returns</a></li>
                  <li><a href="#" style={{ fontSize: '13px', color: '#999999', textDecoration: 'none' }}>Terms & Conditions</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '13px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>FOLLOW US</h4>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="#" style={{
                    width: '32px',
                    height: '32px',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    textDecoration: 'none',
                    color: '#000000',
                    fontWeight: '700'
                  }}>f</a>
                  <a href="#" style={{
                    width: '32px',
                    height: '32px',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    textDecoration: 'none',
                    color: '#000000',
                    fontWeight: '700'
                  }}>𝕏</a>
                  <a href="#" style={{
                    width: '32px',
                    height: '32px',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    textDecoration: 'none',
                    color: '#000000',
                    fontWeight: '700'
                  }}>📷</a>
                  <a href="#" style={{
                    width: '32px',
                    height: '32px',
                    background: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    textDecoration: 'none',
                    color: '#000000',
                    fontWeight: '700'
                  }}>▶</a>
                </div>
              </div>
            </div>
            <div style={{
              borderTop: '1px solid #E0E0E0',
              paddingTop: '24px',
              textAlign: 'center',
              fontSize: '12px',
              color: '#999999'
            }}>
              <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
