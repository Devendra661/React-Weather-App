import React from "react";
import { motion } from "framer-motion";
import {
  Thermometer,
  Droplets,
  Wind,
} from "lucide-react";

const WeatherCard = ({ weather }) => {
  const { name, sys, main, weather: wx, wind } = weather;
  const description = wx[0].description;
  const icon = wx[0].icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="mt-6 bg-white/40 rounded-xl shadow-lg p-6 text-center"
    >
      <h2 className="text-2xl font-bold">{name}, {sys.country}</h2>
      <p className="capitalize text-gray-700">{description}</p>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt="weather icon"
        className="mx-auto"
      />

      <p className="text-5xl font-bold mt-2">{Math.round(main.temp)}°C</p>

      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="flex flex-col items-center">
          <Thermometer className="mb-1" /> Feels {Math.round(main.feels_like)}°C
        </div>
        <div className="flex flex-col items-center">
          <Droplets className="mb-1" /> {main.humidity}%
        </div>
        <div className="flex flex-col items-center">
          <Wind className="mb-1" /> {wind.speed} m/s
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
