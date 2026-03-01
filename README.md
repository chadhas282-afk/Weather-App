## Weather App

A sleek, modern weather application built with **HTML, CSS, and Vanilla JavaScript**. It fetches real-time weather data using the Open-Meteo API and provides a clean user interface for checking temperatures, humidity, and wind speeds worldwide.

---

### 🚀 Features

* **Real-time Data**: Fetches current weather conditions including temperature, humidity, and wind speed.
* **Dynamic Backgrounds**: Features a stylish glassmorphism-inspired design with linear gradients.
* **Geocoding Integration**: Allows users to search for weather by city name, automatically resolving coordinates.
* **Responsive UI**: Optimized for different screen sizes with a flexible card layout.
* **Error Handling**: Displays a clear "Invalid city name" message if the location cannot be found.

---

### 🛠️ Tech Stack

* **Frontend**: HTML5, CSS3 (Flexbox, Transitions)
* **Logic**: JavaScript (Async/Await, Fetch API)
* **APIs**:
* [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) for city searches.
* [Open-Meteo Forecast API](https://open-meteo.com/en/docs) for weather data.



---

### 📂 Project Structure

```text
├── index.html      # Main structural layout
├── style.css       # Visual styling and animations
├── script.js      # API integration and DOM manipulation
└── images/         # Weather icons (clear, clouds, rain, snow, etc.)

```

---

### ⚙️ How to Use

1. **Clone the repository**:
```bash
git clone https://github.com/chadhas282-afk/Weather-App.git

```


2. **Add Assets**: Ensure you have the following images in your root directory:
* `search.png`, `humidity.png`, `wind.png`
* `clear.png`, `clouds.png`, `snow.png`, `rain.png`


3. **Launch**: Open `index.html` in any modern web browser.
4. **Search**: Enter a city name in the search bar and click the search icon to view the results.

---

### 📝 Note on Logic

The application uses the WMO weather codes provided by Open-Meteo to dynamically switch the weather icon:

* **Code 0**: Clear sky.
* **Codes 1-3**: Partly cloudy.
* **Other**: Rain or snow based on the specific code returned.
