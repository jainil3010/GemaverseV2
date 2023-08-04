import { connectToDatabase } from "../../utils/mongodb";
const { ObjectId } = require("mongodb");
import { ToadScheduler, SimpleIntervalJob, Task } from "toad-scheduler";
import axios from "axios";

const scheduler = new ToadScheduler();

const ValorantConfig = {
  headers: {
    Authorization: `${process.env.X_RIOT_Token}`,
  },
};

const config = {
  headers: {
    Authorization: `Bearer ${process.env.CLASH_ROYAL_API_KEY}`,
  },
};

const COCconfig = {
  headers: {
    Authorization: `Bearer ${process.env.CLASH_OF_CLAN_API_KEY}`,
  },
};

const BSconfig = {
  headers: {
    Authorization: `Bearer ${process.env.BRAWL_STARS_API_KEY}`,
  },
};

const COCAPI = process.env.COCAPI;
const CRAPI = process.env.CRAPI;
const BSAPI = process.env.BSAPI;

const handleRequests = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      return handleGetRequests(req, res);
    case "PUT":
      return handlePutRequests(req, res);
    default:
      return res.status(405).json({ message: "Method Not Allowed" });
  }
};

export default handleRequests;

const handleGetRequests = async (req, res) => {
  const { query } = req;

  const actionHandlers = {
    getuserdata: handleGetUserData,
    getstopuservalorantcronjob: handleUserStopRequest,
    getcocdata: handleCOCData,
    getcrdata: handleCRData,
    getbsdata: handleBSData,
    getuserstats: handleUserStatsData,
    getuserlastfivedata: handleUserLastFiveData,
    getuserlastfivekilldata: handleUserLastFiveKillData,
    getparticipatedata: handleParticipateData,
    getchallengehistory: handleChallengeHistory,
  };

  const handler = actionHandlers[query.action];

  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handlePutRequests = async (req, res) => {
  const { query } = req;
  const actionHandlers = {
    putuserdata: handlePutUserData,
    activatechallenge: handleActivateChallenge,
    activatecommunitychallenge: handleActivateCommunityChallenge,
    updateuser: handleUpdateUser,
  };
  const handler = actionHandlers[query.action];
  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handleGetUserData = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { email } = req.query;
    const UserData = await db.collection("users").findOne({ email });
    return res.status(200).json(UserData);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handlePutUserData = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const Game = req.query.game;
    if (Game === "Valorant") {
      const valorantUserData = req.body;
      await db.collection("users").updateOne(
        {
          email: req.query.email,
        },
        {
          $set: {
            valorant_connect: true,
            valorant_puuid: valorantUserData.puuid,
            valorant_region: valorantUserData.region,
            valorant_account_level: valorantUserData.account_level,
            valorant_name: valorantUserData.name,
            valorant_tag: valorantUserData.tag,
            valorant_card: valorantUserData.card,
          },
        },
        { upsert: true }
      );
      startCronJobForUser(valorantUserData.puuid, Game);
    } else if (Game === "Brawl Stars") {
      const BrawlStars = req.body;
      await db.collection("users").updateOne(
        {
          email: req.query.email,
        },
        {
          $set: {
            brawl_stars_connect: true,
            brawl_stars_name: BrawlStars.name,
            brawl_stars_tag: BrawlStars.tag,
          },
        },
        { upsert: true }
      );
      startCronJobForUser(BrawlStars.tag, Game);
    } else if (Game === "Clash of Clan") {
      const ClashOfClan = req.body;
      await db.collection("users").updateOne(
        {
          email: req.query.email,
        },
        {
          $set: {
            clash_of_clan_connect: true,
            clash_of_clan_name: ClashOfClan.name,
            clash_of_clan_tag: ClashOfClan.tag,
          },
        },
        { upsert: true }
      );
      startCronJobForUser(ClashOfClan.tag, Game);
    } else if (Game === "Clash Royal") {
      const ClashRoyal = req.body;
      await db.collection("users").updateOne(
        {
          email: req.query.email,
        },
        {
          $set: {
            clash_of_royal_connect: true,
            clash_of_royal_name: ClashRoyal.name,
            clash_of_royal_tag: ClashRoyal.tag,
          },
        },
        { upsert: true }
      );
      startCronJobForUser(ClashRoyal.tag, Game);
    }

    return res.status(200).json("Done");
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleActivateChallenge = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { email } = req.query;
    const filter = { email: req.query.email };
    const challengeId = req.body;
    const update = { $set: { ChallengeOngoing: new ObjectId(challengeId) } };
    const options = { returnOriginal: false };
    const updatedUser = await db
      .collection("users")
      .findOneAndUpdate(filter, update, options);
    if (updatedUser.value) {
      const user = await db.collection("users").findOne({ email });
      return res.status(200).json(user);
    } else {
      return res.status(500).json({ message: "No changes made" });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message || "There was an error" });
  }
};

