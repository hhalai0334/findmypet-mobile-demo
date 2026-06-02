// ─── TRUST & SAFETY + SYSTEM STATE SCREENS ───────────────────
// Screens 37-42: Report Abuse, Report Success, Loading Skeleton,
//                Offline, Generic Error, Form Validation Errors

const { useState } = React;
const { C,FONT,Ic,StatusBar,TopBar,Btn,FormField,EmptyState,SkeletonCard,Skel,POSTS } = window;

// 37. REPORT ABUSE
const ReportAbuseScreen = ({ navigate, goBack }) => {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const reasons = [
    'Spam or advertisement',
    'Fake or misleading post',
    'Inappropriate content',
    'Wrong information',
    'Duplicate post',
    'Other',
  ];
  const submit = () => {
    if (!reason) { setError('Please select a reason'); return; }
    setError('');
    navigate('report-success');
  };
  return (
    <div style={{ width:393, height:852, background:C.bg, display:'flex', flexDirection:'column' }}>
      <StatusBar/>
      <TopBar title="Report Post" onBack={goBack}/>
      {/* Post being reported */}
      <div style={{ background:C.surface, padding:'12px 16px', flexShrink:0,
        borderBottom:`1px solid ${C.divider}`, display:'flex', gap:12, alignItems:'center' }}>
        <div style={{ width:44, height:44, borderRadius:10, background:POSTS[0].photoColor,
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0 }}>
          {POSTS[0].emoji}
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:600, color:C.text, overflow:'hidden',
            textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{POSTS[0].title}</div>
          <div style={{ fontSize:12, color:C.text3, marginTop:2 }}>You are reporting this post</div>
        </div>
      </div>
      <div className="scroll-y" style={{ flex:1, padding:'20px 16px 0' }}>
        {/* Reason selector */}
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:15, fontWeight:700, color:C.text, marginBottom:4 }}>
            Why are you reporting this post?
          </div>
          <div style={{ fontSize:13, color:C.text2, marginBottom:16, lineHeight:1.5 }}>
            Reports are reviewed manually by our team. We do not auto-hide content.
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
            {reasons.map((r, i) => (
              <button key={r} onClick={() => { setReason(r); setError(''); }}
                style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 16px',
                  background:C.surface, border:'none', cursor:'pointer', textAlign:'left',
                  borderRadius:i===0?'12px 12px 0 0':i===reasons.length-1?'0 0 12px 12px':'0',
                  borderBottom:i<reasons.length-1?`1px solid ${C.divider}`:'none',
                  transition:'background 0.15s' }}>
                <div style={{ width:22, height:22, borderRadius:'50%', flexShrink:0,
                  border:`2px solid ${reason===r?C.blue:C.border}`,
                  background:reason===r?C.blue:'transparent',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.15s' }}>
                  {reason===r && <div style={{ width:8, height:8, borderRadius:'50%', background:'white' }}/>}
                </div>
                <span style={{ fontSize:15, color:C.text, fontWeight:reason===r?600:400 }}>{r}</span>
              </button>
            ))}
          </div>
          {error && <div style={{ fontSize:12, color:C.red, marginTop:8, display:'flex',
            alignItems:'center', gap:5 }}><Ic.Alert s={12} c={C.red}/>{error}</div>}
        </div>
        {/* Optional details */}
        <FormField label="Additional Details" value={details} onChange={setDetails}
          multiline placeholder="Optional: provide more context about this report…"
          helper="This helps our team review faster"/>
        {/* Info box */}
        <div style={{ background:C.blueLight, borderRadius:14, padding:'14px 16px',
          display:'flex', gap:10, alignItems:'flex-start', marginTop:20 }}>
          <Ic.Info s={16} c={C.blue}/>
          <div style={{ fontSize:13, color:C.blue, lineHeight:1.6 }}>
            Our moderation team manually reviews all reports within 24 hours. Reported posts remain visible until review is complete.
          </div>
        </div>
        <div style={{ height:32 }}/>
      </div>
      <div style={{ padding:'12px 20px 44px', borderTop:`1px solid ${C.divider}`,
        background:C.surface, flexShrink:0 }}>
        <Btn label="Submit Report" full size="lg" variant="danger" onPress={submit}
          icon={<Ic.Flag s={18} c="white"/>}/>
      </div>
    </div>
  );
};

