// ─── POSTING FLOW SCREENS ─────────────────────────────────────
// Screens 15-25: Paywall, Create Steps 1-4, Success, Limits, Modals

const { useState, useEffect } = React;
const { C,FONT,Ic,StatusBar,TopBar,Btn,StatusBadge,FormField,Modal,MapSVG,POSTS,USER } = window;

const StepBar = ({ step, total=4 }) => (
  <div style={{padding:'14px 20px 0',flexShrink:0}}>
    <div style={{display:'flex',gap:6,marginBottom:6}}>
      {Array.from({length:total}).map((_,i)=>(
        <div key={i} style={{flex:1,height:4,borderRadius:2,
          background:i<step?C.blue:i===step-1?C.blue:C.divider,
          opacity:i<step?0.35:1,transition:'all 0.3s'}}/>
      ))}
    </div>
    <div style={{fontSize:12,color:C.text2,fontWeight:500}}>Step {step} of {total}</div>
  </div>
);

// 15. PAYWALL / SUBSCRIPTION PROMPT
const PaywallScreen = ({ navigate, goBack }) => {
  const plans = [
    { id:'free', label:'Free', price:'$0', period:'', badge:null,
      features:['2 posts per 24 hours','Posts active for 10 minutes','Basic search & discovery'],
      note:'No card required', color:C.text2 },
    { id:'monthly', label:'Monthly', price:'$4.99', period:'/mo', badge:'Most Popular',
      features:['Unlimited posts','Posts stay active while subscribed','Priority placement in search','Email & phone contact visibility'],
      note:'Cancel anytime', color:C.blue, highlight:true },
    { id:'yearly', label:'Yearly', price:'$39.99', period:'/yr', badge:'Best Value — Save 33%',
      features:['Everything in Monthly','12 months of coverage','Early access to new features','Priority support'],
      note:'$3.33/mo · billed annually', color:C.teal },
  ];
  const [selected, setSelected] = useState('monthly');
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <div style={{background:C.surface,padding:'4px 8px 0',flexShrink:0,
        display:'flex',alignItems:'center',height:50}}>
        <button onClick={goBack} style={{width:44,height:44,display:'flex',alignItems:'center',
          justifyContent:'center',background:'none',border:'none',cursor:'pointer'}}>
          <Ic.X s={22} c={C.text}/>
        </button>
        <div style={{flex:1,textAlign:'center',fontSize:17,fontWeight:600,color:C.text,
          marginRight:44}}>Choose Your Plan</div>
      </div>
      <div className="scroll-y" style={{flex:1}}>
        {/* Header */}
        <div style={{background:C.surface,padding:'20px 20px 24px',textAlign:'center'}}>
          <div style={{fontSize:40,marginBottom:12}}>🐾</div>
          <div style={{fontSize:22,fontWeight:800,color:C.text,letterSpacing:-0.4,marginBottom:8}}>
            Help your pet come home
          </div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.6}}>
            Subscribe to keep your post active until your pet is found.
          </div>
          {/* Social proof */}
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginTop:14}}>
            {[C.green,C.blue,C.amber,C.teal,C.red].map((c,i)=>(
              <div key={i} style={{width:28,height:28,borderRadius:'50%',background:c,
                border:'2px solid white',marginLeft:i>0?-8:0,display:'flex',alignItems:'center',
                justifyContent:'center',fontSize:12}}>{'🙂'}</div>
            ))}
            <span style={{fontSize:12,color:C.text2,marginLeft:8}}>
              <strong style={{color:C.text}}>8,400+</strong> pets found this month
            </span>
          </div>
        </div>
        {/* Plan cards */}
        <div style={{padding:'16px 16px 8px',display:'flex',flexDirection:'column',gap:12}}>
          {plans.map(plan=>(
            <div key={plan.id} onClick={()=>setSelected(plan.id)}
              style={{background:C.surface,borderRadius:18,padding:'18px 18px',cursor:'pointer',
                border:`2px solid ${selected===plan.id?plan.color:C.border}`,
                boxShadow:selected===plan.id?`0 4px 16px ${plan.color}22`:'none',
                transition:'all 0.2s',position:'relative',overflow:'hidden'}}>
              {plan.badge&&(
                <div style={{position:'absolute',top:0,right:0,background:plan.highlight?C.blue:C.teal,
                  color:'white',fontSize:11,fontWeight:700,padding:'5px 12px',
                  borderRadius:'0 16px 0 12px',letterSpacing:0.2}}>
                  {plan.badge}
                </div>
              )}
              <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',
                marginBottom:14,marginTop:plan.badge?8:0}}>
                <div>
                  <div style={{fontSize:18,fontWeight:700,color:plan.highlight?plan.color:C.text}}>
                    {plan.label}
                  </div>
                  <div style={{fontSize:13,color:C.text3,marginTop:2}}>{plan.note}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <span style={{fontSize:26,fontWeight:800,color:plan.highlight?plan.color:C.text}}>
                    {plan.price}
                  </span>
                  <span style={{fontSize:13,color:C.text2}}>{plan.period}</span>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:8}}>
                {plan.features.map((f,i)=>(
                  <div key={i} style={{display:'flex',alignItems:'center',gap:10}}>
                    <div style={{width:18,height:18,borderRadius:'50%',
                      background:selected===plan.id?plan.color:C.bg,flexShrink:0,
                      display:'flex',alignItems:'center',justifyContent:'center',
                      transition:'background 0.2s'}}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <polyline points="1,4 3.5,6.5 9,1" stroke={selected===plan.id?'white':C.text3} strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <span style={{fontSize:13,color:C.text2}}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{padding:'4px 16px 8px',fontSize:12,color:C.text3,textAlign:'center',lineHeight:1.6}}>
          Subscriptions managed through the App Store. Cancel anytime in your account settings.
        </div>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        {selected==='free'
          ? <Btn label="Continue with Free Plan" full size="lg" variant="secondary"
              onPress={()=>navigate('create-1')}/>
          : <Btn label={`Subscribe ${plans.find(p=>p.id===selected)?.price||''} · Continue`}
              full size="lg" onPress={()=>navigate('create-1')}/>
        }
      </div>
    </div>
  );
};