const handleActivateCommunityChallenge = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { challengeId } = req.query;
    const { game } = req.query;
    const { duration } = req.query;
    const { userId } = req.query;
    const { userName } = req.query;
    const currentDate = new Date();
    const currentUTCOffset = currentDate.getTimezoneOffset();
    const currentIndianTime = new Date(
      currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
    );
    await db.collection("participants_pivot").updateOne(
      {
        userId: new ObjectId(userId),
        challengeId: new ObjectId(challengeId),
      },
      {
        $set: {
          userId: new ObjectId(userId),
          userName: userName,
          challengeId: new ObjectId(challengeId),
          duration: duration,
          game: game,
          points: 0,
          createdAt: currentIndianTime.getTime(),
        },
      },
      { upsert: true }
    );
    return res.status(200).json("Joined");
  } catch (err) {
    return res.status(500).json({ error: err.message || "There was an error" });
  }
};

const handleUserStopRequest = async (req, res) => {
  // Stop cron job for the user
  const { puuid } = req.query;
  stopCronJobForUser(puuid);
  return res.status(200).json("Done");
};

const handleCOCData = async (req, res) => {
  try {
    const { mid } = req.query;
    const response = await fetch(
      `https://${COCAPI}/v1/players/${encodeURIComponent(mid)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CLASH_OF_CLAN_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Error fetching data: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error handling Clash of Clans data:", error);
    return res
      .status(500)
      .json({ error: "An error occurred while fetching data." });
  }
};

const handleCRData = async (req, res) => {
  try {
    const { mid } = req.query;
    const response = await fetch(
      `https://${CRAPI}/v1/players/${encodeURIComponent(mid)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CLASH_ROYAL_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Error fetching data: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error handling Clash Royal data:", error);
    return res
      .status(500)
      .json({ error: "An error occurred while fetching data." });
  }
};

const handleBSData = async (req, res) => {
  try {
    const { mid } = req.query;
    const response = await fetch(
      `https://${BSAPI}/v1/players/${encodeURIComponent(mid)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.BRAWL_STARS_API_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(
        `Error fetching data: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error handling Brawl Star data:", error);
    return res
      .status(500)
      .json({ error: "An error occurred while fetching data." });
  }
};

const handleUserStatsData = async (req, res) => {
  const { db } = await connectToDatabase();
  const { email } = req.query;

  const UserData = await db.collection("users").findOne({ email });

  const UserValorantData = await db
    .collection("valorant_match_history")
    .aggregate([
      {
        $match: {
          userId: new ObjectId(UserData._id),
        },
      },
      {
        $sort: {
          "matchData.metadata.game_start": -1,
        },
      },
      {
        $limit: 5,
      },
    ])
    .toArray();
  let kills = 0;
  let deaths = 0;
  let assists = 0;
  let kdRatio = 0;
  let headshot = 0;
  let matches = 0;
  let win = 0;
  let acs = 0;
  let loss = 0;
  if (UserValorantData.length <= 0) {
    return res.status(200).json({
      kills: 0,
      deaths: 0,
      assists: 0,
      kdRatio: 0,
      headshot: 0,
      matches: 0,
      win: win,
      acs: 0,
      loss: 0,
    });
  } else {
    UserValorantData.map((document) => {
      let userValorantData = document.matchData.players.all_players.find(
        (player) => player.puuid === UserData.valorant_puuid
      );
      const userteam = userValorantData.team.toLowerCase();
      if (document.matchData.teams[userteam].has_won) {
        win += 1;
      }
      matches += 1;
      kills += userValorantData.stats.kills;
      deaths += userValorantData.stats.deaths;
      assists += userValorantData.stats.assists;
      kdRatio += kills / deaths;
      headshot += userValorantData.stats.headshots;
      acs += userValorantData.stats.score;
    });

    return res.status(200).json({
      kills: kills,
      deaths: deaths,
      assists: assists,
      kdRatio: kdRatio / matches,
      headshot: headshot,
      matches: matches,
      win: win,
      acs: acs / matches,
      loss: matches - win,
    });
  }
};

const handleUserLastFiveData = async (req, res) => {
  const { db } = await connectToDatabase();
  const { email } = req.query;

  const UserData = await db.collection("users").findOne({ email });

  const UserValorantData = await db
    .collection("valorant_match_history")
    .aggregate([
      {
        $match: {
          userId: new ObjectId(UserData._id),
        },
      },
      {
        $sort: {
          "matchData.metadata.game_start": -1,
        },
      },
      {
        $limit: 5,
      },
    ])
    .toArray();

  return res.status(200).json(UserValorantData);
};

const handleUserLastFiveKillData = async (req, res) => {
  const { db } = await connectToDatabase();
  const { email } = req.query;

  const UserData = await db.collection("users").findOne({ email });

  const UserValorantData = await db
    .collection("valorant_match_history")
    .aggregate([
      {
        $match: {
          userId: new ObjectId(UserData._id),
        },
      },
      {
        $sort: {
          "matchData.metadata.game_start": -1,
        },
      },
      {
        $limit: 5,
      },
    ])
    .toArray();

  const LastFiveMatchKill = UserValorantData.map((document) => {
    let userValorantData = document.matchData.players.all_players.find(
      (player) => player.puuid === UserData.valorant_puuid
    );

    const kills = userValorantData.stats.kills;
    return kills;
  });
  return res.status(200).json(LastFiveMatchKill);
};

const handleParticipateData = async (req, res) => {
  const { db } = await connectToDatabase();
  const { userId } = req.query;
  try {
    const UserParticipateData = await db
      .collection("participants_pivot")
      .aggregate([
        {
          $match: {
            userId: new ObjectId(userId),
          },
        },
      ])
      .toArray();
    return res.status(200).json(UserParticipateData);
  } catch (error) {
    throw error;
  }
};

const handleChallengeHistory = async (req, res) => {
  const { db } = await connectToDatabase();
  const { email } = req.query;

  const UserData = await db.collection("users").findOne({ email });

  try {
    const UserChallengeHistory = await db
      .collection("challengehistories")
      .aggregate([
        {
          $match: {
            userId: new ObjectId(UserData._id),
          },
        },
      ])
      .toArray();
    return res.status(200).json(UserChallengeHistory);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const handleUpdateUser = async (req, res) => {
  const { db } = await connectToDatabase();

  const filter = { email: req.query.email };
  const update = { $set: { name: req.query.name, phone: req.query.phone } };
  const options = { returnOriginal: true };
  try {
    const UserUpdated = await db
      .collection("users")
      .findOneAndUpdate(filter, update, options);
    return res.status(200).json(UserUpdated);
  } catch (error) {
    return res.status(500).json(error);
  }
};

async function startCronJobForUser(gameId, Game) {
  const { db } = await connectToDatabase();

  const gameHandlers = {
    Valorant: startValorantCronJob,
    "Clash Royal": startClashRoyalCronJob,
    "Clash of Clan": startClashOfClanCronJob,
    "Brawl Stars": startBrawlStarsCronJob,
  };

  const startJob = gameHandlers[Game];
  if (!startJob) {
    throw new Error(`Unsupported game: ${Game}`);
  }

  try {
    await startJob(db, gameId);
  } catch (error) {
    console.error(
      `Error saving cron job for user ${gameId} to MongoDB:`,
      error
    );
  }
}

async function stopCronJobForUser(valorant_puuid) {
  try {
    const { db } = await connectToDatabase();
    const cronJobData = await db
      .collection("valorant_cron_jobs")
      .findOne({ cronjobid: valorant_puuid });

    if (cronJobData) {
      scheduler.stopById(cronJobData.cronjobid);
      scheduler.removeById(cronJobData.cronjobid);
      await db
        .collection("valorant_cron_jobs")
        .deleteOne({ cronjobid: valorant_puuid });
      await db.collection("users").updateOne(
        {
          valorant_puuid: valorant_puuid,
        },
        {
          $set: {
            valorant_connect: false,
          },
        },
        { upsert: true }
      );
    }
  } catch (error) {
    console.error(`Error stopping cron job for user ${valorant_puuid}:`, error);
  }
}

async function startValorantCronJob(db, gameId) {
  const user = await db.collection("users").findOne({ valorant_puuid: gameId });
  const startvalorantcronjob = new Task("Valorant User Data fetch Task", () => {
    const apiUrl = `https://api.henrikdev.xyz/valorant/v3/by-puuid/matches/ap/${encodeURIComponent(
      gameId
    )}?size=1`;
    axios
      .get(apiUrl, ValorantConfig)
      .then((response) => {
        const matchData = response.data.data[0];
        if (matchData?.metadata?.matchid) {
          const matchId = matchData.metadata.matchid;
          const currentDate = new Date();
          const currentUTCOffset = currentDate.getTimezoneOffset();
          const currentIndianTime = new Date(
            currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
          );
          db.collection("valorant_match_history")
            .findOne({ matchId })
            .then((existingMatch) => {
              if (!existingMatch) {
                const bulkInsert = db
                  .collection("valorant_match_history")
                  .initializeUnorderedBulkOp();
                bulkInsert.insert({
                  userId: user._id,
                  matchId: matchData.metadata.matchid,
                  createdAt: currentIndianTime.getTime(),
                  matchData: matchData,
                });
                bulkInsert.execute().catch((error) => {
                  console.error("Error executing bulk insert:", error);
                });
              }
            })
            .catch((error) => {
              console.error("Error finding match:", error);
            });
        }
      })
      .catch((error) => {
        console.error("Error getting match data:", error);
      });
  });

  try {
    const job = new SimpleIntervalJob(
      {
        minutes: 2,
        runImmediately: true,
      },
      startvalorantcronjob,
      {
        id: gameId,
        preventOverrun: true,
      }
    );

    scheduler.addSimpleIntervalJob(job);

    const { db } = await connectToDatabase();
    await db.collection("valorant_cron_jobs").updateOne(
      {
        userId: user._id,
      },
      {
        $set: {
          cronjobid: gameId,
          userId: user._id,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    console.error(
      `Error saving cron job for user ${gameId} to MongoDB:`,
      error
    );
  }
}

async function startClashRoyalCronJob(db, gameId) {
  const user = await db
    .collection("users")
    .findOne({ clash_of_royal_tag: gameId });
  const startCRcronjob = new Task("Clash Royal User Data fetch Task", () => {
    (async () => {
      try {
        const apiUrl = `https://${CRAPI}/v1/players/${encodeURIComponent(
          gameId
        )}/battlelog`;
        const response = await axios.get(apiUrl, config);
        const matchData = response.data[0];
        const currentDate = new Date();
        const currentUTCOffset = currentDate.getTimezoneOffset();
        const currentIndianTime = new Date(
          currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
        );

        if (matchData?.battleTime) {
          const battleTime = matchData.battleTime;
          const existingMatch = await db
            .collection("clash_royal_match_history")
            .findOne({ battleTime });

          if (!existingMatch) {
            const bulkInsert = db
              .collection("clash_royal_match_history")
              .initializeUnorderedBulkOp();
            bulkInsert.insert({
              userId: user._id,
              battleTime: matchData.battleTime,
              createdAt: currentIndianTime.getTime(),
              matchData: matchData,
            });
            await bulkInsert.execute();
          }
        }
      } catch (error) {
        console.error("Error occurred:", error);
      }
    })();
  });
  try {
    const job = new SimpleIntervalJob(
      {
        minutes: 2,
        runImmediately: true,
      },
      startCRcronjob,
      {
        id: gameId,
        preventOverrun: true,
      }
    );

    scheduler.addSimpleIntervalJob(job);

    const { db } = await connectToDatabase();
    await db.collection("clash_royal_cron_jobs").updateOne(
      {
        userId: user._id,
      },
      {
        $set: {
          cronjobid: gameId,
          userId: user._id,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    console.error(
      `Error saving cron job for user ${gameId} to MongoDB:`,
      error
    );
  }
}

async function startClashOfClanCronJob(db, gameId) {
  const user = await db
    .collection("users")
    .findOne({ clash_of_clan_tag: gameId });
  const userId = user._id;
  const startCOCcronjob = new Task("Clash Of Clan User Data fetch Task", () => {
    (async () => {
      try {
        const apiUrl = `https://${COCAPI}/v1/players/${encodeURIComponent(
          gameId
        )}`;
        const response = await axios.get(apiUrl, COCconfig);
        const matchData = response.data;
        const currentDate = new Date();
        const currentUTCOffset = currentDate.getTimezoneOffset();
        const currentIndianTime = new Date(
          currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
        );

        if (matchData?.trophies) {
          const trophies = matchData.trophies;
          const existingMatch = await db
            .collection("clash_of_clan_match_history")
            .findOne({ trophies, userId });

          if (!existingMatch) {
            const bulkInsert = db
              .collection("clash_of_clan_match_history")
              .initializeUnorderedBulkOp();
            bulkInsert.insert({
              userId: user._id,
              trophies: matchData.trophies,
              createdAt: currentIndianTime.getTime(),
              matchData: matchData,
            });
            await bulkInsert.execute();
          }
        }
      } catch (error) {
        console.error("Error occurred:", error);
      }
    })();
  });

  try {
    const job = new SimpleIntervalJob(
      {
        minutes: 2,
        runImmediately: true,
      },
      startCOCcronjob,
      {
        id: gameId,
        preventOverrun: true,
      }
    );

    scheduler.addSimpleIntervalJob(job);

    const { db } = await connectToDatabase();
    await db.collection("clash_of_clan_cron_jobs").updateOne(
      {
        userId: user._id,
      },
      {
        $set: {
          cronjobid: gameId,
          userId: user._id,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    console.error(
      `Error saving cron job for user ${gameId} to MongoDB:`,
      error
    );
  }
}

async function startBrawlStarsCronJob(db, gameId) {
  const user = await db
    .collection("users")
    .findOne({ brawl_stars_tag: gameId });
  const startBScronjob = new Task("Brawl Stars User Data fetch Task", () => {
    (async () => {
      try {
        const apiUrl = `https://${BSAPI}/v1/players/${encodeURIComponent(
          gameId
        )}/battlelog`;
        const response = await axios.get(apiUrl, BSconfig);
        const matchData = response.data.items?.[0];
        const battleTime = matchData?.battleTime;
        const currentDate = new Date();
        const currentUTCOffset = currentDate.getTimezoneOffset();
        const currentIndianTime = new Date(
          currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
        );
        const existingMatch = await db
          .collection("brawl_stars_match_history")
          .findOne({ battleTime });
        if (!existingMatch) {
          const bulkInsert = db
            .collection("brawl_stars_match_history")
            .initializeUnorderedBulkOp();
          bulkInsert.insert({
            userId: user._id,
            battleTime: matchData?.battleTime,
            createdAt: currentIndianTime.getTime(),
            matchData: matchData,
          });
          await bulkInsert.execute();
        }
      } catch (error) {
        console.error("Error occurred:", error);
      }
    })();
  });

  try {
    const job = new SimpleIntervalJob(
      {
        minutes: 2,
        runImmediately: true,
      },
      startBScronjob,
      {
        id: gameId,
        preventOverrun: true,
      }
    );

    scheduler.addSimpleIntervalJob(job);

    const { db } = await connectToDatabase();
    await db.collection("brawl_stars_cron_jobs").updateOne(
      {
        userId: user._id,
      },
      {
        $set: {
          cronjobid: gameId,
          userId: user._id,
        },
      },
      { upsert: true }
    );
  } catch (error) {
    console.error(
      `Error saving cron job for user ${gameId} to MongoDB:`,
      error
    );
  }
}
