# Gemaverse V2 - Complete Data Flow Mindmap

## 🎯 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   Pages      │  │  Components  │  │   State Management   │  │
│  │              │  │              │  │   (Redux + Persist)   │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│         │                  │                    │               │
│         └──────────────────┼────────────────────┘               │
│                            │                                     │
│                    ┌───────▼────────┐                           │
│                    │   API Layer    │                           │
│                    │  (apiFetch)    │                           │
│                    └───────┬────────┘                           │
└────────────────────────────┼─────────────────────────────────────┘
                             │ HTTP/HTTPS
                             │ (credentials: include)
                             │
┌────────────────────────────▼─────────────────────────────────────┐
│                      BACKEND (Express.js)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   Routes     │  │   Models     │  │   Utilities/Services  │  │
│  │              │  │   (Mongoose)  │  │                      │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│         │                  │                    │               │
│         └──────────────────┼────────────────────┘               │
│                            │                                     │
│                    ┌───────▼────────┐                           │
│                    │   MongoDB      │                           │
│                    │   Database     │                           │
│                    └────────────────┘                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 FRONTEND DATA FLOW

### **Frontend Architecture**

```
FRONTEND (Next.js + TypeScript)
│
├─── PAGES (src/pages/)
│    │
│    ├─── index.tsx (Landing Page)
│    │    ├─── getCurrentUser() → /auth/get-user
│    │    ├─── Redirects to /dashboard if authenticated
│    │    └─── Shows landing page if not authenticated
│    │
│    ├─── dashboard/
│    │    ├─── index.tsx
│    │    │    ├─── checkAuthClientSide() → /auth/check-session
│    │    │    ├─── setUserId() → Redux Store
│    │    │    └─── Redirects to / if not authenticated
│    │    │
│    │    ├─── aistats.tsx
│    │    │    └─── Fetches Valorant stats & analysis
│    │    │
│    │    ├─── Communitychallenge.tsx
│    │    │    └─── Fetches community challenges
│    │    │
│    │    ├─── Inventory.tsx
│    │    │    └─── Fetches user inventory
│    │    │
│    │    ├─── Marketplace.tsx
│    │    │    └─── Fetches marketplace items
│    │    │
│    │    ├─── Premium.tsx
│    │    │    └─── Handles premium subscription
│    │    │
│    │    ├─── Profile.tsx
│    │    │    └─── Fetches user profile data
│    │    │
│    │    ├─── Settings.tsx
│    │    │    └─── Updates user settings
│    │    │
│    │    ├─── Team.tsx
│    │    │    └─── Team management
│    │    │
│    │    └─── Tournament.tsx
│    │         └─── Tournament management
│    │
│    └─── valorant/behavior.tsx
│         └─── Valorant behavior tagging
│
├─── COMPONENTS (src/components/)
│    │
│    ├─── dashboard/
│    │    ├─── DashboardHome.tsx
│    │    │    ├─── apiFetch('/user/getuserdata')
│    │    │    ├─── apiFetch('/challenge/getValorantChallenges')
│    │    │    └─── apiFetch('/challenge/getvalorantcommunitychallenges')
│    │    │
│    │    ├─── DashboardDailyChallenge.tsx
│    │    │    ├─── GET /challenge/getValorantChallenges
│    │    │    └─── PUT /challenge/participate (join challenge)
│    │    │
│    │    └─── DashboardCommunityChallenge.tsx
│    │         ├─── GET /challenge/getvalorantcommunitychallenges
│    │         ├─── GET /challenge/getparticipantnumber
│    │         └─── PUT /challenge/participate
│    │
│    ├─── marketplace/
│    │    └─── MarketplaceIndex.tsx
│    │         ├─── GET /market/getmarketplace
│    │         └─── POST /market/purchase (buy item)
│    │
│    ├─── inventory/
│    │    └─── InventoryIndex.tsx
│    │         └─── GET /market/getinventory?uid={userId}
│    │
│    ├─── premium/
│    │    └─── PremiumIndex.tsx
│    │         ├─── PUT /payment/subscription (create subscription)
│    │         └─── POST /payment/verify-payment (verify Razorpay)
│    │
│    ├─── profile/
│    │    └─── ProfileIndex.tsx
│    │         ├─── GET /user/getuserdata
│    │         ├─── GET /user/getuserlastfivedata
│    │         └─── GET /user/getchallengehistory
│    │
│    ├─── Team/
│    │    ├─── TeamIndex.tsx
│    │    │    ├─── GET /team/getallteams
│    │    │    ├─── POST /team/createteam
│    │    │    └─── PUT /team/jointeam
│    │    │
│    │    └─── Teamindexcomp.tsx
│    │         └─── Team details & management
│    │
│    ├─── Tournament/
│    │    ├─── TournamentIndex.tsx
│    │    │    ├─── GET /tournament/alltournaments
│    │    │    └─── POST /tournament/CreateTournament
│    │    │
│    │    └─── TournamentCreateForm.tsx
│    │         └─── Tournament creation form
│    │
│    └─── Stats/
│         ├─── StatsIndex.tsx
│         │    └─── Valorant match statistics
│         │
│         └─── PostAnalysis.tsx
│              ├─── GET /valorant-post-analysis/:matchId
│              └─── POST /valorant-post-analysis/generate
│
├─── STATE MANAGEMENT (Redux + Redux Persist)
│    │
│    ├─── Store (src/utils/store.ts)
│    │    ├─── Redux Toolkit
│    │    ├─── Redux Persist (localStorage)
│    │    └─── PersistGate wrapper
│    │
│    └─── Slices
│         └─── authSlice.ts
│              ├─── userId: string | null
│              ├─── setUserId(userId)
│              └─── clearUserId()
│
└─── API LAYER (src/lib/api.ts)
     │
     ├─── apiFetch<T>(path, init?)
     │    └─── Centralized fetch with error handling
     │
     ├─── apiFetchVoid(path, init?)
     │    └─── For void responses
     │
     ├─── getCurrentUser()
     │    └─── GET /auth/get-user
     │
     ├─── validateWebsite(domain)
     │    └─── POST /websitechecker/validate
     │
     ├─── fetchPostAnalysis(matchId, userId?)
     │    └─── GET /valorant-post-analysis/:matchId
     │
     └─── triggerPostAnalysis(matchId, userId?)
          └─── POST /valorant-post-analysis/generate
```

