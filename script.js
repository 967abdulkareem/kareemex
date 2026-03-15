let btn = document.querySelectorAll(".drop-down-btn");
let menu = document.querySelectorAll(".drop-down-menu");

btn.forEach((el) => {
    el.onclick = function() {
        if (el.children[0].classList.contains("active")) {
            el.children[0].classList.remove("active");
            el.classList.remove("active2");
        } else {
            menu.forEach((el2) => {
                el2.classList.remove("active");
            });
            btn.forEach((el3) => {
                el3.classList.remove("active2");
            });
            el.children[0].classList.add("active");
            el.classList.add("active2");
        }
    };
});