// 16. CREATE POST — STEP 1: PET DETAILS
const CreateStep1Screen = ({ navigate, goBack, appState, setAppState }) => {
  const [title, setTitle] = useState(appState?.draft?.title||'');
  const [desc, setDesc] = useState(appState?.draft?.desc||'');
  const [category, setCategory] = useState(appState?.draft?.category||'');
  const [errors, setErrors] = useState({});
  const cats = [
    {label:'Dog',emoji:'🐕'},{label:'Cat',emoji:'🐈'},{label:'Bird',emoji:'🦜'},
    {label:'Rabbit',emoji:'🐰'},{label:'Other',emoji:'🐾'}
  ];
  const validate = () => {
    const e={};
    if(!title.trim()) e.title='Title is required';
    if(!desc.trim()) e.desc='Description is required';
    if(!category) e.category='Please select a category';
    setErrors(e);
    return Object.keys(e).length===0;
  };
  const next = () => {
    if(!validate()) return;
    setAppState&&setAppState(s=>({...s,draft:{...s?.draft,title,desc,category}}));
    navigate('create-2');
  };
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Post a Lost Pet" onBack={goBack}
        right={<button onClick={goBack} style={{background:'none',border:'none',cursor:'pointer',
          fontSize:15,color:C.text2,fontFamily:FONT}}>Cancel</button>}/>
      <StepBar step={1}/>
      <div className="scroll-y" style={{flex:1,padding:'20px 20px 0'}}>
        <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:4}}>Pet Details</div>
        <div style={{fontSize:14,color:C.text2,marginBottom:24}}>Tell us about the lost pet.</div>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <FormField label="Post Title" value={title} onChange={setTitle} required
            placeholder="e.g. Lost Golden Retriever near Central Park"
            error={errors.title} helper="Be specific — include breed, color, and area"/>
          <FormField label="Description" value={desc} onChange={setDesc} required multiline
            placeholder="Describe the pet's appearance, when/where it was last seen, distinctive features…"
            error={errors.desc}/>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:errors.category?C.red:C.text2,
              letterSpacing:0.1,display:'block',marginBottom:8}}>
              Category <span style={{color:C.red}}>*</span>
            </label>
            <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
              {cats.map(c=>(
                <button key={c.label} onClick={()=>setCategory(c.label)}
                  style={{display:'flex',alignItems:'center',gap:8,padding:'10px 16px',
                    borderRadius:14,border:`2px solid ${category===c.label?C.blue:C.border}`,
                    background:category===c.label?C.blueLight:C.surface,
                    cursor:'pointer',fontSize:14,fontWeight:600,
                    color:category===c.label?C.blue:C.text}}>
                  <span>{c.emoji}</span>{c.label}
                </button>
              ))}
            </div>
            {errors.category&&<div style={{fontSize:12,color:C.red,marginTop:6,display:'flex',
              alignItems:'center',gap:4}}><Ic.Alert s={12} c={C.red}/>{errors.category}</div>}
          </div>
        </div>
        <div style={{height:32}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Next: Location →" full size="lg" onPress={next}/>
      </div>
    </div>
  );
};

