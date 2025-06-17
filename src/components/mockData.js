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
    }
  };
  
  