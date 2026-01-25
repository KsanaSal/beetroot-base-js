const btn = document.querySelector(".btn-name");

btn.addEventListener("click", () => {
    let userName = prompt("Введіть ваше ім’я:");
    alert("Привіт, " + userName + " 😊");
});

const btnAge = document.querySelector(".btn-age");
const CURRENT_YEAR = 2026;

btnAge.addEventListener("click", () => {
    let userYearBirth = prompt("Введіть ваш рік народження:");
    let age = CURRENT_YEAR - userYearBirth;
    alert("Вам " + age + " років");
});

const btnPerimeter = document.querySelector(".btn-perimeter");
btnPerimeter.addEventListener("click", () => {
    let side = prompt("Введіть довжину сторони квадрату:");
    let perimeter = 4 * side;
    alert("Периметр квадрата: " + perimeter);
});

const btnCircle = document.querySelector("#btn-circle");
btnCircle.addEventListener("click", () => {
    const PI = 3.14159;
    let radius = prompt("Введіть радіус кола:");
    let circleArea = PI * radius * radius;
    alert("Площа кола: " + circleArea.toFixed(2));
});

const btnSpeed = document.querySelector("#btn-speed");
btnSpeed.addEventListener("click", () => {
    let distance = prompt("Введіть відстань між містами (км):");
    let time = prompt("За скільки годин потрібно дістатися?");
    let speed = distance / time;
    alert("Потрібна швидкість: " + speed.toFixed(2) + " км/год");
});

const btnDollarsToEuro = document.querySelector("#btn-dollar-to-euro");
btnDollarsToEuro.addEventListener("click", () => {
    const EUR_TO_USD = 1.184;
    let dollars = prompt("Введіть суму в доларах:");
    let euros = dollars / EUR_TO_USD;
    alert("Сума в євро: " + euros.toFixed(2));
});

const btnHryvniaToDollars = document.querySelector("#btn-hryvnia-to-dollar");
btnHryvniaToDollars.addEventListener("click", () => {
    const DOLAR_TO_HRYVNIA = 43.4;
    let hryvnia = prompt("Введіть суму в гривнях:");
    let dollars = hryvnia / DOLAR_TO_HRYVNIA;
    alert("Сума в доларах: " + dollars.toFixed(2));
});

const btnHryvniaToEuro = document.querySelector("#btn-hryvnia-to-euro");
btnHryvniaToEuro.addEventListener("click", () => {
    const EUR_TO_HRYVNIA = 51.35;
    let hryvnia = prompt("Введіть суму в гривнях:");
    let euros = hryvnia / EUR_TO_HRYVNIA;
    alert("Сума в євро: " + euros.toFixed(2));
});

const btnHryvniaToZloty = document.querySelector("#btn-hryvnia-to-zloty");
btnHryvniaToZloty.addEventListener("click", () => {
    const ZLOTY_TO_HRYVNIA = 12.25;
    let hryvnia = prompt("Введіть суму в гривнях:");
    let zloty = hryvnia / ZLOTY_TO_HRYVNIA;
    alert("Сума в злотих: " + zloty.toFixed(2));
});

const btnHryvniaToDollar = document.querySelector("#btn-hryvnia-to-pound");
btnHryvniaToDollar.addEventListener("click", () => {
    const POUND_TO_HRYVNIA = 58.75;
    let hryvnia = prompt("Введіть суму в гривнях:");
    let pound = hryvnia / POUND_TO_HRYVNIA;
    alert("Сума в доларах: " + pound.toFixed(2));
});