// 17. CREATE POST — STEP 2: LOCATION
const CreateStep2Screen = ({ navigate, goBack, appState, setAppState }) => {
  const [loc, setLoc] = useState(appState?.draft?.location||'');
  const [confirmed, setConfirmed] = useState(false);
  const [query, setQuery] = useState('');
  const suggestions = ['Central Park, New York, NY','Manhattan, NY','Brooklyn, NY','Hoboken, NJ']
    .filter(s=>!query||s.toLowerCase().includes(query.toLowerCase()));
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Post a Lost Pet" onBack={goBack}/>
      <StepBar step={2}/>
      <div style={{flex:1,display:'flex',flexDirection:'column'}}>
        <div style={{padding:'20px 20px 12px',flexShrink:0}}>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:4}}>Last Known Location</div>
          <div style={{fontSize:14,color:C.text2,marginBottom:16}}>Where was the pet last seen?</div>
          <div style={{display:'flex',alignItems:'center',background:C.surface,borderRadius:14,
            border:`1.5px solid ${C.blue}`,padding:'0 14px',gap:10,height:48}}>
            <Ic.Search s={17} c={C.blue}/>
            <input value={query} onChange={e=>{setQuery(e.target.value);setConfirmed(false);}}
              placeholder="Search address or area…"
              style={{flex:1,border:'none',background:'none',fontSize:15,color:C.text,
                outline:'none',fontFamily:FONT}}/>
            {query&&<button onClick={()=>{setQuery('');setLoc('');setConfirmed(false);}}
              style={{background:'none',border:'none',cursor:'pointer',display:'flex'}}><Ic.X s={16} c={C.text3}/></button>}
          </div>
        </div>
        {/* Suggestions */}
        {query&&!confirmed&&(
          <div style={{background:C.surface,flexShrink:0,borderBottom:`1px solid ${C.divider}`}}>
            {suggestions.map((s,i)=>(
              <div key={i} onClick={()=>{setLoc(s);setQuery(s);setConfirmed(true);setAppState&&setAppState(st=>({...st,draft:{...st?.draft,location:s}}));}}
                style={{display:'flex',alignItems:'center',gap:12,padding:'12px 20px',
                  borderTop:i>0?`1px solid ${C.divider}`:'none',cursor:'pointer'}}>
                <Ic.MapPin s={16} c={C.text2}/><span style={{fontSize:14,color:C.text}}>{s}</span>
              </div>
            ))}
          </div>
        )}
        {/* Map preview */}
        <div style={{flex:1,position:'relative',overflow:'hidden'}}>
          <MapSVG w={393} h={440} showMarkers tapped={0}/>
          {confirmed&&(
            <div className="fade-in" style={{position:'absolute',top:16,left:'50%',
              transform:'translateX(-50%)',background:'rgba(32,33,36,0.85)',borderRadius:12,
              padding:'8px 16px',display:'flex',alignItems:'center',gap:8,whiteSpace:'nowrap'}}>
              <Ic.MapPin s={14} c="white"/>
              <span style={{fontSize:13,color:'white',fontWeight:500}}>{loc}</span>
            </div>
          )}
          {!confirmed&&(
            <div style={{position:'absolute',inset:0,background:'rgba(248,249,250,0.5)',
              display:'flex',alignItems:'center',justifyContent:'center'}}>
              <div style={{background:C.surface,borderRadius:16,padding:'16px 24px',
                textAlign:'center',boxShadow:'0 2px 12px rgba(0,0,0,0.1)'}}>
                <Ic.MapPin s={32} c={C.text3}/>
                <div style={{fontSize:14,color:C.text2,marginTop:8}}>Search above to pin location</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Next: Contact & Photos →" full size="lg" onPress={()=>navigate('create-3')} disabled={!confirmed}/>
      </div>
    </div>
  );
};

