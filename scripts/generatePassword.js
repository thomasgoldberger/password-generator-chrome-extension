const capitalLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const smallLetters = "abcdefghijklmnopqrstuvwxyz";
const specialChar = "!§$%&/()=?,.-[]{}"
const numbers = "123456789"

function getRandomCharacter(char){
    return char.charAt(Math.floor(Math.random()* char.length))
}

function limit(element){
    var maxChar = 2;
    if(element.value.length > maxChar){
        element.value= element.value.substr(0, maxChar);
    }
}

function copyToClipboard(){
    console.log(document.getElementById("generatedPassword").value);
    if(document.getElementById("generatedPassword").value != ""){
        const text = document.getElementById("generatedPassword").value;
        navigator.clipboard.writeText(text)
            .then(() => {
                document.getElementById("clipboardText").innerHTML = "Password copied to clipboard"
                console.log("Text copied to clipboard");
            })
            .catch(err => {
                console.error("Failed to copy: ", err);
            });
    }
}

function genPassword(){
    var pwdlength = document.getElementById("passwordLenght").value;
    if(pwdlength > 99){
        document.getElementById("passwordLenght").value = "12"
        pwdlength = "12"
        document.getElementById("clipboardText").innerHTML="Password lenght between 1-99"
    }
    else{
        document.getElementById("clipboardText").innerHTML = "";
    }
    var numeric = document.getElementById("numbersId").checked;
    console.log("Numbers: ", numeric)
    var special = document.getElementById("specialCharId").checked;
    console.log("SpecialChar: ", special)
    var password = ""
    if (numeric && special){
        console.log("num&spec: ", numeric, special)
        for (let i = 0; i < pwdlength; i++){
            const randomNum = Math.floor(Math.random() * (4 - 1 + 1)) + 1;
            switch (randomNum) {
                case 1:
                    password += getRandomCharacter(capitalLetters);
                    break;
                case 2:
                    password += getRandomCharacter(smallLetters);
                    break;
                case 3:
                    password += getRandomCharacter(specialChar);
                    break;
                case 4:
                    password += getRandomCharacter(numbers)
                    break;
            }
        }
    }
    else if(numeric){
        console.log("num should be true (num&spec) : ", numeric, " ", specialChar)
        for (let i = 0; i < pwdlength; i++){
            const randomNum = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
            switch (randomNum) {
                case 1:
                    password += getRandomCharacter(capitalLetters);
                    break;
                case 2:
                    password += getRandomCharacter(smallLetters);
                    break;
                case 3:
                    password += getRandomCharacter(numbers)
                    break;
            }
        }
    }
    else if(special){
        console.log("spec should be true (num&spec): ", numeric, " ", special)
        for (let i = 0; i < pwdlength; i++){
            const randomNum = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
            switch (randomNum) {
                case 1:
                    password += getRandomCharacter(capitalLetters);
                    break;
                case 2:
                    password += getRandomCharacter(smallLetters);
                    break;
                case 3:
                    password += getRandomCharacter(specialChar);
            }
        }
    }
    else {
        console.log("non should be true: ", numeric, special)
        for (let i = 0; i < pwdlength; i++){
            const randomNum = Math.floor(Math.random() * (2 - 1 + 1)) + 1;
            switch (randomNum) {
                case 1:
                    password += capitalLetters.charAt(Math.floor(Math.random()* capitalLetters.length));
                    break;
                case 2:
                    password += smallLetters.charAt(Math.floor(Math.random()* smallLetters.length));
                    break;
            }
        }
    }
    console.log("Password: " + password)
    document.getElementById("generatedPassword").value = password;
}

document.getElementById("genPwd").addEventListener("click", genPassword)
document.getElementById("generatedPassword").addEventListener("click", copyToClipboard)
