// ─── DISCOVERY SCREENS (v2 — fully interactive maps) ─────────
const { useState, useEffect, useRef } = React;
const { C,FONT,Ic,StatusBar,TopBar,BottomNav,Btn,StatusBadge,FilterChip,
        PostCard,EmptyState,SkeletonCard,MapSVG,MapPinEl,ClusterEl,UserDot,POSTS } = window;

// ── MAP TOP SEARCH BAR ────────────────────────────────────────
const MapTopBar = ({ navigate }) => (
  <div style={{position:'absolute',top:59,left:12,right:12,zIndex:30}}>
    <div style={{display:'flex',alignItems:'center',background:C.surface,borderRadius:16,
      boxShadow:'0 2px 12px rgba(0,0,0,0.18)',padding:'0 14px',gap:10,height:48}}>
      <Ic.Search s={18} c={C.text3}/>
      <div style={{flex:1,fontSize:15,color:C.text3,cursor:'text'}}
        onClick={()=>navigate('search-screen')}>
        Search location or pet type…
      </div>
      <button onClick={()=>navigate('search-screen')} style={{display:'flex',alignItems:'center',
        justifyContent:'center',background:'none',border:'none',cursor:'pointer',padding:4}}>
        <Ic.Filter s={18} c={C.text2}/>
      </button>
    </div>
  </div>
);

// ── FILTER CHIP ROW ───────────────────────────────────────────
const FilterRow = ({ filters, setFilters }) => (
  <div style={{position:'absolute',top:119,left:0,right:0,zIndex:29}}>
    <div className="scroll-x" style={{display:'flex',gap:8,padding:'8px 12px'}}>
      <FilterChip label={filters.radius||'5 km'} active={!!filters.radius}
        onPress={()=>setFilters(f=>({...f,radius:f.radius?null:'2 km'}))}
        onRemove={()=>setFilters(f=>({...f,radius:null}))}/>
      <FilterChip label={filters.cat||'All Pets'} active={!!filters.cat}
        onPress={()=>setFilters(f=>({...f,cat:f.cat?null:'Dog'}))}
        onRemove={()=>setFilters(f=>({...f,cat:null}))}/>
      <FilterChip label="Active" active={false} onPress={()=>{}}/>
      <FilterChip label="Nearest" active={false} onPress={()=>{}}/>
    </div>
  </div>
);

// ── INLINE MARKER PREVIEW CARD ────────────────────────────────
const MarkerPreviewCard = ({ post, onClose, onViewDetails }) => (
  <div className="fade-up" style={{position:'absolute',bottom:96,left:12,right:12,zIndex:40,
    background:C.surface,borderRadius:20,boxShadow:'0 8px 32px rgba(0,0,0,0.25)',overflow:'hidden'}}>
    {/* Photo header */}
    <div style={{height:96,background:post.photoColor,display:'flex',alignItems:'center',
      justifyContent:'center',fontSize:44,position:'relative'}}>
      {post.emoji}
      <button onClick={onClose} style={{position:'absolute',top:10,right:10,width:32,height:32,
        borderRadius:10,background:'rgba(0,0,0,0.45)',border:'none',cursor:'pointer',
        display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Ic.X s={15} c="white"/>
      </button>
      <div style={{position:'absolute',bottom:10,left:12}}><StatusBadge status={post.status} small/></div>
    </div>
    <div style={{padding:'14px 16px 16px'}}>
      <div style={{fontSize:16,fontWeight:700,color:C.text,marginBottom:6,lineHeight:1.3}}>
        {post.title}
      </div>
      <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:14}}>
        <span style={{fontSize:11,background:C.bg,color:C.text2,padding:'2px 8px',
          borderRadius:8,fontWeight:500}}>{post.category}</span>
        <Ic.MapPin s={11} c={C.text3}/>
        <span style={{fontSize:11,color:C.text2}}>{post.distance}</span>
        <span style={{fontSize:11,color:C.text3}}>·</span>
        <span style={{fontSize:11,color:C.text3}}>{post.createdAt}</span>
      </div>
      <Btn label="View Full Details →" full onPress={onViewDetails}/>
    </div>
  </div>
);

