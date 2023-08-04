import { connectToDatabase } from "../../utils/mongodb";
const { ObjectId } = require("mongodb");

const handleRequests = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      return handleGetRequests(req, res);
    case "PUT":
      return handlePutRequests(req, res);
    case "POST":
      return handlePostRequests(req, res);
    default:
      return res.status(405).json({ message: "Method Not Allowed" });
  }
};

export default handleRequests;

const handleGetRequests = async (req, res) => {
  const { query } = req;

  const actionHandlers = {
    getmarketplace: handleGetMarketPlaceData,
    getinventory: handleGetInventory,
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
  const actionHandlers = {};
  const handler = actionHandlers[query.action];
  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handlePostRequests = async (req, res) => {
  const { query } = req;
  const actionHandlers = {
    buyproduct: handleBuyProduct,
  };
  const handler = actionHandlers[query.action];
  if (handler) {
    return handler(req, res);
  } else {
    return res.status(404).json({ message: "Not Found" });
  }
};

const handleGetMarketPlaceData = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const marketData = await db
      .collection("marketplace")
      .aggregate([
        {
          $sort: {
            Coin: 1,
          },
        },
      ])
      .toArray();

    return res.status(200).json(marketData);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleGetInventory = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { email } = req.query;
    const UserData = await db.collection("users").findOne({ email });
    const InventoryData = await db
      .collection("purchasehistory")
      .aggregate([
        {
          $match: {
            userId: new ObjectId(UserData._id),
          },
        },
      ])
      .toArray();

    return res.status(200).json(InventoryData);
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};

const handleBuyProduct = async (req, res) => {
  try {
    const { db } = await connectToDatabase();
    const { email } = req.query;
    const UserData = await db.collection("users").findOne({ email });
    const currentDate = new Date();
    const currentUTCOffset = currentDate.getTimezoneOffset();
    const currentIndianTime = new Date(
      currentDate.getTime() + (5 * 60 + 30 + currentUTCOffset) * 60 * 1000
    );
    const productData = await db
      .collection("marketplace")
      .findOne({ _id: new ObjectId(req.query.productId) });

    if (UserData.tokens >= productData.Coin) {
      const marketData = await db.collection("purchasehistory").insertOne({
        productData: productData,
        userId: new ObjectId(UserData._id),
        createdAt: currentIndianTime.getTime(),
      });
      await db
        .collection("marketplace")
        .deleteOne({ _id: new ObjectId(req.query.productId) });

      await db.collection("users").updateOne(
        {
          email: req.query.email,
        },
        {
          $inc: {
            tokens: -productData.Coin,
          },
        },
        { upsert: true }
      );
      return res.status(200).json(marketData);
    } else {
      return res.status(500).json("Insufficient Balance");
    }
  } catch (err) {
    return res.status(500).json({ error: err.message || "There is an error" });
  }
};
