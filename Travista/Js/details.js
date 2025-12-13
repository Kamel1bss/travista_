let img = document.getElementById("detailImage");
let src = getCookie("image");
src = decodeURIComponent(src);
img.src = src;

let author = document.getElementById("imageAuthor");
let auth = getCookie("author")
auth = decodeURIComponent(auth);
author.innerHTML = auth

let info = document.getElementById("imageInfo");
let des = getCookie("description")
des = decodeURIComponent(des);
info.innerHTML = des