---

## 🔧 BACKEND DATA FLOW

### **Backend Architecture**

```
BACKEND (Express.js + MongoDB)
│
├─── SERVER SETUP (app.js)
│    │
│    ├─── Middleware Stack
│    │    ├─── Compression
│    │    ├─── JSON Parser (1mb limit)
│    │    ├─── CORS (with credentials)
│    │    ├─── Session (MongoDB Store)
│    │    ├─── Passport (OAuth)
│    │    └─── Routes
│    │
│    └─── Cron Jobs
│         ├─── Daily (midnight IST)
│         ├─── Weekly (Sunday midnight)
│         ├─── Monthly (1st of month)
│         └─── Hourly
│
├─── ROUTES (routes/)
│    │
│    ├─── /auth
│    │    ├─── GET /get-user
│    │    │    └─── Returns: { authenticated, userId }
│    │    │
│    │    ├─── GET /check-session
│    │    │    └─── Returns: { authenticated, userId }
│    │    │
│    │    ├─── GET /google
│    │    │    └─── Google OAuth redirect
│    │    │
│    │    ├─── GET /google/callback
│    │    │    ├─── Creates/updates User
│    │    │    ├─── Sets session.userId
│    │    │    └─── Redirects to frontend
│    │    │
│    │    ├─── GET /riot
│    │    │    └─── Riot OAuth redirect
│    │    │
│    │    ├─── GET /riot/callback
│    │    │    ├─── Links Valorant account
│    │    │    ├─── Starts cron job for match sync
│    │    │    └─── Redirects to dashboard
│    │    │
│    │    └─── GET /logout
│    │         └─── Destroys session
│    │
│    ├─── /user
│    │    ├─── GET /getuserdata?uid={userId}
│    │    │    └─── Returns: User document
│    │    │
│    │    ├─── GET /getuserlastfivedata?uid={userId}
│    │    │    └─── Returns: Last 5 match stats
│    │    │
│    │    ├─── GET /getchallengehistory?uid={userId}
│    │    │    └─── Returns: Challenge history
│    │    │
│    │    ├─── GET /getparticipatedata?userId={userId}
│    │    │    └─── Returns: Active challenge participations
│    │    │
│    │    ├─── PUT /notifyme?uid={userId}
│    │    │    └─── Updates notification preference
│    │    │
│    │    └─── POST /sync-valorant-matches
│    │         └─── Triggers match sync for user
│    │
│    ├─── /challenge
│    │    ├─── GET /getValorantChallenges
│    │    │    └─── Returns: Today's daily challenges
│    │    │
│    │    ├─── GET /getvalorantcommunitychallenges
│    │    │    └─── Returns: Active community challenges
│    │    │
│    │    ├─── GET /getchallengedata?id={challengeId}
│    │    │    └─── Returns: Specific challenge details
│    │    │
│    │    ├─── GET /getparticipantnumber
│    │    │    └─── Returns: Participant counts per challenge
│    │    │
│    │    ├─── GET /getparticipatedata?challengeId={id}&userId={id}
│    │    │    └─── Returns: Leaderboard + user rank
│    │    │
│    │    ├─── PUT /participate
│    │    │    ├─── Creates participants_pivot entry
│    │    │    └─── Updates user ChallengeOngoing
│    │    │
│    │    ├─── GET /forupdatedailychallenge (Admin)
│    │    │    └─── Updates daily challenges
│    │    │
│    │    └─── GET /forupdatecommunitychallenge (Admin)
│    │         └─── Updates community challenges
│    │
│    ├─── /market
│    │    ├─── GET /getmarketplace
│    │    │    └─── Returns: All marketplace items
│    │    │
│    │    ├─── GET /getinventory?uid={userId}
│    │    │    └─── Returns: User's purchase history
│    │    │
│    │    └─── POST /purchase
│    │         ├─── Validates tokens
│    │         ├─── Creates purchase history
│    │         ├─── Deducts tokens
│    │         └─── Sends email with product details
│    │
│    ├─── /payment
│    │    ├─── PUT /subscription?uid={userId}
│    │    │    ├─── Creates Razorpay subscription
│    │    │    └─── Updates user subscription_id
│    │    │
│    │    └─── POST /verify-payment
│    │         ├─── Verifies Razorpay signature
│    │         ├─── Updates user premium status
│    │         └─── Creates payment history
│    │
│    ├─── /team
│    │    ├─── GET /getallteams
│    │    │    └─── Returns: All teams
│    │    │
│    │    ├─── POST /createteam
│    │    │    ├─── Creates Team document
│    │    │    └─── Updates user teamId
│    │    │
│    │    └─── PUT /jointeam
│    │         └─── Adds user to team
│    │
│    ├─── /tournament
│    │    ├─── GET /alltournaments
│    │    │    └─── Returns: Paginated tournaments
│    │    │
│    │    ├─── POST /CreateTournament
│    │    │    ├─── Creates Tournament document
│    │    │    └─── Sends email notification
│    │    │
│    │    └─── POST /JoinTournament
│    │         └─── Creates tournamentpivot entry
│    │
│    ├─── /valorant-aistats
│    │    ├─── GET /overview?userId={id}
│    │    │    └─── Returns: Overall performance stats
│    │    │
│    │    └─── POST /recompute?userId={id}
│    │         └─── Recalculates overall performance
│    │
│    ├─── /valorant-post-analysis
│    │    ├─── GET /:matchId?userId={id}
│    │    │    └─── Returns: Post-match analysis
│    │    │
│    │    └─── POST /generate
│    │         ├─── Triggers OpenAI analysis
│    │         └─── Updates valorant_post_analysis
│    │
│    ├─── /valorant-behavior
│    │    └─── POST /tag
│    │         └─── Creates behavior tag
│    │
│    ├─── /valorant-content
│    │    └─── GET /sync
│    │         └─── Syncs agents, maps, weapons
│    │
│    └─── /websitechecker
│         └─── POST /validate
│              └─── Validates website domain
│
├─── MODELS (models/)
│    │
│    ├─── user.js
│    │    ├─── email, name, image
│    │    ├─── tokens, usedTokens
│    │    ├─── premium, subscription_id
│    │    ├─── valorant_connect, valorant_puuid
│    │    ├─── ChallengeCompleted, ChallengeOngoing
│    │    └─── teamId
│    │
│    ├─── todaychallenges.js
│    │    └─── Daily challenges (refreshed daily)
│    │
│    ├─── runningcommunitychallenges.js
│    │    └─── Active community challenges
│    │
│    ├─── participants_pivot.js
│    │    ├─── userId, challengeId
│    │    ├─── points, pointHistory
│    │    └─── tokensAwarded
│    │
│    ├─── challengehistories.js
│    │    └─── Completed challenge records
│    │
│    ├─── valorant_match_history.js
│    │    ├─── matchId, userId, puuid
│    │    └─── matchData (from Riot API)
│    │
│    ├─── valorant_post_analysis.js
│    │    ├─── matchId, userId
│    │    ├─── status (pending/completed/failed)
│    │    └─── content (AI analysis JSON)
│    │
│    ├─── valorant_overall_performance.js
│    │    └─── Aggregated performance stats
│    │
│    ├─── marketplace.js
│    │    ├─── Name, Description
│    │    ├─── Coin (cost)
│    │    └─── Key, PIN (for redemption)
│    │
│    ├─── purchasehistory.js
│    │    ├─── userId, productId
│    │    └─── purchaseDate
│    │
│    ├─── paymenthistory.js
│    │    └─── Payment records
│    │
│    ├─── team.js
│    │    ├─── teamName, shortName
│    │    └─── members[]
│    │
│    ├─── tournament.js
│    │    └─── Tournament details
│    │
│    └─── tournamentpivot.js
│         └─── Links teams to tournaments
│
└─── UTILITIES (utils/)
     │
     ├─── generatePostAnalysis.js
     │    ├─── Calls OpenAI API
     │    ├─── Analyzes match data
     │    └─── Saves to valorant_post_analysis
     │
     ├─── updateValorantOverall.js
     │    └─── Aggregates match stats
     │
     ├─── syncValorantContent.js
     │    └─── Syncs game content from Riot API
     │
     ├─── initValorantForNewUser.js
     │    └─── Fetches initial matches for new user
     │
     ├─── sendNotification.js
     │    └─── Web push notifications
     │
     └─── riotShard.js
          └─── Resolves Valorant shard/region
```

