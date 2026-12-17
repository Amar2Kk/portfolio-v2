import { cacheLife } from "next/cache";

export type Weather = {
  tempC: number;
  code: number;
  label: string;
  isDay: boolean;
  sunrise: string;
  sunset: string;
  timezone: string;
};

const conditions: [number[], string][] = [
  [[0], "Clear"],
  [[1], "Mostly clear"],
  [[2], "Partly cloudy"],
  [[3], "Overcast"],
  [[45, 48], "Fog"],
  [[51, 53, 55], "Drizzle"],
  [[56, 57], "Freezing drizzle"],
  [[61, 63, 65], "Rain"],
  [[66, 67], "Freezing rain"],
  [[71, 73, 75, 77], "Snow"],
  [[80, 81, 82], "Rain showers"],
  [[85, 86], "Snow showers"],
  [[95], "Thunderstorm"],
  [[96, 99], "Thunderstorm with hail"],
];

export async function getWeather(): Promise<Weather | null> {
  "use cache";
  cacheLife({ revalidate: 1800 });
  try {
    const params = new URLSearchParams({
      latitude: "29.9285",
      longitude: "30.9188",
      timezone: "Africa/Cairo",
      current: "temperature_2m,weather_code,is_day",
      daily: "sunrise,sunset",
      forecast_days: "1",
    });
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params}`,
      {
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!response.ok) throw new Error();
    const { current, daily, timezone } = await response.json();
    const { temperature_2m: tempC, weather_code: code, is_day } = current;
    const sunrise = daily.sunrise[0],
      sunset = daily.sunset[0];
    if (
      !Number.isFinite(tempC) ||
      !Number.isInteger(code) ||
      ![0, 1].includes(is_day) ||
      !sunrise ||
      !sunset ||
      !timezone
    )
      throw new Error();
    const label =
      conditions.find(([codes]) => codes.includes(code))?.[1] ?? "Unknown";
    return {
      tempC,
      code,
      label,
      isDay: is_day === 1,
      sunrise,
      sunset,
      timezone,
    };
  } catch {
    console.warn("Weather unavailable");
    return null;
  }
}
