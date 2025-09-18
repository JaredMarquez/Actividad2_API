// Jared Alejandro Marquez Muñoz Grado - A01563604
const express = require("express")
const WEATHER_API = "https://api.openweathermap.org/data/2.5/weather"
const LOCATION_API = "http://api.openweathermap.org/geo/1.0/direct"
const API_KEY = "5a7876a58dcdee34f7cfd242e8126b33"

const app = express()

app.use(express.json())

app.get("/weather", async (req, res) => {
    try {
        const { latitude, longitude } = req.body

        const url = `${WEATHER_API}?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
        const resultFetch = await fetch(url);

        const result = await resultFetch.json()

        return res.json(result);
        
        
    } catch (error) {
        res.status(400).json({"Error": "Unable to fetch weather data."})
    }
})

app.get("/location", async (req, res) => {
     try {
        const { city, country, limit } = req.body

        const url = `${LOCATION_API}?q=${city},${country}&limit=${limit}&appid=${API_KEY}`
        const resultFetch = await fetch(url);

        const result = await resultFetch.json()

        return res.json(result);
    } catch (error) {
        res.status(400).json({"Error": "Unable to fetch location data."})
    }
})
app.get("/weather-location", async (req, res) => {
    try {
        const { city, country, limit } = req.body

        const uriLocation = `${LOCATION_API}?q=${city},${country}&limit=${limit}&appid=${API_KEY}`
        const resLocation = await fetch(uriLocation);
        const resultLocation = await resLocation.json()

        const uriWeather = `${WEATHER_API}?lat=${resultLocation[0].lat}&lon=${resultLocation[0].lon}&units=metric&appid=${API_KEY}`
        const responseWeather = await fetch(uriWeather);
        const resultWeather = await responseWeather.json()

        return res.json(resultWeather);
    } catch (error) {
        res.status(400).json({"Error": "Unable to fetch weather data."})
    }
})

app.listen(3000, () => {
    console.log("Listening on port 3000")
})