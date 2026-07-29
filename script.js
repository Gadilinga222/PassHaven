
console.log("Loading...")
document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault()
    console.log("Clicked")
    console.log(username.value,password.value)

    let passwords = localStorage.getItem("passwords")
    if(passwords){
        let json = []
        json.push({username : username.value, password : password.value})
        alert("Password saved")
    }else {
        alert("Please enter the details")
    }
})