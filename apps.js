
const $ = id => document.getElementById(id);

let active = false;
let timer = null;

let samples = Array.from(
  { length: 32 },
  (_, i) => 18 + Math.sin(i) * 5
);

function draw() {
  const c = $("chart");
  const ctx = c.getContext("2d");
  const w = c.width;
  const h = c.height;

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#34445a";
  ctx.lineWidth = 1;

  for (let y = 30; y < h; y += 45) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.beginPath();

  samples.forEach((v, i) => {
    const x = i * w / (samples.length - 1);
    const y = h - 12 - v * (h - 24) / 100;

    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.strokeStyle = active
    ? "#ff7777"
    : "#55d6a0";

  ctx.lineWidth = 4;
  ctx.stroke();
}

function show(movement, signal) {
  active = movement;

  $("motion").textContent = active
    ? "MOVEMENT DETECTED"
    : "NO MOVEMENT";

  $("symbol").textContent = active ? "⚠" : "✓";
  $("activity").textContent = active ? "High" : "Low";

  document.querySelector(".status")
    .classList.toggle("alarm", active);

  samples.push(
    Math.max(0, Math.min(100, signal))
  );

  samples.shift();
  draw();
}

function stop() {
  if (timer) clearInterval(timer);
  timer = null;
}

function demo(movement) {
  stop();

  $("mode").textContent = "DEMO";
  $("connection").textContent = "Not connected";
  $("note").textContent = "Simulated sensor status";
  $("endpointStatus").textContent = "Demo mode";
  $("detail").textContent = "Simulated readings";

  const tick = () => {
    show(
      movement,
      (movement ? 75 : 20) +
      (Math.random() - 0.5) * 30
    );
  };

  tick();
  timer = setInterval(tick, 500);
}

$("simulate").onclick = () => demo(true);
$("reset").onclick = () => demo(false);

$("connect").onclick = () => {
  stop();

  const url = $("endpoint").value.trim();

  if (!/^https?:\/\//i.test(url)) {
    $("endpointStatus").textContent =
      "Enter a valid ESP32 URL.";
    return;
  }

  const poll = async () => {
    try {
      const response = await fetch(url, {
        cache: "no-store",
        signal: AbortSignal.timeout(3000)
      });

      if (!response.ok) {
        throw new Error("Connection failed");
      }

      const data = await response.json();

      if (
        typeof data.motion !== "boolean" ||
        typeof data.signal !== "number" ||
        !Number.isFinite(data.signal)
      ) {
        throw new Error("Invalid sensor data");
      }

      $("mode").textContent = "LIVE DATA";
      $("connection").textContent = "Connected";
      $("note").textContent = "ESP32 sensor reading";
      $("detail").textContent = "Live sensor activity";
      $("endpointStatus").textContent = "Receiving data";

      show(data.motion, data.signal);

    } catch (error) {
      $("mode").textContent = "OFFLINE";
      $("connection").textContent = "Disconnected";
      $("motion").textContent = "SENSOR OFFLINE";
      $("symbol").textContent = "⚠";
      $("activity").textContent = "Unknown";
      $("note").textContent = "No live sensor data";
      $("detail").textContent = "Last readings only";

      $("endpointStatus").textContent =
        "Check ESP32, network, HTTPS and CORS.";

      document.querySelector(".status")
        .classList.add("alarm");
    }
  };

  poll();
  timer = setInterval(poll, 4000);
};

demo(false);

