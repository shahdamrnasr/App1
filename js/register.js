let username = document.getElementById('username')
let email = document.getElementById('email')
let password = document.getElementById('password')
let registerBtn = document.getElementById('sign_up')

registerBtn.addEventListener('click' , (e) =>{
        e.preventDefault()
    if(username.value == "" || email.value == "" || password.value == ""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "!دخل البيانات يمعلم",
});
    }else{
        localStorage.setItem("username" , username.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)

        Swal.fire({
            position: "center",
            icon: "success",
            title: "تم تسجيل البيانات",
            showConfirmButton: false,
            timer: 1500
});
        setTimeout(() => {
            window.location = "login.html"
        }, 1500)
    }
}) 

let show = document.getElementById('show')
show.addEventListener('click' , () =>{
    password.type = show.checked ? "text"   :  "password"
})
