const progress = document.querySelector(".rare_chance_wrap");
const steps = [...progress.querySelectorAll("div span")];
const star = document.querySelector(".star_wrapper");
const background = document.querySelector(".back_ground");
const rarityTitle = document.querySelector(".rarily");
const rarities = [
    {
        name: "RARE",
        chance: 50,
        background: "linear-gradient(to bottom right, #21ae22, #4cc842)",
        color: "#6bf32e",
    },
    {
        name: "SUPER RARE",
        chance: 28,
        background: "linear-gradient(to bottom right, #0059f5, #0073fb)",
        color: "#cae0fd",
    },
    {
        name: "EPIC",
        chance: 15,
        background: "linear-gradient(to bottom right, #a100ff, #d322fc)",
        color: "#fec1ff",
    },
    {
        name: "MYTHIC",
        chance: 5,
        background: "linear-gradient(to bottom right, #b30315, #d81917)",
        color: "#ffdec8",
    },
    {
        name: "LEGENDARY",
        chance: 2,
        background: "linear-gradient(to bottom right, #feac02, #ffdb0c)",
        color: "#ffffab",
    },
];
let tapCount = 0;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function drawFinalRarity() {
    const roll = Math.random() * 100;
    let boundary = 0;
    return rarities.findIndex((rarity) => {
        boundary += rarity.chance;
        return roll < boundary;
    });
}

function makeRaritySchedule(finalRarity) {
    if (finalRarity === 0) return new Map();

    const finalRevealTap = getRandomInt(steps.length) + 1;
    const possibleIntermediates = Array.from(
        { length: finalRarity - 1 },
        (_, index) => index + 1,
    );
    const maxIntermediates = Math.min(
        possibleIntermediates.length,
        finalRevealTap - 1,
    );
    const intermediateCount = getRandomInt(maxIntermediates + 1);
    const intermediateRarities = possibleIntermediates
        .sort(() => Math.random() - 0.5)
        .slice(0, intermediateCount)
        .sort((a, b) => a - b);
    const intermediateTaps = Array.from(
        { length: finalRevealTap - 1 },
        (_, index) => index + 1,
    )
        .sort(() => Math.random() - 0.5)
        .slice(0, intermediateCount)
        .sort((a, b) => a - b);
    const schedule = new Map();

    intermediateTaps.forEach((tap, index) => {
        schedule.set(tap, intermediateRarities[index]);
    });
    schedule.set(finalRevealTap, finalRarity);

    return schedule;
}

function showRarity(rarityIndex) {
    const rarity = rarities[rarityIndex];
    rarityTitle.textContent = rarity.name;
    rarityTitle.style.color = rarity.color;
    background.style.background = rarity.background;
}

const finalRarity = drawFinalRarity();
const raritySchedule = makeRaritySchedule(finalRarity);

document.addEventListener("click", () => {
    if (progress.classList.contains("is-ready")) {
        if (document.body.classList.contains("is-finishing")) return;

        background.classList.add("is-finishing");
        document.body.classList.add("is-finishing");
        return;
    }

    tapCount += 1;

    star.classList.remove("is-tapped");
    void star.offsetWidth;
    star.classList.add("is-tapped");

    const scheduledRarity = raritySchedule.get(tapCount);
    if (scheduledRarity !== undefined) {
        showRarity(scheduledRarity);
        if (scheduledRarity === rarities.length - 1) {
            progress.classList.add("is-ready");
            return;
        }
    }

    if (tapCount === steps.length) {
        progress.classList.add("is-ready");
        return;
    }

    steps.forEach((step, index) => {
        step.classList.toggle("done", index < tapCount);
        step.classList.toggle("active", index === tapCount);
    });
});
