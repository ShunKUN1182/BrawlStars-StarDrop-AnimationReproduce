const progress = document.querySelector(".rare_chance_wrap");
const steps = [...progress.querySelectorAll("div span")];
const star = document.querySelector(".star_wrapper");
let tapCount = 0;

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

    if (tapCount === steps.length) {
        progress.classList.add("is-ready");
        return;
    }

    steps.forEach((step, index) => {
        step.classList.toggle("done", index < tapCount);
        step.classList.toggle("active", index === tapCount);
    });
});