---

## 🔄 DATA FLOW PATTERNS

### **1. Authentication Flow**

```
User Action
    │
    ▼
Frontend: Click "Login with Google"
    │
    ▼
GET /auth/google
    │
    ▼
Backend: Passport OAuth
    │
    ▼
Google OAuth
    │
    ▼
GET /auth/google/callback
    │
    ├─── Creates/Updates User in MongoDB
    ├─── Sets req.session.userId
    ├─── Saves session to MongoDB
    │
    ▼
Redirect to Frontend /dashboard
    │
    ▼
Frontend: checkAuthClientSide()
    │
    ▼
GET /auth/check-session
    │
    ├─── Returns: { authenticated: true, userId }
    │
    ▼
Frontend: setUserId(userId) → Redux Store
    │
    ▼
Dashboard Renders
```

### **2. Challenge Participation Flow**

```
User Action: Join Challenge
    │
    ▼
Frontend: DashboardDailyChallenge.tsx
    │
    ▼
PUT /challenge/participate
    Body: { challengeId, userId }
    │
    ▼
Backend: challenge.js
    │
    ├─── Creates participants_pivot document
    ├─── Sets user.ChallengeOngoing = challengeId
    │
    ▼
Returns: Success
    │
    ▼
Frontend: Refreshes challenge list
    │
    ▼
GET /challenge/getValorantChallenges
    │
    ▼
Backend: Returns challenges with user participation status
    │
    ▼
Frontend: Updates UI (shows "Joined")
```

