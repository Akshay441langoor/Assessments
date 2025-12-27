document.addEventListener("DOMContentLoaded", () =>{
    const prev = document.querySelector(".prev");
    const nxt = document.querySelector(".nxt");  
    const mobilebanners = document.querySelectorAll(".mob_banners .slide");
    const dots = document.querySelectorAll(".swiper_pagination .dot");

    let currentindex = 0;
    const totalslides = dots.length;

    function showslides(index){
        mobilebanners.forEach(img => img.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        mobilebanners[index].classList.add("active");
        dots[index].classList.add("active");

        currentindex = index;
    }

    nxt.addEventListener("click", () => {
        const nextindex = (currentindex + 1) % totalslides;
        showslides(nextindex);
    });

    prev.addEventListener("click", () => {
        const previndex = (currentindex - 1 + totalslides) % totalslides;
        showslides(previndex);
    })

    showslides(0);
});