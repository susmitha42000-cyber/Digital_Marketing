document.addEventListener("DOMContentLoaded", () => {
  initSignup();
  initLogin();
  initPasswordToggles();
  fillRememberedEmail();
});

function getUsers() {
  return JSON.parse(localStorage.getItem("dm_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("dm_users", JSON.stringify(users));
}

function initSignup() {
  const form = document.getElementById("signupForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(form);
    let valid = true;
    const fields = ["signupName", "signupUsername", "signupEmail", "signupPhone", "signupPassword", "confirmPassword", "signupRole"];
    fields.forEach((id) => {
      if (!fieldValue(id)) {
        setError(id, "This field is required.");
        valid = false;
      }
    });
    if (fieldValue("signupEmail") && !isEmail(fieldValue("signupEmail"))) {
      setError("signupEmail", "Enter a valid email address.");
      valid = false;
    }
    if (fieldValue("signupPhone") && !isPhone(fieldValue("signupPhone"))) {
      setError("signupPhone", "Enter a valid phone number.");
      valid = false;
    }
    if (fieldValue("signupPassword") && !isStrongPassword(fieldValue("signupPassword"))) {
      setError("signupPassword", "Use 8+ chars with uppercase, lowercase, number, and symbol.");
      valid = false;
    }
    if (fieldValue("confirmPassword") !== fieldValue("signupPassword")) {
      setError("confirmPassword", "Passwords must match.");
      valid = false;
    }
    if (!document.getElementById("terms").checked) {
      setError("terms", "You must accept the terms.");
      valid = false;
    }
    const users = getUsers();
    if (users.some((user) => user.email.toLowerCase() === fieldValue("signupEmail").toLowerCase())) {
      setError("signupEmail", "An account with this email already exists.");
      valid = false;
    }
    if (users.some((user) => user.username.toLowerCase() === fieldValue("signupUsername").toLowerCase())) {
      setError("signupUsername", "This username is already taken.");
      valid = false;
    }
    if (!valid) return;
    users.push({
      name: fieldValue("signupName"),
      username: fieldValue("signupUsername"),
      email: fieldValue("signupEmail"),
      phone: fieldValue("signupPhone"),
      password: fieldValue("signupPassword"),
      role: fieldValue("signupRole"),
      createdAt: new Date().toISOString(),
    });
    saveUsers(users);
    showToast("Account created successfully. Please login.", "success");
    setTimeout(() => (location.href = "login.html"), 1200);
  });
}

function initLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors(form);
    let valid = true;
    ["loginEmail", "loginPassword", "loginRole"].forEach((id) => {
      if (!fieldValue(id)) {
        setError(id, "This field is required.");
        valid = false;
      }
    });
    if (fieldValue("loginEmail") && !isEmail(fieldValue("loginEmail"))) {
      setError("loginEmail", "Enter a valid email address.");
      valid = false;
    }
    if (!valid) return;
    const enteredEmail = fieldValue("loginEmail");
    const enteredRole = fieldValue("loginRole");
    const enteredPassword = fieldValue("loginPassword");
    const user = getUsers().find((item) => item.email.toLowerCase() === enteredEmail.toLowerCase());
    if (user && user.password !== enteredPassword) {
      setError("loginPassword", "Invalid email or password.");
      return;
    }
    if (user && user.role !== enteredRole) {
      setError("loginRole", "Selected role does not match this account.");
      return;
    }
    const sessionUser = user || {
      name: enteredEmail.split("@")[0].replace(/[._-]+/g, " ") || "Dashboard User",
      username: enteredEmail.split("@")[0],
      email: enteredEmail,
      phone: "",
      password: enteredPassword,
      role: enteredRole,
    };
    if (document.getElementById("rememberMe").checked) {
      localStorage.setItem("dm_remember_email", sessionUser.email);
    } else {
      localStorage.removeItem("dm_remember_email");
    }
    localStorage.setItem(
      "dm_session",
      JSON.stringify({
        name: sessionUser.name,
        username: sessionUser.username,
        email: sessionUser.email,
        role: sessionUser.role,
        loggedInAt: new Date().toISOString(),
      })
    );
    showToast("Login Successful", "success");
    setTimeout(() => (location.href = "dashboard.html"), 1000);
  });
}

function initPasswordToggles() {
  document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      button.innerHTML = input.type === "password" ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
    });
  });
}

function fillRememberedEmail() {
  const input = document.getElementById("loginEmail");
  const remembered = localStorage.getItem("dm_remember_email");
  if (input && remembered) {
    input.value = remembered;
    document.getElementById("rememberMe").checked = true;
  }
}