### **3. Valorant Match Sync Flow**

```
User Action: Connect Valorant Account
    │
    ▼
GET /auth/riot
    │
    ▼
Riot OAuth
    │
    ▼
GET /auth/riot/callback
    │
    ├─── Updates user.valorant_connect = true
    ├─── Saves valorant_puuid
    ├─── Calls startCronJobForUser(puuid, "Valorant")
    │
    ▼
Backend: Cron Job Starts
    │
    ├─── Every X minutes:
    │    ├─── GET Riot API: /match/v1/matches/list
    │    ├─── GET Riot API: /match/v1/matches/{matchId}
    │    ├─── Saves to valorant_match_history
    │    └─── Triggers updateValorantOverallPerformance()
    │
    ▼
MongoDB Change Stream Watcher
    │
    ├─── Detects new match in valorant_match_history
    ├─── Checks active challenges
    ├─── Updates participants_pivot points
    │
    ▼
Frontend: User views stats
    │
    ▼
GET /valorant-aistats/overview?userId={id}
    │
    ▼
Backend: Returns aggregated stats
    │
    ▼
Frontend: Displays charts & stats
```

### **4. AI Post-Match Analysis Flow**

```
User Action: View Match Analysis
    │
    ▼
Frontend: PostAnalysis.tsx
    │
    ▼
GET /valorant-post-analysis/:matchId?userId={id}
    │
    ▼
Backend: Checks valorant_post_analysis collection
    │
    ├─── If exists: Returns analysis
    ├─── If not: Returns { status: 'not_found' }
    │
    ▼
Frontend: If not found, triggers generation
    │
    ▼
POST /valorant-post-analysis/generate
    Body: { matchId, userId }
    │
    ▼
Backend: Sets status = 'pending'
    │
    ▼
Backend: Calls generatePostAnalysis()
    │
    ├─── Fetches match data from valorant_match_history
    ├─── Calls OpenAI API (gpt-5)
    ├─── Analyzes: ability usage, performance, recommendations
    ├─── Saves to valorant_post_analysis
    │
    ▼
Frontend: Polls for completion
    │
    ▼
GET /valorant-post-analysis/:matchId
    │
    ├─── Returns: { status: 'completed', content: {...} }
    │
    ▼
Frontend: Displays AI analysis
```

