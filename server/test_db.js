require("dotenv").config();
const { MongoClient } = require("mongodb");

const uri = process.env.atlas_url;
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Step 1: Physical Connection OK!");

    // Access the specific database
    const db = client.db("LearningPlatform");
    
    // Access the specific collection
    const collection = db.collection("glossaries");

    // 🔍 1. Count documents
    const count = await collection.countDocuments();
    console.log(`✅ Step 2: Found ${count} documents in 'glossaries' collection.`);

    // 🔍 2. List all data
    const allData = await collection.find({}).toArray();
    console.log("✅ Step 3: Printing all documents found:");
    console.log(JSON.stringify(allData, null, 2));

    // 🔍 3. Test the exact search the app uses
    const testTerm = "Photosynthesis";
    const result = await collection.findOne({ 
        term: { $regex: new RegExp(`^${testTerm}$`, 'i') } 
    });

    if (result) {
        console.log(`\n🎯 SUCCESS! Found "${testTerm}" matching search logic.`);
    } else {
        console.log(`\n❌ FAILURE! Database is connected, but "${testTerm}" was not found.`);
        console.log("Check if the database name 'LearningPlatform' or collection name 'glossaries' is spelled exactly right (case-sensitive).");
    }

  } catch (err) {
    console.error("❌ Test failed:", err);
  } finally {
    await client.close();
  }
}

run();