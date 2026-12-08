const body = document.querySelector('body')

const red = document.querySelector(".red");
red.addEventListener("click", function () {
  body.style.backgroundColor = "#ee5253";
});

const green = document.querySelector(".green");
green.addEventListener("click", function () {
  body.style.backgroundColor = "#1dd1a1";
});

const blue = document.querySelector(".blue");
blue.addEventListener("click", function () {
  body.style.backgroundColor = "#0abde3";
});

const purple = document.querySelector(".purple");
purple.addEventListener("click", function () {
  body.style.backgroundColor = "#D980FA";
});

const yellow = document.querySelector(".yellow");
yellow.addEventListener("click", function () {
  body.style.backgroundColor = "#f1c40f";
});
