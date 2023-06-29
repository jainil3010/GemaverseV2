import { connectToDatabase } from "../../utils/mongodb";
import { ObjectId } from "mongodb";

export default async (req, res) => {
    try {
        const { db } = await connectToDatabase();
        const collection = db.collection('valorant_match_history');

        // Set up the change stream
        const changeStream = collection.watch();

        const getPlayerData = (data, puuid) => {
            return data.players.all_players.filter(
                (player) => player.puuid === puuid
            );
        };

        const getWinTeam = (data) => {
            const teams = Object.keys(data.teams);
            return teams.find((team) => data.teams[team].has_won === true);
        };

        const updateChallengeProgress = async (User, UserProgress, ChallengeCompleted, ChallengeData) => {
            if (UserProgress >= ChallengeData.Amount) {
                const newToken = User.Token + ChallengeData.Token;
                const newXP = User.XP + ChallengeData.XP;
                ChallengeCompleted.push(ChallengeData._id);
                const CreatedTime = new Date();
                await db.collection('users').updateOne(
                    { email: User.email },
                    {
                        $set: {
                            ChallengeOngoing: null,
                            ChallengeCompleted: ChallengeCompleted,
                            Valorant_progress: 0,
                        },
                        $inc: {
                            Token: newToken,
                            XP: newXP
                        }
                    },
                    { upsert: true }
                );

                await db.collection('dailychallengehistory').insertOne({
                    UserId: new ObjectId(User._id),
                    ChallengeId: new ObjectId(ChallengeData._id),
                    createdAt: CreatedTime,
                })
            } else {
                await db.collection('users').updateOne(
                    { email: User.email },
                    {
                        $inc: {
                            Valorant_progress: UserProgress,
                        }
                    },
                    { upsert: true }
                );
            }
        };

        const DailyChallengeVerify = async (User, fullDocument) => {
            const ChallengeCompleted = User.ChallengeCompleted || [];

            const TodaysMidnight_Time = Math.floor(new Date().setHours(0, 0, 0, 0) / 1000)
            const [ChallengeData, playerData] = await Promise.all([
                db.collection('todaychallenges').findOne({ _id: User.ChallengeOngoing }),
                getPlayerData(fullDocument.matchData, User.valorant_puuid),
            ]);
            const matchDateTime = fullDocument.matchData.metadata.game_start;
            const timeDifference = Math.abs(matchDateTime - TodaysMidnight_Time);
            const withinLast24Hours = timeDifference <= 86400;

            if (!withinLast24Hours) {
                console.log("The match is not within the last 24 hours");
                return;
            }

            if (ChallengeData.MatchType !== fullDocument.matchData.metadata.mode) {
                console.log("MatchType does not match");
                return;
            }

            const UserProgress = User.Valorant_progress;

            if (ChallengeData.ChallengeType === "Win") {
                const winningTeam = getWinTeam(fullDocument.matchData);
                const isChallengeCompleted = ChallengeData.Agent === playerData[0].character || ChallengeData.Agent === "Any";
                const isPlayerTeamWinning = playerData[0].team.toLowerCase() === winningTeam;

                if (isChallengeCompleted && isPlayerTeamWinning) {
                    const updatedProgress = UserProgress + 1;
                    await updateChallengeProgress(User, updatedProgress, ChallengeCompleted, ChallengeData);
                }
            } else {
                let matchingData;
                let count;
                if (ChallengeData.WeaponType === "Any") {
                    count = playerData[0].stats.kills
                } else {
                    matchingData = fullDocument.matchData.filter(
                        (item) =>
                            item.killer_puuid === playerData[0].puuid &&
                            item.damage_weapon_name === ChallengeData.WeaponType
                    );
                    count = matchingData.length;
                }
                const updatedProgress = UserProgress + count;
                await updateChallengeProgress(User, updatedProgress, ChallengeCompleted, ChallengeData);
            }
        }

        const CommunityChallengeVerify = async (User, fullDocument) => {
            console.log("Community Challenge Activated")
        }
        const handleChange = async (change) => {
            if (change.operationType === 'delete') {
                console.log('Delete Document');
                return;
            }
            const { fullDocument } = change;
            const User = await db.collection("users").findOne({ _id: change.fullDocument.userId });

            if (!User.ChallengeOngoing) {
                console.log("No challenge activated");
                return;
            } else {
                DailyChallengeVerify(User, fullDocument)
            }

            if (!User.CommunityChallengeOngoing) {
                console.log("No community Challenge Activated");
                return;
            } else {
                CommunityChallengeVerify(User, fullDocument)
            }
        };

        // Listen for changes
        changeStream.on('change', handleChange);

        // Handle errors
        changeStream.on('error', (error) => {
            console.error('Change stream encountered an error:', error);
        });

        return res.status(200).json({ message: "Run" });
    } catch (error) {
        console.error('An error occurred:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}