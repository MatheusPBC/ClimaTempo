from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.get("/weather/{city}")
def get_weather(city: str):
    # Geocoding: Get coordinates for the city
    geocoding_url = f"https://nominatim.openstreetmap.org/search?q={city}&format=json&limit=1"
    headers = {
        "User-Agent": "Gemini Weather App/1.0"
    }
    response = requests.get(geocoding_url, headers=headers)
    if response.status_code != 200 or not response.json():
        raise HTTPException(status_code=404, detail="City not found")

    location = response.json()[0]
    latitude = location["lat"]
    longitude = location["lon"]

    # Weather Forecast: Get weather for the coordinates
    weather_url = f"https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5"
    weather_response = requests.get(weather_url)
    if weather_response.status_code != 200:
        raise HTTPException(status_code=500, detail="Could not retrieve weather data")

    return weather_response.json()
