
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let width;
let height;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    stars = [];

    const count = Math.min(
        220,
        Math.floor((width * height) / 4500)
    );

    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.008 + 0.002
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
        star.opacity += star.speed;

        if (star.opacity >= 1 || star.opacity <= 0.15) {
            star.speed *= -1;
        }

        ctx.beginPath();
        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(180, 210, 255, ${star.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#76aaff";
        ctx.fill();
    });

    ctx.shadowBlur = 0;
    requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateStars();

// Surprise button

const enterBtn = document.getElementById("enterBtn");
const overlay = document.getElementById("transitionOverlay");

enterBtn.addEventListener("click", () => {
    overlay.classList.add("active");
    enterBtn.disabled = true;

    setTimeout(() => {
        window.location.href = "gallery.html";
    }, 1200);
});
