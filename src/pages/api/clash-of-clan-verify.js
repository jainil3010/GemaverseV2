import { connectToDatabase } from "../../utils/mongodb";
import { ObjectId } from "mongodb";

const handleRequest = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("clash_of_clan_match_history");

    // Set up the change stream
    const changeStream = collection.watch();

    // Listen for changes
    changeStream.on("change", handleChange(db));

    // Handle errors
    changeStream.on("error", handleError);

    return res.status(200).json({ message: "Run" });
  } catch (error) {
    console.error("An error occurred:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const handleChange = (db) => async (change) => {
  if (change.operationType === "delete") {
    return;
  }
  const { fullDocument } = change;
  const participants = await getParticipants(db, change);
  if (participants) {
    await CommunityChallengeVerify(db, fullDocument, participants);
  }
};

const handleError = (error) => {
  console.error("Change stream encountered an error:", error);
};

const getParticipants = async (db, change) => {
  return await db
    .collection("participants_pivot")
    .find({ userId: change.fullDocument.userId, game: "Clash of Clan" })
    .toArray();
};

const CommunityChallengeVerify = async (db, fullDocument, participants) => {
  let filteredParticipants = participants.filter(
    (participants) => fullDocument.createdAt > participants.createdAt
  );
  if (fullDocument.createdAt > participants.createdAt) {
    const Trophy = fullDocument.matchData.trophies;
    const bulkUpdates = getBulkUpdates(filteredParticipants, Trophy);

    // Perform bulk write operation
    if (bulkUpdates.length > 0 || bulkUpdates != null) {
      await db
        .collection("participants_pivot")
        .bulkWrite(bulkUpdates.filter(Boolean));
    }
  }
};

const getBulkUpdates = (filteredParticipants, Trophy) => {
  return filteredParticipants.map((participant) => {
    const last_point = participant.points;
    if (last_point === 0 && Trophy <= 0) {
      return null;
    } else {
      let newPoint = last_point + Trophy;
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
};

export default handleRequest;
