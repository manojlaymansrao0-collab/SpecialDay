
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d", { alpha: true });

const loading = document.getElementById("loading");
const counter = document.getElementById("photoCounter");
const caption = document.getElementById("photoCaption");

const photos = [
    { src: "images/photo1.jpg", caption: "A beautiful memory❤️" },
    { src: "images/photo2.jpg", caption: "A special memory🥰" },
    { src: "images/photo3.jpg", caption: "A happy moment🤗" },
    { src: "images/photo4.jpg", caption: "A beautiful capture📷" },
    { src: "images/photo5.jpg", caption: "Artist 😅" },
    { src: "images/photo6.jpg", caption: "A special unforgottable day💌" },
    { src: "images/photo7.jpg", caption: "Old collection💕" },
    { src: "images/photo8.jpg", caption: "Forever bond😘" }
];

let width = window.innerWidth;
let height = window.innerHeight;

let particles = [];
let currentIndex = 0;
let transitionId = 0;

const mouse = {
    x: -1000,
    y: -1000
};

// Canvas setup

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const frame = document.querySelector(".photo-frame");

    width = frame.clientWidth;
    height = frame.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", () => {
    showPhoto(currentIndex);
});


// Create high-detail particles from photograph


function createParticles(image) {

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", {
        willReadFrequently: true
    });

    // Fit photograph inside the frame
    const maxWidth = width * 0.90;
    const maxHeight = height * 0.90;

    const scale = Math.min(
        maxWidth / image.naturalWidth,
        maxHeight / image.naturalHeight
    );

    const imageWidth = Math.round(image.naturalWidth * scale);
    const imageHeight = Math.round(image.naturalHeight * scale);

    offscreen.width = imageWidth;
    offscreen.height = imageHeight;

    offCtx.drawImage(
        image,
        0,
        0,
        imageWidth,
        imageHeight
    );

    const imageData = offCtx.getImageData(
        0,
        0,
        imageWidth,
        imageHeight
    ).data;

    const newParticles = [];

    const step = 2;

    // Center photograph inside frame
    const offsetX = (width - imageWidth) / 2;
    const offsetY = (height - imageHeight) / 2;

    for (let y = 0; y < imageHeight; y += step) {

        for (let x = 0; x < imageWidth; x += step) {

            const index = (y * imageWidth + x) * 4;

            const r = imageData[index];
            const g = imageData[index + 1];
            const b = imageData[index + 2];
            const a = imageData[index + 3];

            if (a < 100) continue;

            newParticles.push({
                x: Math.random() * width,
                y: Math.random() * height,

                targetX: offsetX + x,
                targetY: offsetY + y,

                r, g, b,

                size: 1.15 + Math.random() * 0.3
            });
        }
    }

    return newParticles;
}



// Display photograph

function showPhoto(index) {

    const thisTransition = ++transitionId;

    const photo = photos[index];
    const image = new Image();

    loading.textContent = "Creating a little magic...";
    loading.style.opacity = 1;

    image.onload = () => {

        if (thisTransition !== transitionId) return;

        const frame = document.querySelector(".photo-frame");

        const isMobile = window.innerWidth <= 600;

        const maxWidth = isMobile
            ? window.innerWidth * 0.88
            : window.innerWidth * 0.75;

        const maxHeight = isMobile
            ? window.innerHeight * 0.36
            : window.innerHeight * 0.42;

        const scale = Math.min(
            maxWidth / image.naturalWidth,
            maxHeight / image.naturalHeight
        );

        const imageWidth = image.naturalWidth * scale;
        const imageHeight = image.naturalHeight * scale;

        frame.style.width = (imageWidth + 4) + "px";
        frame.style.height = (imageHeight + 4) + "px";

        resize();

        particles = createParticles(image);

        counter.textContent =
            String(index + 1).padStart(2, "0") +
            " / " +
            String(photos.length).padStart(2, "0");

        caption.textContent = photo.caption;

        loading.style.opacity = 0;
    };

    image.onerror = () => {

        if (thisTransition !== transitionId) return;

        loading.textContent = "Unable to load " + photo.src;
        loading.style.opacity = 1;

    };

    image.src = photo.src;
}


// Particle animation

function animate() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {

        // Smooth movement towards photograph
        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;

        p.x += dx * 0.07;
        p.y += dy * 0.07;

        // Mouse interaction
        const mx = p.x - mouse.x;
        const my = p.y - mouse.y;

        const distance = Math.sqrt(mx * mx + my * my);

        const interactionRadius = 100;

        if (distance < interactionRadius && distance > 0) {

            const force = (interactionRadius - distance) / interactionRadius;

            const pushStrength = 6;

            p.x += (mx / distance) * force * pushStrength;
            p.y += (my / distance) * force * pushStrength;
        }

        // Draw particles
        ctx.fillStyle = `rgb(${p.r}, ${p.g}, ${p.b})`;

        ctx.fillRect(
            p.x,
            p.y,
            p.size,
            p.size
        );

    });

    requestAnimationFrame(animate);
}


// Gallery navigation

function nextPhoto() {

    currentIndex = (currentIndex + 1) % photos.length;

    showPhoto(currentIndex);

}

function previousPhoto() {

    currentIndex =
        (currentIndex - 1 + photos.length) % photos.length;

    showPhoto(currentIndex);

}

document.getElementById("nextBtn")
    .addEventListener("click", nextPhoto);

document.getElementById("prevBtn")
    .addEventListener("click", previousPhoto);


// Mouse and mobile touch interaction

const frame = document.querySelector(".photo-frame");

function updatePointer(event) {
    const rect = frame.getBoundingClientRect();

    mouse.x = event.clientX - rect.left - frame.clientLeft;
    mouse.y = event.clientY - rect.top - frame.clientTop;
}

frame.addEventListener("pointerdown", event => {
    updatePointer(event);
});

frame.addEventListener("pointermove", event => {
    updatePointer(event);
});

frame.addEventListener("pointerup", () => {
    mouse.x = -1000;
    mouse.y = -1000;
});

frame.addEventListener("pointercancel", () => {
    mouse.x = -1000;
    mouse.y = -1000;
});

frame.addEventListener("pointerleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
});


// Start gallery

resize();
showPhoto(0);
animate();
