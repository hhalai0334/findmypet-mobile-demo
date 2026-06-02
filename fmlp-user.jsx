// ─── USER AREA + SUBSCRIPTION SCREENS ────────────────────────
// Screens 26-36: My Post states, Profile, Edit Profile, Delete Account, Logout, Subscriptions

const { useState, useEffect } = React;
const { C,FONT,Ic,StatusBar,TopBar,BottomNav,Btn,StatusBadge,FormField,
        Modal,SectionHeader,DivRow,EmptyState,POSTS,USER } = window;

// ── SHARED MY-POST SHELL ─────────────────────────────────────
const MyPostShell = ({ children, navigate, title='My Post' }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <div style={{background:C.surface,borderBottom:`1px solid ${C.divider}`,flexShrink:0}}>
      <div style={{display:'flex',alignItems:'center',height:50,paddingLeft:16,paddingRight:16}}>
        <div style={{flex:1,fontSize:22,fontWeight:800,color:C.text,letterSpacing:-0.4}}>{title}</div>
      </div>
    </div>
    <div className="scroll-y" style={{flex:1}}>{children}</div>
    <BottomNav active="mypost" navigate={navigate}/>
  </div>
);

// 26. MY POST — ACTIVE
const MyPostActiveScreen = ({ navigate }) => {
  const post = POSTS[0];
  const [timeLeft, setTimeLeft] = useState('1h 40m');
  return (
    <MyPostShell navigate={navigate}>
      {/* Subscription banner */}
      <div style={{background:`linear-gradient(135deg,${C.blue},${C.teal})`,
        padding:'14px 20px',display:'flex',alignItems:'center',gap:12}}>
        <Ic.Crown s={20} c="white"/>
        <div style={{flex:1}}>
          <div style={{fontSize:13,fontWeight:700,color:'white'}}>Monthly Subscription Active</div>
          <div style={{fontSize:12,color:'rgba(255,255,255,0.8)'}}>Renews Jul 2, 2026</div>
        </div>
        <button onClick={()=>navigate('subscription-active')}
          style={{background:'rgba(255,255,255,0.2)',border:'none',borderRadius:8,
            padding:'5px 10px',fontSize:12,fontWeight:600,color:'white',cursor:'pointer'}}>
          Manage
        </button>
      </div>
      {/* Active post card */}
      <div style={{background:C.surface,margin:'16px',borderRadius:20,overflow:'hidden',
        boxShadow:'0 2px 14px rgba(0,0,0,0.08)'}}>
        <div style={{height:140,background:post.photoColor,display:'flex',
          alignItems:'center',justifyContent:'center',fontSize:64,position:'relative'}}>
          {post.emoji}
          <div style={{position:'absolute',top:12,right:12}}><StatusBadge status="Active"/></div>
        </div>
        <div style={{padding:'16px'}}>
          <div style={{fontSize:18,fontWeight:700,color:C.text,lineHeight:1.3,marginBottom:8}}>
            {post.title}
          </div>
          <div style={{display:'flex',gap:8,marginBottom:14,flexWrap:'wrap'}}>
            <span style={{fontSize:12,background:C.bg,color:C.text2,padding:'3px 10px',
              borderRadius:8,fontWeight:500}}>{post.category}</span>
            <span style={{fontSize:12,color:C.text3}}>Posted {post.createdAt}</span>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:8,padding:'12px 0',
            borderTop:`1px solid ${C.divider}`,marginBottom:4}}>
            <Ic.MapPin s={15} c={C.text3}/>
            <span style={{fontSize:13,color:C.text2}}>{post.location}</span>
          </div>
          {/* Active indicator */}
          <div style={{background:C.greenLight,borderRadius:12,padding:'10px 14px',
            display:'flex',alignItems:'center',gap:10,marginTop:8}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:C.green,flexShrink:0,
              animation:'bounce 1.5s ease-in-out infinite'}}/>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700,color:C.greenDark}}>Post is Live on the Map</div>
              <div style={{fontSize:12,color:C.greenDark,opacity:0.8}}>Active while your subscription is valid</div>
            </div>
          </div>
        </div>
        {/* Actions */}
        <div style={{display:'flex',gap:0,borderTop:`1px solid ${C.divider}`}}>
          {[
            { label:'Edit', icon:<Ic.Edit s={16} c={C.blue}/>, action:()=>navigate('edit-post'), color:C.blue },
            { label:'Close', icon:<Ic.Alert s={16} c={C.amber}/>, action:()=>navigate('close-post-modal'), color:C.amber },
            { label:'Delete', icon:<Ic.Trash s={16} c={C.red}/>, action:()=>navigate('delete-post-modal'), color:C.red },
          ].map((a,i,arr)=>(
            <button key={a.label} onClick={a.action}
              style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:5,
                padding:'13px 0',background:'none',border:'none',cursor:'pointer',
                borderLeft:i>0?`1px solid ${C.divider}`:'none'}}>
              {a.icon}
              <span style={{fontSize:12,fontWeight:600,color:a.color}}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Stats */}
      <div style={{background:C.surface,margin:'0 16px 16px',borderRadius:16,padding:'16px',
        display:'flex',justifyContent:'space-around'}}>
        {[{n:'47',l:'Views'},{n:'3',l:'Contacts'},{n:'1',l:'Reports'}].map(s=>(
          <div key={s.l} style={{textAlign:'center'}}>
            <div style={{fontSize:22,fontWeight:800,color:C.text,letterSpacing:-0.5}}>{s.n}</div>
            <div style={{fontSize:12,color:C.text3,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
    </MyPostShell>
  );
};

// 27. MY POST — CLOSED
const MyPostClosedScreen = ({ navigate }) => {
  const post = POSTS[0];
  return (
    <MyPostShell navigate={navigate}>
      <div style={{background:C.surface,margin:'16px',borderRadius:20,overflow:'hidden',
        boxShadow:'0 2px 14px rgba(0,0,0,0.08)'}}>
        <div style={{height:140,background:post.photoColor,opacity:0.65,
          display:'flex',alignItems:'center',justifyContent:'center',fontSize:64,
          position:'relative',filter:'grayscale(0.4)'}}>
          {post.emoji}
          <div style={{position:'absolute',top:12,right:12}}><StatusBadge status="Closed"/></div>
        </div>
        <div style={{padding:'16px'}}>
          <div style={{fontSize:18,fontWeight:700,color:C.text2,lineHeight:1.3,marginBottom:8}}>
            {post.title}
          </div>
          <div style={{display:'flex',gap:8,marginBottom:14}}>
            <span style={{fontSize:12,background:C.bg,color:C.text3,padding:'3px 10px',borderRadius:8,fontWeight:500}}>{post.category}</span>
            <span style={{fontSize:12,color:C.text3}}>Posted {post.createdAt}</span>
          </div>
          <div style={{background:C.divider,borderRadius:12,padding:'10px 14px',
            display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.text3} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <div>
              <div style={{fontSize:13,fontWeight:600,color:C.text2}}>Post Closed</div>
              <div style={{fontSize:12,color:C.text3}}>Closed automatically · Free post expired</div>
            </div>
          </div>
        </div>
        <div style={{display:'flex',borderTop:`1px solid ${C.divider}`}}>
          <button onClick={()=>navigate('delete-post-modal')}
            style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:5,
              padding:'13px 0',background:'none',border:'none',cursor:'pointer'}}>
            <Ic.Trash s={16} c={C.red}/>
            <span style={{fontSize:12,fontWeight:600,color:C.red}}>Delete</span>
          </button>
        </div>
      </div>
      <div style={{padding:'0 16px'}}>
        <Btn label="Create New Post" full size="lg" variant="amber"
          icon={<Ic.Plus s={18}/>} onPress={()=>navigate('paywall')}/>
      </div>
    </MyPostShell>
  );
};

// 28. MY POST — NO POST
const MyPostNoneScreen = ({ navigate }) => (
  <MyPostShell navigate={navigate}>
    <div style={{flex:1,paddingTop:40}}>
      <EmptyState
        icon={<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={C.text3} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="5.5" cy="12.5" r="2"/><circle cx="18.5" cy="12.5" r="2"/><ellipse cx="12" cy="17.5" rx="5" ry="3.5"/></svg>}
        title="No active post"
        body="You haven't posted a lost pet yet. Create a post to let your community know."
        cta="Post a Lost Pet"
        onCta={()=>navigate('paywall')}
      />
    </div>
  </MyPostShell>
);

// 29. PROFILE SCREEN
const ProfileScreen = ({ navigate }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <div style={{background:C.surface,borderBottom:`1px solid ${C.divider}`,flexShrink:0}}>
      <div style={{height:50,paddingLeft:16,display:'flex',alignItems:'center'}}>
        <div style={{fontSize:22,fontWeight:800,color:C.text,letterSpacing:-0.4}}>Profile</div>
      </div>
    </div>
    <div className="scroll-y" style={{flex:1}}>
      {/* Avatar header */}
      <div style={{background:C.surface,padding:'24px 20px',display:'flex',
        alignItems:'center',gap:16,marginBottom:8}}>
        <div style={{width:72,height:72,borderRadius:22,background:`linear-gradient(135deg,${C.blue},${C.teal})`,
          display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,flexShrink:0}}>
          🙂
        </div>
        <div style={{flex:1}}>
          <div style={{fontSize:20,fontWeight:700,color:C.text,letterSpacing:-0.3}}>{USER.name}</div>
          <div style={{fontSize:13,color:C.text2,marginTop:3}}>{USER.email}</div>
          <div style={{display:'flex',alignItems:'center',gap:6,marginTop:6}}>
            <svg width="14" height="14" viewBox="0 0 22 22">
              <path d="M21.6 11.23c0-.72-.06-1.41-.17-2.08H11v3.94h5.96a5.1 5.1 0 0 1-2.21 3.35v2.78h3.58c2.09-1.92 3.27-4.77 3.27-8z" fill="#4285F4"/>
              <path d="M11 22c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.52H1.18v2.86A11 11 0 0 0 11 22z" fill="#34A853"/>
              <path d="M4.85 13.11A6.6 6.6 0 0 1 4.5 11c0-.73.13-1.44.35-2.11V6.03H1.18A11 11 0 0 0 0 11c0 1.77.42 3.45 1.18 4.97l3.67-2.86z" fill="#FBBC05"/>
              <path d="M11 4.38c1.61 0 3.06.55 4.2 1.64l3.15-3.16C16.46.99 13.97 0 11 0A11 11 0 0 0 1.18 6.03l3.67 2.86C5.72 6.31 8.14 4.38 11 4.38z" fill="#EA4335"/>
            </svg>
            <span style={{fontSize:12,color:C.text3}}>Signed in with Google</span>
          </div>
        </div>
        <button onClick={()=>navigate('edit-profile')}
          style={{width:36,height:36,borderRadius:10,background:C.bg,border:'none',
            cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <Ic.Edit s={16} c={C.blue}/>
        </button>
      </div>
      {/* Subscription card */}
      <div style={{background:C.surface,margin:'0 0 8px',padding:'0'}}>
        <div onClick={()=>navigate('subscription-active')}
          style={{display:'flex',alignItems:'center',gap:14,padding:'16px 20px',cursor:'pointer',
            borderBottom:`1px solid ${C.divider}`}}>
          <div style={{width:38,height:38,borderRadius:11,
            background:`linear-gradient(135deg,${C.blue},${C.teal})`,
            display:'flex',alignItems:'center',justifyContent:'center'}}>
            <Ic.Crown s={18} c="white"/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:15,fontWeight:600,color:C.text}}>Monthly Subscription</div>
            <div style={{fontSize:12,color:C.green,marginTop:2,fontWeight:500}}>● Active · Renews Jul 2, 2026</div>
          </div>
          <Ic.ChevRight s={18} c={C.text3}/>
        </div>
      </div>
      {/* Menu sections */}
      <div style={{background:C.surface,marginBottom:8}}>
        <DivRow label="Edit Profile" icon={<Ic.Edit s={17} c={C.blue}/>}
          onPress={()=>navigate('edit-profile')}/>
        <DivRow label="My Posts" icon={<Ic.Paw s={17} c={C.teal}/>}
          onPress={()=>navigate('my-post-active')}/>
        <DivRow label="Subscription & Billing" icon={<Ic.Crown s={17} c={C.amber}/>}
          onPress={()=>navigate('subscription-active')} last/>
      </div>
      <div style={{background:C.surface,marginBottom:8}}>
        <DivRow label="Help & Support" icon={<Ic.Info s={17} c={C.text2}/>} onPress={()=>{}}/>
        <DivRow label="Privacy Policy" icon={<Ic.Settings s={17} c={C.text2}/>} onPress={()=>{}} last/>
      </div>
      <div style={{background:C.surface,marginBottom:32}}>
        <DivRow label="Log Out" icon={<Ic.LogOut s={17} c={C.text2}/>} onPress={()=>navigate('logout-modal')}/>
        <DivRow label="Delete Account" danger icon={<Ic.Trash s={17} c={C.red}/>}
          onPress={()=>navigate('delete-account')} last/>
      </div>
    </div>
    <BottomNav active="profile" navigate={navigate}/>
  </div>
);

// 30. EDIT PROFILE
const EditProfileScreen = ({ navigate, goBack }) => {
  const [name, setName] = useState(USER.name);
  const [saved, setSaved] = useState(false);
  const save = () => { setSaved(true); setTimeout(()=>{ setSaved(false); navigate('profile'); },1500); };
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Edit Profile" onBack={goBack}
        right={<button onClick={save} style={{background:'none',border:'none',cursor:'pointer',
          fontSize:15,fontWeight:600,color:C.blue,fontFamily:FONT}}>Save</button>}/>
      {saved&&<div className="fade-in" style={{background:C.greenLight,padding:'10px 16px',
        display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
        <Ic.CheckCircle s={16} c={C.green}/>
        <span style={{fontSize:13,color:C.greenDark,fontWeight:500}}>Profile updated</span>
      </div>}
      <div className="scroll-y" style={{flex:1,padding:'24px 20px 0'}}>
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:28}}>
          <div style={{width:88,height:88,borderRadius:26,
            background:`linear-gradient(135deg,${C.blue},${C.teal})`,
            display:'flex',alignItems:'center',justifyContent:'center',fontSize:36,marginBottom:12}}>
            🙂
          </div>
          <button style={{background:'none',border:'none',cursor:'pointer',
            display:'flex',alignItems:'center',gap:6,color:C.blue,fontSize:14,fontWeight:600}}>
            <Ic.Camera s={16} c={C.blue}/> Change Photo
          </button>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <FormField label="Full Name" value={name} onChange={setName} required
            placeholder="Your full name"/>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:C.text2,letterSpacing:0.1,display:'block',marginBottom:8}}>
              Email Address
            </label>
            <div style={{padding:'12px 14px',borderRadius:12,border:`1.5px solid ${C.divider}`,
              background:C.bg,fontSize:15,color:C.text3}}>
              {USER.email}
            </div>
            <div style={{fontSize:12,color:C.text3,marginTop:6}}>Email managed by Google Sign-In</div>
          </div>
        </div>
        <div style={{height:32}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,
        background:C.surface,flexShrink:0}}>
        <Btn label="Save Changes" full size="lg" onPress={save}/>
      </div>
    </div>
  );
};

