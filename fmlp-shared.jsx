const { useState, useEffect, useRef, useCallback } = React;

// ─── DESIGN TOKENS ────────────────────────────────────────────
const C = {
  blue:'#1A73E8', blueDark:'#1557B0', blueLight:'#E8F0FE', blueMid:'#4285F4',
  amber:'#F9AB00', amberDark:'#E37400', amberLight:'#FEF9E7',
  green:'#1E8E3E', greenDark:'#137333', greenLight:'#E6F4EA',
  red:'#D93025', redDark:'#A50E0E', redLight:'#FCE8E6',
  teal:'#0F766E', tealLight:'#CCFBF1', tealDark:'#0D5F59',
  bg:'#F8F9FA', surface:'#FFFFFF',
  text:'#202124', text2:'#5F6368', text3:'#9AA0A6',
  border:'#DADCE0', divider:'#F1F3F4',
  overlay:'rgba(0,0,0,0.55)',
};
const FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif";

// ─── ICONS ────────────────────────────────────────────────────
const Ic = {
  MapPin:({s=22,c=C.text2,fill='none'})=><svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Search:({s=22,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Paw:({s=22,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill={c}><circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="5.5" cy="12.5" r="2"/><circle cx="18.5" cy="12.5" r="2"/><ellipse cx="12" cy="17.5" rx="5" ry="3.5"/></svg>,
  Person:({s=22,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Filter:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  ChevLeft:({s=22,c=C.text})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevRight:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  ChevDown:({s=18,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  X:({s=20,c=C.text})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Plus:({s=22,c='white'})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Trash:({s=20,c=C.red})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4h8v2"/></svg>,
  Edit:({s=20,c=C.blue})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Camera:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  Phone:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 9.8a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.08 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Mail:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Flag:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
  CheckCircle:({s=22,c=C.green})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Alert:({s=22,c=C.amber})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  WifiOff:({s=48,c=C.text3})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
  Refresh:({s=22,c=C.blue})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>,
  Star:({s=20,c=C.amber,fill=C.amber})=><svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Crown:({s=22,c=C.amber})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><line x1="5" y1="20" x2="19" y2="20"/></svg>,
  LogOut:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Settings:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Info:({s=20,c=C.text2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  Image:({s=20,c=C.text3})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
};

// ─── APP LOGO ─────────────────────────────────────────────────
const AppLogo = ({ size=52, showText=false }) => (
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8}}>
    <div style={{width:size,height:size,borderRadius:'28%',background:`linear-gradient(145deg,${C.teal},${C.tealDark})`,
      display:'flex',alignItems:'center',justifyContent:'center',
      boxShadow:`0 4px 14px rgba(15,118,110,0.4)`}}>
      <svg width={size*0.58} height={size*0.58} viewBox="0 0 24 24" fill="white">
        <circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/>
        <circle cx="5.5" cy="12.5" r="2"/><circle cx="18.5" cy="12.5" r="2"/>
        <ellipse cx="12" cy="17.5" rx="5" ry="3.5"/>
      </svg>
    </div>
    {showText && <div style={{fontSize:18,fontWeight:700,color:C.text,letterSpacing:-0.3}}>FindMyLostPet</div>}
  </div>
);

// ─── STATUS BAR ────────────────────────────────────────────────
const StatusBar = ({ dark=false, transparent=false }) => {
  const col = dark ? 'white' : C.text;
  const bg = transparent ? 'transparent' : 'transparent';
  return (
    <div style={{position:'relative',height:59,background:bg,display:'flex',
      alignItems:'flex-end',justifyContent:'space-between',
      paddingBottom:9,paddingLeft:26,paddingRight:22,zIndex:20,flexShrink:0}}>
      <div style={{position:'absolute',top:13,left:'50%',transform:'translateX(-50%)',
        width:120,height:34,background:'#000',borderRadius:20,zIndex:1}}/>
      <span style={{fontSize:15,fontWeight:600,color:col,fontVariantNumeric:'tabular-nums'}}>9:41</span>
      <div style={{display:'flex',gap:7,alignItems:'center'}}>
        <svg width="17" height="13" viewBox="0 0 17 13" fill={col}>
          <rect x="0" y="9" width="3" height="4" rx="1"/>
          <rect x="4.5" y="6" width="3" height="7" rx="1"/>
          <rect x="9" y="3" width="3" height="10" rx="1"/>
          <rect x="13.5" y="0" width="3" height="13" rx="1"/>
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" stroke={col} fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M1 4C4 1.2 12 1.2 15 4"/><path d="M3.2 6.8C5 5 11 5 12.8 6.8"/><path d="M5.8 9.5C6.9 8.4 9.1 8.4 10.2 9.5"/>
          <circle cx="8" cy="11.2" r="0.8" fill={col} stroke="none"/>
        </svg>
        <svg width="26" height="13" viewBox="0 0 26 13">
          <rect x="0" y="1" width="22" height="11" rx="2.5" stroke={col} strokeWidth="1.4" fill="none"/>
          <rect x="23" y="4" width="2.5" height="5" rx="1.2" fill={col}/>
          <rect x="1.5" y="2.5" width="17" height="8" rx="1.5" fill={col}/>
        </svg>
      </div>
    </div>
  );
};

// ─── TOP BAR ──────────────────────────────────────────────────
const TopBar = ({ title, onBack, right, large=false, border=true, bg=C.surface }) => (
  <div style={{background:bg,flexShrink:0,borderBottom:border?`1px solid ${C.divider}`:'none'}}>
    <div style={{display:'flex',alignItems:'center',height:44,paddingLeft:8,paddingRight:8}}>
      {onBack && (
        <button onClick={onBack} style={{width:44,height:44,display:'flex',alignItems:'center',
          justifyContent:'center',background:'none',border:'none',cursor:'pointer',borderRadius:12}}>
          <Ic.ChevLeft s={26} c={C.blue}/>
        </button>
      )}
      {!onBack && <div style={{width:44}}/>}
      <div style={{flex:1,textAlign:'center',fontSize:17,fontWeight:600,color:C.text,
        letterSpacing:-0.3,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
        {title}
      </div>
      <div style={{width:44,display:'flex',justifyContent:'flex-end',alignItems:'center',paddingRight:4}}>
        {right||null}
      </div>
    </div>
  </div>
);

// ─── BOTTOM NAV ───────────────────────────────────────────────
const BottomNav = ({ active, navigate }) => {
  const tabs = [
    { id:'map-home', label:'Map', icon:(on)=>on?<Ic.MapPin s={24} c={C.blue} fill={C.blueLight}/>:<Ic.MapPin s={24}/> },
    { id:'search-screen', label:'Search', icon:(on)=>on?<Ic.Search s={24} c={C.blue}/>:<Ic.Search s={24}/> },
    { id:'my-post-active', label:'My Post', icon:(on)=>on?<Ic.Paw s={24} c={C.blue}/>:<Ic.Paw s={24}/> },
    { id:'profile', label:'Profile', icon:(on)=>on?<Ic.Person s={24} c={C.blue}/>:<Ic.Person s={24}/> },
  ];
  const keys = ['map','search','mypost','profile'];
  return (
    <div style={{background:C.surface,borderTop:`1px solid ${C.border}`,
      display:'flex',paddingBottom:24,paddingTop:4,flexShrink:0}}>
      {tabs.map((t,i)=>{
        const isActive = active===keys[i];
        return (
          <button key={t.id} onClick={()=>navigate(t.id)}
            style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:3,
              background:'none',border:'none',cursor:'pointer',padding:'6px 0'}}>
            {t.icon(isActive)}
            <span style={{fontSize:10,fontWeight:isActive?600:400,
              color:isActive?C.blue:C.text2,letterSpacing:0.1}}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// ─── BUTTON ───────────────────────────────────────────────────
const Btn = ({ label, onPress, variant='primary', icon, disabled=false, full=false, size='md', style:sx={} }) => {
  const variants = {
    primary:{ bg:disabled?'#A8C7FA':C.blue, color:'white', border:'none' },
    amber:{ bg:disabled?'#FDE68A':C.amber, color:'white', border:'none' },
    secondary:{ bg:C.surface, color:C.blue, border:`1.5px solid ${C.border}` },
    danger:{ bg:C.red, color:'white', border:'none' },
    dangerOutline:{ bg:'transparent', color:C.red, border:`1.5px solid ${C.red}` },
    ghost:{ bg:'transparent', color:C.blue, border:'none' },
    teal:{ bg:C.teal, color:'white', border:'none' },
  };
  const sizes = { sm:{p:'9px 16px',fs:13}, md:{p:'13px 20px',fs:15}, lg:{p:'15px 24px',fs:17} };
  const v = variants[variant]||variants.primary;
  const sz = sizes[size]||sizes.md;
  return (
    <button onClick={disabled?undefined:onPress} disabled={disabled}
      style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,
        padding:sz.p, background:v.bg, color:v.color, border:v.border,
        borderRadius:14, fontSize:sz.fs, fontWeight:600, cursor:disabled?'not-allowed':'pointer',
        opacity:disabled?0.6:1, width:full?'100%':'auto', fontFamily:'inherit',
        letterSpacing:-0.2, minHeight:44, transition:'opacity 0.15s', ...sx }}>
      {icon&&<span style={{display:'flex',alignItems:'center'}}>{icon}</span>}
      {label}
    </button>
  );
};

// ─── STATUS BADGE ─────────────────────────────────────────────
const StatusBadge = ({ status, small=false }) => {
  const map = {
    'Active':{ bg:C.greenLight, c:C.greenDark, label:'● Active' },
    'Closed':{ bg:C.divider, c:C.text2, label:'● Closed' },
    'Free':{ bg:C.amberLight, c:C.amberDark, label:'Free' },
    'Expired':{ bg:'#F0F0F0', c:C.text3, label:'Expired' },
  };
  const s = map[status]||map['Closed'];
  return <span style={{fontSize:small?10:11,fontWeight:700,color:s.c,background:s.bg,
    padding:small?'2px 7px':'3px 9px',borderRadius:20,letterSpacing:0.1,whiteSpace:'nowrap'}}>{s.label}</span>;
};

// ─── FILTER CHIP ──────────────────────────────────────────────
const FilterChip = ({ label, active=false, onPress, onRemove, icon }) => (
  <button onClick={onPress} style={{display:'inline-flex',alignItems:'center',gap:5,
    padding:'7px 13px',border:`1.5px solid ${active?C.blue:C.border}`,borderRadius:20,
    background:active?C.blueLight:C.surface,cursor:'pointer',
    color:active?C.blue:C.text,fontSize:13,fontWeight:active?600:400,
    whiteSpace:'nowrap',flexShrink:0,minHeight:36}}>
    {icon&&<span style={{display:'flex'}}>{icon}</span>}
    {label}
    {active&&onRemove&&<span onClick={e=>{e.stopPropagation();onRemove();}}
      style={{display:'flex',alignItems:'center',marginLeft:2}}><Ic.X s={13} c={C.blue}/></span>}
    {!active&&!onRemove&&<Ic.ChevDown s={14} c={C.text2}/>}
  </button>
);

// ─── COMPACT POST CARD ────────────────────────────────────────
const PostCard = ({ post, onPress }) => (
  <div onClick={onPress} style={{display:'flex',alignItems:'center',gap:12,
    padding:'11px 16px',background:C.surface,cursor:'pointer',
    borderBottom:`1px solid ${C.divider}`}}>
    <div style={{width:50,height:50,borderRadius:12,background:post.photoColor||'#E0E0E0',
      display:'flex',alignItems:'center',justifyContent:'center',
      fontSize:24,flexShrink:0,overflow:'hidden'}}>
      {post.emoji}
    </div>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontSize:14,fontWeight:600,color:C.text,overflow:'hidden',
        textOverflow:'ellipsis',whiteSpace:'nowrap',marginBottom:4}}>{post.title}</div>
      <div style={{display:'flex',alignItems:'center',gap:5,flexWrap:'wrap'}}>
        <span style={{fontSize:11,color:C.text2,background:C.bg,padding:'2px 8px',
          borderRadius:8,fontWeight:500}}>{post.category}</span>
        <span style={{fontSize:11,color:C.text3}}>·</span>
        <span style={{fontSize:11,color:C.text2}}>{post.distance}</span>
        <span style={{fontSize:11,color:C.text3}}>·</span>
        <span style={{fontSize:11,color:C.text3}}>{post.createdAt}</span>
      </div>
    </div>
    <StatusBadge status={post.status} small/>
  </div>
);

// ─── FORM FIELD ───────────────────────────────────────────────
const FormField = ({ label, value, onChange, placeholder, type='text', error, helper, multiline=false, required=false }) => {
  const [focused, setFocused] = useState(false);
  const inputStyle = {
    width:'100%',padding:'12px 14px',borderRadius:12,
    border:`1.5px solid ${error?C.red:focused?C.blue:C.border}`,
    background:C.surface,fontSize:16,color:C.text,outline:'none',
    fontFamily:FONT,resize:'none',minHeight:multiline?96:44,
    transition:'border-color 0.15s',
  };
  return (
    <div style={{display:'flex',flexDirection:'column',gap:6}}>
      <label style={{fontSize:13,fontWeight:600,color:error?C.red:C.text2,letterSpacing:0.1}}>
        {label}{required&&<span style={{color:C.red}}> *</span>}
      </label>
      {multiline
        ? <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
            onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
            style={inputStyle} rows={4}/>
        : <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
            type={type} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
            style={inputStyle}/>
      }
      {error&&<span style={{fontSize:12,color:C.red,display:'flex',alignItems:'center',gap:4}}>
        <Ic.Alert s={13} c={C.red}/>{error}</span>}
      {helper&&!error&&<span style={{fontSize:12,color:C.text3}}>{helper}</span>}
    </div>
  );
};

// ─── EMPTY STATE ──────────────────────────────────────────────
const EmptyState = ({ icon, title, body, cta, onCta }) => (
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',
    justifyContent:'center',padding:'48px 32px',textAlign:'center',gap:16}}>
    <div style={{width:80,height:80,borderRadius:24,background:C.bg,
      display:'flex',alignItems:'center',justifyContent:'center',marginBottom:4}}>
      {icon}
    </div>
    <div style={{fontSize:17,fontWeight:700,color:C.text,letterSpacing:-0.3}}>{title}</div>
    <div style={{fontSize:14,color:C.text2,lineHeight:1.6,maxWidth:260}}>{body}</div>
    {cta&&<Btn label={cta} onPress={onCta} style={{marginTop:8}}/>}
  </div>
);

// ─── SKELETON ─────────────────────────────────────────────────
const Skel = ({ w='100%', h=16, r=8, style:sx={} }) => (
  <div className="shimmer" style={{width:w,height:h,borderRadius:r,...sx}}/>
);

const SkeletonCard = () => (
  <div style={{display:'flex',gap:12,padding:'12px 16px',borderBottom:`1px solid ${C.divider}`}}>
    <Skel w={50} h={50} r={12}/>
    <div style={{flex:1,display:'flex',flexDirection:'column',gap:8,paddingTop:2}}>
      <Skel w="75%" h={14}/>
      <Skel w="50%" h={11}/>
    </div>
    <Skel w={48} h={20} r={10}/>
  </div>
);

// ─── MODAL OVERLAY ────────────────────────────────────────────
const Modal = ({ children, onClose, visible=true }) => {
  if(!visible) return null;
  return (
    <div className="fade-in" style={{position:'absolute',inset:0,background:C.overlay,
      display:'flex',alignItems:'flex-end',justifyContent:'center',zIndex:100}}>
      <div className="fade-up" style={{background:C.surface,borderRadius:'24px 24px 0 0',
        width:'100%',padding:'20px 20px 40px',boxShadow:'0 -4px 24px rgba(0,0,0,0.15)'}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,
          margin:'0 auto 20px',opacity:0.8}}/>
        {children}
      </div>
    </div>
  );
};

// ─── TOAST ────────────────────────────────────────────────────
const Toast = ({ message, type='info', visible }) => {
  if(!visible) return null;
  const bg = type==='success'?C.green:type==='error'?C.red:C.text;
  return (
    <div className="fade-up" style={{position:'absolute',bottom:100,left:20,right:20,
      background:bg,color:'white',padding:'13px 16px',borderRadius:14,
      fontSize:14,fontWeight:500,zIndex:200,boxShadow:'0 4px 16px rgba(0,0,0,0.3)',
      display:'flex',alignItems:'center',gap:10}}>
      {type==='success'&&<Ic.CheckCircle s={18} c="white"/>}
      {type==='error'&&<Ic.Alert s={18} c="white"/>}
      {message}
    </div>
  );
};

// ─── SECTION HEADER ───────────────────────────────────────────
const SectionHeader = ({ title }) => (
  <div style={{padding:'20px 16px 8px',fontSize:13,fontWeight:600,
    color:C.text2,letterSpacing:0.4,textTransform:'uppercase'}}>{title}</div>
);

// ─── DIVIDER ROW ──────────────────────────────────────────────
const DivRow = ({ label, value, onPress, danger=false, icon, last=false }) => (
  <div onClick={onPress} style={{display:'flex',alignItems:'center',gap:14,
    padding:'14px 16px',background:C.surface,cursor:onPress?'pointer':'default',
    borderBottom:last?'none':`1px solid ${C.divider}`}}>
    {icon&&<div style={{width:34,height:34,borderRadius:10,background:danger?C.redLight:C.bg,
      display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{icon}</div>}
    <div style={{flex:1,fontSize:15,color:danger?C.red:C.text,fontWeight:400}}>{label}</div>
    {value&&<span style={{fontSize:14,color:C.text2}}>{value}</span>}
    {onPress&&<Ic.ChevRight s={18} c={C.text3}/>}
  </div>
);

// ─── MAP SVG ──────────────────────────────────────────────────
const MapSVG = ({ w=393, h=320, showClusters=false, showMarkers=true, tapped=null,
  onMarkerClick, onClusterClick }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display:'block',flexShrink:0}}>
    <rect width={w} height={h} fill="#EDE9E3"/>
    {/* Building blocks */}
    {[[122,4,36,82],[162,4,28,40],[194,4,44,40],[162,48,70,38],[120,4,0,0],
      [252,4,34,82],[290,4,48,40],[252,48,35,38],[291,48,49,38],[345,4,44,82],
      [4,98,50,42],[58,98,28,42],[90,98,28,42],[122,98,44,42],[172,98,24,42],[200,98,42,42],[252,98,34,42],[293,98,44,42],[345,98,44,82],
      [4,146,50,40],[58,146,28,40],[90,146,28,40],[122,146,44,40],[172,146,60,40],[250,198,34,80],[290,198,34,38],[330,198,34,38],[290,240,74,38],[345,198,44,78],
      [4,200,50,42],[58,200,28,42],[90,200,28,42],[122,200,44,42],[172,200,60,42],[4,246,50,40],[58,246,66,40],[128,246,44,40],[176,246,54,40],
    ].map(([x,y,bw,bh],i)=><rect key={i} x={x} y={y} width={bw} height={bh} rx="3" fill="#D8D2C8"/>)}
    {/* Park NW */}
    <rect x="0" y="0" width="118" height="90" rx="0" fill="#C8E6C9"/>
    <text x="59" y="42" fontSize="9" fill="#4CAF50" textAnchor="middle" fontWeight="700" fontFamily="system-ui">🌳</text>
    <text x="59" y="55" fontSize="7" fill="#388E3C" textAnchor="middle" fontWeight="600" fontFamily="system-ui">Central Park</text>
    {/* Park SE */}
    <rect x="244" y="190" width="98" height="96" fill="#C8E6C9"/>
    <text x="293" y="240" fontSize="7" fill="#388E3C" textAnchor="middle" fontWeight="600" fontFamily="system-ui">Riverside Park</text>
    {/* Water */}
    <path d={`M0 ${h-28} Q80 ${h-40} 196 ${h-28} Q310 ${h-16} ${w} ${h-28} L${w} ${h} L0 ${h}Z`} fill="#A8D5F0" opacity="0.9"/>
    <text x="196" y={h-10} fontSize="7" fill="#1976D2" textAnchor="middle" fontWeight="500" fontFamily="system-ui">Hudson River</text>
    {/* Roads - horizontal */}
    <rect x="0" y="88" width={w} height="10" fill="white"/>
    <rect x="0" y="190" width={w} height="10" fill="white"/>
    <rect x="0" y="284" width={w} height="6" fill="white"/>
    <rect x="0" y="142" width={w} height="5" fill="white" opacity="0.85"/>
    <rect x="0" y="244" width={w} height="5" fill="white" opacity="0.85"/>
    {/* Roads - vertical */}
    <rect x="118" y="0" width="10" height={h} fill="white"/>
    <rect x="244" y="0" width="10" height={h} fill="white"/>
    <rect x="342" y="0" width="8" height={h} fill="white"/>
    <rect x="56" y="0" width="5" height={h} fill="white" opacity="0.85"/>
    <rect x="172" y="0" width="5" height={h} fill="white" opacity="0.85"/>
    <rect x="288" y="0" width="5" height={h} fill="white" opacity="0.85"/>
    {/* Street labels */}
    <text x="196" y="185" fontSize="6.5" fill="#9AA0A6" textAnchor="middle" fontFamily="system-ui">Oak Avenue</text>
    <text x="290" y="185" fontSize="6.5" fill="#9AA0A6" textAnchor="middle" fontFamily="system-ui">Elm St</text>
    <text x="125" y="83" fontSize="6.5" fill="#9AA0A6" fontFamily="system-ui" transform="rotate(-90,125,83)">Main</text>
    <text x="249" y="83" fontSize="6.5" fill="#9AA0A6" fontFamily="system-ui" transform="rotate(-90,249,83)">Park</text>
    {/* Individual markers */}
    {showMarkers&&!showClusters&&<>
      {[{x:160,y:128},{x:210,y:160},{x:315,y:140},{x:80,y:220},{x:150,y:260}].map((m,i)=>(
        <MapPinEl key={i} x={m.x} y={m.y} active={tapped===i} color={C.blue}
          onClick={onMarkerClick?()=>onMarkerClick(i):undefined}/>
      ))}
    </>}
    {showClusters&&<>
      {[{cx:170,cy:145,count:8},{cx:310,cy:130,count:24},{cx:78,cy:218,count:5},{cx:195,cy:255,count:12}].map((cl,i)=>(
        <ClusterEl key={i} {...cl} onClick={onClusterClick?()=>onClusterClick(i):undefined}/>
      ))}
      <MapPinEl x={345} y={210} color={C.blue} onClick={onMarkerClick?()=>onMarkerClick(4):undefined}/>
      <MapPinEl x={355} y={255} color={C.blue} onClick={onMarkerClick?()=>onMarkerClick(5):undefined}/>
    </>}
    <UserDot cx={196} cy={200}/>
  </svg>
);

const MapPinEl = ({ x, y, active=false, color=C.blue, onClick, size=1 }) => (
  <g transform={`translate(${x-11*size},${y-26*size}) scale(${size})`}
    onClick={onClick} style={{cursor:onClick?'pointer':'default',
    filter:active?`drop-shadow(0 3px 8px ${active?C.amber:color})`:'none'}}>
    <path d="M11 0C6.8 0 3.5 3.3 3.5 7.5c0 5.5 7.5 17 7.5 17s7.5-11.5 7.5-17C18.5 3.3 15.2 0 11 0z"
      fill={active?C.amber:color} stroke={active?C.amberDark:C.blueDark} strokeWidth="1"/>
    <circle cx="11" cy="7.5" r="4" fill="rgba(255,255,255,0.25)"/>
    <circle cx="8.5" cy="5.5" r="1.4" fill="white" opacity="0.9"/>
    <circle cx="13.5" cy="5.5" r="1.4" fill="white" opacity="0.9"/>
    <circle cx="7" cy="8.5" r="1.1" fill="white" opacity="0.9"/>
    <circle cx="15" cy="8.5" r="1.1" fill="white" opacity="0.9"/>
    <ellipse cx="11" cy="11" rx="2.8" ry="1.9" fill="white" opacity="0.9"/>
  </g>
);

const ClusterEl = ({ cx, cy, count, onClick, r1=28, r2=20, r3=14 }) => (
  <g onClick={onClick} style={{cursor:'pointer'}}>
    <circle cx={cx} cy={cy} r={r1} fill={C.blue} opacity={0.12}/>
    <circle cx={cx} cy={cy} r={r2} fill={C.blue} opacity={0.25}/>
    <circle cx={cx} cy={cy} r={r3} fill={C.blue}/>
    <text x={cx} y={cy+4} fontSize="10" fill="white" textAnchor="middle"
      fontWeight="800" fontFamily="system-ui">{count}</text>
  </g>
);

const UserDot = ({ cx, cy }) => (
  <g>
    <circle cx={cx} cy={cy} r={18} fill={C.blue} opacity={0.15}/>
    <circle cx={cx} cy={cy} r={10} fill="white" stroke={C.blue} strokeWidth="2.5"/>
    <circle cx={cx} cy={cy} r={5.5} fill={C.blue}/>
  </g>
);

// ─── SAMPLE DATA ──────────────────────────────────────────────
const POSTS = [
  { id:'1', title:'Lost Golden Retriever near Central Park', category:'Dog', emoji:'🐕',
    photoColor:'#F59E0B', status:'Active', distance:'0.3 km', location:'Central Park, NYC',
    description:'Max is a 3-year-old male Golden Retriever, very friendly. Last seen near the fountain at Central Park on June 1, 2026 around 3:00 PM. Wearing a blue collar with a tag.',
    phone:'+1 (555) 234-5678', email:'john@example.com', createdAt:'2h ago', photos:3 },
  { id:'2', title:'Missing black cat, last seen near Oak Street', category:'Cat', emoji:'🐈',
    photoColor:'#6366F1', status:'Active', distance:'0.7 km', location:'Oak Street, NYC',
    description:'Luna is a small black cat, female, approx 2 years. Wearing a red collar with a bell. Last seen near the Oak Street deli on the evening of June 1st.',
    phone:'+1 (555) 876-5432', email:null, createdAt:'5h ago', photos:2 },
  { id:'3', title:'Lost parrot around Riverside Area', category:'Bird', emoji:'🦜',
    photoColor:'#10B981', status:'Active', distance:'1.2 km', location:'Riverside Drive, NYC',
    description:'Coco is a green Amazon parrot, speaks a few words including "Hello" and "Pretty bird". Escaped from an open window. Responds to name.',
    phone:null, email:'maria@example.com', createdAt:'1d ago', photos:1 },
  { id:'4', title:'Missing white rabbit near Market Road', category:'Rabbit', emoji:'🐰',
    photoColor:'#EC4899', status:'Closed', distance:'2.1 km', location:'Market Road, NYC',
    description:'Snowball is a white rabbit with a gray patch on right ear. Escaped from the garden gate.',
    phone:'+1 (555) 321-9876', email:'sarah@example.com', createdAt:'2d ago', photos:2 },
  { id:'5', title:'Lost orange tabby cat, Midtown area', category:'Cat', emoji:'🐈',
    photoColor:'#F97316', status:'Active', distance:'1.8 km', location:'5th Ave, Midtown, NYC',
    description:'Mango is an orange tabby, male, neutered, about 4 years. No collar. Very sociable, will approach people.',
    phone:'+1 (555) 444-7890', email:'david@example.com', createdAt:'3h ago', photos:2 },
];

const USER = {
  name:'Alex Johnson', email:'alex.johnson@gmail.com', avatar:null, provider:'Google',
  subscription:{ status:'Active', plan:'Monthly', expiresAt:'Jul 2, 2026', renewsAt:'Jul 2, 2026' },
};

// ─── EXPORTS ──────────────────────────────────────────────────
Object.assign(window,{
  C,FONT,Ic,AppLogo,StatusBar,TopBar,BottomNav,Btn,StatusBadge,
  FilterChip,PostCard,FormField,EmptyState,Skel,SkeletonCard,
  Modal,Toast,SectionHeader,DivRow,MapSVG,MapPinEl,ClusterEl,
  POSTS,USER,
});
