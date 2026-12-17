
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let flakes = [];

function resizeCanvas() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    flakes.forEach(flake => {
        if (flake.x > width) flake.x = Math.random() * width;
        if (flake.y > height) flake.y = Math.random() * height;
    });
}

function createFlake(randomY = false) {
    return {
        x: Math.random() * window.innerWidth,
        y: randomY
            ? Math.random() * window.innerHeight
            : -30,
        size: Math.random() * 15 + 12,
        speed: Math.random() * 1.5 + 0.5,
        drift: Math.random() * 1 - 0.5,
        opacity: Math.random() * 0.5 + 0.4
    };
}

function initSnow() {
    flakes = [];

    for (let i = 0; i < 70; i++) {
        flakes.push(createFlake(true));
    }
}

function animateSnow() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);

    flakes.forEach(flake => {
        ctx.globalAlpha = flake.opacity;
        ctx.font = `${flake.size}px Arial`;
        ctx.fillStyle = "#ffffff";

        ctx.fillText("❄", flake.x, flake.y);

        flake.y += flake.speed;
        flake.x += flake.drift;

        if (flake.y > height + 30) {
            Object.assign(flake, createFlake());
        }

        if (flake.x > width + 20) flake.x = -20;
        if (flake.x < -20) flake.x = width + 20;
    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateSnow);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
initSnow();
animateSnow();
