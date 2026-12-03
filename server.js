const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = process.env.API_KEY;

app.get("/", (req, res) => {
res.send("FOOT LIVE API is running!");
});

app.get("/fixtures", async (req, res) => {
try {
const response = await axios.get(
"https://v3.football.api-sports.io/fixtures",
{
headers: {
"x-apisports-key": API_KEY
},
params: {
date: req.query.date || new Date().toISOString().slice(0, 10)
}
}
);

res.json(response.data);

} catch (error) {
res.status(500).json({
error: "Failed to fetch matches"
});
}
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("FOOT LIVE running on port ${PORT}");
});