// 31. DELETE ACCOUNT FLOW (multi-step)
const DeleteAccountScreen = ({ navigate, goBack }) => {
  const [step, setStep] = useState(1);
  const [typed, setTyped] = useState('');
  const confirmed = typed.toUpperCase()==='DELETE';
  if(step===1) return (
    <div style={{width:393,height:852,background:C.surface,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Delete Account" onBack={goBack}/>
      <div style={{flex:1,display:'flex',flexDirection:'column',padding:'28px 24px',gap:20}}>
        <div style={{width:72,height:72,borderRadius:20,background:C.redLight,
          display:'flex',alignItems:'center',justifyContent:'center'}}>
          <Ic.Trash s={36} c={C.red}/>
        </div>
        <div>
          <div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:10,letterSpacing:-0.3}}>
            Before you go…
          </div>
          <div style={{fontSize:15,color:C.text2,lineHeight:1.7}}>
            Deleting your account will permanently:
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          {[
            { icon:'🗂️', text:'Deactivate your profile and remove it from the platform' },
            { icon:'📍', text:'Close all your active posts immediately' },
            { icon:'🔒', text:'Revoke access to FindMyLostPet permanently' },
          ].map((item,i)=>(
            <div key={i} style={{display:'flex',gap:14,alignItems:'flex-start',
              background:C.redLight,borderRadius:13,padding:'12px 14px'}}>
              <span style={{fontSize:20}}>{item.icon}</span>
              <span style={{fontSize:13,color:C.redDark,lineHeight:1.55}}>{item.text}</span>
            </div>
          ))}
        </div>
        <div style={{background:C.amberLight,borderRadius:13,padding:'12px 14px',
          display:'flex',gap:10,alignItems:'center'}}>
          <Ic.Alert s={18} c={C.amberDark}/>
          <span style={{fontSize:13,color:C.amberDark,lineHeight:1.5}}>
            This action <strong>cannot be undone</strong> from the app.
          </span>
        </div>
      </div>
      <div style={{padding:'12px 24px 44px',display:'flex',flexDirection:'column',gap:10,
        borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Continue to Delete" full variant="dangerOutline" onPress={()=>setStep(2)}/>
        <Btn label="Keep My Account" full onPress={goBack}/>
      </div>
    </div>
  );
  return (
    <div style={{width:393,height:852,background:C.surface,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Confirm Deletion" onBack={()=>setStep(1)}/>
      <div style={{flex:1,padding:'28px 24px',display:'flex',flexDirection:'column',gap:20}}>
        <div style={{fontSize:18,fontWeight:700,color:C.red,marginBottom:4}}>
          ⚠️ Final Confirmation
        </div>
        <div style={{fontSize:15,color:C.text2,lineHeight:1.65}}>
          Type <strong style={{color:C.red,letterSpacing:1}}>DELETE</strong> below to permanently delete your account and all associated data.
        </div>
        <input value={typed} onChange={e=>setTyped(e.target.value)}
          placeholder="Type DELETE to confirm"
          style={{width:'100%',padding:'14px',borderRadius:12,fontFamily:FONT,
            border:`2px solid ${confirmed?C.red:C.border}`,fontSize:16,color:C.text,
            outline:'none',letterSpacing:2,textTransform:'uppercase',
            background:confirmed?C.redLight:C.surface,transition:'all 0.2s'}}/>
        {confirmed&&<div style={{display:'flex',alignItems:'center',gap:8,color:C.red}}>
          <Ic.Alert s={16} c={C.red}/>
          <span style={{fontSize:13,fontWeight:600}}>This cannot be undone</span>
        </div>}
      </div>
      <div style={{padding:'12px 24px 44px',display:'flex',flexDirection:'column',gap:10,
        borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Delete My Account Forever" full size="lg" variant="danger"
          disabled={!confirmed} onPress={()=>navigate('login')}/>
        <Btn label="Cancel" full variant="secondary" onPress={goBack}/>
      </div>
    </div>
  );
};

// 32. LOGOUT MODAL
const LogoutModalScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,position:'relative'}}>
    <div style={{position:'absolute',inset:0,background:C.bg}}/>
    <div style={{position:'absolute',inset:0,background:C.overlay,display:'flex',
      alignItems:'flex-end',zIndex:10}}>
      <div className="fade-up" style={{background:C.surface,borderRadius:'24px 24px 0 0',
        width:'100%',padding:'20px 24px 44px'}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,margin:'0 auto 20px'}}/>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:64,height:64,borderRadius:18,background:C.bg,
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
            <Ic.LogOut s={30} c={C.text2}/>
          </div>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:10}}>Log Out?</div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.65}}>
            You'll be returned to the login screen. Your posts and data will be saved.
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          <Btn label="Log Out" full size="lg" variant="secondary"
            onPress={()=>navigate('login')}/>
          <Btn label="Cancel" full onPress={goBack}/>
        </div>
      </div>
    </div>
  </div>
);

