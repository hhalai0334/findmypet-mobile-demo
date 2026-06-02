// ─── MAIN APP ROUTER + IPHONE FRAME + NAV PANEL ──────────────
const { useState, useEffect, useRef } = React;

// ─── ALL SCREEN GROUPS (for nav panel) ────────────────────────
const SCREEN_GROUPS = [
  { label:'A · Authentication', color:'#6366F1', screens:[
    { id:'splash', label:'Splash Screen' },
    { id:'onboarding', label:'Welcome / Onboarding' },
    { id:'login', label:'Login Screen' },
    { id:'location-permission', label:'Location Permission' },
    { id:'location-manual', label:'Manual Location Search' },
  ]},
  { label:'B · Discovery', color:'#1A73E8', screens:[
    { id:'map-home', label:'Map Home' },
    { id:'map-location-denied', label:'Map: Location Denied' },
    { id:'map-no-posts', label:'Map: No Posts Nearby' },
    { id:'map-clusters', label:'Map: High Density / Clusters' },
    { id:'map-preview', label:'Map Marker Preview Sheet' },
    { id:'post-details', label:'Post Details' },
    { id:'search-screen', label:'Search & Filter' },
    { id:'search-results', label:'Search Results List' },
    { id:'search-empty', label:'Empty Search Results' },
  ]},
  { label:'C · Posting Flow', color:'#F9AB00', screens:[
    { id:'paywall', label:'Paywall / Subscription Prompt' },
    { id:'create-1', label:'Create Post: Pet Details' },
    { id:'create-2', label:'Create Post: Location' },
    { id:'create-3', label:'Create Post: Contact & Photos' },
    { id:'create-review', label:'Create Post: Review' },
    { id:'post-success', label:'Post Published ✓' },
    { id:'daily-limit', label:'Daily Free Limit Reached' },
    { id:'one-active-warning', label:'One Active Post Warning' },
    { id:'edit-post', label:'Edit Post' },
    { id:'close-post-modal', label:'Close Post Confirmation' },
    { id:'delete-post-modal', label:'Delete Post Confirmation' },
  ]},
  { label:'D · User Area', color:'#0F766E', screens:[
    { id:'my-post-active', label:'My Post — Active' },
    { id:'my-post-closed', label:'My Post — Closed' },
    { id:'my-post-none', label:'My Post — No Post' },
    { id:'profile', label:'Profile' },
    { id:'edit-profile', label:'Edit Profile' },
    { id:'delete-account', label:'Delete Account Flow' },
    { id:'logout-modal', label:'Logout Confirmation' },
  ]},
  { label:'E · Subscriptions', color:'#E37400', screens:[
    { id:'subscription-plans', label:'Subscription Plans' },
    { id:'subscription-active', label:'Subscription Active' },
    { id:'subscription-expired', label:'Subscription Expired' },
    { id:'subscription-cancelled', label:'Subscription Cancelled' },
  ]},
  { label:'F · Trust & Safety', color:'#D93025', screens:[
    { id:'report-abuse', label:'Report Abuse' },
    { id:'report-success', label:'Report Submitted' },
  ]},
  { label:'G · System States', color:'#5F6368', screens:[
    { id:'loading-skeleton', label:'Loading Skeleton' },
    { id:'offline', label:'Offline / Network Error' },
    { id:'error-generic', label:'Generic Error' },
    { id:'form-validation', label:'Form Validation Errors' },
    { id:'account-disabled', label:'Account Disabled' },
    { id:'sub-purchase-failed', label:'Subscription Purchase Failed' },
    { id:'my-post-free-active', label:'My Post — Free Countdown ⏱' },
  ]},
];

