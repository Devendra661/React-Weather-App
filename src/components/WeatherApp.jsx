import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import LoadingSpinner from "./LoadingSpinner";

// Import all WebP backgrounds
import sunny from "../assets/bg-sunny.jpg";
import cloudy from "../assets/bg-cloudy.jpg";
import rainy from "../assets/bg-rainy.jpg";
import thunder from "../assets/bg-thunder.jpg";
import snow from "../assets/bg-snow.jpg";
import mist from "../assets/bg-mist.jpg";
import night from "../assets/bg-night.jpg";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load last searched city
  useEffect(() => {
    const saved = localStorage.getItem("lastSearch");
    if (saved) {
      const { city } = JSON.parse(saved);
      if (city) fetchWeather(city);
    }
  }, []);

  const getBackground = (main) => {
    switch (main) {
      case "Clear":
        return sunny;
      case "Clouds":
        return cloudy;
      case "Rain":
      case "Drizzle":
        return rainy;
      case "Thunderstorm":
        return thunder;
      case "Snow":
        return snow;
      case "Mist":
      case "Haze":
      case "Fog":
        return mist;
      default:
        return night;
    }
  };

  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      setWeather(res.data);
      setCity(cityName);
      localStorage.setItem("lastSearch", JSON.stringify({ city: cityName }));
    } catch {
      setError("City not found! Try again.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center p-4 transition-all duration-700"
      style={{ backgroundImage: `url(${getBackground(weather?.weather[0].main)})` }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/20 backdrop-blur-md p-6 rounded-2xl shadow-lg w-full max-w-md"
      >
        <SearchBar onSearch={fetchWeather} />

        {loading && <LoadingSpinner />}
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}

        {weather && <WeatherCard weather={weather} />}
      </motion.div>
    </div>
  );
};

export default WeatherApp;
