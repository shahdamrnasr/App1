let username = document.getElementById('username')
let password = document.getElementById('password')
let loginBtn = document.getElementById('sign_in')


let getUserName = localStorage.getItem("username")
let getPassword = localStorage.getItem("password")


loginBtn.addEventListener('click' , (e) =>{
    e.preventDefault()
    if(username.value == "" || password.value == ""){
        alert("Pease Fill data")
    }else{
        if(getUserName.trim() === username.value.trim() && getPassword === password.value){
            setTimeout(() =>{
                window.location = "index.html"
            } , 1000)
        }else{
            alert("UserName or Password is wrong!")
        }
    }
})

show.addEventListener('click' , () =>{
    password.type = show.checked ? "text"   :  "password"
})