// ── HORIZONTAL POST STRIP ─────────────────────────────────────
const PostStrip = ({ posts, onCard, onExpand }) => (
  <div style={{position:'absolute',bottom:96,left:0,right:0,zIndex:30}}>
    <div style={{padding:'0 0 0 12px'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',
        paddingRight:16,marginBottom:8}}>
        <span style={{fontSize:13,fontWeight:600,color:C.surface,
          textShadow:'0 1px 4px rgba(0,0,0,0.5)'}}>{posts.length} nearby posts</span>
        <button onClick={onExpand} style={{background:'rgba(255,255,255,0.92)',border:'none',
          borderRadius:8,padding:'5px 10px',fontSize:12,fontWeight:600,color:C.blue,cursor:'pointer'}}>
          See All
        </button>
      </div>
      <div className="scroll-x" style={{display:'flex',gap:10,paddingRight:12,paddingBottom:4}}>
        {posts.map((p,i)=>(
          <div key={p.id} onClick={()=>onCard(i)}
            style={{flexShrink:0,width:230,background:C.surface,borderRadius:16,overflow:'hidden',
              boxShadow:'0 3px 14px rgba(0,0,0,0.2)',cursor:'pointer'}}>
            <div style={{height:88,background:p.photoColor,display:'flex',alignItems:'center',
              justifyContent:'center',fontSize:38,position:'relative'}}>
              {p.emoji}
              <div style={{position:'absolute',top:8,right:8}}><StatusBadge status={p.status} small/></div>
            </div>
            <div style={{padding:'10px 12px 12px'}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text,overflow:'hidden',
                textOverflow:'ellipsis',whiteSpace:'nowrap',marginBottom:5}}>{p.title}</div>
              <div style={{display:'flex',gap:6,alignItems:'center'}}>
                <span style={{fontSize:11,background:C.bg,color:C.text2,padding:'2px 7px',
                  borderRadius:8,fontWeight:500}}>{p.category}</span>
                <Ic.MapPin s={11} c={C.text3}/>
                <span style={{fontSize:11,color:C.text2}}>{p.distance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// 6. MAP HOME SCREEN — fully interactive
const MapHomeScreen = ({ navigate }) => {
  const [filters, setFilters] = useState({});
  const [tapped, setTapped] = useState(null);
  const [previewPost, setPreviewPost] = useState(null);
  const [showAreaBtn, setShowAreaBtn] = useState(false);

  const handleMarker = (idx) => {
    setTapped(idx);
    setPreviewPost(POSTS[idx % POSTS.length]);
  };
  const dismissPreview = () => { setTapped(null); setPreviewPost(null); };

  useEffect(() => {
    const t = setTimeout(() => setShowAreaBtn(true), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column',position:'relative'}}>
      <div style={{position:'absolute',top:0,left:0,right:0,zIndex:10}}><StatusBar transparent/></div>
      <div style={{flex:1,position:'relative',overflow:'hidden'}}>
        {/* Map — tap outside markers to dismiss preview */}
        <div onClick={previewPost?dismissPreview:undefined} style={{cursor:previewPost?'default':'inherit'}}>
          <MapSVG w={393} h={500} showMarkers tapped={tapped} onMarkerClick={handleMarker}/>
        </div>
        {/* Gradient overlay for bottom readability */}
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:200,
          background:'linear-gradient(to top,rgba(0,0,0,0.38) 0%,transparent 100%)',pointerEvents:'none'}}/>

        <MapTopBar navigate={navigate}/>
        <FilterRow filters={filters} setFilters={setFilters}/>

        {/* "Search this area" button appears after brief delay */}
        {showAreaBtn && !previewPost && (
          <div className="fade-in" style={{position:'absolute',top:158,left:'50%',transform:'translateX(-50%)',zIndex:30}}>
            <button onClick={()=>setShowAreaBtn(false)}
              style={{background:C.surface,border:'none',borderRadius:20,padding:'8px 16px',
                fontSize:13,fontWeight:600,color:C.text,boxShadow:'0 2px 10px rgba(0,0,0,0.2)',
                cursor:'pointer',display:'flex',alignItems:'center',gap:6}}>
              <Ic.Search s={14} c={C.blue}/> Search this area
            </button>
          </div>
        )}

        {/* Tap hint (first load) */}
        {!previewPost && (
          <div style={{position:'absolute',top:165,right:16,background:'rgba(32,33,36,0.78)',
            borderRadius:10,padding:'6px 12px',zIndex:29}}>
            <div style={{fontSize:11,fontWeight:500,color:'white'}}>Tap a pin to preview</div>
          </div>
        )}

        {/* Preview card or post strip */}
        {previewPost
          ? <MarkerPreviewCard post={previewPost} onClose={dismissPreview}
              onViewDetails={()=>navigate('post-details',{postIndex:POSTS.indexOf(previewPost)})}/>
          : <PostStrip posts={POSTS.slice(0,4)} onCard={handleMarker}
              onExpand={()=>navigate('search-results')}/>
        }

        {/* FAB */}
        <button onClick={()=>navigate('paywall')}
          style={{position:'absolute',bottom:previewPost?8:4,right:16,zIndex:50,
            width:56,height:56,borderRadius:18,background:C.amber,border:'none',cursor:'pointer',
            display:'flex',alignItems:'center',justifyContent:'center',
            boxShadow:`0 4px 18px rgba(249,171,0,0.6)`,transition:'bottom 0.3s'}}>
          <Ic.Plus s={26}/>
        </button>
      </div>
      <BottomNav active="map" navigate={navigate}/>
    </div>
  );
};

// 7. MAP — LOCATION DENIED
const MapLocationDeniedScreen = ({ navigate }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <div style={{flex:1,position:'relative',overflow:'hidden'}}>
      <div style={{filter:'blur(3px) grayscale(0.6)',opacity:0.45}}>
        <MapSVG w={393} h={760} showMarkers={false}/>
      </div>
      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',
        alignItems:'center',justifyContent:'center',padding:'0 32px'}}>
        <div className="fade-in" style={{background:C.surface,borderRadius:24,padding:'32px 24px',
          textAlign:'center',boxShadow:'0 8px 32px rgba(0,0,0,0.15)',width:'100%'}}>
          <div style={{width:72,height:72,borderRadius:20,background:C.amberLight,
            display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke={C.amber} strokeWidth="2"/>
              <line x1="4" y1="4" x2="20" y2="20" stroke={C.amber} strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{fontSize:20,fontWeight:700,color:C.text,marginBottom:10}}>Location Access Denied</div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.65,marginBottom:24}}>
            We need a location to show lost pets near you. Enable location in Settings, or enter an area manually.
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            <Btn label="Open Settings" full onPress={()=>{}}/>
            <Btn label="Enter Location Manually" full variant="secondary" onPress={()=>navigate('location-manual')}/>
          </div>
        </div>
      </div>
    </div>
    <BottomNav active="map" navigate={navigate}/>
  </div>
);

// 8. MAP — NO POSTS NEARBY
const MapNoPostsScreen = ({ navigate }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column',position:'relative'}}>
    <div style={{position:'absolute',top:0,left:0,right:0,zIndex:10}}><StatusBar transparent/></div>
    <div style={{flex:1,position:'relative',overflow:'hidden'}}>
      <MapSVG w={393} h={500} showMarkers={false}/>
      <div style={{position:'absolute',inset:0,
        background:'linear-gradient(to top,rgba(248,249,250,0.97) 35%,transparent 80%)'}}/>
      <div style={{position:'absolute',bottom:110,left:0,right:0,padding:'0 24px'}}>
        <div className="fade-up" style={{background:C.surface,borderRadius:22,padding:'28px 24px',
          textAlign:'center',boxShadow:'0 4px 20px rgba(0,0,0,0.1)'}}>
          <div style={{fontSize:44,marginBottom:12}}>🔍</div>
          <div style={{fontSize:18,fontWeight:700,color:C.text,marginBottom:8}}>No posts found nearby</div>
          <div style={{fontSize:14,color:C.text2,lineHeight:1.6,marginBottom:20}}>
            Nothing nearby yet. Try increasing your search radius or searching a different location.
          </div>
          <div style={{display:'flex',gap:10}}>
            <Btn label="Adjust Filters" full variant="secondary" onPress={()=>navigate('search-screen')}/>
            <Btn label="Search Area" full onPress={()=>{}}/>
          </div>
        </div>
      </div>
    </div>
    <BottomNav active="map" navigate={navigate}/>
  </div>
);

// ── ZOOM-LEVEL CONFIGS for cluster screen ─────────────────────
const ZOOM_LEVELS = [
  { scale:1, origin:'center center', label:'49 posts nearby', hint:'Tap a cluster to zoom in',
    clusters:[{cx:170,cy:145,count:8,r1:28,r2:20,r3:14},
              {cx:310,cy:130,count:24,r1:36,r2:26,r3:18},
              {cx:78,cy:218,count:5,r1:22,r2:16,r3:11},
              {cx:195,cy:255,count:12,r1:30,r2:22,r3:15}],
    pins:[{x:345,y:210},{x:355,y:255}] },
  { scale:1.7, origin:'79% 33%', label:'14 posts · East Side', hint:'Tap cluster to zoom in further',
    area:'East Side', area_icon:'📍',
    clusters:[{cx:300,cy:118,count:6,r1:26,r2:18,r3:13}],
    pins:[{x:268,y:100},{x:295,y:92},{x:320,y:108},{x:275,y:130},{x:310,y:148},{x:345,y:130}] },
  { scale:2.6, origin:'79% 30%', label:'8 posts · Oak Ave & Main St', hint:'Tap a pin to preview',
    area:'Oak Ave & Main St', area_icon:'🗺️',
    clusters:[],
    pins:[{x:260,y:96},{x:282,y:85},{x:305,y:94},{x:328,y:105},
          {x:265,y:118},{x:288,y:110},{x:312,y:122},{x:338,y:115}] },
];

// Dynamic SVG for cluster zoom screen
const ZoomMapSVG = ({ config, tapped, onMarkerClick, onClusterClick }) => (
  <svg width={393} height={420} viewBox="0 0 393 420" style={{display:'block'}}>
    <rect width="393" height="420" fill="#EDE9E3"/>
    {/* Simplified building blocks */}
    {[[122,4,36,82],[162,4,28,40],[194,4,44,40],[162,48,70,38],[252,4,34,82],[290,4,48,40],
      [252,48,35,38],[291,48,49,38],[345,4,44,82],[4,98,50,42],[58,98,28,42],[90,98,28,42],
      [122,98,44,42],[172,98,24,42],[200,98,42,42],[252,98,34,42],[293,98,44,42],[345,98,44,82],
      [4,146,50,40],[58,146,28,40],[122,146,44,40],[172,146,60,40],[4,200,50,42],[58,200,28,42],
      [90,200,28,42],[122,200,44,42],[172,200,60,42],[4,246,50,40],[58,246,66,40],[128,246,44,40]
    ].map(([x,y,w,h],i)=><rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="#D8D2C8"/>)}
    <rect x="0" y="0" width="118" height="90" fill="#C8E6C9"/>
    <text x="59" y="55" fontSize="7" fill="#388E3C" textAnchor="middle" fontWeight="600" fontFamily="system-ui">Central Park</text>
    <rect x="244" y="190" width="98" height="96" fill="#C8E6C9"/>
    <path d="M0 392 Q80 378 196 392 Q310 406 393 392 L393 420 L0 420Z" fill="#A8D5F0"/>
    <rect x="0" y="88" width="393" height="10" fill="white"/>
    <rect x="0" y="190" width="393" height="10" fill="white"/>
    <rect x="0" y="284" width="393" height="6" fill="white"/>
    <rect x="0" y="142" width="393" height="5" fill="white" opacity="0.85"/>
    <rect x="118" y="0" width="10" height="420" fill="white"/>
    <rect x="244" y="0" width="10" height="420" fill="white"/>
    <rect x="342" y="0" width="8" height="420" fill="white"/>
    <rect x="56" y="0" width="5" height="420" fill="white" opacity="0.85"/>
    <rect x="172" y="0" width="5" height="420" fill="white" opacity="0.85"/>
    <rect x="288" y="0" width="5" height="420" fill="white" opacity="0.85"/>
    <text x="196" y="185" fontSize="6.5" fill="#9AA0A6" textAnchor="middle" fontFamily="system-ui">Oak Avenue</text>
    <text x="249" y="83" fontSize="6.5" fill="#9AA0A6" fontFamily="system-ui" transform="rotate(-90,249,83)">Park Ave</text>
    {/* Clusters */}
    {config.clusters.map((cl,i)=>(
      <ClusterEl key={i} cx={cl.cx} cy={cl.cy} count={cl.count}
        r1={cl.r1} r2={cl.r2} r3={cl.r3}
        onClick={onClusterClick?()=>onClusterClick(i):undefined}/>
    ))}
    {/* Individual pins */}
    {config.pins.map((m,i)=>(
      <MapPinEl key={i} x={m.x} y={m.y} active={tapped===i} color={C.blue}
        onClick={onMarkerClick?()=>onMarkerClick(i):undefined}/>
    ))}
    <UserDot cx={196} cy={200}/>
  </svg>
);

// 9. MAP — CLUSTERS WITH INTERACTIVE ZOOM
const MapClustersScreen = ({ navigate }) => {
  const [zoomLevel, setZoomLevel] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [tapped, setTapped] = useState(null);
  const [previewPost, setPreviewPost] = useState(null);

  const config = ZOOM_LEVELS[zoomLevel];

  const zoomIn = () => {
    if (zoomLevel >= 2) return;
    setFadingOut(true);
    setTapped(null);
    setPreviewPost(null);
    setTimeout(() => {
      setZoomLevel(l => l + 1);
      setFadingOut(false);
    }, 220);
  };

  const zoomOut = () => {
    setFadingOut(true);
    setTapped(null);
    setPreviewPost(null);
    setTimeout(() => {
      setZoomLevel(0);
      setFadingOut(false);
    }, 220);
  };

  const handleMarker = (idx) => {
    setTapped(idx);
    setPreviewPost(POSTS[idx % POSTS.length]);
  };

  const dismissPreview = () => { setTapped(null); setPreviewPost(null); };

  const mapTransforms = [
    { transform:'scale(1)', origin:'center center' },
    { transform:'scale(1.7)', origin:'79% 33%' },
    { transform:'scale(2.6)', origin:'79% 30%' },
  ];
  const mt = mapTransforms[zoomLevel];

  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column',position:'relative'}}>
      <div style={{position:'absolute',top:0,left:0,right:0,zIndex:10}}><StatusBar transparent/></div>
      <div style={{flex:1,position:'relative',overflow:'hidden'}}>
        {/* Zoomable map container */}
        <div onClick={previewPost?dismissPreview:undefined}
          style={{position:'absolute',inset:0,transformOrigin:mt.origin,
            transform:mt.transform, transition:'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
            opacity:fadingOut?0:1, transitionProperty:'transform,opacity',
            transitionDuration:fadingOut?'0.18s':'0.5s,0.18s'}}>
          <ZoomMapSVG config={config} tapped={tapped}
            onClusterClick={zoomLevel<2?zoomIn:undefined}
            onMarkerClick={handleMarker}/>
        </div>

        {/* Bottom gradient */}
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:220,
          background:'linear-gradient(to top,rgba(0,0,0,0.35) 0%,transparent 100%)',
          pointerEvents:'none',zIndex:20}}/>

        {/* Search bar */}
        <div style={{position:'absolute',top:59,left:12,right:12,zIndex:30}}>
          <div style={{display:'flex',alignItems:'center',background:C.surface,borderRadius:16,
            boxShadow:'0 2px 12px rgba(0,0,0,0.18)',padding:'0 14px',gap:10,height:48}}>
            <Ic.Search s={18} c={C.text3}/>
            <div style={{flex:1,fontSize:15,color:C.text3}} onClick={()=>navigate('search-screen')}>
              Search location or pet type…
            </div>
          </div>
        </div>

        {/* Zoom level indicator */}
        <div style={{position:'absolute',top:119,right:12,zIndex:30,
          background:'rgba(32,33,36,0.8)',borderRadius:10,padding:'6px 12px',
          display:'flex',gap:6,alignItems:'center'}}>
          {[0,1,2].map(l=>(
            <div key={l} style={{width:l===zoomLevel?18:6,height:6,borderRadius:3,
              background:l===zoomLevel?'white':'rgba(255,255,255,0.3)',transition:'all 0.3s'}}/>
          ))}
          <span style={{fontSize:11,color:'rgba(255,255,255,0.7)',marginLeft:4}}>
            {['Overview','District','Street'][zoomLevel]}
          </span>
        </div>

        {/* Area label (levels 1+) */}
        {config.area && (
          <div className="fade-in" style={{position:'absolute',top:119,left:12,zIndex:30,
            background:C.surface,borderRadius:12,padding:'6px 12px',
            boxShadow:'0 2px 8px rgba(0,0,0,0.15)',display:'flex',alignItems:'center',gap:6}}>
            <span style={{fontSize:12}}>{config.area_icon}</span>
            <span style={{fontSize:13,fontWeight:600,color:C.text}}>{config.area}</span>
          </div>
        )}

        {/* Hint bubble */}
        <div style={{position:'absolute',top:162,left:'50%',transform:'translateX(-50%)',zIndex:30,
          background:'rgba(32,33,36,0.82)',borderRadius:12,padding:'8px 16px',
          display:'flex',alignItems:'center',gap:10,whiteSpace:'nowrap'}}>
          {zoomLevel>0
            ? <button onClick={zoomOut} style={{background:'none',border:'none',cursor:'pointer',
                display:'flex',alignItems:'center',gap:6,color:'rgba(255,255,255,0.9)',fontSize:12,fontFamily:FONT}}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                Back to overview
              </button>
            : null}
          {zoomLevel>0 && <div style={{width:1,height:14,background:'rgba(255,255,255,0.2)'}}/>}
          <span style={{fontSize:12,fontWeight:500,color:'white'}}>{config.hint}</span>
        </div>

        {/* Stats pill */}
        <div style={{position:'absolute',top:162,right:12,zIndex:30,
          background:C.surface,borderRadius:12,padding:'6px 12px',boxShadow:'0 2px 8px rgba(0,0,0,0.15)'}}>
          <span style={{fontSize:11,fontWeight:600,color:C.text2}}>{config.label}</span>
        </div>

        {/* Preview card or post strip */}
        {previewPost
          ? <MarkerPreviewCard post={previewPost} onClose={dismissPreview}
              onViewDetails={()=>navigate('post-details')}/>
          : <PostStrip posts={POSTS.slice(0,3)} onCard={handleMarker}
              onExpand={()=>navigate('search-results')}/>
        }

        {/* FAB */}
        <button onClick={()=>navigate('paywall')}
          style={{position:'absolute',bottom:4,right:16,zIndex:50,width:56,height:56,
            borderRadius:18,background:C.amber,border:'none',cursor:'pointer',
            display:'flex',alignItems:'center',justifyContent:'center',
            boxShadow:`0 4px 18px rgba(249,171,0,0.6)`}}>
          <Ic.Plus s={26}/>
        </button>
      </div>
      <BottomNav active="map" navigate={navigate}/>
    </div>
  );
};

