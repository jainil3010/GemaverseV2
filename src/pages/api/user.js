import { connectToDatabase } from "../../utils/mongodb";
import { ToadScheduler, SimpleIntervalJob, Task } from "toad-scheduler";
import axios from 'axios';

const scheduler = new ToadScheduler()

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
        getuserdata: handleGetUserData,
        getstopuservalorantcronjob: handleUserStopRequest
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
        let UserData = await db
            .collection("users")
            .aggregate([
                {
                    $match: {
                        email: email,
                    },
                },
            ])
            .toArray();
        return res.status(200).json(UserData);
    } catch (err) {
        return res.status(500).json({ error: err.message || "There is an error" });
    }
};

const handlePutUserData = async (req, res) => {
    try {
        const { db } = await connectToDatabase();
        const valorantUserData = req.body;
        await db.collection('users').updateOne(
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
                }
            },
            { upsert: true }
        );
        startCronJobForUser(valorantUserData.puuid);
        return res.status(200).json(UserData);
    } catch (err) {
        return res.status(500).json({ error: err.message || "There is an error" });
    }
};

const handleUserStopRequest = async (req, res) => {
    // Stop cron job for the user
    const { puuid } = req.query;
    stopCronJobForUser(puuid);
    return res.status(200).json("Done");
}

async function startCronJobForUser(valorant_puuid) {

    console.log("in function ")
    const { db } = await connectToDatabase();
    const user = await db.collection('users').findOne({ valorant_puuid: valorant_puuid });
    const startvalorantcronjob = new Task('Valorant User Data fetch Task', async () => {
        const apiUrl = `https://api.henrikdev.xyz/valorant/v3/by-puuid/matches/ap/${encodeURIComponent(valorant_puuid)}?size=1`;

        const response = await axios.get(apiUrl);
        const matchData = response.data.data[0];
        // Process the response from the external API
        // console.log(response.data.data[0].metadata)

        if (matchData && matchData.metadata && matchData.metadata.matchid) {
            const matchId = matchData.metadata.matchid;

            const existingMatch = await db.collection('valorant_match_history').findOne({ matchId });

            if (!existingMatch) {
                const bulkInsert = db.collection('valorant_match_history').initializeUnorderedBulkOp();
                bulkInsert.insert({
                    matchId: matchData.metadata.matchid,
                    matchData: matchData
                });
                await bulkInsert.execute();
                console.log('Match data stored successfully.');
            } else {
                console.log('Match data already exists.');
            }
        }

        // const ValorantMatchData = JSON.parse(response.data);
        // console.log(ValorantMatchData)
    })
    try {

        const job = new SimpleIntervalJob({
            seconds: 30,
            runImmediately: true
        },
            startvalorantcronjob,
            {
                id: valorant_puuid,
                preventOverrun: true,
            })

        scheduler.addSimpleIntervalJob(job)

        console.log("store cron job db")
        const { db } = await connectToDatabase();
        await db.collection('valorant_cron_jobs').updateOne(
            {
                userId: user._id,
            },
            {
                $set: {
                    cronjobid: valorant_puuid,
                    userId: user._id,
                },
            },
            { upsert: true }
        );
    } catch (error) {
        console.error(`Error saving cron job for user ${valorant_puuid} to MongoDB:`, error);
    }
}

async function stopCronJobForUser(valorant_puuid) {
    try {
        const { db } = await connectToDatabase()
        const cronJobData = await db.collection('valorant_cron_jobs').findOne({ cronjobid: valorant_puuid });

        if (cronJobData) {
            scheduler.stopById(cronJobData.cronjobid);
            scheduler.removeById(cronJobData.cronjobid);
            await db.collection('valorant_cron_jobs').deleteOne({ cronjobid: valorant_puuid });
            await db.collection('users').updateOne(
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
            console.log("stop job remove job")
        }
    } catch (error) {
        console.error(`Error stopping cron job for user ${valorant_puuid}:`, error);
    }
}