// 33. SUBSCRIPTION PLANS
const SubscriptionPlansScreen = ({ navigate, goBack }) => {
  const [selected, setSelected] = useState('monthly');
  const plans = [
    { id:'monthly', label:'Monthly', price:'$4.99', per:'/mo', save:'', color:C.blue,
      features:['Unlimited posts','Posts stay active while subscribed','Contact visibility'] },
    { id:'yearly', label:'Yearly', price:'$39.99', per:'/yr', save:'Save 33%', color:C.teal,
      features:['Everything in Monthly','12 months coverage','Priority support'] },
  ];
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Subscription Plans" onBack={goBack}/>
      <div className="scroll-y" style={{flex:1}}>
        <div style={{background:C.surface,padding:'20px 20px 24px',textAlign:'center',marginBottom:8}}>
          <Ic.Crown s={36} c={C.amber}/>
          <div style={{fontSize:21,fontWeight:800,color:C.text,marginTop:12,marginBottom:8,
            letterSpacing:-0.3}}>
            Upgrade Your Plan
          </div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.6}}>
            Keep your post active until your pet comes home. No time limits.
          </div>
        </div>
        <div style={{padding:'0 16px',display:'flex',flexDirection:'column',gap:12}}>
          {plans.map(p=>(
            <div key={p.id} onClick={()=>setSelected(p.id)}
              style={{background:C.surface,borderRadius:18,padding:'20px',cursor:'pointer',
                border:`2px solid ${selected===p.id?p.color:C.border}`,
                boxShadow:selected===p.id?`0 4px 16px ${p.color}25`:'none',
                transition:'all 0.2s',position:'relative'}}>
              {p.save&&<div style={{position:'absolute',top:0,right:0,background:p.color,
                color:'white',fontSize:11,fontWeight:700,padding:'5px 12px',
                borderRadius:'0 16px 0 12px'}}>{p.save}</div>}
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:14,
                marginTop:p.save?8:0}}>
                <div style={{fontSize:18,fontWeight:700,color:p.color}}>{p.label}</div>
                <div><span style={{fontSize:26,fontWeight:800,color:p.color}}>{p.price}</span>
                  <span style={{fontSize:13,color:C.text2}}>{p.per}</span></div>
              </div>
              {p.features.map((f,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:10,marginBottom:i<p.features.length-1?8:0}}>
                  <div style={{width:18,height:18,borderRadius:'50%',background:selected===p.id?p.color:C.bg,
                    display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <polyline points="1,4 3.5,6.5 9,1" stroke={selected===p.id?'white':C.text3} strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span style={{fontSize:13,color:C.text2}}>{f}</span>
                </div>
              ))}
            </div>
          ))}
          <div style={{background:C.bg,borderRadius:14,padding:'14px 16px',
            display:'flex',gap:10,alignItems:'flex-start'}}>
            <Ic.Info s={16} c={C.text3}/>
            <span style={{fontSize:12,color:C.text3,lineHeight:1.6}}>
              Subscriptions are billed through the App Store. Cancel anytime in your iOS Settings.
            </span>
          </div>
        </div>
        <div style={{height:20}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,
        background:C.surface,flexShrink:0}}>
        <Btn label={`Subscribe ${plans.find(p=>p.id===selected)?.price||''} · ${selected}`}
          full size="lg" onPress={()=>navigate('subscription-active')}/>
      </div>
    </div>
  );
};

