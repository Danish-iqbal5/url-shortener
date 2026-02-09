const express = require("express");
const { nanoid } = require("nanoid");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

const urlDB = {};

app.get("/", (req, res) => {
  res.send(`
    <h2>Simple URL Shortener</h2>
    <form method="POST" action="/shorten">
      <input type="text" name="longUrl" placeholder="Enter long URL" size="50" required />
      <br><br>
      <button type="submit">Shorten</button>
    </form>
  `);
});

app.post("/shorten", (req, res) => {
  const shortId = nanoid(6);
  urlDB[shortId] = req.body.longUrl;

  res.send(`
    Short URL:
    <a href="/${shortId}">
      /${shortId}
    </a>
  `);
});

app.get("/:shortId", (req, res) => {
  const longUrl = urlDB[req.params.shortId];
  if (longUrl) {
    res.redirect(longUrl);
  } else {
    res.send("URL not found!");
  }
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
