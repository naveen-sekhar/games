module.exports = (req, res) => {
  // Set CORS headers for security
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  res.status(200).json({
    url: process.env.SUPABASE_URL || "",
    key: process.env.SUPABASE_KEY || ""
  });
};
