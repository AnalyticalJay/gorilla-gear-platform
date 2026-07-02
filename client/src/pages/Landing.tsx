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

  return (
    <div style={{ background: '#111111', color: '#FFFFFF' }}>
      {/* FIXED NAVIGATION */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(17, 17, 17, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(51, 51, 51, 0.5)',
        height: '64px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          width: '100%',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          {/* Left Nav */}
          <div style={{ display: 'flex', gap: '32px', flex: 1 }}>
            <a href="#home" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>HOME</a>
            <a href="#products" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>PRODUCTS</a>
            <a href="#brands" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>BRANDS</a>
          </div>

          {/* Center Logo */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <div style={{
              height: '32px',
              width: '96px',
              background: 'linear-gradient(to right, #7CFF00, #6BFF00)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '12px',
              color: '#111111'
            }}>
              GG
            </div>
          </div>

          {/* Right Nav */}
          <div style={{ display: 'flex', gap: '32px', flex: 1, justifyContent: 'flex-end' }}>
            <a href="#ambassador" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>AMBASSADOR</a>
            <a href="#why" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>WHY US</a>
            <a href="#contact" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none', color: '#FFFFFF' }}>CONTACT</a>
          </div>

          {/* Auth Buttons */}
          <div style={{ display: 'flex', gap: '8px', marginLeft: '32px' }}>
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <a href="/admin-dashboard" style={{
                    padding: '4px 8px',
                    border: '1px solid #7CFF00',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>ADMIN</a>
                )}
                {user?.role === 'ambassador' && (
                  <a href="/ambassador-dashboard" style={{
                    padding: '4px 8px',
                    border: '1px solid #7CFF00',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>AMBASSADOR</a>
                )}
                {user?.role === 'customer' && (
                  <a href="/dashboard" style={{
                    padding: '4px 8px',
                    border: '1px solid #7CFF00',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>DASHBOARD</a>
                )}
              </>
            ) : (
              <>
                <a href={getLoginUrl()} style={{
                  padding: '4px 8px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  color: '#FFFFFF'
                }}>LOGIN</a>
                <a href="/register" style={{
                  padding: '4px 8px',
                  background: '#7CFF00',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  color: '#111111'
                }}>REGISTER</a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer'
          }}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{ paddingTop: '64px' }}>
        {/* HERO SECTION */}
        <section id="home" style={{
          padding: '48px 16px',
          background: 'linear-gradient(to bottom, rgba(124, 255, 0, 0.05), transparent)'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '32px',
              alignItems: 'center'
            }}>
              {/* Left Content */}
              <div>
                <p style={{ color: '#7CFF00', fontWeight: 'bold', fontSize: '12px', letterSpacing: '1px', marginBottom: '16px' }}>
                  PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE
                </p>
                <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>
                  FUEL YOUR <span style={{ color: '#7CFF00' }}>POTENTIAL</span>
                </h1>
                <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#7CFF00', marginBottom: '16px' }}>
                  BUILT TO PERFORM
                </h2>
                <p style={{ fontSize: '16px', color: '#A9A9A9', marginBottom: '24px', lineHeight: '1.6' }}>
                  High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
                </p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="/register" style={{
                    padding: '12px 24px',
                    background: '#7CFF00',
                    color: '#111111',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}>
                    APPLY FOR MEMBERSHIP
                  </a>
                  <a href="#products" style={{
                    padding: '12px 24px',
                    border: '2px solid #7CFF00',
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}>
                    BROWSE PRODUCTS
                  </a>
                </div>
              </div>

              {/* Right Image Placeholder */}
              <div style={{
                height: '320px',
                background: 'linear-gradient(135deg, rgba(124, 255, 0, 0.1), rgba(124, 255, 0, 0.05))',
                borderRadius: '12px',
                border: '1px solid rgba(124, 255, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <Shield size={64} style={{ color: 'rgba(124, 255, 0, 0.3)', margin: '0 auto 8px' }} />
                  <p style={{ color: '#A9A9A9', fontSize: '14px' }}>Premium Athlete Image</p>
                </div>
              </div>
            </div>

            {/* Feature Pills */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '12px',
              marginTop: '32px'
            }}>
              {[
                { icon: Shield, title: 'EXCLUSIVE ACCESS', desc: 'For approved members' },
                { icon: Award, title: 'PREMIUM QUALITY', desc: 'Trusted global brands' },
                { icon: Truck, title: 'FAST DELIVERY', desc: 'Nationwide shipping' },
                { icon: Headphones, title: 'DEDICATED SUPPORT', desc: 'Expert assistance' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    padding: '12px',
                    transition: 'all 200ms'
                  }}>
                    <Icon size={16} style={{ color: '#7CFF00', marginBottom: '8px' }} />
                    <p style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '4px' }}>{item.title}</p>
                    <p style={{ fontSize: '12px', color: '#A9A9A9' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section id="brands" style={{
          padding: '40px 16px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '24px' }}>
              TRUSTED PREMIUM BRANDS
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '16px'
            }}>
              {['ON', 'MUSASHI', 'MK', 'DYMATIZE', 'CELLUCOR'].map((brand, idx) => (
                <div key={idx} style={{
                  height: '32px',
                  background: 'linear-gradient(135deg, #333333, #222222)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: '#A9A9A9'
                }}>
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
        <section id="products" style={{ padding: '48px 16px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '8px' }}>
              SHOP TOP CATEGORIES
            </h2>
            <div style={{
              width: '48px',
              height: '4px',
              background: '#7CFF00',
              margin: '0 auto 32px'
            }} />
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '16px'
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
                    height: '160px',
                    background: 'linear-gradient(135deg, rgba(124, 255, 0, 0.1), rgba(124, 255, 0, 0.05))',
                    borderRadius: '8px',
                    border: '1px solid rgba(124, 255, 0, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '8px',
                    fontSize: '12px',
                    color: '#A9A9A9'
                  }}>
                    {cat.name}
                  </div>
                  <h3 style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '4px' }}>{cat.name}</h3>
                  <p style={{ fontSize: '12px', color: '#A9A9A9', marginBottom: '8px' }}>{cat.count}</p>
                  <a href="/catalogue" style={{
                    color: '#7CFF00',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    View <ArrowRight size={12} />
                  </a>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <a href="/catalogue" style={{
                padding: '12px 24px',
                border: '2px solid #7CFF00',
                color: '#FFFFFF',
                fontWeight: 'bold',
                fontSize: '14px',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'inline-block'
              }}>
                VIEW ALL PRODUCTS
              </a>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{
          padding: '48px 16px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
              HOW IT WORKS
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px'
            }}>
              {[
                { step: '01', title: 'APPLY', desc: 'Complete our membership application form' },
                { step: '02', title: 'VERIFY', desc: 'We verify your business details' },
                { step: '03', title: 'APPROVE', desc: 'Get instant access to wholesale pricing' },
                { step: '04', title: 'SHOP', desc: 'Browse and order from our catalogue' }
              ].map((item, idx) => (
                <div key={idx} style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '16px'
                }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#7CFF00', marginBottom: '8px' }}>
                    {item.step}
                  </div>
                  <h3 style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '8px' }}>{item.title}</h3>
                  <p style={{ fontSize: '12px', color: '#A9A9A9' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why" style={{ padding: '48px 16px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
              WHY CHOOSE GORILLA GEAR NUTRITION?
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px'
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
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                      <Icon size={32} style={{ color: '#7CFF00' }} />
                    </div>
                    <h3 style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '8px' }}>{item.title}</h3>
                    <p style={{ fontSize: '12px', color: '#A9A9A9' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AMBASSADOR PROGRAM */}
        <section id="ambassador" style={{
          padding: '48px 16px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '32px',
              alignItems: 'center'
            }}>
              {/* Left Image Placeholder */}
              <div style={{
                height: '320px',
                background: 'linear-gradient(135deg, rgba(124, 255, 0, 0.1), rgba(124, 255, 0, 0.05))',
                borderRadius: '12px',
                border: '1px solid rgba(124, 255, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <TrendingUp size={64} style={{ color: 'rgba(124, 255, 0, 0.3)', margin: '0 auto 8px' }} />
                  <p style={{ color: '#A9A9A9', fontSize: '14px' }}>Ambassador Image</p>
                </div>
              </div>

              {/* Right Content */}
              <div>
                <p style={{ color: '#7CFF00', fontWeight: 'bold', fontSize: '12px', letterSpacing: '1px', marginBottom: '8px' }}>
                  EARN • INSPIRE • GROW
                </p>
                <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>
                  JOIN OUR AMBASSADOR PROGRAM
                </h2>
                <p style={{ fontSize: '14px', color: '#A9A9A9', marginBottom: '16px', lineHeight: '1.6' }}>
                  Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginBottom: '16px'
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
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        padding: '8px'
                      }}>
                        {Icon && <Icon size={16} style={{ color: '#7CFF00', marginBottom: '4px' }} />}
                        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#7CFF00', marginBottom: '4px' }}>
                          {item.title}
                        </div>
                        <p style={{ fontSize: '11px', fontWeight: 'bold' }}>{item.subtitle}</p>
                        <p style={{ fontSize: '11px', color: '#A9A9A9' }}>{item.desc}</p>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="/register" style={{
                    padding: '12px 24px',
                    background: '#7CFF00',
                    color: '#111111',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}>
                    APPLY NOW
                  </a>
                  <a href="#" style={{
                    padding: '12px 24px',
                    border: '2px solid #7CFF00',
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}>
                    LEARN MORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: '48px 16px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
              WHAT OUR MEMBERS SAY
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px'
            }}>
              {[
                { name: 'John Smith', role: 'Fitness Coach', text: 'Best wholesale supplier in the industry. Quality products and exceptional service.' },
                { name: 'Sarah Johnson', role: 'Gym Owner', text: 'The ambassador program has been a game-changer for our business. Highly recommended!' },
                { name: 'Mike Davis', role: 'Personal Trainer', text: 'Reliable, professional, and always going the extra mile for their customers.' }
              ].map((testimonial, idx) => (
                <div key={idx} style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '16px'
                }}>
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} style={{ fill: '#7CFF00', color: '#7CFF00' }} />
                    ))}
                  </div>
                  <p style={{ fontSize: '12px', color: '#A9A9A9', marginBottom: '8px', fontStyle: 'italic' }}>
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p style={{ fontWeight: 'bold', fontSize: '12px' }}>{testimonial.name}</p>
                    <p style={{ fontSize: '11px', color: '#A9A9A9' }}>{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          padding: '48px 16px',
          background: 'linear-gradient(to right, rgba(124, 255, 0, 0.1), rgba(124, 255, 0, 0.05))',
          borderTop: '1px solid rgba(124, 255, 0, 0.3)',
          borderBottom: '1px solid rgba(124, 255, 0, 0.3)'
        }}>
          <div style={{ maxWidth: '1024px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
              READY TO FUEL YOUR POTENTIAL?
            </h2>
            <p style={{ fontSize: '14px', color: '#A9A9A9', marginBottom: '16px' }}>
              Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.
            </p>
            <a href="/register" style={{
              padding: '12px 24px',
              background: '#7CFF00',
              color: '#111111',
              fontWeight: 'bold',
              fontSize: '14px',
              borderRadius: '8px',
              textDecoration: 'none',
              display: 'inline-block'
            }}>
              GET STARTED TODAY
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          background: 'rgba(0, 0, 0, 0.5)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '32px 16px'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
              marginBottom: '16px'
            }}>
              <div>
                <div style={{
                  height: '24px',
                  width: '64px',
                  background: 'linear-gradient(to right, #7CFF00, #6BFF00)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '10px',
                  color: '#111111',
                  marginBottom: '8px'
                }}>
                  GG
                </div>
                <p style={{ fontSize: '12px', color: '#A9A9A9' }}>
                  Premium performance nutrition for dedicated athletes and fitness enthusiasts.
                </p>
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '8px' }}>QUICK LINKS</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>About Us</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Products</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Brands</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '8px' }}>SUPPORT</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>FAQs</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Shipping Info</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Returns</a></li>
                  <li><a href="#" style={{ fontSize: '12px', color: '#A9A9A9', textDecoration: 'none' }}>Terms & Conditions</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '8px' }}>FOLLOW US</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a href="#" style={{
                    width: '24px',
                    height: '24px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>f</a>
                  <a href="#" style={{
                    width: '24px',
                    height: '24px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>𝕏</a>
                  <a href="#" style={{
                    width: '24px',
                    height: '24px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>📷</a>
                  <a href="#" style={{
                    width: '24px',
                    height: '24px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    textDecoration: 'none',
                    color: '#FFFFFF'
                  }}>▶</a>
                </div>
              </div>
            </div>
            <div style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              paddingTop: '16px',
              textAlign: 'center',
              fontSize: '12px',
              color: '#A9A9A9'
            }}>
              <p>&copy; 2026 Gorilla Gear Nutrition. All rights reserved. | Powered by Strength. Backed by Quality.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
