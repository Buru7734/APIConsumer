const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();

app.use(express.urlencoded({ extended: true }));

// app.post("/weather");

app.get("/", async (req, res) => {
  res.render("index.ejs");
});

app.get("/weather/show", (req, res) => {
  console.log(req.query.weather);
  res.render("./weather/show.ejs", {
    weather: req.query.weather,
    // cityName: weather.name,
  });
});

app.post("/weather", async (req, res) => {
  // const zip = req.body.zip;
  console.log("Im here");
  const zip = req.body.zip;
  const apiKey = process.env.API_KEY;
  const weatherReq = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&units=imperial&appid=${apiKey}`
  );
  const weatherData = await weatherReq.json();

  res.redirect(
    `/weather/show?weather=${weatherData.main.temp}, ${weatherData.name},  ${weatherData.weather[0].description}`
  );
  console.log(weatherData);
});

app.listen(3000, () => {
  console.log("listening in port 3000");
});