### **5. Marketplace Purchase Flow**

```
User Action: Buy Item
    │
    ▼
Frontend: MarketplaceIndex.tsx
    │
    ▼
POST /market/purchase
    Body: { userId, productId, coinCost }
    │
    ▼
Backend: market.js
    │
    ├─── Validates user has enough tokens
    ├─── Deducts tokens: user.tokens -= coinCost
    ├─── Increments: user.usedTokens += coinCost
    ├─── Creates purchasehistory document
    ├─── Sends email with product Key/PIN
    │
    ▼
Returns: Success
    │
    ▼
Frontend: Refreshes user data
    │
    ▼
GET /user/getuserdata?uid={userId}
    │
    ▼
Backend: Returns updated user (with new token balance)
    │
    ▼
Frontend: Updates UI
```

### **6. Premium Subscription Flow**

```
User Action: Subscribe to Premium
    │
    ▼
Frontend: PremiumIndex.tsx
    │
    ▼
PUT /payment/subscription?uid={userId}
    │
    ▼
Backend: payment.js
    │
    ├─── Creates Razorpay subscription
    ├─── Updates user.subscription_id
    ├─── Updates user.subscription_status
    │
    ▼
Returns: { subscription }
    │
    ▼
Frontend: Opens Razorpay Checkout
    │
    ▼
User: Completes Payment
    │
    ▼
Razorpay: Webhook/Callback
    │
    ▼
POST /payment/verify-payment
    Body: { razorpay_payment_id, signature }
    │
    ▼
Backend: payment.js
    │
    ├─── Verifies signature
    ├─── Updates user.premium = true
    ├─── Creates paymenthistory document
    │
    ▼
Returns: Success
    │
    ▼
Frontend: Updates UI (shows premium badge)
```

---

## 🗄️ DATABASE SCHEMA RELATIONSHIPS