// 38. REPORT SUBMITTED SUCCESS
const ReportSuccessScreen = ({ navigate }) => (
  <div style={{ width:393, height:852, background:C.surface, display:'flex',
    flexDirection:'column', alignItems:'center', justifyContent:'center',
    padding:'0 32px', textAlign:'center', gap:20 }}>
    <StatusBar/>
    <div style={{ width:96, height:96, borderRadius:28, background:C.blueLight,
      display:'flex', alignItems:'center', justifyContent:'center', animation:'bounce 0.6s ease' }}>
      <Ic.CheckCircle s={52} c={C.blue}/>
    </div>
    <div>
      <div style={{ fontSize:24, fontWeight:800, color:C.text, letterSpacing:-0.4, marginBottom:10 }}>
        Report Submitted
      </div>
      <div style={{ fontSize:15, color:C.text2, lineHeight:1.65 }}>
        Thanks for reporting this post. Our moderation team will review it manually.
      </div>
    </div>
    <div style={{ background:C.bg, borderRadius:16, padding:'16px 20px', width:'100%',
      textAlign:'left' }}>
      <div style={{ fontSize:12, fontWeight:700, color:C.text3, letterSpacing:0.4,
        textTransform:'uppercase', marginBottom:10 }}>What happens next</div>
      {[
        { icon:'👀', text:'A team member will review your report within 24 hours' },
        { icon:'🛡️', text:'If the post violates our policies, it will be removed' },
        { icon:'🔒', text:'Your identity remains private — reporters are anonymous' },
      ].map((s,i) => (
        <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start',
          marginBottom:i<2?10:0 }}>
          <span style={{ fontSize:18 }}>{s.icon}</span>
          <span style={{ fontSize:13, color:C.text2, lineHeight:1.5 }}>{s.text}</span>
        </div>
      ))}
    </div>
    <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
      <Btn label="Back to Post" full size="lg" onPress={() => navigate('post-details')}/>
      <Btn label="Back to Map" full variant="secondary" onPress={() => navigate('map-home')}/>
    </div>
  </div>
);

// 39. LOADING SKELETON STATE
const LoadingSkeletonScreen = ({ navigate, goBack }) => (
  <div style={{ width:393, height:852, background:C.bg, display:'flex', flexDirection:'column' }}>
    <StatusBar/>
    <TopBar title="Nearby Posts" onBack={goBack}/>
    {/* Skeleton map */}
    <div style={{ height:200, background:C.divider, flexShrink:0, position:'relative',
      overflow:'hidden' }}>
      <div className="shimmer" style={{ position:'absolute', inset:0 }}/>
      <div style={{ position:'absolute', top:12, left:12, right:12 }}>
        <div className="shimmer" style={{ height:44, borderRadius:12, background:'transparent' }}/>
      </div>
    </div>
    {/* Filter chip skeletons */}
    <div style={{ background:C.surface, padding:'10px 16px', display:'flex', gap:8, flexShrink:0 }}>
      {[60,80,70,65].map((w,i) => <Skel key={i} w={w} h={32} r={16}/>)}
    </div>
    {/* Results count skeleton */}
    <div style={{ padding:'10px 16px', flexShrink:0 }}>
      <Skel w={120} h={13}/>
    </div>
    {/* Post card skeletons */}
    <div style={{ flex:1, background:C.surface, overflowY:'hidden' }}>
      {Array.from({ length:7 }).map((_, i) => <SkeletonCard key={i}/>)}
    </div>
    {/* Loading indicator */}
    <div style={{ position:'absolute', bottom:100, left:'50%', transform:'translateX(-50%)',
      background:'rgba(32,33,36,0.8)', borderRadius:20, padding:'10px 20px',
      display:'flex', alignItems:'center', gap:10, zIndex:10 }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"
        strokeLinecap="round" style={{ animation:'spin 1s linear infinite' }}>
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      <span style={{ fontSize:13, color:'white', fontWeight:500 }}>Loading posts…</span>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  </div>
);

// 40. OFFLINE / NETWORK ERROR SCREEN
const OfflineScreen = ({ navigate }) => (
  <div style={{ width:393, height:852, background:C.surface, display:'flex',
    flexDirection:'column', alignItems:'center', justifyContent:'center',
    padding:'0 32px', textAlign:'center', gap:20 }}>
    <StatusBar/>
    {/* Offline banner at top */}
    <div style={{ position:'absolute', top:59, left:0, right:0, background:'#202124',
      padding:'10px 16px', display:'flex', alignItems:'center', gap:10, zIndex:10 }}>
      <Ic.WifiOff s={16} c="rgba(255,255,255,0.8)"/>
      <span style={{ fontSize:13, color:'white', fontWeight:500, flex:1 }}>
        No internet connection
      </span>
      <div style={{ width:8, height:8, borderRadius:'50%', background:C.red }}/>
    </div>
    <div style={{ width:96, height:96, borderRadius:28, background:C.bg,
      display:'flex', alignItems:'center', justifyContent:'center', marginTop:40 }}>
      <Ic.WifiOff s={52} c={C.text3}/>
    </div>
    <div>
      <div style={{ fontSize:24, fontWeight:800, color:C.text, letterSpacing:-0.4, marginBottom:10 }}>
        You're Offline
      </div>
      <div style={{ fontSize:15, color:C.text2, lineHeight:1.65 }}>
        FindMyLostPet requires an internet connection to show nearby pets and load the map.
      </div>
    </div>
    <div style={{ background:C.bg, borderRadius:16, padding:'16px 20px', width:'100%',
      textAlign:'left' }}>
      <div style={{ fontSize:13, fontWeight:700, color:C.text2, marginBottom:8 }}>Try these steps:</div>
      {[
        'Check your Wi-Fi or mobile data connection',
        'Move to an area with better signal',
        'Toggle Airplane Mode off and on',
      ].map((s,i) => (
        <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10,
          marginBottom:i<2?8:0 }}>
          <span style={{ fontSize:14, color:C.blue, fontWeight:700, marginTop:1 }}>{i+1}.</span>
          <span style={{ fontSize:13, color:C.text2 }}>{s}</span>
        </div>
      ))}
    </div>
    <Btn label="Try Again" full size="lg" icon={<Ic.Refresh s={18} c="white"/>}
      onPress={() => navigate('map-home')}/>
  </div>
);