// 34. SUBSCRIPTION ACTIVE
const SubscriptionActiveScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <TopBar title="Your Subscription" onBack={goBack}/>
    <div className="scroll-y" style={{flex:1}}>
      <div style={{background:`linear-gradient(135deg,${C.blue},${C.teal})`,
        padding:'28px 24px',textAlign:'center',color:'white'}}>
        <Ic.Crown s={36} c="white"/>
        <div style={{fontSize:22,fontWeight:800,marginTop:12,marginBottom:6}}>Monthly Plan</div>
        <div style={{fontSize:42,fontWeight:800,letterSpacing:-1,marginBottom:4}}>$4.99</div>
        <div style={{fontSize:14,opacity:0.8}}>per month</div>
        <div style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(255,255,255,0.2)',
          borderRadius:20,padding:'6px 16px',marginTop:14,fontSize:13,fontWeight:600}}>
          ● Active — Renews Jul 2, 2026
        </div>
      </div>
      <div style={{background:C.surface,marginTop:8}}>
        {[
          { label:'Plan', value:'Monthly', icon:<Ic.Crown s={17} c={C.amber}/> },
          { label:'Started', value:'Jun 2, 2026', icon:<Ic.Info s={17} c={C.text2}/> },
          { label:'Renews', value:'Jul 2, 2026', icon:<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg> },
          { label:'Price', value:'$4.99 / month', icon:<Ic.Star s={17}/> },
        ].map((r,i,arr)=>(
          <DivRow key={r.label} label={r.label} value={r.value} icon={r.icon} last={i===arr.length-1}/>
        ))}
      </div>
      <div style={{padding:'16px 16px 0',display:'flex',flexDirection:'column',gap:10}}>
        <button onClick={()=>navigate('subscription-plans')}
          style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,
            height:48,borderRadius:14,border:`1.5px solid ${C.border}`,background:C.surface,
            fontSize:15,fontWeight:600,color:C.text,cursor:'pointer',fontFamily:FONT}}>
          Upgrade to Yearly (Save 33%)
        </button>
        <button style={{display:'flex',alignItems:'center',justifyContent:'center',height:44,
          background:'none',border:'none',cursor:'pointer',color:C.red,fontSize:14,fontWeight:500,fontFamily:FONT}}
          onClick={()=>navigate('subscription-cancelled')}>
          Cancel Subscription
        </button>
      </div>
      <div style={{height:24}}/>
    </div>
  </div>
);