// ─── IPHONE 15 PRO FRAME ──────────────────────────────────────
const IPhoneFrame = ({ children, screenId, transition }) => (
  <div style={{ position:'relative', flexShrink:0 }}>
    {/* Phone body */}
    <div style={{
      width:429, height:896,
      background:'linear-gradient(160deg,#3A3A3C 0%,#2C2C2E 50%,#1C1C1E 100%)',
      borderRadius:58, padding:18,
      boxShadow:'0 0 0 1px #111, inset 0 0 0 1px rgba(255,255,255,0.08), 0 32px 80px rgba(0,0,0,0.8), 0 0 0 0.5px #555',
      position:'relative',
    }}>
      {/* Left buttons */}
      <div style={{ position:'absolute', left:-4, top:130, width:4, height:34, background:'#2C2C2E', borderRadius:'3px 0 0 3px', boxShadow:'-1px 0 0 #111' }}/>
      <div style={{ position:'absolute', left:-4, top:178, width:4, height:60, background:'#2C2C2E', borderRadius:'3px 0 0 3px', boxShadow:'-1px 0 0 #111' }}/>
      <div style={{ position:'absolute', left:-4, top:252, width:4, height:60, background:'#2C2C2E', borderRadius:'3px 0 0 3px', boxShadow:'-1px 0 0 #111' }}/>
      {/* Right button */}
      <div style={{ position:'absolute', right:-4, top:170, width:4, height:88, background:'#2C2C2E', borderRadius:'0 3px 3px 0', boxShadow:'1px 0 0 #111' }}/>
      {/* Screen */}
      <div style={{
        width:393, height:852, borderRadius:47, overflow:'hidden',
        background:'#000', position:'relative',
      }}>
        <div
          key={screenId}
          className={transition==='forward'?'slide-in-right':transition==='back'?'slide-in-left':'fade-in'}
          style={{ width:'100%', height:'100%', overflow:'hidden' }}>
          {children}
        </div>
      </div>
    </div>
  </div>
);

