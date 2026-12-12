const textBox = document.getElementById("textBox");
const toFarenheit = document.getElementById("toFarenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;
function convert(){
    if(toFarenheit.checked){
        temp = Number(textBox.value)*9/5+32;
        temp = temp.toFixed(2);
        result.textContent = temp + "°F";
    }
    else if(toCelsius.checked){
        temp = Number(textBox.value)-32*5/9;
        temp = temp.toFixed(2);
        result.textContent = temp + "°C";
    }
    else{
        result.textContent = "Please select a conversion option.";
    }

}