const form = document.querySelector("#feedback");
const status = document.querySelector("#form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "Поля заполнены верно. Сообщение не отправлено.";
});

form.addEventListener("input", function () {
    status.textContent = "";
});
