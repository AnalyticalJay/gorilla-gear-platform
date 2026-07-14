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
                      <>
                        <a href="/my-quotes" style={{
                          padding: '8px 16px',
                          border: '1.5px solid #000000',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          textDecoration: 'none',
                          color: '#000000',
                          letterSpacing: '0.5px'
                        }}>MY QUOTES</a>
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
                      </>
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
            <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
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
                fontWeight: isMobile ? '950' : '900',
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
                gap: '16px',
                justifyContent: isMobile ? 'center' : 'flex-start'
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
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #DC143C 0%, #FFD700 100%)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(220, 20, 60, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#000000';
                  e.currentTarget.style.boxShadow = 'none';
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
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: isMobile ? '300px' : 'auto'
            }}>
              <img 
                src="/manus-storage/GorillaGearNutritionA3DTFPrint(Back)_7a1b4012.jpeg" 
                alt="Gorilla Gear Nutrition - Premium Supplements" 
                loading="lazy"
                decoding="async"
                style={{
                  width: isMobile ? '100%' : '100%',
                  height: 'auto',
                  maxHeight: isMobile ? '300px' : '500px',
                  objectFit: 'contain'
                }}
              />
            </div>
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
                { icon: '/manus-storage/icon-exclusive-access_2b26e5b5.png', title: 'EXCLUSIVE ACCESS' },
                { icon: '/manus-storage/icon-premium-quality_5556386c.png', title: 'PREMIUM QUALITY' },
                { icon: '/manus-storage/icon-fast-delivery_e653eca4.png', title: 'FAST DELIVERY' },
                { icon: '/manus-storage/icon-dedicated-support_41a8de40.png', title: 'DEDICATED SUPPORT' }
              ].map((item, idx) => {
                return (
                  <div key={idx} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    transition: 'all 200ms'
                  }}>
                    <img src={item.icon} alt={item.title} style={{ height: isMobile ? '32px' : '40px', width: isMobile ? '32px' : '40px', marginBottom: '16px', objectFit: 'contain' }} />
                    <p style={{ fontWeight: '700', fontSize: isMobile ? '12px' : '13px', color: '#000000', letterSpacing: '0.5px' }}>{item.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* TRUSTED BRANDS */}
        <section id="brands" style={{
          padding: isMobile ? '40px 16px' : '60px 24px',
          background: '#1a1a1a',
          borderTop: '1px solid #E0E0E0',
          borderBottom: '1px solid #E0E0E0'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ 
              fontSize: isMobile ? '28px' : '48px', 
              fontWeight: '900', 
              textAlign: 'center', 
              marginBottom: isMobile ? '48px' : '80px',
              background: 'linear-gradient(135deg, #DC143C 0%, #FFD700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '2px'
            }}>
              TRUSTED PREMIUM BRANDS
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : isTablet ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)',
              gap: isMobile ? '12px' : '20px'
            }}>
              {[
                { logo: '/manus-storage/KeifeiLabs_f43f1ae5.webp', alt: 'Keifei Labs' },
                { logo: '/manus-storage/Ourobroslabs_ab9acda7.jpg', alt: 'Ouroboros Labs' },
                { logo: '/manus-storage/Cooperpharma_6c233c01.png', alt: 'Cooper Pharma' },
                { logo: '/manus-storage/NovaLabs_785cd80d.webp', alt: 'Nova Labs' },
                { logo: '/manus-storage/HDLABS_13291a0b.webp', alt: 'HD Labs' }
              ].map((brand, idx) => (
                <div key={idx} style={{
                  height: isMobile ? '80px' : '120px',
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px',
                  filter: 'brightness(1.2)'
                }}>
                  <img 
                    src={brand.logo} 
                    alt={brand.alt} 
                    loading="lazy"
                    decoding="async"
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} 
                  />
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
              {[
                { name: 'ORALS', image: '/manus-storage/Oralsanabolics_546cd746.jpg' },
                { name: 'INJECTABLES', image: '/manus-storage/Injectables_92d9e1af.png' },
                { name: 'SARMS', image: '/manus-storage/SARMS_d17e3d36.png' },
                { name: 'PEPTIDES', image: '/manus-storage/peptides_ad793cc3.png' },
                { name: 'PHARMACEUTICALS', image: '/manus-storage/images(47)_bcd3cd00.jpg' }
              ].map((category, idx) => (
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
                  padding: '12px',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {category.image ? (
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  ) : (
                    <span>{category.name}</span>
                  )}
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
          padding: isMobile ? '60px 16px' : '100px 24px',
          background: '#1a1a1a',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ 
              fontSize: isMobile ? '28px' : '48px', 
              fontWeight: '900', 
              textAlign: 'center', 
              marginBottom: isMobile ? '48px' : '80px',
              background: 'linear-gradient(135deg, #DC143C 0%, #FFD700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '2px'
            }}>
              HOW IT WORKS
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
              gap: isMobile ? '24px' : '32px',
              position: 'relative'
            }}>
              {/* Mobile Vertical Connector Line */}
              {isMobile && (
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: '0',
                  width: '2px',
                  height: '100%',
                  background: 'linear-gradient(180deg, transparent 0%, #D4A574 10%, #8B1538 50%, #D4A574 90%, transparent 100%)',
                  transform: 'translateX(-50%)',
                  zIndex: 0
                }} />
              )}
              
              {/* Desktop Animated Arrows */}
              {!isMobile && !isTablet && (
                <>
                  {/* Arrow 1->2 */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '25%',
                    width: '20%',
                    height: '2px',
                    background: 'linear-gradient(90deg, #D4A574 0%, #8B1538 50%, #D4A574 100%)',
                    transform: 'translateY(-50%)',
                    zIndex: 0,
                    animation: 'flowArrow 2s ease-in-out infinite'
                  }}>
                    <div style={{
                      position: 'absolute',
                      right: '-8px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '0',
                      height: '0',
                      borderLeft: '8px solid #D4A574',
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent'
                    }} />
                  </div>
                  
                  {/* Arrow 2->3 */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '20%',
                    height: '2px',
                    background: 'linear-gradient(90deg, #D4A574 0%, #8B1538 50%, #D4A574 100%)',
                    transform: 'translateY(-50%)',
                    zIndex: 0,
                    animation: 'flowArrow 2s ease-in-out infinite 0.4s'
                  }}>
                    <div style={{
                      position: 'absolute',
                      right: '-8px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '0',
                      height: '0',
                      borderLeft: '8px solid #D4A574',
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent'
                    }} />
                  </div>
                  
                  {/* Arrow 3->4 */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '75%',
                    width: '20%',
                    height: '2px',
                    background: 'linear-gradient(90deg, #D4A574 0%, #8B1538 50%, #D4A574 100%)',
                    transform: 'translateY(-50%)',
                    zIndex: 0,
                    animation: 'flowArrow 2s ease-in-out infinite 0.8s'
                  }}>
                    <div style={{
                      position: 'absolute',
                      right: '-8px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '0',
                      height: '0',
                      borderLeft: '8px solid #D4A574',
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent'
                    }} />
                  </div>
                </>
              )}
              
              {/* Tablet Vertical Arrows */}
              {isTablet && (
                <>
                  {/* Arrow 1->3 (down) */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '2px',
                    height: '40px',
                    background: 'linear-gradient(180deg, #D4A574 0%, #8B1538 50%, #D4A574 100%)',
                    transform: 'translate(-50%, 0)',
                    zIndex: 0,
                    animation: 'flowArrowVertical 2s ease-in-out infinite'
                  }}>
                    <div style={{
                      position: 'absolute',
                      bottom: '-8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '0',
                      height: '0',
                      borderTop: '8px solid #D4A574',
                      borderLeft: '5px solid transparent',
                      borderRight: '5px solid transparent'
                    }} />
                  </div>
                  
                  {/* Arrow 2->4 (down) */}
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    right: '25%',
                    width: '2px',
                    height: '40px',
                    background: 'linear-gradient(180deg, #D4A574 0%, #8B1538 50%, #D4A574 100%)',
                    transform: 'translate(50%, 0)',
                    zIndex: 0,
                    animation: 'flowArrowVertical 2s ease-in-out infinite 0.4s'
                  }}>
                    <div style={{
                      position: 'absolute',
                      bottom: '-8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '0',
                      height: '0',
                      borderTop: '8px solid #D4A574',
                      borderLeft: '5px solid transparent',
                      borderRight: '5px solid transparent'
                    }} />
                  </div>
                </>
              )}
              {[
                { icon: '/manus-storage/icon-how-it-works-1_5abc1e0d.png', title: 'APPLY', desc: 'Complete our membership application form', step: '01' },
                { icon: '/manus-storage/icon-how-it-works-2_10caf63c.png', title: 'VERIFY', desc: 'We verify your business details', step: '02' },
                { icon: '/manus-storage/icon-how-it-works-3_242953de.png', title: 'APPROVE', desc: 'Get instant access to wholesale pricing', step: '03' },
                { icon: '/manus-storage/icon-how-it-works-4_f4f70bda.png', title: 'SHOP', desc: 'Browse and order from our catalogue', step: '04' }
              ].map((item, idx) => (
                <div key={idx} style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '2px solid',
                  borderImage: 'linear-gradient(135deg, #8B1538 0%, #D4A574 100%) 1',
                  borderRadius: '12px',
                  padding: isMobile ? '20px 16px' : '28px 20px',
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  transform: 'translateY(0) scale(1)',
                  boxShadow: '0 0 20px rgba(212, 165, 116, 0.15)',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(139, 21, 56, 0.4), 0 0 30px rgba(212, 165, 116, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(212, 165, 116, 0.15)';
                }}>
                  {/* Step Number */}
                  <div style={{
                    position: 'absolute',
                    top: '-16px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #8B1538 0%, #D4A574 100%)',
                    color: '#FFFFFF',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '950',
                    fontSize: '20px',
                    letterSpacing: '1px',
                    boxShadow: '0 4px 12px rgba(139, 21, 56, 0.4)'
                  }}>
                    {item.step}
                  </div>
                  
                  <img src={item.icon} alt={item.title} style={{ height: isMobile ? '40px' : '52px', width: isMobile ? '40px' : '52px', margin: isMobile ? '32px auto 12px' : '12px auto 16px', objectFit: 'contain', filter: 'brightness(1.2)' }} />
                  <h3 style={{ fontWeight: '900', fontSize: isMobile ? '14px' : '16px', marginBottom: '8px', color: '#D4A574', letterSpacing: '1px' }}>{item.title}</h3>
                  <p style={{ fontSize: isMobile ? '12px' : '13px', color: '#CCCCCC', lineHeight: '1.5' }}>{item.desc}</p>
                </div>
              ))}
            </div>
            
            {/* CTA Button Below How It Works */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: isMobile ? '48px' : '64px',
              marginBottom: isMobile ? '32px' : '48px'
            }}>
              <button onClick={() => window.location.href = '/register'} style={{
                background: 'linear-gradient(135deg, #8B1538 0%, #D4A574 100%)',
                color: '#FFFFFF',
                border: 'none',
                padding: isMobile ? '16px 32px' : '18px 48px',
                fontSize: isMobile ? '14px' : '16px',
                fontWeight: '900',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 24px rgba(139, 21, 56, 0.3)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector('.arrow-icon') as HTMLElement;
                if (arrow) arrow.style.transform = 'translateX(4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(139, 21, 56, 0.6), 0 0 30px rgba(212, 165, 116, 0.4)';
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector('.arrow-icon') as HTMLElement;
                if (arrow) arrow.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(139, 21, 56, 0.3)';
              }}>
                START YOUR JOURNEY
                <span className="arrow-icon" style={{
                  display: 'inline-block',
                  transition: 'transform 0.3s ease',
                  fontSize: '18px'
                }}>→</span>
              </button>
            </div>
          </div>
        </section>


        {/* TESTIMONIALS */}
        <section style={{ padding: isMobile ? '60px 16px' : '100px 24px', background: '#FFFFFF' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '28px' : '48px', fontWeight: '900', textAlign: 'center', marginBottom: isMobile ? '48px' : '80px', color: '#000000', letterSpacing: '1px' }}>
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
          background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/manus-storage/1146915-1920x1200-desktop-hd-bodybuilding-wallpaper-photo_6412886f.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: isMobile ? 'scroll' : 'fixed',
          color: '#FFFFFF',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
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
            {/* Logo Section - Mobile Only */}
            {isMobile && (
              <div style={{
                textAlign: 'center',
                marginBottom: '32px',
                paddingBottom: '24px',
                borderBottom: '1px solid #E0E0E0'
              }}>
                <img 
                  src="/manus-storage/logo-1_a018efa3.png" 
                  alt="Gorilla Gear Nutrition" 
                  loading="lazy"
                  decoding="async"
                  style={{
                    height: '100px',
                    width: 'auto',
                    objectFit: 'contain'
                  }}
                />
              </div>
            )}
            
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
                <div key={idx} style={{ textAlign: isMobile ? 'center' : 'left' }}>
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
