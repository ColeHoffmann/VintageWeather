import ClearGif from "../assets/icons/Clear.gif";
import SunnyGif from "../assets/icons/Sunny.gif";
import CloudyGif from "../assets/icons/Cloudy.gif";
import RainGif from "../assets/icons/Rain.gif";
import ThunderGif from "../assets/icons/Thunder.gif";
import SnowGif from "../assets/icons/Snow.gif";
import FogGif from "../assets/icons/Fog.gif";
import WindyGif from "../assets/icons/Windy.gif";

export const fallbackGif = ClearGif;

export function getGif(weather) {
  if (!weather || !weather.current || !weather.current.condition) return fallbackGif;

  const c = weather.current.condition.text.toLowerCase();
  const isDay = weather.current.is_day === 1;

  if (c.includes("rain")) return RainGif;
  if (c.includes("snow")) return SnowGif;
  if (c.includes("thunder") || c.includes("t-storm")) return ThunderGif;
  if (c.includes("fog") || c.includes("mist")) return FogGif;
  if (c.includes("sun") || c.includes("clear")) return isDay ? SunnyGif : ClearGif;
  if (c.includes("cloud")) return CloudyGif;
  if (c.includes("wind")) return WindyGif;

  return fallbackGif;
}