// 18. CREATE POST — STEP 3: CONTACT & PHOTOS
const CreateStep3Screen = ({ navigate, goBack, appState, setAppState }) => {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [photos, setPhotos] = useState([]);
  const [phoneErr, setPhoneErr] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const MAX = 3;
  const mockColors = [C.amber+'88',C.blue+'66',C.green+'66'];
  const addPhoto = () => { if(photos.length<MAX) setPhotos(p=>[...p,mockColors[p.length]]); };
  const removePhoto = (i) => setPhotos(p=>p.filter((_,idx)=>idx!==i));
  const next = () => {
    let ok=true;
    if(phone && !/^\+?[\d\s\-()]{7,}$/.test(phone)){ setPhoneErr('Invalid phone number'); ok=false; }
    else setPhoneErr('');
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ setEmailErr('Invalid email address'); ok=false; }
    else setEmailErr('');
    if(ok) navigate('create-review');
  };
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Post a Lost Pet" onBack={goBack}/>
      <StepBar step={3}/>
      <div className="scroll-y" style={{flex:1,padding:'20px 20px 0'}}>
        <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:4}}>Contact & Photos</div>
        <div style={{fontSize:14,color:C.text2,marginBottom:24}}>Optional but increases chances of being found.</div>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <FormField label="Phone Number" value={phone} onChange={setPhone} type="tel"
            placeholder="+1 (555) 000-0000" error={phoneErr}
            helper="Finders can call you directly"/>
          <FormField label="Email Address" value={email} onChange={setEmail} type="email"
            placeholder="you@example.com" error={emailErr}
            helper="We'll also send status updates here"/>
          {/* Photo uploader */}
          <div>
            <label style={{fontSize:13,fontWeight:600,color:C.text2,letterSpacing:0.1,
              display:'block',marginBottom:10}}>
              Photos <span style={{color:C.text3,fontWeight:400}}>(max {MAX})</span>
            </label>
            <div style={{display:'flex',gap:10}}>
              {photos.map((color,i)=>(
                <div key={i} style={{width:90,height:90,borderRadius:14,background:color,
                  position:'relative',display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:32}}>
                  {['🐕','🐈','🦜'][i]||'📷'}
                  <button onClick={()=>removePhoto(i)}
                    style={{position:'absolute',top:-6,right:-6,width:22,height:22,borderRadius:'50%',
                      background:C.red,border:'2px solid white',cursor:'pointer',display:'flex',
                      alignItems:'center',justifyContent:'center'}}>
                    <Ic.X s={11} c="white"/>
                  </button>
                </div>
              ))}
              {photos.length<MAX&&(
                <button onClick={addPhoto}
                  style={{width:90,height:90,borderRadius:14,border:`2px dashed ${C.border}`,
                    background:C.bg,cursor:'pointer',display:'flex',flexDirection:'column',
                    alignItems:'center',justifyContent:'center',gap:6,color:C.text3}}>
                  <Ic.Camera s={22} c={C.text3}/>
                  <span style={{fontSize:11,fontWeight:500}}>Add Photo</span>
                </button>
              )}
            </div>
            <div style={{fontSize:12,color:C.text3,marginTop:8}}>
              Clear photos significantly increase chances of identification.
            </div>
          </div>
        </div>
        <div style={{height:32}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Next: Review Post →" full size="lg" onPress={next}/>
      </div>
    </div>
  );
};