// 41. GENERIC ERROR SCREEN
const GenericErrorScreen = ({ navigate }) => (
  <div style={{ width:393, height:852, background:C.surface, display:'flex',
    flexDirection:'column', alignItems:'center', justifyContent:'center',
    padding:'0 32px', textAlign:'center', gap:20 }}>
    <StatusBar/>
    <div style={{ width:96, height:96, borderRadius:28, background:C.redLight,
      display:'flex', alignItems:'center', justifyContent:'center' }}>
      <Ic.Alert s={52} c={C.red}/>
    </div>
    <div>
      <div style={{ fontSize:24, fontWeight:800, color:C.text, letterSpacing:-0.4, marginBottom:10 }}>
        Something Went Wrong
      </div>
      <div style={{ fontSize:15, color:C.text2, lineHeight:1.65 }}>
        We ran into an unexpected problem. This has been logged and our team is looking into it.
      </div>
    </div>
    <div style={{ background:C.redLight, borderRadius:14, padding:'14px 16px',
      width:'100%', textAlign:'left' }}>
      <div style={{ fontSize:12, fontWeight:700, color:C.redDark, marginBottom:4,
        textTransform:'uppercase', letterSpacing:0.4 }}>Error Details</div>
      <div style={{ fontSize:12, color:C.red, fontFamily:'monospace', lineHeight:1.5 }}>
        ERR_NETWORK_TIMEOUT · /api/posts/nearby{'\n'}
        Status: 504 Gateway Timeout{'\n'}
        Request ID: req_8f3k29d1
      </div>
    </div>
    <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
      <Btn label="Try Again" full size="lg" icon={<Ic.Refresh s={18} c="white"/>}
        onPress={() => navigate('map-home')}/>
      <Btn label="Go Back" full variant="secondary" onPress={() => navigate('map-home')}/>
    </div>
  </div>
);