// 10. MAP MARKER PREVIEW BOTTOM SHEET (full swipeable sheet)
const MapPreviewScreen = ({ navigate, goBack, navParams }) => {
  const idx = (navParams&&navParams.postIndex)||0;
  const post = POSTS[idx]||POSTS[0];
  const [sheetH, setSheetH] = useState('half');
  const heights = { peek:180, half:340, full:700 };
  return (
    <div style={{width:393,height:852,display:'flex',flexDirection:'column',position:'relative'}}>
      <div style={{position:'absolute',inset:0}}>
        <div style={{position:'absolute',top:0,left:0,right:0,zIndex:10}}><StatusBar transparent/></div>
        <MapSVG w={393} h={852} showMarkers tapped={idx}/>
        <div style={{position:'absolute',top:0,left:0,right:0,height:80,
          background:'linear-gradient(to bottom,rgba(0,0,0,0.18),transparent)'}}/>
        <button onClick={goBack} style={{position:'absolute',top:66,left:16,width:40,height:40,
          borderRadius:12,background:C.surface,border:'none',cursor:'pointer',
          display:'flex',alignItems:'center',justifyContent:'center',
          boxShadow:'0 2px 8px rgba(0,0,0,0.2)',zIndex:20}}>
          <Ic.ChevLeft s={22} c={C.text}/>
        </button>
      </div>
      {/* Bottom sheet */}
      <div className="fade-up" style={{position:'absolute',bottom:0,left:0,right:0,
        height:heights[sheetH],background:C.surface,borderRadius:'24px 24px 0 0',
        boxShadow:'0 -4px 24px rgba(0,0,0,0.18)',transition:'height 0.3s cubic-bezier(0.25,0.46,0.45,0.94)',zIndex:50}}>
        <div style={{width:36,height:4,background:C.border,borderRadius:2,margin:'12px auto 0',cursor:'pointer'}}
          onClick={()=>setSheetH(h=>h==='peek'?'half':h==='half'?'full':'half')}/>
        <div style={{padding:'14px 20px 0',display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <StatusBadge status={post.status}/>
          <span style={{fontSize:12,color:C.text3}}>{post.distance} away · {post.createdAt}</span>
        </div>
        <div style={{padding:'0 20px',display:'flex',gap:14,alignItems:'flex-start'}}>
          <div style={{width:76,height:76,borderRadius:14,background:post.photoColor,
            display:'flex',alignItems:'center',justifyContent:'center',fontSize:34,flexShrink:0}}>
            {post.emoji}
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:17,fontWeight:700,color:C.text,lineHeight:1.3,marginBottom:6}}>{post.title}</div>
            <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
              <span style={{fontSize:12,background:C.bg,color:C.text2,padding:'3px 9px',borderRadius:8,fontWeight:500}}>{post.category}</span>
            </div>
            <div style={{display:'flex',gap:5,marginTop:5}}>
              <Ic.MapPin s={13} c={C.text3}/>
              <span style={{fontSize:12,color:C.text2}}>{post.location}</span>
            </div>
          </div>
        </div>
        {sheetH!=='peek'&&(
          <div style={{padding:'16px 20px',overflowY:'auto',height:sheetH==='full'?480:140}}>
            <p style={{fontSize:14,color:C.text2,lineHeight:1.65,marginBottom:16}}>{post.description}</p>
            {sheetH==='full'&&post.phone&&(
              <div style={{display:'flex',alignItems:'center',gap:12,padding:'12px 0',borderTop:`1px solid ${C.divider}`}}>
                <div style={{width:36,height:36,borderRadius:10,background:C.blueLight,display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <Ic.Phone s={17} c={C.blue}/>
                </div>
                <span style={{fontSize:15,color:C.blue,fontWeight:500}}>{post.phone}</span>
              </div>
            )}
          </div>
        )}
        <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'12px 20px 32px',
          borderTop:`1px solid ${C.divider}`,background:C.surface}}>
          <Btn label="View Full Details" full onPress={()=>navigate('post-details',{postIndex:idx})}/>
        </div>
      </div>
    </div>
  );
};

