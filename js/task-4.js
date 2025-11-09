const refs = {
  loginForm: document.querySelector(".login-form"),
};

const onFormSubmit = (event) => {
  event.preventDefault();

  const userData = {
    email: refs.loginForm.elements.email.value.trim(),
    password: refs.loginForm.elements.password.value.trim(),
  };

  const formDataValues = Object.values(userData);

  if (formDataValues.includes("")) {
    alert("All form fields must be filled in");

    return;
  }
  console.log(userData);

  refs.loginForm.reset();
};

refs.loginForm.addEventListener("submit", onFormSubmit);
