import React from 'react';
import { Link } from 'react-router-dom';

export const Homepage: React.FC = () => {
  const features = [
    {
      icon: '🚤',
      title: 'Instant Booking',
      description: 'Book your spot in seconds with our AI-powered recommendation engine.'
    },
    {
      icon: '🏆',
      title: 'Premium Waters',
      description: 'Access to exclusive, crystal-clear dam locations with perfect conditions.'
    },
    {
      icon: '💎',
      title: 'Zero Hidden Fees',
      description: 'What you see is what you pay. Transparent pricing, always.'
    },
    {
      icon: '🎯',
      title: 'Perfect Match',
      description: 'Smart location matching based on your skill level and preferences.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section bg-gradient-hero">
        {/* Animated Background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{
            position: 'absolute',
            top: '0',
            left: '-1rem',
            width: '18rem',
            height: '18rem',
            background: 'rgba(168, 85, 247, 0.4)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} className="animate-blob"></div>
          <div style={{
            position: 'absolute',
            top: '0',
            right: '-1rem',
            width: '18rem',
            height: '18rem',
            background: 'rgba(245, 158, 11, 0.4)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} className="animate-blob animation-delay-2000"></div>
          <div style={{
            position: 'absolute',
            bottom: '-2rem',
            left: '5rem',
            width: '18rem',
            height: '18rem',
            background: 'rgba(236, 72, 153, 0.4)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} className="animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div className="text-center space-y-8">
            {/* Logo/Icon */}
            <div className="flex justify-center">
              <div style={{
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                backdropFilter: 'blur(10px)',
              }}>
                <svg style={{ width: '4rem', height: '4rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
            </div>
            
            <h1 className="text-hero text-white" style={{ 
              background: 'linear-gradient(135deg, #ffffff 0%, #67e8f9 50%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Perfect Waters
              <br />
              <span style={{
                background: 'linear-gradient(135deg, #67e8f9 0%, #3b82f6 50%, #a855f7 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }} className="animate-pulse-glow">
                Await You
              </span>
            </h1>
            
            <p className="text-xl text-slate-200" style={{ maxWidth: '64rem', margin: '0 auto', fontWeight: 300 }}>
              Experience next-generation dam booking with AI-powered recommendations. 
              <span className="text-cyan-300" style={{ fontWeight: 500 }}>Crystal clear waters</span>, 
              <span className="text-cyan-300" style={{ fontWeight: 500 }}> perfect conditions</span>, 
              unforgettable adventures.
            </p>
            
            <div className="flex flex-col space-y-4" style={{ gap: '1.5rem', alignItems: 'center' }}>
              <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
                Start Booking
              </Link>
              <Link to="/about" className="btn btn-secondary" style={{ fontSize: '1.125rem', padding: '1rem 2.5rem' }}>
                Learn More
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)'
        }} className="animate-float">
          <svg style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>
        {/* Background Elements */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{
            position: 'absolute',
            top: '5rem',
            left: '2.5rem',
            width: '16rem',
            height: '16rem',
            background: 'rgba(59, 130, 246, 0.1)',
            borderRadius: '50%',
            filter: 'blur(60px)'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '5rem',
            right: '2.5rem',
            width: '16rem',
            height: '16rem',
            background: 'rgba(168, 85, 247, 0.1)',
            borderRadius: '50%',
            filter: 'blur(60px)'
          }}></div>
        </div>

        <div className="container" style={{ position: 'relative' }}>
          <div className="text-center" style={{ marginBottom: '5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.5rem 1rem',
              background: '#dbeafe',
              color: '#1e40af',
              fontSize: '0.875rem',
              fontWeight: 500,
              borderRadius: '2rem',
              marginBottom: '1.5rem'
            }}>
              ✨ Next-Generation Booking Experience
            </div>
            <h2 className="text-4xl text-slate-900" style={{ 
              fontWeight: 900,
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              <span style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Why Choose
              </span>
              <br />AquaBooking?
            </h2>
            <p className="text-xl text-slate-600" style={{ 
              maxWidth: '64rem',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Revolutionary technology meets pristine waters. Experience the future of 
              water sports booking with AI-powered matching and premium locations.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card"
                style={{
                  position: 'relative',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(148, 163, 184, 0.3)',
                  cursor: 'pointer'
                }}
              >
                {/* Icon */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{
                    width: '4rem',
                    height: '4rem',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                    borderRadius: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.875rem',
                    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
                    transition: 'transform 0.3s ease'
                  }}>
                    {feature.icon}
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-2xl text-slate-900" style={{ 
                    fontWeight: 700,
                    marginBottom: '1rem'
                  }}>
                    {feature.title}
                  </h3>
                  <p className="text-slate-600" style={{ lineHeight: 1.6 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 0',
        background: 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)'
      }}>
        <div className="container text-center">
          <h2 className="text-4xl text-white" style={{ fontWeight: 700, marginBottom: '1.5rem' }}>
            Ready to Hit the Water?
          </h2>
          <p className="text-xl" style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            marginBottom: '2rem',
            maxWidth: '32rem',
            margin: '0 auto 2rem auto'
          }}>
            Join thousands of water sports enthusiasts who trust AquaBooking 
            for their perfect day on the water. Book your adventure today!
          </p>
          <Link
            to="/login"
            className="btn"
            style={{
              background: 'white',
              color: '#2563eb',
              fontSize: '1.125rem',
              padding: '1rem 2rem',
              fontWeight: 600,
              boxShadow: '0 10px 25px rgba(255, 255, 255, 0.2)'
            }}
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section section-dark">
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{
            position: 'absolute',
            top: '2.5rem',
            left: '2.5rem',
            width: '8rem',
            height: '8rem',
            background: 'rgba(6, 182, 212, 0.2)',
            borderRadius: '50%'
          }} className="animate-pulse-glow"></div>
          <div style={{
            position: 'absolute',
            bottom: '2.5rem',
            right: '2.5rem',
            width: '12rem',
            height: '12rem',
            background: 'rgba(59, 130, 246, 0.2)',
            borderRadius: '50%'
          }} className="animate-pulse-glow animation-delay-2000"></div>
        </div>

        <div className="container" style={{ position: 'relative' }}>
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="text-4xl text-white" style={{ fontWeight: 900, marginBottom: '1rem' }}>
              Trusted by <span style={{
                background: 'linear-gradient(135deg, #67e8f9 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>Thousands</span>
            </h2>
            <p className="text-xl" style={{ color: '#cbd5e1' }}>Join the community that's revolutionizing water sports</p>
          </div>

          <div className="grid grid-cols-3 gap-8 text-center">
            <div className="card-glass" style={{ padding: '2rem' }}>
              <div className="text-6xl" style={{ 
                fontWeight: 900,
                background: 'linear-gradient(135deg, #67e8f9 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem'
              }}>
                50+
              </div>
              <div className="text-xl text-white" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Premium Locations</div>
              <div style={{ color: '#cbd5e1' }}>Exclusive access to the finest waters</div>
            </div>
            <div className="card-glass" style={{ padding: '2rem' }}>
              <div className="text-6xl" style={{ 
                fontWeight: 900,
                background: 'linear-gradient(135deg, #10b981 0%, #67e8f9 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem'
              }}>
                10k+
              </div>
              <div className="text-xl text-white" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Happy Athletes</div>
              <div style={{ color: '#cbd5e1' }}>Wakeboarders & skiers love us</div>
            </div>
            <div className="card-glass" style={{ padding: '2rem' }}>
              <div className="text-6xl" style={{ 
                fontWeight: 900,
                background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '1rem'
              }}>
                100%
              </div>
              <div className="text-xl text-white" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Satisfaction Rate</div>
              <div style={{ color: '#cbd5e1' }}>Perfect experiences, every time</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};