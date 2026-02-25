const nameEmail = document.getElementById("name-email")
console.log(nameEmail);
const namePassWord = document.getElementById("name-password")
console.log(namePassWord);
const btnClick = document.getElementById("btn")
console.log(btnClick);
const resultCheck = document.getElementById("result")
console.log(result);


btnClick.addEventListener("click", ()=>{
    let valueName = nameEmail.value.trim();
    let valuePassWord = namePassWord.value.trim()

    if(valueName.includes("@") && valueName.endsWith(".com") || valueName.endsWith(".vn")){
        resultCheck.innerText = `Đăng nhập thành công`
    }else{
        resultCheck.innerText = `Sai định dạng email vui lòng đăng nhập lại`
    }

    const user = {email: valueName , PassWord: valuePassWord}

    console.log(user);
    
})

