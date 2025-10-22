const display = document.getElementById("display");

function appendSymbol(symbol){
    display.value += symbol;
}

function cleardisplay(){
    display.value ="";
}

function deletelast(){
    display.value = display.value.slice(0, -1)
}

function calculate(){
    try{
        display.value=eval(display.value);
    } catch{
        display.value="Erro";
    }
}
