# 🌦 Weather App (OpenWeatherMap API)

A simple weather application that displays:
- Current weather
- 5-day forecast
- Day / Night mode
- Input validation

---

## 🔗 API Information

### Base URL
https://api.openweathermap.org/data/2.5

---

### Endpoint Used
/forecast

---

### Full Request Example
https://api.openweathermap.org/data/2.5/forecast?q=Manila&units=metric&appid=YOUR_API_KEY

---

### Required Parameters
| Parameter | Description |
|---------|-------------|
| q | City name |
| units | Metric (Celsius) |
| appid | OpenWeatherMap API Key |

---

### Authentication
✔ API Key  
(No OAuth required)

---

### Sample JSON Response (Partial)
```json
{
  "city": {
    "name": "Manila",
    "country": "PH"
  },
  "list": [
    {
      "dt_txt": "2025-12-25 12:00:00",
      "main": {
        "temp": 28.5,
        "humidity": 70
      },
      "weather": [
        {
          "description": "scattered clouds",
          "icon": "03d"
        }
      ],
      "wind": {
        "speed": 3.5
      }
    }
  ]
}
