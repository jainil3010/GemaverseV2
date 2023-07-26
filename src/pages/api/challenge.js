/* eslint-disable import/no-anonymous-default-export */
import { ObjectId } from "mongodb";
import { connectToDatabase } from "../../utils/mongodb";
let CronJob = require("cron").CronJob;

const Type = ["Easy", "Medium", "Hard"];
const Game = ["Valorant", "Brawl Stars", "Clash of Clan", "Clash Royal"];
const Duration = ["Daily", "Week", "Month"];

export default async (req, res) => {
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

const handleGetRequests = async (req, res) => {
  const { query } = req;

  const actionHandlers = {
    forupdatedailychallenge: handleForUpdateDailyChallenge,
    forupdatecommunitychallenge: handleForUpdateCommunityChallenge,
    getValorantChallenges: handleGetValorantChallenges,
    completetoday: handleCheckCompleteTodayChallenge,
    getvalorantcommunitychallenges: handleGetValorantCommunityChallenge,
    getchallengedata: handleGetChallengeData,
    getparticipatedata: handleParticipateData,
  };

  const handler = actionHandlers[query.action];

  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handlePutRequests = async (req, res) => {
  const { body } = req;

  const actionHandlers = {
    challengedeactivate: handleChallengeDeactivate,
    challengeactivatev2: handleChallengeActivateV2,
    updatelevelandxp: handleUpdateLevelAndXP,
  };

  const action = body.action;
  const handler = actionHandlers[action];

  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handleGetChallengeData = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { id } = req.query;
    const ChallengeData = await db
      .collection("runningcommunitychallenges")
      .findOne({ _id: new ObjectId(id) });
    return res.status(200).json(ChallengeData);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleForUpdateDailyChallenge = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    await db.collection("todaychallenges").deleteMany({});

    const promises = Type.map(async (e) => {
      const cursor = await db.collection("valorantchallenges").aggregate([
        {
          $match: {
            difficulty: e,
          },
        },
        {
          $sample: {
            size: 1,
          },
        },
      ]);

      let challenges = await cursor.next();
      while (challenges) {
        await db.collection("todaychallenges").insertOne(challenges);
        challenges = await cursor.next();
      }
    });
    await Promise.all(promises);
    return res.status(200).json({ message: "Done" });
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleParticipateData = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { challengeId } = req.query;
    const { userId } = req.query;
    const data = await db
      .collection("participants_pivot")
      .aggregate([
        {
          $match: {
            challengeId: new ObjectId(challengeId),
          },
        },
        {
          $sort: {
            points: -1,
          },
        },
      ])
      .toArray();

    const userData = data.findIndex((ele) => ele.userId.toString() === userId);
    const Data = {
      allplayerdata: data,
      userdata: data[userData],
      userrank: userData + 1,
    };
    return res.status(200).json(Data);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleForUpdateCommunityChallenge = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    await db.collection("runningcommunitychallenges").deleteMany({});
    for (const duration of Duration) {
      const promises = Game.map(async (i) => {
        const data = await db.collection("communitychallenges").aggregate([
          {
            $match: {
              Game: i,
              Duration: duration,
            },
          },
          {
            $sample: {
              size: 1,
            },
          },
        ]);

        let challenges = await data.next();

        while (challenges) {
          let endingDate;
          const currentDate = new Date();
          const currentUTCOffset = currentDate.getTimezoneOffset();
          const currentIndianTime = new Date(
            currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
          );
          if (duration === "Daily") {
            currentIndianTime.setUTCHours(18); // 18 corresponds to 12:00 midnight in UTC (12 + 5:30)
            currentIndianTime.setUTCMinutes(30);
            currentIndianTime.setUTCSeconds(0);
            currentIndianTime.setUTCMilliseconds(0);
            endingDate = currentIndianTime.getTime();
          } else if (duration === "Week") {
            const remainingDays = 7 - (currentIndianTime.getUTCDay() + 1);
            currentIndianTime.setUTCDate(
              currentIndianTime.getUTCDate() + remainingDays
            );
            currentIndianTime.setUTCHours(18); // 18 corresponds to 12:00 midnight in UTC (12 + 5:30)
            currentIndianTime.setUTCMinutes(30);
            currentIndianTime.setUTCSeconds(0);
            currentIndianTime.setUTCMilliseconds(0);
            endingDate = currentIndianTime.getTime();
          } else if (duration === "Month") {
            currentIndianTime.setUTCMonth(currentIndianTime.getUTCMonth() + 1);
            currentIndianTime.setUTCDate(0);
            currentIndianTime.setUTCHours(18);
            currentIndianTime.setUTCMinutes(30);
            currentIndianTime.setUTCSeconds(0);
            currentIndianTime.setUTCMilliseconds(0);
            endingDate = currentIndianTime.getTime() - 1;
          }

          const newData = {
            ...challenges,
            ending_date: endingDate,
            starting_date: currentDate.getTime(),
          };

          await db.collection("runningcommunitychallenges").insertOne(newData);
          challenges = await data.next();
        }
      });
      await Promise.all(promises);
    }
    return res.status(200).json({ message: "Done" });
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleGetValorantChallenges = async (req, res) => {
  try {
    const { db } = await connectToDatabase();

    let allChallenges = await db
      .collection("todaychallenges")
      .aggregate([
        {
          $sort: {
            XP: 1,
          },
        },
      ])
      .toArray();

    const job = new CronJob("0 0 0 * * *", () => {});
    allChallenges.push({ newDate: job.nextDates(1)[0]?.ts });
    return res.status(200).json(allChallenges);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleGetValorantCommunityChallenge = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const communityChallenges = await db
      .collection("runningcommunitychallenges")
      .aggregate([
        {
          $sort: {
            Total_prize_pool: 1,
          },
        },
      ])
      .toArray();
    return res.status(200).json(communityChallenges);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleChallengeDeactivate = async (req, res) => {
  try {
    const { body } = req;
    const { id, ...updateData } = body;

    const { db } = await connectToDatabase();

    const updatedUser = await db
      .collection("users")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateData },
        { returnOriginal: false }
      );

    return res.status(200).json(updatedUser.value);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleChallengeActivateV2 = async (req, res) => {
  try {
    const { body } = req;
    const { id, ...updateData } = body;

    const { db } = await connectToDatabase();

    const updatedUser = await db
      .collection("users")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateData },
        { returnOriginal: false }
      )
      .populate("Challenge");

    return res.status(200).json(updatedUser.value);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleUpdateLevelAndXP = async (req, res) => {
  try {
    const { body } = req;
    const { id, ...updateData } = body;

    const { db } = await connectToDatabase();

    let updatedUser = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) });

    const xp =
      (updatedUser?.XP || 0) + parseInt(updatedUser.Challenge[0].XP, 10);

    const GGCoin =
      (updatedUser?.GGCoin || 0) + parseInt(updatedUser.Challenge[0].Coin, 10);

    const challengeHistoryData = {
      UserId: id,
      ChallengeId: updatedUser.ChallengeActivate,
    };

    await db.collection("challengehistory").insertOne(challengeHistoryData);

    if (xp >= 500) {
      const diff = xp - 500;
      const level = (updatedUser?.Level || 1) + 1;

      updatedUser = await db.collection("users").findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $set: {
            XP: diff,
            Level: level,
            GGCoin: GGCoin,
            ChallengeActivate: null,
            ChallengeOngoing: false,
          },
        },
        { returnOriginal: false }
      );
    } else {
      updatedUser = await db.collection("users").findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $set: {
            XP: xp,
            GGCoin: GGCoin,
            ChallengeActivate: null,
            ChallengeOngoing: false,
          },
        },
        { returnOriginal: false }
      );
    }

    return res.status(200).json(updatedUser.value);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleCheckCompleteTodayChallenge = async (req, res) => {
  try {
    const { query } = req;

    const dateStart = new Date();

    dateStart.setUTCFullYear(parseInt(new Date().getFullYear(), 10));
    dateStart.setUTCMonth(parseInt(new Date().getMonth(), 10));
    dateStart.setUTCDate(parseInt(new Date().getDate(), 10));
    dateStart.setUTCHours(0, 0, 0);

    const dateMax = new Date();

    dateMax.setUTCFullYear(parseInt(new Date().getFullYear(), 10));
    dateMax.setUTCMonth(parseInt(new Date().getMonth(), 10));
    dateMax.setUTCDate(parseInt(new Date().getDate(), 10));
    dateMax.setUTCHours(23, 59, 59);

    const { db } = await connectToDatabase();

    const checkChallenge = await db
      .collection("challengehistory")
      .aggregate([
        {
          $match: {
            UserId: new ObjectId(query.UserId),
            createdAt: { $gte: dateStart, $lte: dateMax },
          },
        },
      ])
      .toArray();

    return res.status(200).json(checkChallenge);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};
