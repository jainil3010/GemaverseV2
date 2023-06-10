import { ObjectId } from "mongodb";
const { connectToDatabase } = require('../../../utils/mongodb');
var CronJob = require('cron').CronJob;

const Type = ["Easy", "Medium", "Hard"];
const Game = ["Valorant", "Brawl Stars", "Clash of Clan", "Clash Royal"];

export default async (req, res) => {

    const dailyjob = new CronJob(
        '0 0 0 1 * *',
        async () => {
            try {
                const { db } = await connectToDatabase();
                await db.collection("runningcommunitychallenges").deleteMany({ Duration: 'Week' });

                const community_promises = Game.map(async (i) => {
                    const data = await db
                        .collection("communitychallenges")
                        .aggregate([
                            {
                                $match: {
                                    Game: i,
                                    Duration: "Month"
                                },
                            },
                            {
                                $sample: {
                                    size: 1,
                                },
                            },
                        ])
                        .toArray();
                    console.log(data)
                    if (data.length > 0) {
                        const newChallenge = { ...data[0], _id: new ObjectId().toString() };
                        await db.collection("runningcommunitychallenges").insertOne(newChallenge);
                    }
                });
                await Promise.all(community_promises);

                // await db.collection('users').updateMany(
                //     {},
                //     {
                //         $set: {
                //             ChallengeActivate: null,
                //             ChallengeOngoing: false,
                //         },
                //     }
                // );
            } catch (err) {
                console.log(err);
            }
        },
        null,
        false,
        'Asia/Kolkata'
    );

    dailyjob.start();
    return res.status(200).json({ message: dailyjob.nextDates(1)[0]?.ts });
};
