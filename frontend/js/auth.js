async function login() {

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  await loginUser(email, password);

}

async function register() {

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  await registerUser(email, password);

}