// 42. FORM VALIDATION ERROR STATES
const FormValidationScreen = ({ navigate, goBack }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('Fluffy dog');
  const [phone, setPhone] = useState('notanumber');
  const [email, setEmail] = useState('badformat');
  const [submitted, setSubmitted] = useState(false);
  const titleErr = submitted && !title ? 'Post title is required' : '';
  const descErr = submitted && desc.length < 20 ? 'Description must be at least 20 characters' : '';
  const phoneErr = submitted && phone ? 'Enter a valid phone number (e.g. +1 555 000 0000)' : '';
  const emailErr = submitted && email ? 'Enter a valid email address (e.g. you@example.com)' : '';
  const categoryErr = submitted ? 'Please select a category' : '';
  return (
    <div style={{ width:393, height:852, background:C.bg, display:'flex', flexDirection:'column' }}>
      <StatusBar/>
      <TopBar title="Form Validation States" onBack={goBack}/>
      {/* Global error banner */}
      {submitted && (
        <div className="fade-in" style={{ background:C.redLight, padding:'12px 16px',
          display:'flex', alignItems:'center', gap:10, flexShrink:0,
          borderBottom:`1px solid ${C.red}20` }}>
          <Ic.Alert s={18} c={C.red}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.redDark }}>
              Please fix 4 errors before submitting
            </div>
            <div style={{ fontSize:12, color:C.red, marginTop:2 }}>
              All required fields must be filled in
            </div>
          </div>
        </div>
      )}
      <div className="scroll-y" style={{ flex:1, padding:'20px 16px 0' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
          <FormField label="Post Title" value={title} onChange={setTitle} required
            placeholder="e.g. Lost Golden Retriever…"
            error={titleErr}
            helper={!submitted ? 'Be specific — include breed and area' : undefined}/>
          <FormField label="Description" value={desc} onChange={setDesc} required multiline
            placeholder="Describe the pet…"
            error={descErr}
            helper={!submitted ? 'Min 20 characters' : undefined}/>
          {/* Category with error */}
          <div>
            <label style={{ fontSize:13, fontWeight:600,
              color:categoryErr?C.red:C.text2, display:'block', marginBottom:8,
              letterSpacing:0.1 }}>
              Category <span style={{ color:C.red }}>*</span>
            </label>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              {['Dog','Cat','Bird','Rabbit','Other'].map(c => (
                <button key={c}
                  style={{ padding:'10px 16px', borderRadius:14,
                    border:`2px solid ${categoryErr?C.red:C.border}`,
                    background:C.surface, fontSize:14, color:C.text2, cursor:'pointer' }}>
                  {c}
                </button>
              ))}
            </div>
            {categoryErr && <div style={{ fontSize:12, color:C.red, marginTop:6,
              display:'flex', alignItems:'center', gap:4 }}>
              <Ic.Alert s={12} c={C.red}/>{categoryErr}
            </div>}
          </div>
          <FormField label="Phone Number" value={phone} onChange={setPhone} type="tel"
            placeholder="+1 (555) 000-0000" error={phoneErr}/>
          <FormField label="Email Address" value={email} onChange={setEmail} type="email"
            placeholder="you@example.com" error={emailErr}/>
          {/* Success field example */}
          <div>
            <label style={{ fontSize:13, fontWeight:600, color:C.greenDark,
              display:'block', marginBottom:8, letterSpacing:0.1 }}>
              Location ✓
            </label>
            <div style={{ padding:'12px 14px', borderRadius:12, background:C.greenLight,
              border:`1.5px solid ${C.green}`, display:'flex', alignItems:'center', gap:10 }}>
              <Ic.MapPin s={16} c={C.green}/>
              <span style={{ fontSize:15, color:C.greenDark, fontWeight:500 }}>
                Central Park, New York, NY
              </span>
              <Ic.CheckCircle s={18} c={C.green}/>
            </div>
          </div>
        </div>
        <div style={{ height:32 }}/>
      </div>
      <div style={{ padding:'12px 20px 44px', borderTop:`1px solid ${C.divider}`,
        background:C.surface, flexShrink:0 }}>
        <Btn label="Submit (triggers validation)" full size="lg"
          onPress={() => setSubmitted(true)}/>
      </div>
    </div>
  );
};

