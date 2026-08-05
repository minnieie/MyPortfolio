export type Project = {
  slug:string; no:string; title:string; type:string; year:string; image:string;
  description:string; role:string; tools:string[]; highlights:string[];
  process:{title:string;description:string;image:string}[];
  links?:{label:string;href:string}[];
};

export const projects: Project[] = [
  {
    slug:"playpals", no:"01", title:"PlayPals", type:"UX / Social Gaming", year:"2025", image:"/assets/projects/DUX_ASG1.png",
    description:"A social gaming platform designed to foster real friendships through shared interests, personalised matchmaking and community interaction across mobile and smartwatch experiences.",
    role:"UX Research · UI Design · Prototyping", tools:["Figma","User Research","Journey Mapping"],
    highlights:["Designed end-to-end mobile and smartwatch prototypes","Created personas, empathy maps and journey flows","Focused the interface on low-pressure, inclusive social connection"],
    process:[
      {title:"Understanding the player",description:"Empathy mapping translated interviews into clear social and emotional needs.",image:"/assets/process/DUX_ASG1_EmpathyMap.png"},
      {title:"Mapping the experience",description:"The journey revealed where new players needed reassurance and easier connection.",image:"/assets/process/DUX_ASG1_UserJourney.png"},
      {title:"Shaping the story",description:"A storyboard explored how PlayPals could fit naturally into a player’s day.",image:"/assets/process/DUX_ASG1_Storyboard.png"},
      {title:"Building the flow",description:"Core interactions connected discovery, matchmaking and voice chat across devices.",image:"/assets/process/DUX_ASG1_Interaction.png"},
      {title:"From structure to screen",description:"Wireframes prioritised clarity, comfort and low-pressure social interaction.",image:"/assets/process/DUX_ASG1_Wireframe.png"}
    ],
    links:[{label:"Watch video",href:"https://youtu.be/NYo75-VmRtM"},{label:"Figma prototype",href:"https://www.figma.com/proto/rdSDIdkdHu0I66UwZHq2Dn/DUX_Assg1_P01_TohRuiMin"}]
  },
  {
    slug:"toast-and-tales", no:"02", title:"Toast & Tales", type:"AR / Heritage", year:"2026", image:"/assets/IP/ToastAndTales.png",
    description:"An educational augmented-reality mobile game that rejuvenates interest in the heritage of Singapore’s iconic Ya Kun Kaya Toast by letting players interact with virtual history.",
    role:"UI Design · AR Development · Firebase", tools:["Unity","Firebase","AR Foundation","UI/UX"],
    highlights:["Designed an approachable heritage-learning experience","Built authentication and user progress tracking","Created AR interactions, face filters and achievements"],
    process:[
      {title:"Planning the journey",description:"Wireframes organised onboarding and heritage discovery into one simple experience.",image:"/assets/process/TNT_Wireframe.png"},
      {title:"Creating secure access",description:"Login and sign-up connected each player to their saved progress.",image:"/assets/process/TNT_Auth.png"},
      {title:"Connecting the system",description:"Firebase supported accounts, progress and achievements behind the experience.",image:"/assets/process/TNT_Firebase.png"},
      {title:"Bringing history to life",description:"Playful AR interactions turned heritage stories into hands-on discovery.",image:"/assets/process/TNT_Gameplay.png"},
      {title:"Adding playful expression",description:"A face filter made the experience more personal and shareable.",image:"/assets/process/TNT_Face.png"},
      {title:"Rewarding exploration",description:"Unlockable badges gave players a clear sense of progress.",image:"/assets/process/TNT_Achievement.png"}
    ],
    links:[{label:"Watch video",href:"https://youtu.be/BCx4ieixDUA"},{label:"Visit website",href:"https://toastandtales.web.app"}]
  },
  {
    slug:"rocks-and-deepspace", no:"03", title:"Rocks & Deepspace", type:"VR / Educational Game", year:"2026", image:"/assets/IP/RocksAndDeepspace.png",
    description:"An educational VR game where secondary-school students control a Mars rover to explore, scan and analyse rocks while learning planetary science through hands-on play.",
    role:"UI/UX · Visual Design · Production", tools:["Unity","Firebase","Figma","Jira","Maya"],
    highlights:["Planned the rover exploration map and learning loop","Connected game progress and achievements to a companion website","Led sprint check-ins and cross-discipline coordination"],
    process:[
      {title:"Planning the mission",description:"Sprint planning kept the multidisciplinary build focused and achievable.",image:"/assets/process/IP_2.2_Sprints.png"},
      {title:"Mapping Mars",description:"Exploration zones, hazards and resources shaped the rover’s journey.",image:"/assets/process/IP_2.2_Map.png"},
      {title:"Learning the controls",description:"A guided tutorial introduced movement, scanning and analysis through play.",image:"/assets/process/IP_2.2_Tutorial.png"},
      {title:"Scanning rocks",description:"A focused scanner interaction helped players identify mineable specimens.",image:"/assets/process/IP_2.2_Scanner.png"},
      {title:"Maintaining the rover",description:"Repair and cleaning tasks added variety to the exploration loop.",image:"/assets/process/IP_2.2_Repair.png"},
      {title:"Extending the world",description:"The companion site connected accounts, achievements and leaderboard data.",image:"/assets/process/IP_2.2_Website.png"}
    ],
    links:[{label:"Watch video",href:"https://youtu.be/NVLKzwUMOH4"},{label:"Visit website",href:"https://nothing-b62c1.web.app/"}]
  },
  {
    slug:"crimelens", no:"04", title:"CrimeLens", type:"Game / Experience Design", year:"2025", image:"/assets/IP/2.1.png",
    description:"An immersive investigative game where players infiltrate a fictional scam syndicate, solve puzzles inspired by real tactics and gather evidence before escaping undetected.",
    role:"Game Design · UI/UX · 3D", tools:["Unity","Figma","Maya","Jira"],
    highlights:["Translated real scam tactics into scenario-based learning","Designed a connected gameplay and reward loop","Created UI, 3D assets and character animation systems"],
    process:[
      {title:"Defining the visual world",description:"Reference boards established the tense, technology-led atmosphere.",image:"/assets/process/IP_2.1_pureref.png"},
      {title:"Mapping the investigation",description:"The flow connected objectives, puzzles and progression into one clear journey.",image:"/assets/process/IP_2.1_Flow.png"},
      {title:"Testing the space",description:"A whitebox prototype tested navigation and the order of encounters.",image:"/assets/process/IP_2.1_Whitebox.png"},
      {title:"Designing the interface",description:"Wireframes kept tasks and clues readable during fast-paced gameplay.",image:"/assets/process/IP_2.1_Wireframe.png"},
      {title:"Building scam challenges",description:"Interactive computers introduced deepfakes, CAPTCHAs and fake emails.",image:"/assets/process/IP_2.1_features.png"},
      {title:"Completing the loop",description:"Rewards and leaderboards encouraged players to learn through replay.",image:"/assets/process/IP_2.1_Loop.png"}
    ],
    links:[{label:"Watch video",href:"https://youtu.be/D-WosQIL1rY"},{label:"View repository",href:"https://github.com/minnieie/CrimeLens"}]
  },
  {
    slug:"pic-it-up", no:"05", title:"Pic-It-Up", type:"Experience Design", year:"2025", image:"/assets/projects/PicItUp.png",
    description:"An interactive campus photobooth blending playful creativity with professional photo-taking through LinkedIn, meme and event modes.",
    role:"Experience Design · UI/UX · 3D", tools:["Figma","Maya","Prototyping"],
    highlights:["Designed three distinct but cohesive photo modes","Balanced privacy, accessibility and visual identity","Kept the proposal feasible within an $8,000 budget"],
    process:[
      {title:"Defining the experience",description:"Core features balanced professional use with playful campus moments.",image:"/assets/process/PIU_Features.png"},
      {title:"Building the interface",description:"Reusable components kept all three photo modes visually consistent.",image:"/assets/process/PIU_Components.png"},
      {title:"Professional portraits",description:"LinkedIn mode guided users towards polished headshots.",image:"/assets/process/PIU_LinkedIn.png"},
      {title:"Playful self-expression",description:"Meme mode paired selfies with light-hearted suggested captions.",image:"/assets/process/PIU_Meme.png"},
      {title:"Celebrating campus life",description:"Event frames adapted the kiosk for RED Camp and Open House.",image:"/assets/process/PIU_Event.png"},
      {title:"Making it feasible",description:"A detailed budget kept the proposal within its $8,000 limit.",image:"/assets/process/PIU_Budget.png"},
      {title:"The final kiosk",description:"Final renders resolved the physical form, branding and ergonomics.",image:"/assets/process/PIU_Kiosk.png"}
    ]
  },
  {
    slug:"dream-house", no:"06", title:"Dream House", type:"3D Environment", year:"2025", image:"/assets/projects/DreamHouse.jpg",
    description:"An immersive Unity environment exploring spatial design through a warm, realistic multi-room dream home and landscaped surroundings.",
    role:"Environment Design · 3D", tools:["Unity","ProBuilder","Polybrush"],
    highlights:["Conceptualised a cohesive multi-room floor plan","Modelled the architecture, furnishing and landscape","Used global illumination to shape a welcoming mood"],
    process:[
      {title:"Planning the home",description:"The floor plan established comfortable proportions and a natural room-to-room flow.",image:"/assets/process/STLD_ASG1_Floorplan.png"},
      {title:"Furnishing the space",description:"Furniture, terrain, a pool and natural details made the environment feel lived in.",image:"/assets/process/STLD_ASG1_Assets.png"},
      {title:"Shaping the atmosphere",description:"Global illumination and iterative testing created the final warm mood.",image:"/assets/process/STLD_ASG1_Lighting.png"}
    ],
    links:[{label:"Watch walkthrough",href:"https://youtu.be/HxFdH1vYxhk"}]
  },
  {
    slug:"miao-miao", no:"07", title:"Miao Miao", type:"Web / Interactive Media", year:"2025", image:"/assets/IP/1.2.png",
    description:"A playful collectible-toy shopping experience that combines a warm visual identity with clear browsing, account and catalogue interactions.",
    role:"UI/UX · Web Development · 3D", tools:["Figma","Blazor","Firebase","Maya"],
    highlights:["Created a friendly visual system for a collectible brand","Designed responsive catalogue and account journeys","Connected interface, 3D content and cloud data"],
    process:[
      {title:"Planning the experience",description:"Sprint planning shaped the project into focused design and development milestones.",image:"/assets/process/IP_1.2_Sprints.png"},
      {title:"Structuring the interface",description:"Wireframes clarified discovery, catalogue and account flows before visual design.",image:"/assets/process/IP_1.2_Wireframe.png"},
      {title:"Creating the collection",description:"Original 3D assets gave the store a playful, tactile personality.",image:"/assets/process/IP_1.2_3D.png"},
      {title:"Connecting the system",description:"Firebase supported user accounts and persistent shopping data.",image:"/assets/process/IP_1.2_Firebase.png"},
      {title:"Refining the build",description:"Iterative checks brought the designed screens and working experience closer together.",image:"/assets/process/IP_1.2_GC.png"}
    ]
  },
  {
    slug:"japanese-fantasy-environment", no:"08", title:"Spirit Shrine", type:"3D Environment", year:"2024", image:"/assets/projects/3DE.png",
    description:"A cinematic Japanese-inspired fantasy environment shaped through modular modelling, atmospheric lighting and a carefully composed player journey.",
    role:"Environment Design · 3D · Lighting", tools:["Maya","Unity","Substance Painter"],
    highlights:["Designed a layered route through a fantasy landscape","Created modular architecture and natural assets","Used lighting and water effects to establish mood"],
    process:[
      {title:"Sketching the world",description:"Early sketches explored the path, focal points and visual rhythm.",image:"/assets/process/sketch1.png"},
      {title:"Testing the journey",description:"A whitebox established scale and the sequence of discoveries.",image:"/assets/process/whitebox.png"},
      {title:"Building modularly",description:"Reusable structures made the environment cohesive and efficient to assemble.",image:"/assets/process/modular-assets.png"},
      {title:"Shaping nature",description:"Trees, rocks and water framed the route through the world.",image:"/assets/process/3DE_Tree.png"},
      {title:"Setting the atmosphere",description:"Lighting, cloth and environmental effects completed the final scene.",image:"/assets/process/3DE_Lighting.png"}
    ]
  },
  {
    slug:"chess-set", no:"09", title:"Ornamental Chess Set", type:"3D Modelling", year:"2024", image:"/assets/projects/3DF_Chesspiece.png",
    description:"A complete stylised chess collection modelled as one cohesive family, balancing recognisable silhouettes with ornamental detail.",
    role:"3D Modelling · UV", tools:["Maya","Substance Painter"],
    highlights:["Modelled six distinct chess-piece families","Maintained consistent proportions and visual language","Prepared clean UV layouts for texturing"],
    process:[
      {title:"Modelling the set",description:"Each piece began with a recognisable silhouette and shared ornamental language.",image:"/assets/process/3DF_ASG1_3chess.png"},
      {title:"Refining the knight",description:"The most organic piece was shaped carefully while preserving the set’s proportions.",image:"/assets/process/3DF_ASG1_knight.png"},
      {title:"Preparing the surfaces",description:"Clean UV layouts made the complete collection ready for consistent texturing.",image:"/assets/process/3DF_ASG1_UV_White.png"}
    ]
  },
  {
    slug:"medieval-hall", no:"10", title:"Medieval Crystal Hall", type:"Real-time 3D", year:"2024", image:"/assets/projects/medieval-hall.jpg",
    description:"A dramatic medieval interior centred on a glowing crystal, combining modular assets, stained glass and real-time lighting into a story-rich space.",
    role:"Environment Design · Lighting · Integration", tools:["Unreal Engine","Maya","Substance Painter"],
    highlights:["Established a strong crystal focal point","Integrated modular architecture and props","Balanced coloured glass with atmospheric lighting"],
    process:[
      {title:"Gathering references",description:"Reference studies set the Gothic form, material and lighting direction.",image:"/assets/process/3RT_ASG1_pureref.png"},
      {title:"Creating the centrepiece",description:"The crystal became the visual and narrative focus of the hall.",image:"/assets/process/3RT_ASG1_crystal.png"},
      {title:"Bringing assets together",description:"Modular architecture and props formed a cohesive interior.",image:"/assets/process/3RT_ASG1_integration.png"},
      {title:"Painting with light",description:"Stained-glass colour and local light shaped the hall’s final mood.",image:"/assets/process/3RT_ASG1_lighting.png"},
      {title:"Final environment",description:"The completed scene balances mystery, scale and a clear focal journey.",image:"/assets/process/3RT_ASG1_final.png"}
    ]
  },
  {
    slug:"sci-fi-corridor", no:"11", title:"Sci-Fi Corridor", type:"Real-time 3D", year:"2024", image:"/assets/projects/SciFi-corridor.png",
    description:"A neon science-fiction corridor built as a real-time environment, combining hard-surface assets, bold lighting and cinematic visual effects.",
    role:"Environment Design · Lighting · VFX", tools:["Unreal Engine","Maya","Substance Painter"],
    highlights:["Created a modular hard-surface environment","Developed a distinctive neon lighting language","Integrated animated and cinematic scene elements"],
    process:[
      {title:"Setting the direction",description:"Reference boards defined the corridor’s neon, industrial language.",image:"/assets/process/3RT_ASG2_pureref.png"},
      {title:"Creating the kit",description:"Reusable hard-surface assets formed a consistent modular system.",image:"/assets/process/3RT_ASG2_assets.png"},
      {title:"Adding the hero prop",description:"R2-D2 introduced a familiar narrative detail within the original setting.",image:"/assets/process/3RT_ASG2_R2D2.png"},
      {title:"Assembling the space",description:"The environment came together through repetition, scale and controlled sightlines.",image:"/assets/process/3RT_ASG2_integration.png"},
      {title:"Creating the glow",description:"Strong magenta and violet lighting completed the futuristic atmosphere.",image:"/assets/process/3RT_ASG2_lighting.png"},
      {title:"Final corridor",description:"The finished scene combines detail, colour and cinematic depth.",image:"/assets/process/3RT_ASG2_final.png"}
    ]
  },
  {
    slug:"blackpink-site", no:"12", title:"BLACKPINK Fan Site", type:"Web Design", year:"2024", image:"/assets/projects/BLACKPINK.png",
    description:"A responsive fan website exploring bold editorial styling through music, store and artist content inspired by BLACKPINK’s visual identity.",
    role:"UI Design · Front-end", tools:["HTML","CSS","JavaScript"],
    highlights:["Translated a strong music identity into a web interface","Designed clear navigation across multiple content areas","Practised responsive front-end layout and interaction"],
    process:[
      {title:"Planning navigation",description:"The page structure organised artist, music, store and subscription content clearly.",image:"/assets/process/ID_ASG1_Nav.png"},
      {title:"Designing the store",description:"Product layouts extended the bold black-and-pink language into commerce.",image:"/assets/process/ID_ASG1_Store.png"},
      {title:"Adding movement",description:"Video content brought energy and personality to the final experience.",image:"/assets/process/ID_ASG1_video.png"}
    ]
  }
];

export const getProject=(slug:string)=>projects.find(p=>p.slug===slug);
