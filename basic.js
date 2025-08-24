let inputValue = document.getElementById("result");
      
function entername(input) {
inputValue.value+=input;
}

function clearit(){
    inputValue.value="";
}
 
function equalto() {
    try {
        inputValue.value = eval(inputValue.value);
    } catch (e) {
        inputValue.value = "Error";
    }
}
function eraze() {
    
    inputValue.value = inputValue.value.slice(0, -1);
}


