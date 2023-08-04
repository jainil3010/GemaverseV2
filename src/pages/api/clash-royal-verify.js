import { connectToDatabase } from "../../utils/mongodb";
import { ObjectId } from "mongodb";

const CommunityChallengeVerify = async (db, fullDocument, participants) => {
  let filteredParticipants = participants.filter(
    (participants) => fullDocument.createdAt > participants.createdAt
  );

  if (fullDocument.matchData.type === "PvP") {
    const Trophy = fullDocument.matchData.team[0].trophyChange;

    const bulkUpdates = filteredParticipants.map((participant) => {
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

    if (bulkUpdates.length > 0 || bulkUpdates != null) {
      await db
        .collection("participants_pivot")
        .bulkWrite(bulkUpdates.filter(Boolean));
    }
  }
};

const handleChange = async (db, change) => {
  if (change.operationType === "delete") {
    return;
  }

  const { fullDocument } = change;

  const participants = await db
    .collection("participants_pivot")
    .find({ userId: change.fullDocument.userId, game: "Clash Royal" })
    .toArray();

  if (participants) {
    await CommunityChallengeVerify(db, fullDocument, participants);
  }
};

const handleRequest = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("clash_royal_match_history");

    const changeStream = collection.watch();

    changeStream.on("change", (change) => {
      handleChange(db, change);
    });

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
