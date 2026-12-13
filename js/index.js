const progress = document.querySelector(".rare_chance_wrap");
const steps = [...progress.querySelectorAll("div span")];
let tapCount = 0;

document.addEventListener("click", () => {
    if (progress.classList.contains("is-ready")) return;

    tapCount += 1;

    if (tapCount === steps.length) {
        progress.classList.add("is-ready");
        return;
    }

    steps.forEach((step, index) => {
        step.classList.toggle("done", index < tapCount);
        step.classList.toggle("active", index === tapCount);
    });
});
