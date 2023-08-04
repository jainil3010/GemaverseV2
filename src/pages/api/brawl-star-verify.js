import { connectToDatabase } from "../../utils/mongodb";
import { ObjectId } from "mongodb";

const handleTrophyChange = async (db, fullDocument, filteredParticipants) => {
  const bulkUpdates = filteredParticipants.map((participant) => {
    const last_point = participant.points;
    if (last_point === 0 && fullDocument.matchData.battle.trophyChange <= 0) {
      return null;
    } else {
      let newPoint = last_point + fullDocument.matchData.battle.trophyChange;
      if (newPoint < 0) {
        newPoint = 0;
      }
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
    await db
      .collection("participants_pivot")
      .bulkWrite(bulkUpdates.filter(Boolean));
  }
};

const CommunityChallengeVerify = async (db, fullDocument, participants) => {
  let filteredParticipants = participants.filter(
    (participants) => fullDocument.createdAt > participants.createdAt
  );
  if (
    fullDocument.matchData.battle.type === "ranked" &&
    fullDocument.matchData.battle.trophyChange !== null
  ) {
    await handleTrophyChange(db, fullDocument, filteredParticipants);
  }
};

const handleChange = async (db, change) => {
  if (change.operationType === "delete") {
    return;
  }
  const { fullDocument } = change;
  const participants = await db
    .collection("participants_pivot")
    .find({ userId: change.fullDocument.userId, game: "Brawl Stars" })
    .toArray();
  if (participants) {
    await CommunityChallengeVerify(db, fullDocument, participants);
  }
};

const handleRequest = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("brawl_stars_match_history");

    // Set up the change stream
    const changeStream = collection.watch();

    // Listen for changes
    changeStream.on("change", (change) => {
      handleChange(db, change);
    });

    // Handle errors
    changeStream.on("error", (error) => {
      console.error("Change stream encountered an error:", error);
    });

    return res.status(200).json({ message: "Run" });
  } catch (error) {
    console.error("An error occurred:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default handleRequest;
