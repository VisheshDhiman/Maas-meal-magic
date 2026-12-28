
(() => {
  // Remove old canvas if it already exists
  document.getElementById("slatsBackground")?.remove();

  // Dark green background
  document.body.style.backgroundColor = "#174b35";
  document.body.style.isolation = "isolate";

  // Create canvas
  const canvas = document.createElement("canvas");
  canvas.id = "slatsBackground";

  Object.assign(canvas.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    zIndex: "-1",
    pointerEvents: "none",
    display: "block"
  });

  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");

  let width, height;
  let animationFrame;
  let time = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function drawWave(yPosition, amplitude, frequency, speed, color, lineWidth) {
    ctx.beginPath();

    for (let x = 0; x <= width + 5; x += 5) {
      const wave =
        Math.sin(x * frequency + time * speed) * amplitude +
        Math.sin(x * frequency * 0.5 - time * speed * 0.6) * amplitude * 0.35;

      const y = yPosition + wave;

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Soft flowing green waves
    drawWave(
      height * 0.25,
      18,
      0.008,
      0.45,
      "rgba(75, 145, 100, 0.22)",
      2
    );

    drawWave(
      height * 0.42,
      24,
      0.006,
      0.35,
      "rgba(55, 125, 82, 0.30)",
      3
    );

    drawWave(
      height * 0.60,
      16,
      0.009,
      0.55,
      "rgba(100, 165, 115, 0.18)",
      2
    );

    drawWave(
      height * 0.78,
      22,
      0.007,
      0.4,
      "rgba(40, 110, 70, 0.28)",
      3
    );

    // Very subtle golden highlight
    drawWave(
      height * 0.50,
      12,
      0.005,
      0.3,
      "rgba(255, 209, 139, 0.10)",
      1
    );

    time += 0.012;

    animationFrame = requestAnimationFrame(animate);
  }

  // Respect reduced-motion settings
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    drawWave(height * 0.35, 18, 0.008, 0, "rgba(75, 145, 100, 0.22)", 2);
    drawWave(height * 0.65, 20, 0.006, 0, "rgba(55, 125, 82, 0.25)", 2);
  } else {
    animate();
  }
})();
