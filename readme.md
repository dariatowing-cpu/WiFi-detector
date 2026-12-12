
# ESP32 Wi-Fi Motion Detector

A mobile-friendly Wi-Fi motion detection dashboard
for the ESP32-WROOM-32.

## Features

- Real-time activity graph
- Movement detection indicator
- Red movement warning
- ESP32 connection status
- Sensor offline warning
- Interactive simulation mode

## Installation

Upload these files to GitHub:

- index.html
- style.css
- app.js
- README.md

Enable GitHub Pages under Settings > Pages.
Select the main branch and root folder.

## ESP32 Connection

Compatible ESP32 firmware is required.

The dashboard expects JSON data:

{"motion": true, "signal": 75}

The signal value ranges from 0 to 100.

Local network access, HTTPS and CORS
configuration may be required.

## Safety

This is an experimental prototype.
Demo mode uses simulated data.
Do not rely on it as a child safety device.