// 11. POST DETAILS SCREEN
const PostDetailsScreen = ({ navigate, goBack, navParams }) => {
  const idx = (navParams&&navParams.postIndex)||0;
  const post = POSTS[idx]||POSTS[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const photoColors = [post.photoColor,'#E0E7FF','#FEE2E2'];
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar dark/>
      <div style={{height:260,background:post.photoColor,position:'relative',flexShrink:0}}>
        <div style={{width:'100%',height:'100%',background:photoColors[photoIdx]||post.photoColor,
          display:'flex',alignItems:'center',justifyContent:'center',fontSize:80,transition:'background 0.3s'}}>
          {post.emoji}
        </div>
        <button onClick={goBack} style={{position:'absolute',top:8,left:12,width:40,height:40,
          borderRadius:12,background:'rgba(0,0,0,0.4)',border:'none',cursor:'pointer',
          display:'flex',alignItems:'center',justifyContent:'center',zIndex:10}}>
          <Ic.ChevLeft s={22} c="white"/>
        </button>
        <button onClick={()=>navigate('report-abuse')} style={{position:'absolute',top:8,right:12,
          width:40,height:40,borderRadius:12,background:'rgba(0,0,0,0.4)',border:'none',cursor:'pointer',
          display:'flex',alignItems:'center',justifyContent:'center',zIndex:10}}>
          <Ic.Flag s={18} c="white"/>
        </button>
        {post.photos>1&&(
          <div style={{position:'absolute',bottom:12,left:'50%',transform:'translateX(-50%)',display:'flex',gap:6}}>
            {Array.from({length:post.photos}).map((_,i)=>(
              <div key={i} onClick={()=>setPhotoIdx(i)}
                style={{width:i===photoIdx?20:6,height:6,borderRadius:3,cursor:'pointer',
                  background:i===photoIdx?'white':'rgba(255,255,255,0.5)',transition:'all 0.2s'}}/>
            ))}
          </div>
        )}
      </div>
      <div className="scroll-y" style={{flex:1}}>
        <div style={{background:C.surface,padding:'20px 20px 24px'}}>
          <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:12}}>
            <div style={{flex:1,paddingRight:12}}>
              <div style={{fontSize:21,fontWeight:800,color:C.text,letterSpacing:-0.3,lineHeight:1.3}}>{post.title}</div>
            </div>
            <StatusBadge status={post.status}/>
          </div>
          <div style={{display:'flex',gap:8,marginBottom:16}}>
            <span style={{fontSize:13,background:C.bg,color:C.text2,padding:'4px 10px',borderRadius:10,fontWeight:500}}>{post.category}</span>
            <span style={{fontSize:12,color:C.text3}}>·</span>
            <span style={{fontSize:12,color:C.text3}}>{post.createdAt}</span>
          </div>
          <p style={{fontSize:15,color:C.text2,lineHeight:1.7}}>{post.description}</p>
        </div>
        <div style={{background:C.surface,margin:'8px 0'}}>
          <div style={{padding:'16px 20px 10px',fontSize:13,fontWeight:600,color:C.text2,letterSpacing:0.3,textTransform:'uppercase'}}>Location</div>
          <div style={{height:120,overflow:'hidden',position:'relative'}}>
            <MapSVG w={393} h={160} showMarkers tapped={0}/>
          </div>
          <div style={{padding:'10px 20px 16px',display:'flex',alignItems:'center',gap:8}}>
            <Ic.MapPin s={15} c={C.text2}/><span style={{fontSize:14,color:C.text2}}>{post.location}</span>
          </div>
        </div>
        <div style={{background:C.surface,marginTop:8}}>
          <div style={{padding:'16px 20px 8px',fontSize:13,fontWeight:600,color:C.text2,letterSpacing:0.3,textTransform:'uppercase'}}>Contact</div>
          {post.phone&&<div style={{display:'flex',alignItems:'center',gap:14,padding:'12px 20px',borderTop:`1px solid ${C.divider}`}}>
            <div style={{width:38,height:38,borderRadius:11,background:C.blueLight,display:'flex',alignItems:'center',justifyContent:'center'}}><Ic.Phone s={18} c={C.blue}/></div>
            <div style={{flex:1}}><div style={{fontSize:12,color:C.text3,marginBottom:2}}>Phone</div><div style={{fontSize:15,color:C.blue,fontWeight:500}}>{post.phone}</div></div>
          </div>}
          {post.email&&<div style={{display:'flex',alignItems:'center',gap:14,padding:'12px 20px',borderTop:`1px solid ${C.divider}`}}>
            <div style={{width:38,height:38,borderRadius:11,background:C.blueLight,display:'flex',alignItems:'center',justifyContent:'center'}}><Ic.Mail s={18} c={C.blue}/></div>
            <div style={{flex:1}}><div style={{fontSize:12,color:C.text3,marginBottom:2}}>Email</div><div style={{fontSize:15,color:C.blue,fontWeight:500}}>{post.email}</div></div>
          </div>}
          {!post.phone&&!post.email&&<div style={{padding:'16px 20px',borderTop:`1px solid ${C.divider}`,fontSize:14,color:C.text3,fontStyle:'italic'}}>No contact method provided</div>}
          <div style={{padding:'8px 20px 20px',borderTop:`1px solid ${C.divider}`}}>
            <button onClick={()=>navigate('report-abuse')} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:8,padding:'8px 0'}}>
              <Ic.Flag s={16} c={C.text3}/>
              <span style={{fontSize:14,color:C.text3}}>Report this post</span>
            </button>
          </div>
        </div>
        <div style={{height:32}}/>
      </div>
    </div>
  );
};

