const QRCode = require("qrcode");
const { generateUniqueToken } = require("../utils/token.js");

const activeTokens = new Map(); // token → user mapping

// Simulated user
const DUMMY_USER = { id: 1, username: "demoUser" };

// Generate QR code
async function generateQR(req, res) {
  const token = generateUniqueToken();
  activeTokens.set(token, DUMMY_USER);

  const qrDataUrl = await QRCode.toDataURL(`http://localhost:3000/api/verify/${token}`);
  res.json({ token, qrDataUrl });
}

// Verify QR code
function verifyQR(req, res) {
  const token = req.params.token;

  if (activeTokens.has(token)) {
    const user = activeTokens.get(token);
    activeTokens.delete(token);

    req.session.user = user;
    return res.redirect("/dashboard");
  }

  res.status(400).send("❌ Invalid or expired QR code.");
}

module.exports = { generateQR, verifyQR };
