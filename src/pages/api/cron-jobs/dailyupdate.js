import { ObjectId } from "mongodb";
const { connectToDatabase } = require('../../../utils/mongodb');
var CronJob = require('cron').CronJob;

const Type = ["Easy", "Medium", "Hard"];

export default async (req, res) => {
    const dailyjob = new CronJob(
        '0 0 0 * * *',
        async () => {
            try {
                const { db } = await connectToDatabase();
                await db.collection("todaychallenges").deleteMany({});
                const promises = Type.map(async (e) => {
                    const data = await db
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
                        .toArray();
                    if (data.length > 0) {
                        const newChallenge = { ...data[0], _id: new ObjectId().toString() };
                        await db.collection("todaychallenges").insertOne(newChallenge);
                    }
                });
                await Promise.all(promises);
                await db.collection('users').updateMany(
                    {},
                    {
                        $set: {
                            ChallengeActivate: null,
                            ChallengeOngoing: false,
                        },
                    }
                );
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
