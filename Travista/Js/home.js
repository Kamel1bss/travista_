let slides = document.querySelectorAll(".slide-item");
let slidesContainer = document.querySelector(".slides");
let nxtBtn = document.querySelector(".next");
let prvBtn = document.querySelector(".prev");
let gallary = document.getElementById("gallery");
let currentSlide = 0;

function updateSlide() {
    slides[currentSlide].classList.remove("active");
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    slides[currentSlide].classList.add("active");
}

nxtBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
});

prvBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
});

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
}, 3000);

/////////////////////////////////////////////////
const descs = [
    "A tranquil forest overlooking deep blue waters, where tall trees meet the endless horizon.",
    "A peaceful river winding through lush green meadows, surrounded by misty mountains.",
    "Rocky shores facing a calm, open sea, capturing the quiet beauty of the coastline.",
    "A stony beach with gentle waves, framed by distant hills and soft morning light.",
    "Rugged rocks resting beside a vast ocean, where land slowly fades into water.",
    "A hidden waterfall cascading through dense forest, surrounded by mossy stones and greenery.",
    "A calm lakeside view with clear blue skies, perfect for moments of reflection and escape.",
    "A narrow path leading through a green park, inviting a peaceful walk into nature.",
    "Tall grass swaying gently in an open field, capturing the simplicity of the countryside."
];

function getGallery(){
    let url = "https://picsum.photos/v2/list";
    let xhr = new XMLHttpRequest();
    xhr.open('GET',url)
    xhr.send("")
    xhr.onreadystatechange = function(){
        if(xhr.readyState ===4 && xhr.status === 200){
            let data = xhr.responseText
            data = JSON.parse(data)
            for(let i=10; i<19; i++){
                let card = document.createElement("div")
                card.classList.add("card")
                gallary.appendChild(card);
                let img = document.createElement("img")
                img.src = data[i].download_url
                card.appendChild(img);

                card.addEventListener("click",function(){
                    window.location.href = "./details.html";
                    setCookie("image",data[i].download_url,1)
                    setCookie("author",data[i].author,1)
                    setCookie("description",descs[i - 10])
                })
            }
        }
    }
}
getGallery()
