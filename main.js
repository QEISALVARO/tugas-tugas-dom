const form = document.querySelector("#loginform")

form.addEventListener("submit", function (qeis) {
    qeis.preventDefault()

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;
    const message = document.querySelector("#message");

    if (username === "" || password === "") {
        console.log("username atau password wajib diisi")
        message.innerText = "username atau password wajib diisi"
        message.className = "text-red-500 text-center mt-4";
    } else if (username === "admin" && password === "123") {
        message.innerText = "login berhasil";
        message.className = "text-green-500 text-center mt-4"
    } else {
        console.log("error oy");
        message.innerText = "username atau password salah"
        message.className = "text-red-500 text-center mt-4"
    }


});