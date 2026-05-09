const button = document.getElementById("btn");

const colors = [
    "lightblue",
    "lightgreen",
    "lightpink",
    "orange",
    "yellow",
    "violet"
];

button.addEventListener("click", function(){

    const randomNumber = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomNumber];

});