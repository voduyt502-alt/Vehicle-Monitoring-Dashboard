# Vehicle Monitoring Dashboard

A web-based vehicle monitoring dashboard built with **HTML, CSS, and vanilla JavaScript**. The project demonstrates how vehicle data can be displayed, monitored, and exported through a simple browser interface.

**Live demo:** https://voduyt502-alt.github.io/Vehicle-Monitoring-Dashboard/

## Features

- Display vehicle speed, engine temperature, battery voltage, and fuel level.
- Circular speedometer for vehicle speed.
- Start and stop the data simulation.
- Speed and engine-temperature charts using the Canvas API.
- Warning messages when configured values exceed demo thresholds.
- Engine, battery, and fuel status indicators.
- Store recent vehicle readings in browser Local Storage.
- Export recorded history as a CSV file.

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Dashboard structure |
| CSS3 | Layout and responsive styling |
| JavaScript | Simulation and dashboard interactions |
| Canvas API | Data charts |
| Local Storage | Save readings in the browser |

## Run locally

1. Clone or download this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a browser, or run it with the VS Code Live Server extension.

No backend, paid API, or additional hardware is required.

## How to use

1. Open the dashboard.
2. Select **Start** to begin generating simulated vehicle readings.
3. Monitor the values, charts, warnings, and vehicle status indicators.
4. Select **Stop** to pause the simulation.
5. Export the recorded history to CSV when needed.

## Project limitation

This version uses **simulated data**. It does not connect to a real vehicle, ECU, OBD-II adapter, or physical sensor. Warning thresholds are demonstration values and must not be treated as official automotive diagnostic specifications.

## Future improvements

- Receive data from an external API.
- Add more detailed vehicle-data history and analysis.
- Explore vehicle communication protocols such as CAN Bus in a later version.

## Author

**Louis Vo**

GitHub: https://github.com/voduyt502-alt
