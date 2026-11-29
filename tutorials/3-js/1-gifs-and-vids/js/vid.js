// console.log("hi");

const hoverVids = document.querySelectorAll(".hover-vid");
const clickVids = document.querySelectorAll(".click-vid");


hoverVids.forEach(video => {
    video.addEventListener("mouseenter", () => {
        video.play();
    })

    video.addEventListener("mouseleave", () => {
        video.pause();
    })

})

clickVids.forEach(video => {
    video.addEventListener("click", () => {
        video.play();
    })

})