import { useCallback, useEffect, useState } from "react";
import "./App.css";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import Loading from "./components/Loading";
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState({
    temperatre: "",
    humidity: "",
    weather: "",
    wind: "",
    tempUnit: "",
    sunrise: "",
    sunset: "",
    day: "",
    country: "",
  });
  const apiKey = import.meta.env.VITE_API_KEY;
  const dayMap = {
    0: "Sunday",
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
  };
  const getData = useCallback(
    async (city) => {
      const result = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
      );

      const data = await result.json();
      console.log(data);
      setData({
        temperature: data.main.temp,
        humidity: data.main.humidity,
        weather: data.weather[0].description,
        wind: data.wind.speed,
        tempUnit: "°C",
        sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
        sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
        day: dayMap[data.sys.type],
        location: data.name,
      });
      setIsLoading(false);
    },
    [apiKey],
  );

  // const getLocationData = useCallback(async (lat, lon) => {
  //   const getCurrentLocationData = await fetch(
  //     `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`,
  //   );
  //   const data = await getCurrentLocationData.json();
  //   console.log(data);
  //   setData({
  //     temperature: data.main.temp,
  //     humidity: data.main.humidity,
  //     weather: data.weather[0].description,
  //     wind: data.wind.speed,
  //     tempUnit: "°C",
  //     sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString(),
  //     sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString(),
  //     day: dayMap[data.sys.type],
  //     location: data.name,
  //   });
  //   setIsLoading(false);
  // }, []);
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longtitude;
          getLocationData(lat, lon);
          console.log(position);
          setIsLoading(false);
        },
        (error) => {
          console.log(error);
          getData("chittagong");
        },
      );
    } else {
      getData("chittagong");
    }
  }, [getData, getLocationData]);
  //loading state

  return (
    <div className="app-container">
      {/* Left Sidebar - Current Weather */}
      <LeftSidebar data={data} getData={getData} isLoading={isLoading} />

      {/* Main Content Area */}
      <RightSidebar data={data} />
    </div>
  );
}
