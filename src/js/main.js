const STORAGE_KEY = "registered-users";

const form = document.querySelector(".registration-form");
const inputs = form.querySelectorAll("input");
const successMessage = form.querySelector(".success-message");
const storageError = form.querySelector(".storage-error");
const userList = document.querySelector(".users-list");
const userTemplate = document.querySelector("#user-template");
const usersCount = document.querySelector(".users-count");
const emptyMessage = document.querySelector(".empty-message");

const users = getUsers();
users.forEach(renderUser);
updateUsersCount();
form.addEventListener("submit", formSubmit);

function getUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];

    return saved.filter(
      user => typeof user?.username === "string" && typeof user.email === "string",
    );
  } catch {
    return [];
  }
}

function formSubmit(event) {
  event.preventDefault();
  successMessage.textContent = "";
  storageError.textContent = "";

  const data = Object.fromEntries(new FormData(form));
  data.username = data.username.trim();
  data.email = data.email.trim().toLowerCase();

  const errors = validateUser(data);
  renderFieldErrors(errors);
  if (Object.keys(errors).length > 0) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const user = { username: data.username, email: data.email };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...users, user]));
  } catch {
    storageError.textContent = "Не вдалося зберегти дані в браузері.";
    return;
  }

  users.push(user);
  renderUser(user);
  updateUsersCount();
  form.reset();
  successMessage.textContent = "Користувача успішно зареєстровано!";
}

function validateUser(data) {
  const errors = {};

  if (data.username.length < 2) {
    errors.username = "Ім’я має містити щонайменше 2 символи!";
  }

  if (!validateEmail(data.email)) {
    errors.email = "Введіть коректну електронну адресу!";
  } else if (users.some(user => user.email === data.email)) {
    errors.email = "Користувач із такою електронною адресою вже зареєстрований!";
  }

  if (data.password.length < 8) {
    errors.password = "Пароль має містити щонайменше 8 символів!";
  }

  if (!data.confirmPassword || data.password !== data.confirmPassword) {
    errors.confirmPassword = "Паролі мають збігатися!";
  }

  if (!data.agreement) {
    errors.agreement = "Необхідно погодитися з умовами реєстрації!";
  }

  return errors;
}

function validateEmail(email) {
  const parts = email.split("@");
  if (parts.length !== 2 || !parts[0] || /\s/.test(email)) return false;

  const domain = parts[1].split(".");
  return domain.length >= 2 && !domain.includes("");
}

function renderFieldErrors(errors) {
  inputs.forEach(input => {
    const message = errors[input.name] ?? "";
    const error = document.getElementById(input.getAttribute("aria-describedby"));
    error.textContent = message;
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
  });
}

function renderUser({ username, email }) {
  const item = userTemplate.content.cloneNode(true);
  item.querySelector(".user-avatar").textContent = username.slice(0, 1);
  item.querySelector(".user-name").textContent = username;
  item.querySelector(".user-email").textContent = email;
  userList.append(item);
}

function updateUsersCount() {
  usersCount.textContent = users.length;
  emptyMessage.hidden = users.length > 0;
}
