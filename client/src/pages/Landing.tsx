import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useQuoteCart } from '@/hooks/useQuoteCart';
import { getLoginUrl } from '@/const';
import {
  Menu,
  X,
  Star,
  ShoppingCart,
} from 'lucide-react';
import { useLocation } from 'wouter';

export default function Landing() {
  const { isAuthenticated, user } = useAuth();
  const { getTotalItems } = useQuoteCart();
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setCartCount(getTotalItems());
    const interval = setInterval(() => {
      setCartCount(getTotalItems());
    }, 500);
    return () => clearInterval(interval);
  }, [getTotalItems]);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth < 1024;

  // Brand colors from design system
  const colors = {
    primary: '#000000',
    accent: '#FFFFFF',
    background: '#FFFFFF',
    dark: '#000000',
    lightGrey: '#F5F5F5',
    border: '#E0E0E0',
  };

  const headerLinks = [
    { label: 'SHOP', href: '/catalogue' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const mobileMenuLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'SHOP', href: '/catalogue' },
    { label: 'QUOTE REQUEST', href: '/quote-builder' },
    { label: 'CONTACT', href: '#contact' },
  ];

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
        height: isMobile ? '64px' : '80px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          width: '100%',
          padding: isMobile ? '0 16px' : '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Logo - Left Aligned, Larger */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/manus-storage/logo_extracted_4b89a541.png" alt="Gorilla Gear Nutrition" style={{
              height: isMobile ? '48px' : '64px',
              width: 'auto',
              objectFit: 'contain'
            }} />
          </div>

          {/* Mobile Menu Toggle */}
          {isMobile && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                marginLeft: 'auto'
              }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}

          {/* Right Navigation - Desktop Only */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center', marginLeft: 'auto' }}>
              {headerLinks.map((link) => (
                <a key={link.label} href={link.href} style={{ fontSize: '13px', fontWeight: '600', textDecoration: 'none', color: '#000000', letterSpacing: '0.5px' }}>
                  {link.label}
                </a>
              ))}

              {/* Cart Icon */}
              {isAuthenticated && (
                <button
                  onClick={() => setLocation('/quote-request')}
                  style={{
                    position: 'relative',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px'
                  }}
                  title="View Quote Cart"
                >
                  <ShoppingCart size={20} color="#000000" />
                  {cartCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      backgroundColor: '#000000',
                      color: '#FFFFFF',
                      borderRadius: '50%',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 'bold'
                    }}>
                      {cartCount}
                    </span>
                  )}
                </button>
              )}
              
              {/* Auth Buttons */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {isAuthenticated ? (
                  <>
                    {user?.role === 'admin' && user?.role !== undefined && (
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
                    {user?.role === 'ambassador' && user?.role !== undefined && (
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
                    {user?.role === 'customer' && user?.role !== undefined && (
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
                  </>
                )}
              </div>
            </div>
          )}

          {/* Mobile Auth Buttons */}
          {isMobile && (
            <div style={{ display: 'flex', gap: '4px' }}>
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' && user?.role !== undefined && (
                    <a href="/admin-dashboard" style={{
                      padding: '6px 12px',
                      border: '1.5px solid #000000',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      color: '#000000',
                      letterSpacing: '0.5px'
                    }}>ADMIN</a>
                  )}
                  {user?.role === 'ambassador' && user?.role !== undefined && (
                    <a href="/ambassador-dashboard" style={{
                      padding: '6px 12px',
                      border: '1.5px solid #000000',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      color: '#000000',
                      letterSpacing: '0.5px'
                    }}>AMBASSADOR</a>
                  )}
                  {user?.role === 'customer' && user?.role !== undefined && (
                    <a href="/dashboard" style={{
                      padding: '6px 12px',
                      border: '1.5px solid #000000',
                      borderRadius: '4px',
                      fontSize: '11px',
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
                    padding: '6px 12px',
                    border: '1.5px solid #000000',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    color: '#000000',
                    letterSpacing: '0.5px'
                  }}>LOGIN</a>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* MOBILE MENU */}
      {/* MOBILE MENU */}
      {isMobile && mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '64px',
          left: 0,
          right: 0,
          background: '#FFFFFF',
          borderBottom: '1px solid #E0E0E0',
          zIndex: 40,
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {mobileMenuLinks.map((link) => {
            const isActionLink = link.href.startsWith('/');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontSize: '14px',
                  fontWeight: isActionLink ? '700' : '600',
                  textDecoration: 'none',
                  color: isActionLink ? '#000000' : '#666666',
                  padding: isActionLink ? '12px 12px' : '12px 0',
                  borderBottom: '1px solid #F5F5F5',
                  backgroundColor: isActionLink ? '#F5F5F5' : 'transparent',
                  marginLeft: isActionLink ? '-16px' : '0',
                  marginRight: isActionLink ? '-16px' : '0',
                  display: 'block'
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}

      {/* MAIN CONTENT */}
      <main style={{ paddingTop: isMobile ? '64px' : '72px' }}>
        {/* HERO SECTION */}
        <section style={{
          padding: isMobile ? '40px 16px' : '80px 24px',
          background: '#FFFFFF',
          display: 'flex',
          alignItems: 'center'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: isMobile ? '32px' : '60px',
            alignItems: 'center'
          }}>
            {/* Left Content */}
            <div>
              <p style={{
                color: '#666666',
                fontWeight: '600',
                fontSize: isMobile ? '11px' : '13px',
                letterSpacing: '1.5px',
                marginBottom: '12px',
                textTransform: 'uppercase'
              }}>
                PREMIUM SUPPLEMENTS • UNMATCHED PERFORMANCE
              </p>
              <h1 style={{
                fontSize: isMobile ? '32px' : '48px',
                fontWeight: '900',
                marginBottom: '20px',
                color: '#000000',
                lineHeight: '1.2'
              }}>
                FUEL YOUR POTENTIAL
              </h1>
              <h2 style={{
                fontSize: isMobile ? '20px' : '28px',
                fontWeight: '700',
                marginBottom: '20px',
                color: '#000000'
              }}>
                BUILT TO PERFORM
              </h2>
              <p style={{
                fontSize: isMobile ? '14px' : '16px',
                color: '#666666',
                marginBottom: '24px',
                lineHeight: '1.8'
              }}>
                High-quality performance nutrition for dedicated athletes and fitness enthusiasts. Exclusive wholesale pricing for approved members.
              </p>

              {/* CTA Buttons */}
              <div style={{
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                gap: '16px'
              }}>
                <a href="/register" style={{
                  padding: isMobile ? '12px 24px' : '14px 32px',
                  background: '#000000',
                  color: '#FFFFFF',
                  fontWeight: '700',
                  fontSize: isMobile ? '13px' : '14px',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  letterSpacing: '0.5px',
                  border: 'none',
                  cursor: 'pointer'
                }}>
                  APPLY FOR MEMBERSHIP
                </a>
                <a href="/catalogue" style={{
                  padding: isMobile ? '12px 24px' : '14px 32px',
                  border: '2px solid #000000',
                  color: '#000000',
                  fontWeight: '700',
                  fontSize: isMobile ? '13px' : '14px',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  letterSpacing: '0.5px'
                }}>
                  BROWSE PRODUCTS
                </a>
              </div>
            </div>

            {/* Right Image */}
            {!isMobile && (
              <div style={{
                height: '400px',
                background: '#F5F5F5',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#CCCCCC',
                fontSize: '14px'
              }}>
                Premium Athlete Image
              </div>
            )}
          </div>
        </section>

        {/* WHY CHOOSE US - FEATURES */}
        <section style={{
          padding: isMobile ? '40px 16px' : '60px 24px',
          background: '#FFFFFF',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '12px' : '16px',
              marginTop: isMobile ? '32px' : '60px'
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
                    padding: isMobile ? '16px' : '20px',
                    transition: 'all 200ms'
                  }}>
                    <img src={item.icon} alt={item.title} style={{ height: isMobile ? '32px' : '40px', width: isMobile ? '32px' : '40px', marginBottom: '12px', objectFit: 'contain' }} />
                    <p style={{ fontWeight: '700', fontSize: isMobile ? '12px' : '13px', marginBottom: '6px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</p>
                    <p style={{ fontSize: isMobile ? '12px' : '13px', color: '#999999' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section id="brands" style={{
          padding: isMobile ? '40px 16px' : '60px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '28px', fontWeight: '700', textAlign: 'center', marginBottom: isMobile ? '32px' : '48px', color: '#000000' }}>
              TRUSTED PREMIUM BRANDS
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)',
              gap: isMobile ? '12px' : '20px'
            }}>
              {['KEIFEI PHARMACEUTICALS', 'OUROBOROS LABS', 'COOPER PHARMACEUTICALS', 'NOVA LABS', 'HD LABS', 'UPA LABS'].map((brand, idx) => (
                <div key={idx} style={{
                  height: isMobile ? '60px' : '80px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '12px' : '14px',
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
        <section id="products" style={{ padding: isMobile ? '40px 16px' : '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: '#000000' }}>
              SHOP TOP CATEGORIES
            </h2>
            <div style={{
              width: '60px',
              height: '3px',
              background: '#000000',
              margin: '0 auto ' + (isMobile ? '32px' : '60px')
            }} />
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)',
              gap: isMobile ? '12px' : '20px'
            }}>
              {['PROTEIN', 'PRE-WORKOUT', 'CREATINE', 'ACCESSORIES', 'WEIGHT GAINERS'].map((category, idx) => (
                <div key={idx} style={{
                  height: isMobile ? '120px' : '150px',
                  background: '#F5F5F5',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '12px' : '14px',
                  fontWeight: '600',
                  color: '#999999',
                  textAlign: 'center',
                  padding: '12px'
                }}>
                  {category}
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: isMobile ? '32px' : '60px' }}>
              <a href="/catalogue" style={{
                padding: isMobile ? '12px 24px' : '14px 32px',
                border: '2px solid #000000',
                color: '#000000',
                fontWeight: '700',
                fontSize: isMobile ? '13px' : '14px',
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
          padding: isMobile ? '40px 16px' : '80px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: '700', textAlign: 'center', marginBottom: isMobile ? '32px' : '60px', color: '#000000' }}>
              HOW IT WORKS
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? '16px' : '20px'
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
                  padding: isMobile ? '20px' : '28px',
                  textAlign: 'center'
                }}>
                  <img src={item.icon} alt={item.title} style={{ height: isMobile ? '40px' : '48px', width: isMobile ? '40px' : '48px', margin: '0 auto 16px', objectFit: 'contain' }} />
                  <h3 style={{ fontWeight: '700', fontSize: isMobile ? '13px' : '14px', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</h3>
                  <p style={{ fontSize: isMobile ? '12px' : '13px', color: '#999999' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why" style={{ padding: isMobile ? '40px 16px' : '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: '700', textAlign: 'center', marginBottom: isMobile ? '32px' : '60px', color: '#000000' }}>
              WHY CHOOSE GORILLA GEAR NUTRITION?
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? '16px' : '20px'
            }}>
              {[
                { icon: '/manus-storage/icon-exclusive-access_2b26e5b5.png', title: 'EXCLUSIVE ACCESS', desc: 'Wholesale pricing for approved members only' },
                { icon: '/manus-storage/icon-premium-quality_5556386c.png', title: 'PREMIUM QUALITY', desc: '100% authentic products from leading brands' },
                { icon: '/manus-storage/icon-fast-delivery_e653eca4.png', title: 'FAST DELIVERY', desc: 'Reliable nationwide delivery to your doorstep' },
                { icon: '/manus-storage/icon-dedicated-support_41a8de40.png', title: 'DEDICATED SUPPORT', desc: 'Expert team here to support your success' }
              ].map((item, idx) => {
                return (
                  <div key={idx} style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                      <img src={item.icon} alt={item.title} style={{ height: isMobile ? '36px' : '48px', width: isMobile ? '36px' : '48px', objectFit: 'contain' }} />
                    </div>
                    <h3 style={{ fontWeight: '700', fontSize: isMobile ? '13px' : '14px', marginBottom: '8px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</h3>
                    <p style={{ fontSize: isMobile ? '12px' : '13px', color: '#999999' }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AMBASSADOR PROGRAM */}
        <section id="ambassador" style={{
          padding: isMobile ? '40px 16px' : '80px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: isMobile ? '32px' : '60px',
              alignItems: 'center'
            }}>
              {/* Left Image */}
              {!isMobile && (
                <div style={{
                  height: '400px',
                  background: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#CCCCCC',
                  fontSize: '14px'
                }}>
                  Ambassador Image
                </div>
              )}

              {/* Right Content */}
              <div>
                <p style={{ color: '#666666', fontWeight: '600', fontSize: isMobile ? '11px' : '13px', letterSpacing: '1.5px', marginBottom: '12px', textTransform: 'uppercase' }}>
                  EARN • INSPIRE • GROW
                </p>
                <h2 style={{ fontSize: isMobile ? '28px' : '36px', fontWeight: '700', marginBottom: '20px', color: '#000000' }}>
                  JOIN OUR AMBASSADOR PROGRAM
                </h2>
                <p style={{ fontSize: isMobile ? '14px' : '16px', color: '#666666', marginBottom: '24px', lineHeight: '1.8' }}>
                  Partner with Gorilla Gear Nutrition and earn 5% commission on every successful referral. It's our way of rewarding your influence.
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '24px'
                }}>
                  {[
                    { title: '5%', subtitle: 'COMMISSION', desc: 'On every sale' },
                    { title: 'UNIQUE LINK', subtitle: '', desc: 'Share your code' },
                    { title: 'FREE SHIPPING', subtitle: '', desc: 'For referrals' },
                    { title: 'REAL-TIME TRACKING', subtitle: '', desc: 'Monitor earnings' }
                  ].map((item, idx) => (
                    <div key={idx} style={{
                      background: '#FFFFFF',
                      border: '1px solid #E0E0E0',
                      borderRadius: '8px',
                      padding: isMobile ? '12px' : '16px'
                    }}>
                      <div style={{ fontSize: isMobile ? '16px' : '18px', fontWeight: '700', color: '#000000', marginBottom: '4px' }}>
                        {item.title}
                      </div>
                      <p style={{ fontSize: isMobile ? '10px' : '11px', fontWeight: '600', color: '#000000', letterSpacing: '0.5px' }}>{item.subtitle}</p>
                      <p style={{ fontSize: isMobile ? '11px' : '12px', color: '#999999' }}>{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '16px' }}>
                  <a href="/register" style={{
                    padding: isMobile ? '12px 24px' : '14px 32px',
                    background: '#000000',
                    color: '#FFFFFF',
                    fontWeight: '700',
                    fontSize: isMobile ? '13px' : '14px',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    textAlign: 'center',
                    letterSpacing: '0.5px'
                  }}>
                    APPLY NOW
                  </a>
                  <a href="#" style={{
                    padding: isMobile ? '12px 24px' : '14px 32px',
                    border: '2px solid #000000',
                    color: '#000000',
                    fontWeight: '700',
                    fontSize: isMobile ? '13px' : '14px',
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
        <section style={{ padding: isMobile ? '40px 16px' : '80px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: '700', textAlign: 'center', marginBottom: isMobile ? '32px' : '60px', color: '#000000' }}>
              WHAT OUR MEMBERS SAY
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
              gap: isMobile ? '16px' : '20px'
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
                  padding: isMobile ? '16px' : '24px'
                }}>
                  <img src="/manus-storage/icon-testimonial_c01f3218.png" alt="Quote" style={{ height: '20px', width: '20px', marginBottom: '12px', objectFit: 'contain' }} />
                  <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} style={{ fill: '#000000', color: '#000000' }} />
                    ))}
                  </div>
                  <p style={{ fontSize: isMobile ? '13px' : '14px', color: '#666666', marginBottom: '16px', fontStyle: 'italic', lineHeight: '1.6' }}>
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p style={{ fontWeight: '700', fontSize: isMobile ? '12px' : '13px', color: '#000000', letterSpacing: '0.5px' }}>{testimonial.name}</p>
                    <p style={{ fontSize: isMobile ? '11px' : '12px', color: '#999999' }}>{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{
          padding: isMobile ? '40px 16px' : '80px 24px',
          background: '#000000',
          color: '#FFFFFF'
        }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: isMobile ? '24px' : '36px', fontWeight: '700', marginBottom: '12px', color: '#FFFFFF' }}>
              READY TO FUEL YOUR POTENTIAL?
            </h2>
            <p style={{ fontSize: isMobile ? '14px' : '16px', color: '#CCCCCC', marginBottom: '24px' }}>
              Join thousands of satisfied members enjoying exclusive wholesale pricing and premium products.
            </p>
            <a href="/register" style={{
              padding: isMobile ? '12px 24px' : '14px 32px',
              background: '#FFFFFF',
              color: '#000000',
              fontWeight: '700',
              fontSize: isMobile ? '13px' : '14px',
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
          padding: isMobile ? '32px 16px' : '60px 24px',
          background: '#F5F5F5',
          borderTop: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '24px' : '40px',
              marginBottom: '40px'
            }}>
              {[
                {
                  title: 'ABOUT',
                  links: ['Our Story', 'Why Us', 'Careers']
                },
                {
                  title: 'SUPPORT',
                  links: ['Contact Us', 'FAQ', 'Terms & Conditions']
                },
                {
                  title: 'FOLLOW US',
                  links: ['Instagram', 'Facebook', 'LinkedIn']
                },
                {
                  title: 'QUICK LINKS',
                  links: ['Products', 'Ambassador', 'Dashboard']
                }
              ].map((column, idx) => (
                <div key={idx}>
                  <h3 style={{ fontSize: '12px', fontWeight: '700', marginBottom: '12px', color: '#000000', letterSpacing: '0.5px' }}>
                    {column.title}
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {column.links.map((link, linkIdx) => (
                      <li key={linkIdx} style={{ marginBottom: '8px' }}>
                        <a href="#" style={{ fontSize: '12px', color: '#666666', textDecoration: 'none' }}>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{
              borderTop: '1px solid #E0E0E0',
              paddingTop: '24px',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '12px', color: '#999999' }}>
                © 2026 Gorilla Gear Nutrition. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
