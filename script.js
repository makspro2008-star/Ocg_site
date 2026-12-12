const form = document.querySelector("#feedback");
const status = document.querySelector("#form-status");

// Браузер проверяет обязательные поля и email до события submit.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "Поля заполнены верно. Сообщение не отправлено.";
});

form.addEventListener("input", function () {
    status.textContent = "";
});
