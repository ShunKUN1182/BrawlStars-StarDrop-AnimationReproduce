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
let currentRarity = 0;

function rollRarity() {
    const roll = Math.random() * 100;
    let boundary = 0;
    const rolledRarity = rarities.findIndex((rarity) => {
        boundary += rarity.chance;
        return roll < boundary;
    });

    if (rolledRarity > currentRarity) {
        currentRarity = rolledRarity;
        const rarity = rarities[currentRarity];
        rarityTitle.textContent = rarity.name;
        rarityTitle.style.color = rarity.color;
        background.style.background = rarity.background;

        if (currentRarity === rarities.length - 1) {
            tapCount = steps.length - 1;
            progress.classList.add("is-ready");
        }
    }
}

document.addEventListener("click", () => {
    if (progress.classList.contains("is-ready")) {
        if (document.body.classList.contains("is-finishing")) return;

        document.querySelector(".back_ground").classList.add("is-finishing");
        document.body.classList.add("is-finishing");
        return;
    }

    tapCount += 1;

    star.classList.remove("is-tapped");
    void star.offsetWidth;
    star.classList.add("is-tapped");
    rollRarity();

    if (progress.classList.contains("is-ready")) {
        return;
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
