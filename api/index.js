// Vercel turns every file inside the /api folder into a serverless function.
// vercel.json sends every /api/* request here, and we simply hand it to our Express app.
// Locally we don't use this file: backend/server.js starts the same app with app.listen().
const app = require('../backend/app');

module.exports = app;