```
MongoDB Collections
│
├─── users
│    ├─── _id (ObjectId) ──────┐
│    ├─── email                │
│    ├─── tokens               │
│    ├─── premium              │
│    ├─── valorant_puuid       │
│    ├─── teamId ──────────────┼───► teams._id
│    └─── ChallengeOngoing ────┼───► todaychallenges._id
│                               │
├─── todaychallenges           │
│    └─── _id ─────────────────┘
│
├─── runningcommunitychallenges
│    └─── _id ─────────────────┐
│                               │
├─── participants_pivot        │
│    ├─── userId ──────────────┼───► users._id
│    ├─── challengeId ──────────┼───► runningcommunitychallenges._id
│    └─── points                │
│                               │
├─── valorant_match_history    │
│    ├─── userId ───────────────┼───► users._id
│    ├─── matchId               │
│    └─── matchData             │
│                               │
├─── valorant_post_analysis     │
│    ├─── userId ───────────────┼───► users._id
│    ├─── matchId               │
│    └─── content (AI analysis)│
│                               │
├─── purchasehistory            │
│    ├─── userId ───────────────┼───► users._id
│    └─── productId ────────────┼───► marketplace._id
│                               │
├─── marketplace                │
│    └─── _id ─────────────────┘
│
├─── teams
│    └─── _id ─────────────────┐
│                               │
└─── tournamentpivot            │
     ├─── tournament ───────────┼───► tournaments._id
     └─── team ─────────────────┼───► teams._id
```

---

## 🔐 SESSION & AUTHENTICATION MANAGEMENT

```
Session Flow
│
├─── Session Creation
│    ├─── Express-Session Middleware
│    ├─── MongoDB Store (connect-mongo)
│    ├─── Cookie: connect.sid
│    ├─── Domain: .gemaverse.in (production)
│    └─── MaxAge: 14 days
│
├─── Authentication Check
│    ├─── Frontend: getCurrentUser()
│    │    └─── GET /auth/get-user
│    │         └─── Returns: { authenticated, userId }
│    │
│    └─── Frontend: checkAuthClientSide()
│         └─── GET /auth/check-session
│              └─── Returns: { authenticated, userId }
│
└─── Session Storage
     ├─── req.session.userId (set after OAuth)
     ├─── req.user (from Passport)
     └─── MongoDB: sessions collection
```

---

## ⚙️ CRON JOBS & BACKGROUND PROCESSES

```
Cron Jobs (node-cron)
│
├─── DAILY (Midnight IST)
│    ├─── /challenge/forupdatedailychallenge
│    │    ├─── Resets user ChallengeCompleted/Ongoing
│    │    ├─── Deletes old todaychallenges
│    │    └─── Creates new random challenges
│    │
│    └─── /challenge/forstopcommunitychallenge
│         ├─── Awards tokens to top 6 participants
│         ├─── Moves to challengehistories
│         └─── Deletes daily challenges
│
├─── WEEKLY (Sunday Midnight)
│    └─── Updates weekly community challenges
│
├─── MONTHLY (1st of Month)
│    └─── Updates monthly challenges
│
└─── PER-USER CRON JOBS (ToadScheduler)
     ├─── Valorant Match Sync
     │    ├─── Fetches new matches from Riot API
     │    ├─── Saves to valorant_match_history
     │    └─── Updates overall performance
     │
     ├─── Clash Royale Match Sync
     │    └─── Watches clash_royal_match_history
     │
     └─── Brawl Stars Match Sync
          └─── Watches brawl_stars_match_history
```

---

## 🌐 EXTERNAL API INTEGRATIONS

```
External APIs
│
├─── Riot Games API
│    ├─── Authentication: OAuth2
│    ├─── Account API: /riot/account/v1/accounts/me
│    ├─── Match API: /match/v1/matches/list
│    ├─── Match Details: /match/v1/matches/{matchId}
│    ├─── Content API: /content/v1/contents
│    └─── Used for: Valorant match data, account linking
│
├─── Google OAuth
│    └─── Used for: User authentication
│
├─── Razorpay API
│    ├─── Subscription creation
│    ├─── Payment verification
│    └─── Used for: Premium subscriptions
│
├─── OpenAI API
│    ├─── Model: gpt-5 (Responses API)
│    ├─── JSON Schema mode
│    └─── Used for: Post-match analysis
│
├─── Clash Royale API
│    └─── Used for: CR account data
│
├─── Clash of Clans API
│    └─── Used for: CoC account data
│
└─── Brawl Stars API
     └─── Used for: BS match data
```

