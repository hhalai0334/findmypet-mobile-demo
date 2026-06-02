// ─── AUTH SCREENS ─────────────────────────────────────────────
// Screens: Splash, Onboarding, Login, LocationPermission, ManualLocation

const { useState, useEffect, useRef } = React;
const { C, FONT, Ic, AppLogo, StatusBar, TopBar, Btn, FormField } = window;

// 1. SPLASH SCREEN
const SplashScreen = ({ navigate }) => {
  useEffect(() => {
    const t = setTimeout(() => navigate('onboarding'), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ width: 393, height: 852, background: `linear-gradient(160deg, ${C.teal} 0%, ${C.tealDark} 100%)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <div style={{ animation: 'bounce 2s ease-in-out infinite' }}>
        <AppLogo size={88} />
      </div>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: 'white', letterSpacing: -0.5 }}>FindMyLostPet</div>
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', marginTop: 6 }}>Helping reunite pets with families</div>
      </div>
      <div style={{ position: 'absolute', bottom: 56, display: 'flex', gap: 6 }}>
        {[0,1,2].map(i => <div key={i} style={{ width: i===1?20:6, height: 6, borderRadius: 3,
          background: i===1?'white':'rgba(255,255,255,0.4)', transition: 'all 0.3s' }}/>)}
      </div>
    </div>
  );
};

// 2. ONBOARDING SCREEN
const OnboardingScreen = ({ navigate }) => {
  const [step, setStep] = useState(0);
  const slides = [
    { emoji: '🗺️', title: 'Find Pets Near You', body: 'Browse lost pet reports on an interactive map. See what\'s happening in your neighborhood right now.', bg: `linear-gradient(160deg,${C.blueLight},white)` },
    { emoji: '📍', title: 'Post in Minutes', body: 'Lost your pet? Create a post in under 2 minutes and reach your entire community instantly.', bg: `linear-gradient(160deg,${C.amberLight},white)` },
    { emoji: '🤝', title: 'Community-Powered', body: 'Thousands of people helping reunite pets with their families. Every report makes a difference.', bg: `linear-gradient(160deg,${C.greenLight},white)` },
  ];
  const slide = slides[step];
  return (
    <div style={{ width: 393, height: 852, background: slide.bg, display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '0 32px', gap: 24 }}>
        <div style={{ fontSize: 72, lineHeight: 1, animation: 'bounce 0.4s ease' }}>{slide.emoji}</div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: C.text, letterSpacing: -0.5, marginBottom: 12 }}>{slide.title}</div>
          <div style={{ fontSize: 16, color: C.text2, lineHeight: 1.65 }}>{slide.body}</div>
        </div>
        {/* Dots */}
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          {slides.map((_, i) => <div key={i} style={{ height: 6, borderRadius: 3,
            width: i === step ? 22 : 6, background: i === step ? C.blue : C.border,
            transition: 'all 0.3s' }}/>)}
        </div>
      </div>
      <div style={{ padding: '0 24px 48px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Btn label={step < 2 ? 'Next' : 'Get Started'} full
          onPress={() => step < 2 ? setStep(step + 1) : navigate('login')} size="lg" />
        {step < 2 && (
          <button onClick={() => navigate('login')} style={{ background: 'none', border: 'none',
            color: C.text2, fontSize: 14, cursor: 'pointer', padding: 12, fontFamily: FONT }}>
            Skip
          </button>
        )}
      </div>
    </div>
  );
};

// 3. LOGIN SCREEN
const LoginScreen = ({ navigate }) => (
  <div style={{ width: 393, height: 852, background: C.surface, display: 'flex', flexDirection: 'column' }}>
    <StatusBar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '0 32px', gap: 0 }}>
      <AppLogo size={72} />
      <div style={{ marginTop: 24, marginBottom: 8, textAlign: 'center' }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: C.text, letterSpacing: -0.5 }}>Welcome back</div>
        <div style={{ fontSize: 15, color: C.text2, marginTop: 8, lineHeight: 1.5 }}>
          Sign in to find and report lost pets in your area
        </div>
      </div>
    </div>
    <div style={{ padding: '0 24px 56px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Google */}
      <button onClick={() => navigate('location-permission')}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
          height: 52, borderRadius: 14, border: `1.5px solid ${C.border}`, background: C.surface,
          fontSize: 16, fontWeight: 600, color: C.text, cursor: 'pointer', fontFamily: FONT }}>
        <svg width="22" height="22" viewBox="0 0 22 22">
          <path d="M21.6 11.23c0-.72-.06-1.41-.17-2.08H11v3.94h5.96a5.1 5.1 0 0 1-2.21 3.35v2.78h3.58c2.09-1.92 3.27-4.77 3.27-8z" fill="#4285F4"/>
          <path d="M11 22c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.52H1.18v2.86A11 11 0 0 0 11 22z" fill="#34A853"/>
          <path d="M4.85 13.11A6.6 6.6 0 0 1 4.5 11c0-.73.13-1.44.35-2.11V6.03H1.18A11 11 0 0 0 0 11c0 1.77.42 3.45 1.18 4.97l3.67-2.86z" fill="#FBBC05"/>
          <path d="M11 4.38c1.61 0 3.06.55 4.2 1.64l3.15-3.16C16.46.99 13.97 0 11 0A11 11 0 0 0 1.18 6.03l3.67 2.86C5.72 6.31 8.14 4.38 11 4.38z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>
      {/* Apple */}
      <button onClick={() => navigate('location-permission')}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
          height: 52, borderRadius: 14, border: 'none', background: C.text,
          fontSize: 16, fontWeight: 600, color: 'white', cursor: 'pointer', fontFamily: FONT }}>
        <svg width="20" height="22" viewBox="0 0 814 1000" fill="white">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 395.4 1 301.4 1 210.7c0-141.4 92.2-216.4 182.3-216.4 61.6 0 113.3 40.2 151.3 40.2s104-42.8 175.1-42.8c28.2-.1 108.2 2.6 168.1 76.8zm-229.9-57.6c-12.9-51.3-40.2-103-77.5-136.7-29.6-26.3-66.9-45.5-101.4-45.5-3.8 0-7.7.3-11.5.6 3.8 56.5 23.8 108.8 59.1 148.4 32.7 36.5 76.9 60.9 131.3 64.3z"/>
        </svg>
        Continue with Apple
      </button>
      <p style={{ textAlign: 'center', fontSize: 12, color: C.text3, lineHeight: 1.6, marginTop: 8 }}>
        By continuing you agree to our{' '}
        <span style={{ color: C.blue, fontWeight: 500 }}>Terms of Service</span>{' '}and{' '}
        <span style={{ color: C.blue, fontWeight: 500 }}>Privacy Policy</span>
      </p>
    </div>
  </div>
);

// 4. LOCATION PERMISSION SCREEN
const LocationPermissionScreen = ({ navigate }) => (
  <div style={{ width: 393, height: 852, background: C.surface, display: 'flex', flexDirection: 'column' }}>
    <StatusBar />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '0 32px', gap: 24 }}>
      {/* Illustration */}
      <div style={{ width: 120, height: 120, borderRadius: 36, background: C.blueLight,
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill={C.blue} opacity="0.2"/>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={C.blue} strokeWidth="1.5" fill="none"/>
          <circle cx="12" cy="10" r="3" fill={C.blue}/>
          <circle cx="12" cy="10" r="6" stroke={C.blueLight} strokeWidth="2" fill="none" opacity="0.6"/>
        </svg>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.text, letterSpacing: -0.4, marginBottom: 12 }}>
          Enable Location
        </div>
        <div style={{ fontSize: 15, color: C.text2, lineHeight: 1.65 }}>
          We need your location to show lost pets near you and help you connect with your community.
        </div>
      </div>
      <div style={{ width: '100%', background: C.bg, borderRadius: 16, padding: '16px 20px',
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        {[
          { icon: '📍', title: 'Find nearby lost pets', desc: 'See reports within your chosen radius' },
          { icon: '🔔', title: 'Accurate distance info', desc: 'Know exactly how far each pet is from you' },
          { icon: '🔒', title: 'Your privacy is safe', desc: 'Your exact location is never shared publicly' },
        ].map((f, i) => (
          <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 22 }}>{f.icon}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{f.title}</div>
              <div style={{ fontSize: 13, color: C.text2 }}>{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ padding: '0 24px 48px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Btn label="Enable Location" full size="lg" onPress={() => navigate('map-home')} />
      <Btn label="Enter Location Manually" full variant="secondary" onPress={() => navigate('location-manual')} />
    </div>
  </div>
);

// 5. MANUAL LOCATION SEARCH
const ManualLocationScreen = ({ navigate }) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const suggestions = [
    { label: 'Central Park, New York, NY', sub: 'New York, USA' },
    { label: 'Manhattan, New York, NY', sub: 'New York, USA' },
    { label: 'Brooklyn, New York, NY', sub: 'New York, USA' },
    { label: 'Hoboken, NJ', sub: 'New Jersey, USA' },
  ].filter(s => !query || s.label.toLowerCase().includes(query.toLowerCase()));
  const recent = ['Downtown Manhattan', 'Central Park, NYC'];
  return (
    <div style={{ width: 393, height: 852, background: C.surface, display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <TopBar title="Set Your Location" onBack={() => navigate('location-permission')} />
      <div style={{ padding: '16px 16px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', background: C.bg, borderRadius: 14,
          border: `1.5px solid ${C.border}`, padding: '0 14px', gap: 10, height: 48 }}>
          <Ic.Search s={18} c={C.text3} />
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search city, neighborhood, or address…"
            style={{ flex: 1, border: 'none', background: 'none', fontSize: 15,
              color: C.text, outline: 'none', fontFamily: FONT }}/>
          {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', display:'flex', alignItems:'center' }}>
            <Ic.X s={18} c={C.text3} />
          </button>}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {!query && (
          <>
            <div style={{ padding: '16px 16px 8px', fontSize: 12, fontWeight: 600,
              color: C.text3, letterSpacing: 0.5, textTransform: 'uppercase' }}>Recent Locations</div>
            {recent.map((r, i) => (
              <div key={i} onClick={() => setSelected(r)}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                  borderBottom: `1px solid ${C.divider}`, cursor: 'pointer' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: C.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ic.MapPin s={18} c={C.text2} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{r}</div>
                </div>
                <Ic.ChevRight s={16} c={C.text3} />
              </div>
            ))}
          </>
        )}
        {query && suggestions.map((s, i) => (
          <div key={i} onClick={() => setSelected(s.label)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
              borderBottom: `1px solid ${C.divider}`, cursor: 'pointer',
              background: selected === s.label ? C.blueLight : 'transparent' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: C.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ic.MapPin s={18} c={selected === s.label ? C.blue : C.text2} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{s.label}</div>
              <div style={{ fontSize: 12, color: C.text2, marginTop: 2 }}>{s.sub}</div>
            </div>
            {selected === s.label && <Ic.CheckCircle s={18} c={C.blue} />}
          </div>
        ))}
        {query && suggestions.length === 0 && (
          <div style={{ padding: '48px 24px', textAlign: 'center', color: C.text3, fontSize: 14 }}>
            No locations found for "{query}"
          </div>
        )}
      </div>
      {selected && (
        <div style={{ padding: '12px 20px 44px', borderTop: `1px solid ${C.divider}`, background: C.surface }}>
          <div style={{ fontSize: 12, color: C.text2, marginBottom: 8 }}>Selected: <strong style={{ color: C.text }}>{selected}</strong></div>
          <Btn label="Use This Location" full onPress={() => navigate('map-home')} />
        </div>
      )}
    </div>
  );
};

Object.assign(window, { SplashScreen, OnboardingScreen, LoginScreen, LocationPermissionScreen, ManualLocationScreen });
