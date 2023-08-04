const { connectToDatabase } = require("../../../utils/mongodb");
let CronJob = require("cron").CronJob;

const Type = ["Easy", "Medium", "Hard"];
const Game = ["Valorant", "Brawl Stars", "Clash Royal"];

const handleRequest = async (req, res) => {
  const dailyjob = new CronJob(
    "0 0 0 * * *",
    // "*/30 * * * * *", //Testing
    async () => {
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

        await db.collection("users").updateMany(
          {},
          {
            $set: {
              ChallengeCompleted: null,
              ChallengeOngoing: null,
            },
          }
        );
        await db
          .collection("runningcommunitychallenges")
          .deleteMany({ Duration: "Daily" });
        for (const game of Game) {
          let CommunityParticipants = [];
          CommunityParticipants = await db
            .collection("participants_pivot")
            .aggregate([
              {
                $match: {
                  duration: "Daily",
                  game: game,
                },
              },
              {
                $sort: {
                  points: -1,
                },
              },
            ])
            .toArray();
          console.log(CommunityParticipants);
          //check the logic
          if (CommunityParticipants.length !== 0) {
            const top6Participants = CommunityParticipants.slice(0, 6);
            const tokensArray = [500, 300, 100, 50, 30, 20];
            const promises = top6Participants.map(
              (participants_pivot, index) => {
                // Add tokens to each participant
                participants_pivot.tokensAwarded = tokensArray[index];

                return db.collection("users").updateOne(
                  { _id: new ObjectId(participants_pivot.userId) }, // filter
                  { $inc: { tokens: tokensArray[index] } } // update
                );
              }
            );
            await Promise.all(promises);
            const challengeHistoryDocuments = CommunityParticipants.map(
              (participant) => {
                return {
                  ...participant,
                  _id: new ObjectId(),
                };
              }
            );
            await db
              .collection("challengehistories")
              .insertMany(challengeHistoryDocuments);
          }
        }
        await db
          .collection("participants_pivot")
          .deleteMany({ duration: "Daily" });
        const currentDate = new Date();
        const community_promises = Game.map(async (i) => {
          const data = await db.collection("communitychallenges").aggregate([
            {
              $match: {
                Game: i,
                Duration: "Daily",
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
            const newData = {
              ...challenges,
              ending_date: dailyjob.nextDates(1)[0]?.ts,
              starting_date: currentDate.getTime(),
            };
            await db
              .collection("runningcommunitychallenges")
              .insertOne(newData);
            challenges = await data.next();
          }
        });
        await Promise.all(community_promises);
      } catch (err) {
        return;
      }
    },
    null,
    false,
    "Asia/Kolkata"
  );

  dailyjob.start();
  return res.status(200).json({ message: dailyjob.nextDates(1)[0]?.ts });
};

export default handleRequest;