// 12. SEARCH / FILTER SCREEN
const SearchScreen = ({ navigate, goBack }) => {
  const [query, setQuery] = useState('');
  const [radius, setRadius] = useState('5');
  const [unit, setUnit] = useState('km');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('Active');
  const [sort, setSort] = useState('Nearest');
  const cats = ['All','Dog','Cat','Bird','Rabbit','Other'];
  const sortOpts = ['Nearest','Newest','Recently Closed'];
  const hasFilters = radius!=='5'||category||status!=='Active'||sort!=='Nearest';
  const SL = ({children})=><div style={{padding:'14px 16px 6px',fontSize:12,fontWeight:700,color:C.text3,letterSpacing:0.5,textTransform:'uppercase'}}>{children}</div>;
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <div style={{background:C.surface,padding:'8px 16px 12px',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <button onClick={goBack||(() => navigate('map-home'))} style={{display:'flex',alignItems:'center',background:'none',border:'none',cursor:'pointer',padding:4}}><Ic.ChevLeft s={26} c={C.blue}/></button>
          <div style={{flex:1,display:'flex',alignItems:'center',background:C.bg,borderRadius:13,border:`1.5px solid ${C.border}`,padding:'0 14px',gap:10,height:44}}>
            <Ic.Search s={17} c={C.text3}/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Dog breed, color, area…" autoFocus
              style={{flex:1,border:'none',background:'none',fontSize:15,color:C.text,outline:'none',fontFamily:FONT}}/>
            {query&&<button onClick={()=>setQuery('')} style={{background:'none',border:'none',cursor:'pointer',display:'flex'}}><Ic.X s={16} c={C.text3}/></button>}
          </div>
        </div>
      </div>
      <div className="scroll-y" style={{flex:1}}>
        <div style={{background:C.surface,marginBottom:8}}>
          <SL>Search Radius</SL>
          <div style={{padding:'4px 16px 16px',display:'flex',flexDirection:'column',gap:10}}>
            <div style={{display:'flex',gap:8}}>
              {['1','2','5','10','25'].map(v=>(
                <button key={v} onClick={()=>setRadius(v)}
                  style={{flex:1,height:36,borderRadius:10,border:`1.5px solid ${radius===v?C.blue:C.border}`,
                    background:radius===v?C.blueLight:C.surface,color:radius===v?C.blue:C.text2,fontSize:13,fontWeight:600,cursor:'pointer'}}>{v}</button>
              ))}
            </div>
            <div style={{display:'flex',gap:8}}>
              {['km','miles'].map(u=>(
                <button key={u} onClick={()=>setUnit(u)}
                  style={{flex:1,height:36,borderRadius:10,border:`1.5px solid ${unit===u?C.blue:C.border}`,
                    background:unit===u?C.blueLight:C.surface,color:unit===u?C.blue:C.text2,fontSize:14,fontWeight:600,cursor:'pointer'}}>{u}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{background:C.surface,marginBottom:8}}>
          <SL>Animal Category</SL>
          <div style={{padding:'4px 16px 16px'}}>
            <div className="scroll-x" style={{display:'flex',gap:8,paddingBottom:4}}>
              {cats.map(c2=>(
                <button key={c2} onClick={()=>setCategory(c2==='All'?'':c2)}
                  style={{flexShrink:0,padding:'8px 16px',borderRadius:20,height:36,
                    border:`1.5px solid ${(category===c2||(c2==='All'&&!category))?C.blue:C.border}`,
                    background:(category===c2||(c2==='All'&&!category))?C.blueLight:C.surface,
                    color:(category===c2||(c2==='All'&&!category))?C.blue:C.text2,
                    fontSize:13,fontWeight:600,cursor:'pointer'}}>{c2}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{background:C.surface,marginBottom:8}}>
          <SL>Status</SL>
          <div style={{padding:'4px 16px 16px',display:'flex',gap:8}}>
            {['Active','Closed','All'].map(s2=>(
              <button key={s2} onClick={()=>setStatus(s2)}
                style={{flex:1,height:38,borderRadius:10,
                  border:`1.5px solid ${status===s2?C.blue:C.border}`,
                  background:status===s2?C.blueLight:C.surface,
                  color:status===s2?C.blue:C.text2,fontSize:14,fontWeight:600,cursor:'pointer'}}>{s2}</button>
            ))}
          </div>
        </div>
        <div style={{background:C.surface,marginBottom:8}}>
          <SL>Sort By</SL>
          <div style={{padding:'4px 16px 16px',display:'flex',gap:8,flexWrap:'wrap'}}>
            {sortOpts.map(o=>(
              <button key={o} onClick={()=>setSort(o)}
                style={{padding:'8px 16px',borderRadius:10,height:38,
                  border:`1.5px solid ${sort===o?C.blue:C.border}`,
                  background:sort===o?C.blueLight:C.surface,
                  color:sort===o?C.blue:C.text2,fontSize:13,fontWeight:600,cursor:'pointer'}}>{o}</button>
            ))}
          </div>
        </div>
        <div style={{height:20}}/>
      </div>
      <div style={{padding:'12px 20px',borderTop:`1px solid ${C.divider}`,background:C.surface,
        display:'flex',gap:12,flexShrink:0}}>
        {hasFilters&&<Btn label="Clear All" variant="secondary" onPress={()=>{setRadius('5');setCategory('');setStatus('Active');setSort('Nearest');}}/>}
        <Btn label="Show Results" full onPress={()=>navigate('search-results')}/>
      </div>
    </div>
  );
};

// 13. SEARCH RESULTS LIST
const SearchResultsScreen = ({ navigate }) => {
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState(['5 km','Dog','Active']);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),1100); return ()=>clearTimeout(t); },[]);
  return (
    <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
      <StatusBar/>
      <div style={{background:C.surface,padding:'8px 16px 0',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
          <button onClick={()=>navigate('search-screen')} style={{display:'flex',alignItems:'center',background:'none',border:'none',cursor:'pointer',padding:4}}><Ic.ChevLeft s={26} c={C.blue}/></button>
          <div style={{flex:1,display:'flex',alignItems:'center',background:C.bg,borderRadius:13,border:`1.5px solid ${C.border}`,padding:'0 14px',gap:10,height:44}} onClick={()=>navigate('search-screen')}>
            <Ic.Search s={17} c={C.text3}/><span style={{fontSize:15,color:C.text3,flex:1}}>Dog, Central Park…</span>
          </div>
          <div style={{display:'flex',background:C.bg,borderRadius:10,overflow:'hidden',border:`1px solid ${C.border}`}}>
            <button style={{width:36,height:36,background:C.blue,border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="white"><rect y="0" width="16" height="2" rx="1"/><rect y="5" width="16" height="2" rx="1"/><rect y="10" width="16" height="2" rx="1"/></svg>
            </button>
            <button onClick={()=>navigate('map-clusters')} style={{width:36,height:36,background:'transparent',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <Ic.MapPin s={16} c={C.text2}/>
            </button>
          </div>
        </div>
        <div className="scroll-x" style={{display:'flex',gap:8,paddingBottom:12}}>
          {activeFilters.map(f=>(
            <FilterChip key={f} label={f} active onRemove={()=>setActiveFilters(prev=>prev.filter(x=>x!==f))}/>
          ))}
          <FilterChip label="+ Filter" onPress={()=>navigate('search-screen')}/>
        </div>
      </div>
      <div style={{padding:'10px 16px',fontSize:13,color:C.text2,background:C.bg,flexShrink:0}}>
        {loading?<span style={{color:C.text3}}>Searching…</span>:<span><strong style={{color:C.text}}>{POSTS.length}</strong> posts found</span>}
      </div>
      <div className="scroll-y" style={{flex:1,background:C.surface}}>
        {loading
          ? Array.from({length:6}).map((_,i)=><SkeletonCard key={i}/>)
          : <>
              {POSTS.map(p=><PostCard key={p.id} post={p} onPress={()=>navigate('post-details',{postIndex:POSTS.indexOf(p)})}/>)}
              <div style={{padding:'20px 16px',textAlign:'center'}}>
                <button style={{background:'none',border:`1.5px solid ${C.border}`,borderRadius:12,padding:'12px 24px',fontSize:14,fontWeight:600,color:C.blue,cursor:'pointer'}}>Load More</button>
              </div>
            </>}
      </div>
    </div>
  );
};

// 14. EMPTY SEARCH RESULTS
const SearchEmptyScreen = ({ navigate }) => (
  <div style={{width:393,height:852,background:C.bg,display:'flex',flexDirection:'column'}}>
    <StatusBar/>
    <div style={{background:C.surface,padding:'8px 16px 12px',flexShrink:0}}>
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <button onClick={()=>navigate('search-screen')} style={{display:'flex',alignItems:'center',background:'none',border:'none',cursor:'pointer',padding:4}}><Ic.ChevLeft s={26} c={C.blue}/></button>
        <div style={{flex:1,display:'flex',alignItems:'center',background:C.bg,borderRadius:13,border:`1.5px solid ${C.border}`,padding:'0 14px',gap:10,height:44}}>
          <Ic.Search s={17} c={C.text3}/><span style={{fontSize:15,color:C.text}}>Hamster, Brooklyn</span>
        </div>
      </div>
    </div>
    <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center'}}>
      <EmptyState
        icon={<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={C.text3} strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>}
        title="No results found"
        body="No lost pet posts match your search. Try a different location, wider radius, or different animal type."
        cta="Adjust Filters" onCta={()=>navigate('search-screen')}/>
    </div>
  </div>
);

Object.assign(window,{ MapHomeScreen, MapLocationDeniedScreen, MapNoPostsScreen,
  MapClustersScreen, MapPreviewScreen, PostDetailsScreen,
  SearchScreen, SearchResultsScreen, SearchEmptyScreen });
