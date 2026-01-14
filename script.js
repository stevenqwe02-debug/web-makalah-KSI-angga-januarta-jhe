function login() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var message = document.getElementById("message");
  var content = document.getElementById("content");

  if (username === "angga" && password === "12345") {
    message.textContent = "";
    document.getElementById("login-form").style.display = "none";
    content.style.display = "block";
  } else {
    message.textContent = "Username atau password salah.";
  }
}

function logout() {
  // tampilkan kembali form login
  document.getElementById("login-form").style.display = "block";
  // sembunyikan isi makalah
  document.getElementById("content").style.display = "none";
  // kosongkan input
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  // tampilkan pesan
  document.getElementById("message").textContent = "Anda telah logout.";
}