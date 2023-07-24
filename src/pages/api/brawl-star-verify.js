import { connectToDatabase } from "../../utils/mongodb";
import { ObjectId } from "mongodb";

export default async (req, res) => {
    try {
        const { db } = await connectToDatabase();
        const collection = db.collection('brael_stars_match_history');

        // Set up the change stream
        const changeStream = collection.watch();

        const CommunityChallengeVerify = async (fullDocument, participants) => {
            if (fullDocument.matchData.battle.type === "ranked") {
                const Trophy = fullDocument.matchData.battle.trophyChange
                if (Trophy === null) {
                    return;
                } else {
                    const bulkUpdates = participants.map((participant) => {
                        const last_point = participant.points
                        if (last_point === 0 && Trophy <= 0) {
                            console.log("noting change")
                            return null;
                        } else {
                            let newPoint = last_point + Trophy
                            if (newPoint < 0) { newPoint = 0 }
                            return {
                                updateOne: {
                                    filter: { _id: new ObjectId(participant._id) },
                                    update: { $set: { points: newPoint } },
                                },
                            };
                        }
                    });
                    // Perform bulk write operation
                    if (bulkUpdates.length > 0 || bulkUpdates != null) {
                        await db.collection("participants_pivot").bulkWrite(bulkUpdates.filter(Boolean));
                    }
                }
            }
        }

        const handleChange = async (change) => {
            if (change.operationType === 'delete') {
                console.log('Delete Document');
                return;
            }
            const { fullDocument } = change;
            const participants = await db.collection("participants_pivot").find({ userId: change.fullDocument.userId, game: "Brawl Stars" }).toArray();
            if (!participants) {
                console.log("No community Challenge Activated");
                return;
            } else {
                await CommunityChallengeVerify(fullDocument, participants)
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