import { MongoClient } from "mongodb";

let client;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const body = req.body || {};
  const text = (value, max) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

  const name = text(body.name, 120);
  const email = text(body.email, 200);
  const phone = text(body.phone || body.contactNumber, 30);
  const service = text(body.service, 120);
  const message = text(body.message, 5000);

  if (!name || !message || (!phone && !email)) {
    return res.status(400).json({ message: "Name, message and a phone or email are required" });
  }

  try {
    if (!client) {
      client = new MongoClient(process.env.MONGO_URI);
      await client.connect();
    }

    const db = client.db("taronDB");
    const collection = db.collection("enquiries");

    await collection.insertOne({
      name,
      email,
      phone,
      service,
      message,
      createdAt: new Date(),
    });

    return res.status(200).json({ message: "Enquiry saved successfully" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
}