// 19. CREATE POST — REVIEW
const CreateReviewScreen = ({ navigate, goBack, appState }) => {
  const isSubscribed = USER.subscription.status==='Active';
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Review Your Post" onBack={goBack}/>
      <StepBar step={4}/>
      <div className="scroll-y" style={{flex:1}}>
        {/* Preview card */}
        <div style={{background:C.surface,margin:'16px',borderRadius:18,overflow:'hidden',
          boxShadow:'0 2px 12px rgba(0,0,0,0.08)'}}>
          <div style={{height:120,background:POSTS[0].photoColor,display:'flex',
            alignItems:'center',justifyContent:'center',fontSize:56}}>{POSTS[0].emoji}</div>
          <div style={{padding:'16px'}}>
            <div style={{fontSize:17,fontWeight:700,color:C.text,marginBottom:8,lineHeight:1.3}}>
              {appState?.draft?.title||'Lost Golden Retriever near Central Park'}
            </div>
            <div style={{display:'flex',gap:8,marginBottom:12}}>
              <span style={{fontSize:12,background:C.bg,color:C.text2,padding:'3px 9px',borderRadius:8,fontWeight:500}}>
                {appState?.draft?.category||'Dog'}
              </span>
              <StatusBadge status="Active" small/>
            </div>
            <p style={{fontSize:14,color:C.text2,lineHeight:1.6,marginBottom:12}}>
              {appState?.draft?.desc||'Max is a 3-year-old Golden Retriever, very friendly…'}
            </p>
            <div style={{display:'flex',alignItems:'center',gap:6,fontSize:13,color:C.text2}}>
              <Ic.MapPin s={13} c={C.text3}/>
              {appState?.draft?.location||'Central Park, New York, NY'}
            </div>
          </div>
        </div>
        {/* Expiry info */}
        <div style={{margin:'0 16px',background:isSubscribed?C.greenLight:C.amberLight,
          borderRadius:14,padding:'14px 16px',display:'flex',gap:12,alignItems:'flex-start'}}>
          {isSubscribed ? <Ic.CheckCircle s={20} c={C.greenDark}/> : <Ic.Alert s={20} c={C.amberDark}/>}
          <div>
            <div style={{fontSize:14,fontWeight:700,color:isSubscribed?C.greenDark:C.amberDark,marginBottom:4}}>
              {isSubscribed ? 'Post stays active while subscribed' : 'Free post · Active for 10 minutes'}
            </div>
            <div style={{fontSize:13,color:isSubscribed?C.greenDark:C.amberDark,opacity:0.85}}>
              {isSubscribed
                ? `Your subscription renews on ${USER.subscription.renewsAt}`
                : 'After 10 minutes, your post will close automatically. Subscribe to keep it active.'}
            </div>
          </div>
        </div>
        <div style={{height:20}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0,
        display:'flex',flexDirection:'column',gap:10}}>
        <Btn label="Publish Post" full size="lg" variant="amber" onPress={()=>navigate('post-success')}/>
        <Btn label="Edit Details" full variant="secondary" onPress={goBack}/>
      </div>
    </div>
  );
};

// 20. POST PUBLISHED SUCCESS
const PostSuccessScreen = ({ navigate }) => (
  <div style={{width:393,height:852,background:C.surface,display:'flex',flexDirection:'column',
    alignItems:'center',justifyContent:'center',padding:'0 32px',textAlign:'center',gap:20}}>
    <StatusBar/>
    <div style={{width:96,height:96,borderRadius:28,background:C.greenLight,
      display:'flex',alignItems:'center',justifyContent:'center',animation:'bounce 0.6s ease'}}>
      <Ic.CheckCircle s={52} c={C.green}/>
    </div>
    <div>
      <div style={{fontSize:26,fontWeight:800,color:C.text,letterSpacing:-0.4,marginBottom:10}}>Post Published!</div>
      <div style={{fontSize:15,color:C.text2,lineHeight:1.65}}>
        Your post is now live. People nearby can see it on the map and help locate your pet.
      </div>
    </div>
    <div style={{background:C.bg,borderRadius:16,padding:'16px 20px',width:'100%',textAlign:'left'}}>
      <div style={{fontSize:12,fontWeight:700,color:C.text3,letterSpacing:0.4,
        textTransform:'uppercase',marginBottom:10}}>What happens next</div>
      {[
        { icon:'📍', text:'Your post appears on the map for nearby users' },
        { icon:'🔔', text:'Community members can contact you directly' },
        { icon:'⏱️', text:'Post stays active based on your plan' },
      ].map((s,i)=>(
        <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',
          marginBottom:i<2?10:0}}>
          <span style={{fontSize:18}}>{s.icon}</span>
          <span style={{fontSize:13,color:C.text2,lineHeight:1.5}}>{s.text}</span>
        </div>
      ))}
    </div>
    <div style={{width:'100%',display:'flex',flexDirection:'column',gap:10,marginTop:8}}>
      <Btn label="View My Post" full size="lg" onPress={()=>navigate('my-post-active')}/>
      <Btn label="Back to Map" full variant="secondary" onPress={()=>navigate('map-home')}/>
    </div>
  </div>
);

