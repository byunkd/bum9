console.log("변크드 홈페이지에 오신 것을 환영합니다.");
console.log("여기까지 찾아오셨군요. 할 일이 없으신가요?");

const logo = document.querySelector(".hero h1");

logo.addEventListener("click", function () {

    logo.style.transform = "rotate(3deg) scale(1.05)";

    setTimeout(function () {
        logo.style.transform = "";
    }, 200);

});

const youtubeButton = document.querySelector(".youtube-button");

youtubeButton.addEventListener("mouseenter", function () {
    console.log("유튜브로 도망가려는 중...");
});

window.addEventListener("scroll", function () {

    const scroll = window.scrollY;

    if (scroll < 600) {
        logo.style.transform =
            `translateY(${scroll * 0.05}px)`;
    }

});