---

## 📡 REQUEST/RESPONSE PATTERNS

### **Request Pattern**
```
Frontend Component
    │
    ├─── Uses: apiFetch('/endpoint')
    │    │
    │    └─── Adds: credentials: 'include'
    │         └─── Sends: Session cookie
    │
    └─── OR: Direct fetch()
         └─── Manual credentials handling
```

### **Response Pattern**
```
Backend Route
    │
    ├─── Success: res.status(200).json(data)
    │
    ├─── Error: res.status(500).json({ error: message })
    │
    └─── Auth Check:
         ├─── req.session.userId
         └─── OR: req.user (Passport)
```

---

## 🔄 STATE MANAGEMENT FLOW

```
Redux Store (Frontend)
│
├─── Auth Slice
│    ├─── State: { userId: string | null }
│    ├─── Actions:
│    │    ├─── setUserId(userId)
│    │    └─── clearUserId()
│    │
│    └─── Persisted to: localStorage
│
└─── Component Usage
     ├─── useSelector((state) => state.auth.userId)
     └─── useDispatch() → setUserId()
```

---

## 🎯 KEY DATA FLOW EXAMPLES

### **Example 1: User Views Dashboard**
```
1. User navigates to /dashboard
   │
2. Dashboard checks auth: checkAuthClientSide()
   │
3. GET /auth/check-session
   │
4. Backend: Returns { authenticated: true, userId: "..." }
   │
5. Frontend: setUserId(userId) → Redux
   │
6. Dashboard fetches data:
   ├─── GET /user/getuserdata?uid={userId}
   ├─── GET /challenge/getValorantChallenges
   └─── GET /challenge/getvalorantcommunitychallenges
   │
7. Backend: Queries MongoDB, returns data
   │
8. Frontend: Updates component state, renders UI
```

### **Example 2: User Joins Challenge**
```
1. User clicks "Join Challenge"
   │
2. Frontend: PUT /challenge/participate
   Body: { challengeId, userId }
   │
3. Backend:
   ├─── Creates participants_pivot document
   ├─── Updates user.ChallengeOngoing = challengeId
   └─── Returns success
   │
4. Frontend: Refreshes challenge list
   │
5. GET /challenge/getValorantChallenges
   │
6. Backend: Returns challenges with updated status
   │
7. Frontend: Shows "Joined" badge
```

### **Example 3: Valorant Match Detected**
```
1. Cron job runs (every X minutes)
   │
2. GET Riot API: /match/v1/matches/list?puuid={puuid}
   │
3. For each new match:
   ├─── GET Riot API: /match/v1/matches/{matchId}
   ├─── Saves to valorant_match_history
   └─── MongoDB Change Stream triggers
   │
4. Change Stream detects new match
   │
5. Checks active challenges for user
   │
6. Updates participants_pivot.points
   │
7. Calls updateValorantOverallPerformance()
   │
8. Frontend: User sees updated stats on next refresh
```

---

## 📝 SUMMARY

**Frontend → Backend:**
- All requests use `credentials: 'include'` for session cookies
- Centralized API layer (`apiFetch`) handles errors
- Redux stores userId for quick access
- Components fetch data on mount/route change

**Backend → Frontend:**
- Returns JSON responses
- Uses MongoDB for data persistence
- Session stored in MongoDB (not just memory)
- Cron jobs update data in background

**Data Management:**
- User state: Redux + localStorage (persisted)
- Server state: MongoDB
- Session state: MongoDB sessions collection
- Real-time updates: Polling (challenges) + Change Streams (matches)

**Key Patterns:**
- Authentication: OAuth → Session → Redux
- Challenges: Fetch → Participate → Update → Refresh
- Match Sync: Cron → Riot API → MongoDB → Change Stream → Update Points
- AI Analysis: Trigger → OpenAI → Save → Poll → Display