// ACCOUNT DISABLED SCREEN
const AccountDisabledScreen = ({ navigate }) => (
  <div style={{ width:393, height:852, background:C.surface, display:'flex',
    flexDirection:'column', alignItems:'center', justifyContent:'center',
    padding:'0 32px', textAlign:'center', gap:20 }}>
    <StatusBar/>
    <div style={{ width:96, height:96, borderRadius:28, background:C.redLight,
      display:'flex', alignItems:'center', justifyContent:'center' }}>
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={C.red} strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    </div>
    <div>
      <div style={{ fontSize:24, fontWeight:800, color:C.text, letterSpacing:-0.4, marginBottom:10 }}>
        Account Disabled
      </div>
      <div style={{ fontSize:15, color:C.text2, lineHeight:1.65 }}>
        Your account has been disabled by our moderation team due to a policy violation.
      </div>
    </div>
    <div style={{ background:C.redLight, borderRadius:16, padding:'16px 20px',
      width:'100%', textAlign:'left' }}>
      <div style={{ fontSize:13, fontWeight:700, color:C.redDark, marginBottom:8 }}>What this means</div>
      {[
        'You cannot log in or access your account',
        'All active posts have been closed',
        'You cannot create new posts',
      ].map((s,i) => (
        <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:i<2?8:0 }}>
          <span style={{ color:C.red, fontWeight:700, marginTop:1 }}>•</span>
          <span style={{ fontSize:13, color:C.redDark }}>{s}</span>
        </div>
      ))}
    </div>
    <div style={{ background:C.bg, borderRadius:14, padding:'14px 16px',
      display:'flex', gap:10, alignItems:'flex-start', width:'100%', textAlign:'left' }}>
      <Ic.Info s={16} c={C.text3}/>
      <span style={{ fontSize:13, color:C.text2, lineHeight:1.6 }}>
        If you believe this is a mistake, contact our support team at{' '}
        <span style={{ color:C.blue, fontWeight:500 }}>support@findmylostpet.com</span>
      </span>
    </div>
    <Btn label="Contact Support" full size="lg" variant="secondary"
      icon={<Ic.Mail s={18} c={C.blue}/>} onPress={() => {}}/>
    <button onClick={() => navigate('login')}
      style={{ background:'none', border:'none', color:C.text3, fontSize:14,
        cursor:'pointer', fontFamily:FONT }}>
      Back to Login
    </button>
  </div>
);

