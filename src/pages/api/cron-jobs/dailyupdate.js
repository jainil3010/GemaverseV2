const { connectToDatabase } = require('../../../utils/mongodb');
var CronJob = require('cron').CronJob;

const Type = ["Easy", "Medium", "Hard"];
const Game = ["Valorant", "Brawl Stars", "Clash of Clan", "Clash Royal"];

export default async (req, res) => {

    const dailyjob = new CronJob(
        '0 0 0 * * *',
        // '*/30 * * * * *', //Testing
        async () => {
            try {
                const { db } = await connectToDatabase();
                await db.collection("todaychallenges").deleteMany({});
                const promises = Type.map(async (e) => {
                    const cursor = await db
                        .collection("valorantchallenges")
                        .aggregate([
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
                        ])

                    let challenges = await cursor.next();
                    while (challenges) {
                        await db.collection("todaychallenges").insertOne(challenges);
                        challenges = await cursor.next();
                    }
                });
                await Promise.all(promises);
                await db.collection('users').updateMany(
                    {},
                    {
                        $set: {
                            ChallengeCompleted: null,
                            ChallengeOngoing: null,
                        },
                    }
                );

                await db.collection("runningcommunitychallenges").deleteMany({ Duration: 'Daily' });

                const community_promises = Game.map(async (i) => {
                    const data = await db
                        .collection("communitychallenges")
                        .aggregate([
                            {
                                $match: {
                                    Game: i,
                                    Duration: "Daily"
                                },
                            },
                            {
                                $sample: {
                                    size: 1,
                                },
                            },
                        ])
                    let challenges = await data.next();
                    while (challenges) {
                        const newData = { ...challenges, ending_date: dailyjob.nextDates(1)[0]?.ts, participants: [] }
                        await db.collection("runningcommunitychallenges").insertOne(newData);
                        challenges = await data.next();
                    }
                });
                await Promise.all(community_promises);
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
