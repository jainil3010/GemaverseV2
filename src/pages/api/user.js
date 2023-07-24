import { connectToDatabase } from "../../utils/mongodb";
const { ObjectId } = require('mongodb');
import { ToadScheduler, SimpleIntervalJob, Task } from "toad-scheduler";
import axios from 'axios';
import { match } from "assert";
import { kill } from "process";

const scheduler = new ToadScheduler()

const ValorantConfig = {
    headers: {
        'Authorization': `${process.env.X_RIOT_Token}`,
    },
};

const config = {
    headers: {
        'Authorization': `Bearer ${process.env.CLASH_ROYAL_API_KEY}`,
    },
};
const COCconfig = {
    headers: {
        'Authorization': `Bearer ${process.env.CLASH_OF_CLAN_API_KEY}`,
    },
};
const BSconfig = {
    headers: {
        'Authorization': `Bearer ${process.env.BRAWL_STARS_API_KEY}`,
    },
};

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
        getstopuservalorantcronjob: handleUserStopRequest,
        getcocdata: handleCOCData,
        getcrdata: handleCRData,
        getbsdata: handleBSData,
        getuserstats: handleUserStatsData,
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
        const Game = req.query.game
        if (Game === "Valorant") {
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
            startCronJobForUser(valorantUserData.puuid, Game);
        } else if (Game === "Brawl Stars") {
            const BrawlStars = req.body;
            await db.collection('users').updateOne(
                {
                    email: req.query.email,
                },
                {
                    $set: {
                        brawl_stars_connect: true,
                        brawl_stars_name: BrawlStars.name,
                        brawl_stars_tag: BrawlStars.tag,
                    }
                },
                { upsert: true }
            );
            startCronJobForUser(BrawlStars.tag, Game);
        } else if (Game === "Clash of Clan") {
            const ClashOfClan = req.body;
            await db.collection('users').updateOne(
                {
                    email: req.query.email,
                },
                {
                    $set: {
                        clash_of_clan_connect: true,
                        clash_of_clan_name: ClashOfClan.name,
                        clash_of_clan_tag: ClashOfClan.tag,
                    }
                },
                { upsert: true }
            );
            startCronJobForUser(ClashOfClan.tag, Game);
        } else if (Game === "Clash Royal") {
            const ClashRoyal = req.body;
            await db.collection('users').updateOne(
                {
                    email: req.query.email,
                },
                {
                    $set: {
                        clash_of_royal_connect: true,
                        clash_of_royal_name: ClashRoyal.name,
                        clash_of_royal_tag: ClashRoyal.tag,
                    }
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
        const updatedUser = await db.collection('users').findOneAndUpdate(filter, update, options);
        if (updatedUser.value) {
            const user = await db.collection("users").findOne({ email });
            return res.status(200).json(user);
        } else {
            return res.status(500).json({ message: 'No changes made' });
        }
    } catch (err) {
        return res.status(500).json({ error: err.message || 'There was an error' });
    }
}
    ;
const handleActivateCommunityChallenge = async (req, res) => {
    try {
        const { db } = await connectToDatabase();
        const { challengeId } = req.query;
        const { game } = req.query;
        const { duration } = req.query;
        const { userId } = req.query;
        const { userName } = req.query;

        await db.collection('participants_pivot').updateOne(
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
                }
            },
            { upsert: true }
        );
        return res.status(200).json("Joined");
    } catch (err) {
        return res.status(500).json({ error: err.message || 'There was an error' });
    }
};

const handleUserStopRequest = async (req, res) => {
    // Stop cron job for the user
    const { puuid } = req.query;
    stopCronJobForUser(puuid);
    return res.status(200).json("Done");
}

