const form = document.querySelector(".registration-form");
const errorsmes = document.querySelector(".username-error");
const errorPassword = document.querySelector(".password-error");
const errorConfirm = document.querySelector(".confirm-error");
const errorAgreement = document.querySelector(".agreement-error");
const errorEmail = document.querySelector(".email-error");

const styleErrorName = document.querySelector("#username");
const styleErrorEmail = document.querySelector("#email");
const styleErrorPassword = document.querySelector("#password");
const styleErrorConfirm = document.querySelector("#confirm-password");
const styleErrorAgreement = document.querySelector("#checkbox");

const userList = document.querySelector(".users-list");

const usersCount = document.querySelector(".users-count");
const emptyMessage = document.querySelector(".empty-message");

const successMessage = document.querySelector(".success-message")
const STORAGE_KEY = "registered-users";

const setUser = (arr) =>{
localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
}

const getUser = () =>{
const getValue = localStorage.getItem(STORAGE_KEY) ?? "[]"
const json =  JSON.parse(getValue)
return json
}

const users = getUser();

const formSubmit = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.username = data.username.trim();
  data.email = data.email.toLocaleLowerCase().trim();
  data.agreement = Boolean(data.agreement);
  const errorsMessage = validateUser(data);
  renderFieldError(errorsmes, errorsMessage.username, styleErrorName);
  renderFieldError(errorPassword, errorsMessage.password, styleErrorPassword);
  renderFieldError(
    errorConfirm,
    errorsMessage.confirmPassword,
    styleErrorConfirm,
  );
  renderFieldError(
    errorAgreement,
    errorsMessage.agreement,
    styleErrorAgreement,
  );
  renderFieldError(errorEmail, errorsMessage.email, styleErrorEmail);

 if (Object.keys(errorsMessage).length === 0) {
    users.push({
        username: data.username,
    email: data.email 
    })
    renderNewUsers(users)
    updateUsersCount(users)
    successMessage.textContent = "Користувача успішно зареєстровано!"
  event.currentTarget.reset();
  setUser(users)
 
}else{
  successMessage.textContent = ""
}

  console.log(users);
  
};
form.addEventListener("submit", formSubmit);

const validateUser = (obj) => {
  const errors = {};

  if (obj.username.length <= 1) {
    errors.username = "Ім’я має містити щонайменше 2 символи!";
  }
  if (obj.password.length < 8) {
    errors.password = "Пароль має містити щонайменше 8 символів!";
  }

  if (obj.password !== obj.confirmPassword || obj.confirmPassword === "") {
    errors.confirmPassword = "Паролі мають збігатися!";
  }
  if (obj.agreement === false) {
    errors.agreement = "Необхідно погодитися з умовами реєстрації!";
  }
  if (!validateEmail(obj.email)) {
    errors.email = "Введіть коректну електронну адресу!";
  }
  if (users.some((item)=> item.email === obj.email)) {
    errors.email = "Користувач із такою електронною адресою вже зареєстрований!"
  }
 
  return errors;
};

const validateEmail = (email) => {
  const splitEmail = email.split("@");
  if (splitEmail.length !== 2 || splitEmail[0] === "" || splitEmail[1] === "")
    return false;

  const splitPoint = splitEmail[1].split(".");
  if (splitPoint.length < 2 || splitPoint.includes("")) return false;

  if (email.includes(" ")) return false;

  return true;
};

const renderFieldError = (domElement, textErrors, styleError) => {
  if (!textErrors) {
    domElement.textContent = "";
    styleError.classList.remove("is-invalid");
  } else {
    domElement.textContent = textErrors;
    styleError.classList.add("is-invalid");
  }
};


const renderNewUsers = () =>{
  const newUsers = users.map((item)=>`
  <li class="user-item">
  <div class="user-avatar">${item.username.slice(0,1)}</div>
  <div class="user-info">
    <span class="user-name">${item.username}</span>
    <span class="user-email">${item.email}</span>
  </div>
</li>
  `).join("")
  userList.innerHTML = newUsers;
  return newUsers
}

const updateUsersCount = (arr) => {
if (arr.length === 0) {

  emptyMessage.textContent = "No registered users yet"
} else {
  emptyMessage.textContent = ""
}
usersCount.textContent = arr.length

}
renderNewUsers()
updateUsersCount(users)