// SUBSCRIPTION PURCHASE FAILED
const SubPurchaseFailedScreen = ({ navigate, goBack }) => (
  <div style={{ width:393, height:852, background:C.surface, display:'flex',
    flexDirection:'column' }}>
    <StatusBar/>
    <TopBar title="Subscription" onBack={goBack}/>
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', padding:'0 28px', textAlign:'center', gap:20 }}>
      <div style={{ width:88, height:88, borderRadius:24, background:C.redLight,
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <Ic.Alert s={44} c={C.red}/>
      </div>
      <div>
        <div style={{ fontSize:22, fontWeight:800, color:C.text, letterSpacing:-0.4, marginBottom:10 }}>
          Purchase Failed
        </div>
        <div style={{ fontSize:15, color:C.text2, lineHeight:1.65 }}>
          We couldn't complete your subscription purchase. Your payment was not charged.
        </div>
      </div>
      <div style={{ background:C.redLight, borderRadius:14, padding:'14px 16px',
        width:'100%', textAlign:'left' }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.redDark, marginBottom:6,
          textTransform:'uppercase', letterSpacing:0.4 }}>Error Details</div>
        <div style={{ fontSize:13, color:C.red }}>
          Payment declined by App Store. Please check your payment method in your Apple ID settings.
        </div>
      </div>
      <div style={{ background:C.bg, borderRadius:14, padding:'14px 16px',
        width:'100%', textAlign:'left', display:'flex', gap:10, alignItems:'flex-start' }}>
        <Ic.Info s={16} c={C.text3}/>
        <span style={{ fontSize:13, color:C.text2, lineHeight:1.6 }}>
          Common causes: expired card, insufficient funds, or billing issue. Update your payment method in iOS Settings → Apple ID → Payment & Shipping.
        </span>
      </div>
      <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
        <Btn label="Try Again" full size="lg" icon={<Ic.Refresh s={18} c="white"/>}
          onPress={() => navigate('subscription-plans')}/>
        <Btn label="Continue with Free Plan" full variant="secondary"
          onPress={() => navigate('map-home')}/>
      </div>
    </div>
  </div>
);

// MY POST — FREE USER WITH COUNTDOWN
const MyPostFreeActiveScreen = ({ navigate }) => {
  const [seconds, setSeconds] = useState(487); // ~8 min remaining
  useEffect(() => {
    const t = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const pct = (seconds / 600) * 100;
  const post = window.POSTS[0];
  return (
    <div style={{ width:393, height:852, background:C.bg, display:'flex', flexDirection:'column' }}>
      <StatusBar/>
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.divider}`, flexShrink:0 }}>
        <div style={{ height:50, paddingLeft:16, display:'flex', alignItems:'center' }}>
          <div style={{ fontSize:22, fontWeight:800, color:C.text, letterSpacing:-0.4 }}>My Post</div>
        </div>
      </div>
      <div className="scroll-y" style={{ flex:1 }}>
        {/* Free mode banner */}
        <div style={{ background:C.amberLight, padding:'12px 20px',
          display:'flex', alignItems:'center', gap:12, borderBottom:`1px solid ${C.amber}22` }}>
          <Ic.Alert s={18} c={C.amber}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.amberDark }}>Free Plan · Time-limited post</div>
            <div style={{ fontSize:12, color:C.amberDark, opacity:0.85, marginTop:1 }}>
              Subscribe to keep posts active indefinitely
            </div>
          </div>
          <button onClick={() => navigate('subscription-plans')}
            style={{ background:C.amber, border:'none', borderRadius:8,
              padding:'5px 10px', fontSize:12, fontWeight:700, color:'white', cursor:'pointer' }}>
            Upgrade
          </button>
        </div>
        {/* Countdown timer */}
        <div style={{ background:C.surface, margin:'16px', borderRadius:20,
          padding:'20px', boxShadow:'0 2px 12px rgba(0,0,0,0.08)' }}>
          <div style={{ textAlign:'center', marginBottom:16 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.text3, letterSpacing:0.5,
              textTransform:'uppercase', marginBottom:8 }}>Time Remaining</div>
            <div style={{ fontSize:44, fontWeight:800, color:seconds<120?C.red:C.amber,
              letterSpacing:-2, fontVariantNumeric:'tabular-nums' }}>
              {String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}
            </div>
            <div style={{ fontSize:13, color:C.text3, marginTop:4 }}>
              {seconds===0 ? 'Post has closed' : 'until post closes automatically'}
            </div>
          </div>
          {/* Progress bar */}
          <div style={{ height:6, background:C.divider, borderRadius:3, overflow:'hidden' }}>
            <div style={{ height:'100%', borderRadius:3, transition:'width 1s linear',
              width:`${pct}%`, background:seconds<120?C.red:C.amber }}/>
          </div>
          {seconds < 120 && (
            <div className="fade-in" style={{ display:'flex', alignItems:'center', gap:8,
              marginTop:12, justifyContent:'center' }}>
              <Ic.Alert s={14} c={C.red}/>
              <span style={{ fontSize:13, color:C.red, fontWeight:600 }}>Post closing soon!</span>
            </div>
          )}
        </div>
        {/* Post card */}
        <div style={{ background:C.surface, margin:'0 16px 16px', borderRadius:20,
          overflow:'hidden', boxShadow:'0 2px 10px rgba(0,0,0,0.07)' }}>
          <div style={{ height:100, background:post.photoColor,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:48, position:'relative' }}>
            {post.emoji}
            <div style={{ position:'absolute', top:10, right:10 }}>
              <StatusBadge status={seconds>0?'Active':'Closed'} small/>
            </div>
          </div>
          <div style={{ padding:'14px 16px' }}>
            <div style={{ fontSize:16, fontWeight:700, color:C.text, marginBottom:6 }}>{post.title}</div>
            <div style={{ fontSize:13, color:C.text2, display:'flex', gap:6 }}>
              <span style={{ background:C.bg, padding:'2px 8px', borderRadius:8, fontWeight:500 }}>{post.category}</span>
              <span style={{ color:C.text3 }}>·</span>
              <span>{post.location}</span>
            </div>
          </div>
          <div style={{ display:'flex', borderTop:`1px solid ${C.divider}` }}>
            {[
              { label:'Edit', icon:<Ic.Edit s={16} c={C.blue}/>, action:()=>navigate('edit-post'), color:C.blue },
              { label:'Delete', icon:<Ic.Trash s={16} c={C.red}/>, action:()=>navigate('delete-post-modal'), color:C.red },
            ].map((a,i)=>(
              <button key={a.label} onClick={a.action}
                style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:5,
                  padding:'13px 0', background:'none', border:'none', cursor:'pointer',
                  borderLeft:i>0?`1px solid ${C.divider}`:'none' }}>
                {a.icon}
                <span style={{ fontSize:12, fontWeight:600, color:a.color }}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding:'0 16px 32px' }}>
          <Btn label="Subscribe for Unlimited Posting" full variant="amber"
            icon={<Ic.Crown s={18}/>} onPress={()=>navigate('subscription-plans')}/>
        </div>
      </div>
      <BottomNav active="mypost" navigate={navigate}/>
    </div>
  );
};

Object.assign(window, {
  ReportAbuseScreen, ReportSuccessScreen, LoadingSkeletonScreen,
  OfflineScreen, GenericErrorScreen, FormValidationScreen,
  AccountDisabledScreen, SubPurchaseFailedScreen, MyPostFreeActiveScreen,
});