// 35. SUBSCRIPTION EXPIRED
const SubscriptionExpiredScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <TopBar title="Subscription" onBack={goBack}/>
    <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',
      justifyContent:'center',padding:'0 28px',textAlign:'center',gap:20}}>
      <div style={{width:88,height:88,borderRadius:24,background:C.bg,border:`2px solid ${C.border}`,
        display:'flex',alignItems:'center',justifyContent:'center'}}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={C.text3} strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <div>
        <div style={{fontSize:22,fontWeight:800,color:C.text,marginBottom:10,letterSpacing:-0.3}}>
          Subscription Expired
        </div>
        <div style={{fontSize:15,color:C.text2,lineHeight:1.65}}>
          Your Monthly plan expired on <strong>May 2, 2026</strong>. Your posts are now in Free mode — active for 10 minutes only.
        </div>
      </div>
      <div style={{background:C.amberLight,borderRadius:16,padding:'16px',width:'100%',textAlign:'left'}}>
        <div style={{fontSize:13,fontWeight:700,color:C.amberDark,marginBottom:8}}>You're now on Free Mode</div>
        <div style={{fontSize:13,color:C.amberDark,lineHeight:1.6}}>
          • Posts active for 10 minutes{'\n'}• 2 posts per 24 hours{'\n'}• Renew to restore unlimited posting
        </div>
      </div>
      <div style={{width:'100%',display:'flex',flexDirection:'column',gap:10}}>
        <Btn label="Renew Subscription" full size="lg" onPress={()=>navigate('subscription-plans')}/>
        <Btn label="Continue with Free" full variant="secondary" onPress={goBack}/>
      </div>
    </div>
  </div>
);

