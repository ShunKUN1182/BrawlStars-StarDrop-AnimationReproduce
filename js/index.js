const rareChancePopUp = document.querySelector("#rareChancePopUp");
const activeStar = document.querySelector(".rare_chance_wrap .active");

const originalText = "UPGRADE CHANCES";
const changedText = "Tap! Tap! Tap!";
const originalDuration = 5000;
const changedDuration = 2500;
const cycleDuration = originalDuration + changedDuration;

const startedAt = document.timeline.currentTime;
const headingAnimation = rareChancePopUp.animate(
    [
        { transform: "rotate(-0.75deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "rotate(-0.75deg) scale(1)", opacity: 1, offset: 0.645 },
        { transform: "rotate(-0.75deg) scale(0.6)", opacity: 0, offset: 0.666 },
        { transform: "rotate(-0.75deg) scale(1)", opacity: 1, offset: 0.69 },
        { transform: "rotate(-0.75deg) scale(1)", opacity: 1, offset: 0.98 },
        { transform: "rotate(-0.75deg) scale(1)", opacity: 0, offset: 1 },
    ],
    { duration: cycleDuration, iterations: Infinity, fill: "both" },
);
const spinAnimation = activeStar.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    {
        duration: changedDuration,
        iterations: Infinity,
        easing: "linear",
        pseudoElement: "::after",
    },
);

let displayedText = "";

function syncAnimation() {
    const elapsed = document.timeline.currentTime - startedAt;
    const cycleTime = elapsed % cycleDuration;

    headingAnimation.currentTime = cycleTime;
    spinAnimation.currentTime = elapsed;

    const nextText = cycleTime < originalDuration ? originalText : changedText;
    if (nextText !== displayedText) {
        rareChancePopUp.textContent = nextText;
        displayedText = nextText;
    }

    requestAnimationFrame(syncAnimation);
}

requestAnimationFrame(syncAnimation);
