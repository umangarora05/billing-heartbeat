const { MongoClient } = require('mongodb');

async function pingMongo() {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DATABASE || 'billingdb';

  if (!uri) {
    console.error('Missing MONGODB_URI environment variable');
    process.exit(1);
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 15000 });

  try {
    await client.connect();
    await client.db(dbName).command({ ping: 1 });
    console.log(`Successfully pinged MongoDB database: ${dbName}`);
  } catch (err) {
    console.error('MongoDB ping failed:', err);
    process.exit(1);
  } finally {
    await client.close();
  }
}

pingMongo();