// 36. SUBSCRIPTION CANCELLED (active until expiry)
const SubscriptionCancelledScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <TopBar title="Subscription" onBack={goBack}/>
    <div className="scroll-y" style={{flex:1}}>
      <div style={{background:C.surface,margin:'16px',borderRadius:20,padding:'24px',
        textAlign:'center',boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
        <div style={{width:72,height:72,borderRadius:20,background:C.amberLight,
          display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>
          <Ic.Alert s={36} c={C.amber}/>
        </div>
        <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:8}}>Subscription Cancelled</div>
        <div style={{fontSize:14,color:C.text2,lineHeight:1.65,marginBottom:16}}>
          Your subscription has been cancelled but remains active until <strong>Jul 2, 2026</strong>. After this date, your account returns to Free mode.
        </div>
        <div style={{background:C.amberLight,borderRadius:12,padding:'12px 16px',textAlign:'left'}}>
          <div style={{fontSize:13,fontWeight:700,color:C.amberDark,marginBottom:4}}>Active Until</div>
          <div style={{fontSize:20,fontWeight:800,color:C.amberDark}}>Jul 2, 2026</div>
          <div style={{fontSize:12,color:C.amberDark,opacity:0.8,marginTop:2}}>30 days remaining</div>
        </div>
      </div>
      <div style={{padding:'0 16px',display:'flex',flexDirection:'column',gap:10}}>
        <Btn label="Reactivate Subscription" full size="lg"
          onPress={()=>navigate('subscription-active')}/>
        <div style={{fontSize:12,color:C.text3,textAlign:'center',lineHeight:1.6,marginTop:4}}>
          Reactivate before Jul 2, 2026 to avoid any interruption to your service.
        </div>
      </div>
      <div style={{height:32}}/>
    </div>
  </div>
);

Object.assign(window,{
  MyPostActiveScreen, MyPostClosedScreen, MyPostNoneScreen,
  ProfileScreen, EditProfileScreen, DeleteAccountScreen, LogoutModalScreen,
  SubscriptionPlansScreen, SubscriptionActiveScreen,
  SubscriptionExpiredScreen, SubscriptionCancelledScreen,
});
