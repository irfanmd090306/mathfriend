// Vercel serverless entry point: the whole Express app handles /api/*
// (see the rewrite in vercel.json). Static files in ../public are
// served directly by Vercel's CDN.
module.exports = require("../server");
