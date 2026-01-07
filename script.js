// ЗАВДАННЯ 1 
function changeTab(event, index) {
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".content");

    tabs.forEach(tab => tab.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    event.target.classList.add("active");
    contents[index].classList.add("active");
}

// ЗАВДАННЯ 2 
function removeNews(event) {
    event.target.parentElement.remove();
}

// ЗАВДАННЯ 3 
let currentLight = 0;
const colors = ["red", "yellow", "green"];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("nextBtn")
        .addEventListener("click", nextLight);
});

function nextLight() {
    colors.forEach(c => {
        document.getElementById(c).style.backgroundColor = "grey";
    });

    document.getElementById(colors[currentLight])
        .style.backgroundColor = colors[currentLight];

    currentLight++;

    if (currentLight === colors.length) {
        currentLight = 0;
    }
}

// ЗАВДАННЯ 4 
let activeBook = null;

function selectBook(event) {
    if (activeBook) {
        activeBook.style.backgroundColor = "";
    }

    activeBook = event.target;
    activeBook.style.backgroundColor = "orange";
}
