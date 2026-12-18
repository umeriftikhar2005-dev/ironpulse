const mongoose = require('mongoose');

// We keep the connection promise in a variable so that repeated calls
// (one per request on Vercel) reuse the same connection instead of opening new ones.
let connectionPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return; // already connected

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not set. Add it to your .env file or Vercel environment variables.');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
      .catch((err) => {
        connectionPromise = null; // allow a retry on the next request
        throw err;
      });
  }
  await connectionPromise;
}

module.exports = connectDB;