// 21. DAILY FREE LIMIT REACHED
const DailyLimitScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:C.surface,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <TopBar title="Post a Lost Pet" onBack={goBack}/>
    <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',
      justifyContent:'center',padding:'0 28px',textAlign:'center',gap:20}}>
      <div style={{width:88,height:88,borderRadius:24,background:C.amberLight,
        display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Ic.Alert s={44} c={C.amber}/>
      </div>
      <div>
        <div style={{fontSize:24,fontWeight:800,color:C.text,letterSpacing:-0.4,marginBottom:10}}>
          Daily Limit Reached
        </div>
        <div style={{fontSize:15,color:C.text2,lineHeight:1.65}}>
          You have used your 2 free posts for this 24-hour period.
        </div>
      </div>
      <div style={{background:C.amberLight,borderRadius:16,padding:'16px 20px',width:'100%',textAlign:'left'}}>
        <div style={{fontSize:13,fontWeight:700,color:C.amberDark,marginBottom:6}}>Free Plan Limits</div>
        <div style={{fontSize:13,color:C.amberDark,lineHeight:1.6}}>
          • 2 posts per 24-hour period from your first post{'\n'}
          • Posts are active for 10 minutes only{'\n'}
          • Next free post available at <strong>11:41 AM</strong>
        </div>
      </div>
      <div style={{width:'100%',display:'flex',flexDirection:'column',gap:10}}>
        <Btn label="Subscribe for Unlimited Posts" full size="lg" onPress={()=>navigate('subscription-plans')}/>
        <Btn label="Come Back Later" full variant="secondary" onPress={()=>navigate('map-home')}/>
      </div>
    </div>
  </div>
);

// 22. ONE ACTIVE POST WARNING
const OneActiveWarningScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:C.surface,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <div style={{flex:1,display:'flex',alignItems:'flex-end'}}>
      <div className="fade-up" style={{background:C.surface,borderRadius:'24px 24px 0 0',width:'100%',
        padding:'20px 24px 0',boxShadow:'0 -4px 24px rgba(0,0,0,0.08)'}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,margin:'0 auto 20px'}}/>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:72,height:72,borderRadius:20,background:C.amberLight,
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>
            <Ic.Alert s={36} c={C.amber}/>
          </div>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:10}}>
            You already have an active post
          </div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.65}}>
            You can only have <strong>one active post</strong> at a time. Publishing this post will automatically close your current active post.
          </div>
        </div>
        {/* Current post preview */}
        <div style={{background:C.bg,borderRadius:14,padding:'12px 14px',
          display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
          <div style={{width:44,height:44,borderRadius:10,background:POSTS[0].photoColor,
            display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,flexShrink:0}}>
            {POSTS[0].emoji}
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:600,color:C.text,overflow:'hidden',
              textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{POSTS[0].title}</div>
            <div style={{fontSize:12,color:C.green,fontWeight:500,marginTop:2}}>● Active · 1h 40m remaining</div>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10,paddingBottom:44}}>
          <Btn label="Continue and Close Old Post" full size="lg" variant="amber" onPress={()=>navigate('create-1')}/>
          <Btn label="Cancel" full variant="secondary" onPress={goBack}/>
        </div>
      </div>
    </div>
  </div>
);

