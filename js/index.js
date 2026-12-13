const progress = document.querySelector(".rare_chance_wrap");
const steps = [...progress.querySelectorAll("div span")];
const star = document.querySelector(".star_wrapper");
let tapCount = 0;

document.addEventListener("click", () => {
    star.classList.remove("is-tapped");
    void star.offsetWidth;
    star.classList.add("is-tapped");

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
