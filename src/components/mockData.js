// mockData.js
export const mockData = {
    user: {
      username: "timkim",
      tag: "#1012",
      avatar: "/avatar.png"
    },
    
    // Top agent section
    topAgent: {
      name: "OMEN",
      image: "/agents/omen.png",
      playTime: "254H 45M",
      winRatio: "62.11%",
      kdRatio: "1.14",
      dmgPerRound: "138.2",
      abilityKillsPerMatch: {
        value: "0.23",
        icon: "/icons/ability-kill.png"
      },
      utilityPerRound: {
        value: "0.78",
        icon: "/icons/utility.png"
      },
      firstBloodsPerMatch: {
        value: "4.82",
        icon: "/icons/first-blood.png"
      }
    },
    
    // Other agents
    otherAgents: [
      {
        name: "JETT",
        image: "/agents/jett.png",
        winRate: "60.25%"
      },
      {
        name: "REYNA",
        image: "/agents/reyna.png",
        winRate: "54.32%"
      }
    ],
    
    // Last match section
    lastMatches: [
      {
        agent: {
          name: "ICEBOX",
          image: "/maps/icebox.png"
        },
        score: "13 / 11",
        kda: "24 / 16 / 12",
        result: "win",
        date: "TODAY"
      },
      {
        agent: {
          name: "BREEZE",
          image: "/maps/breeze.png"
        },
        score: "13 / 7",
        kda: "21 / 10 / 7",
        result: "win",
        date: null
      },
      {
        agent: {
          name: "ICEBOX",
          image: "/maps/icebox.png"
        },
        score: "8 / 13",
        kda: "15 / 12 / 9",
        result: "loss",
        date: null
      },
      {
        agent: {
          name: "ASCENT",
          image: "/maps/ascent.png"
        },
        score: "13 / 10",
        kda: "20 / 11 / 8",
        result: "win",
        date: null
      },
      {
        agent: {
          name: "BIND",
          image: "/maps/bind.png"
        },
        score: "9 / 13",
        kda: "17 / 10 / 5",
        result: "loss",
        date: "27 JUNE"
      },
      {
        agent: {
          name: "SPLIT",
          image: "/maps/split.png"
        },
        score: "13 / 8",
        kda: "24 / 12 / 14",
        result: "win",
        date: null
      },
      {
        agent: {
          name: "BREEZE",
          image: "/maps/breeze.png"
        },
        score: "13 / 10",
        kda: "21 / 14 / 12",
        result: "win",
        date: null
      }
    ],
    
    // Rating section
    rating: {
      tier: "DIAMOND I",
      icon: "/ranks/diamond1.png"
    },
    
    // Competitive overview section
    competitiveOverview: {
      winRate: "62.5%",
      wins: 928,
      losses: 791,
      act: "ACT2:E5",
      stats: {
        kills: 12482,
        headshots: 7184,
        deaths: 11531
      },
      ratios: {
        killsPerRound: 0.8,
        headshotPercentage: 24,
        deathsPerRound: 36
      }
    },
    
    // Top weapon section
    topWeapon: {
      name: "VANDAL",
      type: "Assault Rifles",
      image: "/weapons/vandal.png"
    },

    // Sidebar: ratings
    currentRating: {
      tier: "BRONZE 3",
      icon: "/ranks/bronze3.png"
    },
    peakRating: {
      tier: "SILVER 3",
      icon: "/ranks/silver3.png"
    },

    // Sidebar: premier roster
    premierRoster: {
      teamName: "GemaVerse",
      server: "South Asia · Advanced 1",
      members: [
        { name: "FireHeart2210" },
        { name: "Boogeyman" }
      ]
    },

    // Sidebar: accuracy
    accuracy: {
      head: 12.8,
      body: 76.9,
      leg: 10.3,
      totalHits: 195,
      avgHs: 13
    },

    // Sidebar: roles
    roles: [
      { name: "Sentinel", wr: "40.0%", kda: "1.34" },
      { name: "Controller", wr: "40.0%", kda: "1.27" },
      { name: "Initiator", wr: "100.0%", kda: "1.62" }
    ],

    // Sidebar: top weapons list
    topWeaponsList: [
      { name: "Phantom", type: "Assault Rifles", usage: 15, kills: 189 },
      { name: "Vandal", type: "Assault Rifles", usage: 22, kills: 28 },
      { name: "Ghost", type: "Sidearms", usage: 36, kills: 35 }
    ],

    // Sidebar: top maps
    topMaps: [
      { name: "Bind", winRate: "100.0%" },
      { name: "Haven", winRate: "50.0%" },
      { name: "Sunset", winRate: "50.0%" },
      { name: "Ascent", winRate: "33.3%" },
      { name: "Icebox", winRate: "33.3%" },
      { name: "Corrode", winRate: "0.0%" },
      { name: "Lotus", winRate: "0.0%" }
    ],

    // Center: top agents table
    topAgentsTable: [
      { name: "Killjoy", matches: 6, winRate: "33.3%", kd: "1.23", adr: 153.2, dda: "+19" },
      { name: "Clove", matches: 5, winRate: "40.0%", kd: "0.88", adr: 164.2, dda: "+7" },
      { name: "Tejo", matches: 3, winRate: "100.0%", kd: "1.08", adr: 168.1, dda: "+30" }
    ],

    // Center: last 18 matches (simplified sample)
    last18Matches: [
      { day: "JUL 2", result: "loss", map: "Corrode", score: "12 : 14", rr: -16, kda: "16/19/7", adr: 124, acs: 184, hs: 8, dds: -5 },
      { day: "JUL 2", result: "loss", map: "Lotus", score: "2 : 13", rr: -23, kda: "10/15/2", adr: 178, acs: 256, hs: 0, dds: -9 },
      { day: "JUL 1", result: "win", map: "Sunset", score: "13 : 11", rr: +18, kda: "24/21/11", adr: 200, acs: 310, hs: 5, dds: +5 },
      { day: "JUL 1", result: "loss", map: "Ascent", score: "8 : 13", rr: -12, kda: "9/14/7", adr: 147, acs: 204, hs: 7, dds: -9 },
      { day: "JUL 1", result: "win", map: "Ascent", score: "13 : 10", rr: +12, kda: "15/17/9", adr: 200, acs: 268, hs: 9, dds: +2 },
      { day: "JUN 30", result: "win", map: "Icebox", score: "13 : 7", rr: +24, kda: "21/14/5", adr: 200, acs: 290, hs: 15, dds: +68 },
      { day: "JUN 30", result: "loss", map: "Sunset", score: "7 : 13", rr: -14, kda: "13/21/5", adr: 153, acs: 253, hs: 5, dds: -6 },
      { day: "JUN 29", result: "win", map: "Bind", score: "13 : 10", rr: +18, kda: "18/16/8", adr: 185, acs: 245, hs: 12, dds: +25 },
      { day: "JUN 29", result: "loss", map: "Haven", score: "11 : 13", rr: -16, kda: "14/18/6", adr: 167, acs: 198, hs: 8, dds: -12 },
      { day: "JUN 28", result: "win", map: "Ascent", score: "13 : 8", rr: +22, kda: "22/15/9", adr: 198, acs: 267, hs: 14, dds: +45 },
      { day: "JUN 28", result: "win", map: "Icebox", score: "13 : 9", rr: +20, kda: "19/17/7", adr: 176, acs: 234, hs: 11, dds: +38 },
      { day: "JUN 27", result: "loss", map: "Lotus", score: "9 : 13", rr: -18, kda: "12/19/4", adr: 145, acs: 187, hs: 6, dds: -23 },
      { day: "JUN 27", result: "win", map: "Bind", score: "13 : 11", rr: +16, kda: "20/18/8", adr: 189, acs: 245, hs: 13, dds: +32 },
      { day: "JUN 26", result: "loss", map: "Haven", score: "8 : 13", rr: -20, kda: "11/20/5", adr: 134, acs: 178, hs: 7, dds: -28 },
      { day: "JUN 26", result: "win", map: "Sunset", score: "13 : 9", rr: +24, kda: "21/16/9", adr: 198, acs: 256, hs: 15, dds: +42 },
      { day: "JUN 25", result: "loss", map: "Ascent", score: "10 : 13", rr: -16, kda: "15/19/6", adr: 156, acs: 198, hs: 9, dds: -18 },
      { day: "JUN 25", result: "win", map: "Bind", score: "13 : 7", rr: +26, kda: "23/15/8", adr: 212, acs: 278, hs: 17, dds: +56 },
      { day: "JUN 24", result: "loss", map: "Icebox", score: "7 : 13", rr: -22, kda: "10/21/4", adr: 123, acs: 156, hs: 5, dds: -34 },
      { day: "JUN 24", result: "win", map: "Haven", score: "13 : 10", rr: +18, kda: "19/17/7", adr: 187, acs: 245, hs: 12, dds: +29 }
    ]
  };
  
  