// 23. EDIT POST SCREEN
const EditPostScreen = ({ navigate, goBack }) => {
  const [title, setTitle] = useState(POSTS[0].title);
  const [desc, setDesc] = useState(POSTS[0].description);
  const [saved, setSaved] = useState(false);
  const save = () => { setSaved(true); setTimeout(()=>{ setSaved(false); navigate('my-post-active'); },1500); };
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <TopBar title="Edit Post" onBack={goBack}
        right={<button onClick={save} style={{background:'none',border:'none',cursor:'pointer',
          fontSize:15,fontWeight:600,color:C.blue,fontFamily:FONT}}>Save</button>}/>
      {saved&&<div className="fade-in" style={{background:C.greenLight,padding:'10px 16px',
        display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
        <Ic.CheckCircle s={16} c={C.green}/>
        <span style={{fontSize:13,color:C.greenDark,fontWeight:500}}>Saved successfully</span>
      </div>}
      <div className="scroll-y" style={{flex:1,padding:'20px 20px 0'}}>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <FormField label="Post Title" value={title} onChange={setTitle} required
            placeholder="Post title"/>
          <FormField label="Description" value={desc} onChange={setDesc} required multiline
            placeholder="Describe the pet…"/>
          <div>
            <label style={{fontSize:13,fontWeight:600,color:C.text2,letterSpacing:0.1,
              display:'block',marginBottom:10}}>Status</label>
            <div style={{background:C.greenLight,borderRadius:12,padding:'12px 14px',
              display:'flex',alignItems:'center',gap:10}}>
              <Ic.CheckCircle s={18} c={C.green}/>
              <span style={{fontSize:14,color:C.greenDark,fontWeight:600}}>Active — 1h 40m remaining</span>
            </div>
          </div>
        </div>
        <div style={{height:32}}/>
      </div>
      <div style={{padding:'12px 20px 44px',borderTop:`1px solid ${C.divider}`,background:C.surface,flexShrink:0}}>
        <Btn label="Save Changes" full size="lg" onPress={save}/>
      </div>
    </div>
  );
};

// 24. CLOSE POST CONFIRMATION MODAL
const ClosePostModalScreen = ({ navigate, goBack }) => (
  <div style={{width:393,height:852,background:'transparent',position:'relative'}}>
    {/* Backdrop — shows "my post" underneath */}
    <div style={{position:'absolute',inset:0,background:C.bg}}/>
    <div style={{position:'absolute',inset:0,background:C.overlay,display:'flex',
      alignItems:'flex-end',zIndex:10}}>
      <div className="fade-up" style={{background:C.surface,borderRadius:'24px 24px 0 0',
        width:'100%',padding:'20px 24px 44px',boxShadow:'0 -4px 24px rgba(0,0,0,0.15)'}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,margin:'0 auto 20px'}}/>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:64,height:64,borderRadius:18,background:C.amberLight,
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
            <Ic.Alert s={32} c={C.amber}/>
          </div>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:10}}>Close This Post?</div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.65}}>
            Closing your post will mark it as <strong>Closed</strong> and remove it from the map. You can still view it in your post history.
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          <Btn label="Yes, Close Post" full size="lg" variant="danger" onPress={()=>navigate('my-post-closed')}/>
          <Btn label="Cancel" full variant="secondary" onPress={goBack}/>
        </div>
      </div>
    </div>
  </div>
);

// 25. DELETE POST CONFIRMATION MODAL
const DeletePostModalScreen = ({ navigate, goBack }) => {
  const [typed, setTyped] = useState('');
  const confirmed = typed.toUpperCase()==='DELETE';
  return (
    <div style={{width:393,height:852,background:C.overlay,position:'relative',
      display:'flex',alignItems:'flex-end'}}>
      <div className="fade-up" style={{background:C.surface,borderRadius:'24px 24px 0 0',
        width:'100%',padding:'20px 24px 44px',boxShadow:'0 -4px 24px rgba(0,0,0,0.2)'}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,margin:'0 auto 20px'}}/>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:64,height:64,borderRadius:18,background:C.redLight,
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
            <Ic.Trash s={30} c={C.red}/>
          </div>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:10}}>Delete This Post?</div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.65}}>
            This action <strong>cannot be undone</strong>. The post and all its data will be permanently deleted.
          </div>
        </div>
        <div style={{marginBottom:16}}>
          <label style={{fontSize:13,fontWeight:600,color:C.text2,display:'block',marginBottom:8}}>
            Type DELETE to confirm
          </label>
          <input value={typed} onChange={e=>setTyped(e.target.value)}
            placeholder="DELETE"
            style={{width:'100%',padding:'12px 14px',borderRadius:12,fontFamily:FONT,
              border:`1.5px solid ${confirmed?C.red:C.border}`,fontSize:16,color:C.text,
              outline:'none',letterSpacing:2,textTransform:'uppercase',background:confirmed?C.redLight:C.surface}}/>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          <Btn label="Delete Post" full size="lg" variant="danger" disabled={!confirmed}
            onPress={()=>navigate('my-post-none')}/>
          <Btn label="Cancel" full variant="secondary" onPress={goBack}/>
        </div>
      </div>
    </div>
  );
};

Object.assign(window,{ PaywallScreen, CreateStep1Screen, CreateStep2Screen, CreateStep3Screen,
  CreateReviewScreen, PostSuccessScreen, DailyLimitScreen, OneActiveWarningScreen,
  EditPostScreen, ClosePostModalScreen, DeletePostModalScreen });
