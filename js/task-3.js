const refs = {
  usernameField: document.querySelector("#name-input"),
  usernameOutput: document.querySelector("#name-output"),
};

refs.usernameField.addEventListener("input", () => {
  const trimmedUserValue = refs.usernameField.value.trim();

  if (trimmedUserValue === "") {
    refs.usernameOutput.textContent = "Anonymous";
  } else {
    refs.usernameOutput.textContent = trimmedUserValue;
  }
});
