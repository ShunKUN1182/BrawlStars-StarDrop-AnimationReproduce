const starBox = document.querySelector("#starBox");
const starShape =
    "M104.672 0.713013L65.6725 29.713L17.6725 33.713L21.1725 82.713L0.672485 124.213L47.6725 146.713L71.6725 187.213L112.172 156.213L160.172 152.213L154.672 106.213L174.672 63.213L136.172 47.213L104.672 0.713013Z";

function makeStar() {
    const wrapper = document.createElement("div");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("viewBox", "0 0 176 188");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", starShape);
    path.setAttribute("fill", "white");
    path.setAttribute("stroke", "white");
    svg.append(path);
    wrapper.append(svg);
    return wrapper;
}

function makeStarTrack() {
    const track = document.createElement("div");
    track.className = "star_track";

    let rowCount = Math.ceil(window.innerHeight / 130) + 2;
    if (rowCount % 2 !== 0) {
        rowCount += 1;
    }
    const starsPerRow = Math.ceil(window.innerWidth / 220) + 2;

    for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
        const row = document.createElement("div");
        row.className = "star_wrap";

        for (let starIndex = 0; starIndex < starsPerRow; starIndex += 1) {
            row.append(makeStar());
        }

        track.append(row);
    }

    return track;
}

function renderStars() {
    starBox.replaceChildren();
    starBox.append(makeStarTrack(), makeStarTrack());
}

renderStars();
window.addEventListener("resize", renderStars);