// ─── LEFT NAV PANEL ───────────────────────────────────────────
const NavPanel = ({ currentScreen, onNavigate, open, onToggle }) => {
  const [expanded, setExpanded] = useState({});
  useEffect(() => {
    // Auto-expand the group containing current screen
    SCREEN_GROUPS.forEach(g => {
      if (g.screens.find(s => s.id === currentScreen)) {
        setExpanded(e => ({ ...e, [g.label]: true }));
      }
    });
  }, [currentScreen]);

  return (
    <div style={{
      width: open ? 280 : 52, height:'100vh', background:'#1a1a2e',
      display:'flex', flexDirection:'column', transition:'width 0.28s cubic-bezier(0.4,0,0.2,1)',
      overflow:'hidden', flexShrink:0, borderRight:'1px solid rgba(255,255,255,0.06)',
    }}>
      {/* Header */}
      <div style={{ padding:'18px 14px 12px', display:'flex', alignItems:'center',
        gap:12, flexShrink:0, borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={onToggle} style={{ width:26, height:26, background:'none', border:'none',
          cursor:'pointer', display:'flex', flexDirection:'column', gap:5, flexShrink:0,
          alignItems:'center', justifyContent:'center', padding:0 }}>
          {[0,1,2].map(i=><div key={i} style={{ width:open?18:16, height:2, background:'rgba(255,255,255,0.6)',
            borderRadius:1, transition:'width 0.2s' }}/>)}
        </button>
        {open && <div style={{ color:'white', fontSize:14, fontWeight:700, whiteSpace:'nowrap',
          letterSpacing:-0.2 }}>All Screens <span style={{ color:'rgba(255,255,255,0.35)',
          fontSize:12, fontWeight:400 }}>({SCREEN_GROUPS.reduce((a,g)=>a+g.screens.length,0)})</span></div>}
      </div>
      {/* Groups */}
      <div style={{ flex:1, overflowY:'auto', overflowX:'hidden', padding:'8px 0' }}
        className="scroll-y">
        {SCREEN_GROUPS.map(group => (
          <div key={group.label}>
            {open && (
              <button onClick={() => setExpanded(e => ({ ...e, [group.label]: !e[group.label] }))}
                style={{ width:'100%', display:'flex', alignItems:'center', gap:10,
                  padding:'8px 14px', background:'none', border:'none', cursor:'pointer',
                  textAlign:'left' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:group.color,
                  flexShrink:0 }}/>
                <span style={{ flex:1, fontSize:11, fontWeight:700, color:'rgba(255,255,255,0.45)',
                  letterSpacing:0.5, textTransform:'uppercase', whiteSpace:'nowrap' }}>
                  {group.label}
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                  style={{ transition:'transform 0.2s', transform:expanded[group.label]?'rotate(180deg)':'none',
                  flexShrink:0 }}>
                  <polyline points="2,4 6,8 10,4" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
            {!open && <div style={{ width:4, height:2, background:group.color,
              borderRadius:2, margin:'4px auto' }}/>}
            {(open && expanded[group.label] !== false) && group.screens.map(screen => {
              const isActive = screen.id === currentScreen;
              return (
                <button key={screen.id} onClick={() => onNavigate(screen.id)}
                  style={{ width:'100%', display:'flex', alignItems:'center', gap:10,
                    padding:'8px 14px 8px 28px', background:isActive?`${group.color}22`:'none',
                    border:'none', cursor:'pointer', textAlign:'left',
                    borderLeft:isActive?`2px solid ${group.color}`:'2px solid transparent' }}>
                  <span style={{ fontSize:13, color:isActive?'white':'rgba(255,255,255,0.55)',
                    fontWeight:isActive?600:400, whiteSpace:'nowrap', overflow:'hidden',
                    textOverflow:'ellipsis', lineHeight:1.4 }}>
                    {screen.label}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
        <div style={{ height:20 }}/>
      </div>
    </div>
  );
};

// ─── SCREEN ROUTER ────────────────────────────────────────────
function renderScreen(id, props) {
  const map = {
    'splash': window.SplashScreen,
    'onboarding': window.OnboardingScreen,
    'login': window.LoginScreen,
    'location-permission': window.LocationPermissionScreen,
    'location-manual': window.ManualLocationScreen,
    'map-home': window.MapHomeScreen,
    'map-location-denied': window.MapLocationDeniedScreen,
    'map-no-posts': window.MapNoPostsScreen,
    'map-clusters': window.MapClustersScreen,
    'map-preview': window.MapPreviewScreen,
    'post-details': window.PostDetailsScreen,
    'search-screen': window.SearchScreen,
    'search-results': window.SearchResultsScreen,
    'search-empty': window.SearchEmptyScreen,
    'paywall': window.PaywallScreen,
    'create-1': window.CreateStep1Screen,
    'create-2': window.CreateStep2Screen,
    'create-3': window.CreateStep3Screen,
    'create-review': window.CreateReviewScreen,
    'post-success': window.PostSuccessScreen,
    'daily-limit': window.DailyLimitScreen,
    'one-active-warning': window.OneActiveWarningScreen,
    'edit-post': window.EditPostScreen,
    'close-post-modal': window.ClosePostModalScreen,
    'delete-post-modal': window.DeletePostModalScreen,
    'my-post-active': window.MyPostActiveScreen,
    'my-post-closed': window.MyPostClosedScreen,
    'my-post-none': window.MyPostNoneScreen,
    'profile': window.ProfileScreen,
    'edit-profile': window.EditProfileScreen,
    'delete-account': window.DeleteAccountScreen,
    'logout-modal': window.LogoutModalScreen,
    'subscription-plans': window.SubscriptionPlansScreen,
    'subscription-active': window.SubscriptionActiveScreen,
    'subscription-expired': window.SubscriptionExpiredScreen,
    'subscription-cancelled': window.SubscriptionCancelledScreen,
    'report-abuse': window.ReportAbuseScreen,
    'report-success': window.ReportSuccessScreen,
    'loading-skeleton': window.LoadingSkeletonScreen,
    'offline': window.OfflineScreen,
    'error-generic': window.GenericErrorScreen,
    'form-validation': window.FormValidationScreen,
    'account-disabled': window.AccountDisabledScreen,
    'sub-purchase-failed': window.SubPurchaseFailedScreen,
    'my-post-free-active': window.MyPostFreeActiveScreen,
  };
  const Component = map[id];
  if (!Component) return <div style={{ padding:32, color:'#999', fontFamily:'system-ui' }}>Screen "{id}" not found</div>;
  return <Component {...props}/>;
}

// ─── MAIN APP ─────────────────────────────────────────────────
function FindMyLostPetApp() {
  const [stack, setStack] = useState(['splash']);
  const [navOpen, setNavOpen] = useState(true);
  const [transition, setTransition] = useState('forward');
  const [appState, setAppState] = useState({ draft:{} });
  const [navParams, setNavParams] = useState({});
  const currentScreen = stack[stack.length - 1];

  const navigate = (screenId, params) => {
    setTransition('forward');
    setNavParams(params||{});
    setStack(prev => [...prev, screenId]);
  };

  const goBack = () => {
    if (stack.length <= 1) return;
    setTransition('back');
    setNavParams({});
    setStack(prev => prev.slice(0, -1));
  };

  const jumpTo = (screenId) => {
    setTransition('fade');
    setNavParams({});
    setStack([screenId]);
  };

  // Persist scroll position per screen in localStorage
  useEffect(() => {
    const saved = localStorage.getItem('fmlp_screen');
    if (saved) setStack([saved]);
  }, []);
  useEffect(() => {
    localStorage.setItem('fmlp_screen', currentScreen);
  }, [currentScreen]);

  const screenProps = { navigate, goBack, appState, setAppState, navParams };

  // Viewport scaling
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const resize = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth - (navOpen ? 280 : 52) - 48;
      const s = Math.min(vh / 896, vw / 429, 1);
      setScale(s);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [navOpen]);

  return (
    <div style={{ display:'flex', height:'100vh', width:'100vw', overflow:'hidden',
      background:'#111827', fontFamily:'-apple-system,BlinkMacSystemFont,system-ui,sans-serif' }}>
      {/* Left nav panel */}
      <NavPanel currentScreen={currentScreen} onNavigate={jumpTo}
        open={navOpen} onToggle={() => setNavOpen(o => !o)}/>

      {/* Center: iPhone + label */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center',
        justifyContent:'center', gap:16, overflow:'hidden', position:'relative' }}>
        {/* Current screen label */}
        <div style={{ fontSize:12, color:'rgba(255,255,255,0.3)', letterSpacing:0.5,
          textTransform:'uppercase', fontWeight:600, flexShrink:0 }}>
          {SCREEN_GROUPS.flatMap(g=>g.screens).find(s=>s.id===currentScreen)?.label || currentScreen}
          <span style={{ color:'rgba(255,255,255,0.15)', fontWeight:400 }}> · {stack.length > 1 ? `${stack.length} deep` : 'root'}</span>
        </div>

        {/* iPhone */}
        <div style={{ transform:`scale(${scale})`, transformOrigin:'center center',
          flexShrink:0 }}>
          <IPhoneFrame screenId={currentScreen} transition={transition}>
            {renderScreen(currentScreen, screenProps)}
          </IPhoneFrame>
        </div>

        {/* Bottom back button */}
        {stack.length > 1 && (
          <button onClick={goBack}
            style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.07)',
              border:'1px solid rgba(255,255,255,0.12)', borderRadius:12, padding:'8px 16px',
              color:'rgba(255,255,255,0.6)', fontSize:13, fontWeight:500, cursor:'pointer',
              fontFamily:'inherit', flexShrink:0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            Back
          </button>
        )}
      </div>

      {/* Right: screen index quick-jump on hover */}
      <div style={{ position:'absolute', bottom:20, right:20,
        display:'flex', flexDirection:'column', gap:6, alignItems:'flex-end', zIndex:50 }}>
        <div style={{ fontSize:11, color:'rgba(255,255,255,0.2)', letterSpacing:0.4,
          textTransform:'uppercase' }}>
          {stack.length > 1 && (
            <button onClick={() => { setStack(['splash']); setNavParams({}); }}
              style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
                borderRadius:8, padding:'5px 10px', fontSize:11, color:'rgba(255,255,255,0.4)',
                cursor:'pointer', fontFamily:'inherit' }}>
              ↩ Reset to Start
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MOUNT ────────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<FindMyLostPetApp/>);
