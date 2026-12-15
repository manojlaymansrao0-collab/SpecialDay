
const memories = document.querySelectorAll(".memory");

// Reveal memory cards while scrolling

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

memories.forEach(memory => {
    observer.observe(memory);
});


// Create background stars

const starsContainer = document.createElement("div");

starsContainer.style.position = "fixed";
starsContainer.style.inset = "0";
starsContainer.style.pointerEvents = "none";
starsContainer.style.zIndex = "-1";

document.body.appendChild(starsContainer);

for (let i = 0; i < 90; i++) {

    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.width = "2px";
    star.style.height = "2px";
    star.style.borderRadius = "50%";
    star.style.background = "#a9c9ff";

    star.style.opacity = Math.random() * 0.7 + 0.2;

    star.style.boxShadow = "0 0 8px #70adff";

    starsContainer.appendChild(star);

}