async function startCronJobForUser(gameId, Game) {
    const { db } = await connectToDatabase();

    if (Game === "Valorant") {
        const user = await db.collection('users').findOne({ valorant_puuid: gameId });
        const startvalorantcronjob = new Task('Valorant User Data fetch Task', async () => {
            const apiUrl = `https://api.henrikdev.xyz/valorant/v3/by-puuid/matches/ap/${encodeURIComponent(gameId)}?size=1`;
            const response = await axios.get(apiUrl, ValorantConfig);
            const matchData = response.data.data[0];
            console.log(gameId)
            if (matchData && matchData.metadata && matchData.metadata.matchid) {
                const matchId = matchData.metadata.matchid;

                const existingMatch = await db.collection('valorant_match_history').findOne({ matchId });

                if (!existingMatch) {
                    const bulkInsert = db.collection('valorant_match_history').initializeUnorderedBulkOp();
                    bulkInsert.insert({
                        userId: user._id,
                        matchId: matchData.metadata.matchid,
                        matchData: matchData
                    });
                    await bulkInsert.execute();
                    console.log('Match data stored successfully.');
                } else {
                    console.log('Match data already exists.');
                }
            }
        })

        try {

            const job = new SimpleIntervalJob({
                minutes: 2,
                runImmediately: true
            },
                startvalorantcronjob,
                {
                    id: gameId,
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
                        cronjobid: gameId,
                        userId: user._id,
                    },
                },
                { upsert: true }
            );
        } catch (error) {
            console.error(`Error saving cron job for user ${gameId} to MongoDB:`, error);
        }
    }
    else if (Game === "Clash Royal") {
        const user = await db.collection('users').findOne({ clash_of_royal_tag: gameId });
        const startCRcronjob = new Task('Clash Royal User Data fetch Task', async () => {
            const apiUrl = `https://proxy.royaleapi.dev/v1/players/${encodeURIComponent(gameId)}/battlelog`;
            const response = await axios.get(apiUrl, config);
            const matchData = response.data[0];
            if (matchData && matchData.battleTime) {
                const battleTime = matchData.battleTime;
                const existingMatch = await db.collection('clash_royal_match_history').findOne({ battleTime });
                if (!existingMatch) {
                    const bulkInsert = db.collection('clash_royal_match_history').initializeUnorderedBulkOp();
                    bulkInsert.insert({
                        userId: user._id,
                        battleTime: matchData.battleTime,
                        matchData: matchData
                    });
                    await bulkInsert.execute();
                    console.log('Match data stored successfully.');
                } else {
                    console.log('Match data already exists.');
                }
            }
        })
        try {

            const job = new SimpleIntervalJob({
                minutes: 2,
                runImmediately: true
            },
                startCRcronjob,
                {
                    id: gameId,
                    preventOverrun: true,
                })

            scheduler.addSimpleIntervalJob(job)

            console.log("store cron job db")
            const { db } = await connectToDatabase();
            await db.collection('clash_royal_cron_jobs').updateOne(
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
            console.error(`Error saving cron job for user ${gameId} to MongoDB:`, error);
        }
    }
    else if (Game === "Clash of Clan") {
        const user = await db.collection('users').findOne({ clash_of_clan_tag: gameId });
        const userId = user._id;
        const startCOCcronjob = new Task('Clash Of Clan User Data fetch Task', async () => {
            const apiUrl = `https://cocproxy.royaleapi.dev/v1/players/${encodeURIComponent(gameId)}`;
            const response = await axios.get(apiUrl, COCconfig);
            const matchData = response.data;
            if (matchData && matchData.trophies) {
                const trophies = matchData.trophies;
                const existingMatch = await db.collection('clash_of_clan_match_history').findOne({ trophies, userId });
                if (!existingMatch) {
                    const bulkInsert = db.collection('clash_of_clan_match_history').initializeUnorderedBulkOp();
                    bulkInsert.insert({
                        userId: user._id,
                        trophies: matchData.trophies,
                        matchData: matchData
                    });
                    await bulkInsert.execute();
                    console.log('Match data stored successfully.');
                } else {
                    console.log('Match data already exists.');
                }
            }
        })
        try {

            const job = new SimpleIntervalJob({
                minutes: 2,
                runImmediately: true
            },
                startCOCcronjob,
                {
                    id: gameId,
                    preventOverrun: true,
                })

            scheduler.addSimpleIntervalJob(job)

            console.log("store cron job db")
            const { db } = await connectToDatabase();
            await db.collection('clash_of_clan_cron_jobs').updateOne(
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
            console.error(`Error saving cron job for user ${gameId} to MongoDB:`, error);
        }
    }
    else if (Game === "Brawl Stars") {
        const user = await db.collection('users').findOne({ clash_of_royal_tag: gameId });
        const startBScronjob = new Task('Brawl Stars User Data fetch Task', async () => {
            const apiUrl = `https://bsproxy.royaleapi.dev/v1/players/${encodeURIComponent(gameId)}/battlelog`;
            const response = await axios.get(apiUrl, BSconfig);
            const matchData = response.data.items[0];
            if (matchData && matchData.battleTime) {
                const battleTime = matchData.battleTime;
                //only update data on single user and single data
                const existingMatch = await db.collection('brael_stars_match_history').findOne({ battleTime });
                if (!existingMatch) {
                    const bulkInsert = db.collection('brael_stars_match_history').initializeUnorderedBulkOp();
                    bulkInsert.insert({
                        userId: user._id,
                        battleTime: matchData.battleTime,
                        matchData: matchData
                    });
                    await bulkInsert.execute();
                    console.log('Match data stored successfully.');
                } else {
                    console.log('Match data already exists.');
                }
            }
        })
        try {

            const job = new SimpleIntervalJob({
                minutes: 2,
                runImmediately: true
            },
                startBScronjob,
                {
                    id: gameId,
                    preventOverrun: true,
                })

            scheduler.addSimpleIntervalJob(job)

            console.log("store cron job db")
            const { db } = await connectToDatabase();
            await db.collection('brawl_stars_cron_jobs').updateOne(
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
            console.error(`Error saving cron job for user ${gameId} to MongoDB:`, error);
        }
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

const handleCOCData = async (req, res) => {
    try {
        const { mid } = req.query;
        const response = await fetch(`https://cocproxy.royaleapi.dev/v1/players/${encodeURIComponent(mid)}`, {
            headers: {
                Authorization: `Bearer ${process.env.CLASH_OF_CLAN_API_KEY}`,
            },
        });

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        console.error("Error handling Clash of Clans data:", error);
        return res.status(500).json({ error: "An error occurred while fetching data." });
    }
}
const handleCRData = async (req, res) => {
    try {
        const { mid } = req.query;
        const response = await fetch(`https://proxy.royaleapi.dev/v1/players/${encodeURIComponent(mid)}`, {
            headers: {
                Authorization: `Bearer ${process.env.CLASH_ROYAL_API_KEY}`,
            },
        });

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        console.error("Error handling Clash Royal data:", error);
        return res.status(500).json({ error: "An error occurred while fetching data." });
    }
}
const handleBSData = async (req, res) => {
    try {
        const { mid } = req.query;
        const response = await fetch(`https://bsproxy.royaleapi.dev/v1/players/${encodeURIComponent(mid)}`, {
            headers: {
                Authorization: `Bearer ${process.env.BRAWL_STARS_API_KEY}`,
            },
        });

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        console.error("Error handling Brawl Star data:", error);
        return res.status(500).json({ error: "An error occurred while fetching data." });
    }

}

const handleUserStatsData = async (req, res) => {
    const { db } = await connectToDatabase();
    const { email } = req.query

    const UserData = await db.collection("users").findOne({ email });

    const UserValorantData = await db
        .collection("valorant_match_history")
        .aggregate([
            {
                '$match': {
                    'userId': new ObjectId(UserData._id)
                }
            }, {
                '$sort': {
                    'matchData.metadata.game_start': -1
                }
            }, {
                '$limit': 5
            }
        ])
        .toArray();
    let kills = 0
    let deaths = 0
    let assists = 0
    let kdRatio = 0
    let headshot = 0
    let matches = 0
    let win = 0
    let acs = 0
    UserValorantData.map((document) => {

        let userValorantData = document.matchData.players.all_players.find((player) => player.puuid === UserData.valorant_puuid);
        const userteam = userValorantData.team.toLowerCase()
        if (document.matchData.teams[userteam].has_won) {
            win += 1;
        }
        matches += 1
        kills += userValorantData.stats.kills;
        deaths += userValorantData.stats.deaths;
        assists += userValorantData.stats.assists;
        kdRatio += kills / deaths;
        headshot += userValorantData.stats.headshots;
        acs += userValorantData.stats.score;


    });

    return res.status(200).json({ kills: kills, deaths: deaths, assists: assists, kdRatio: kdRatio / matches, headshot: headshot, matches: matches, win: win, acs: acs / matches, loss: matches - win });
}