let Result = document.getElementById("result");


function insertvalue(value){
    Result.value += value
}

function clearResult(){
    Result.value ='';
   
}

function deleteResult(){
    Result.value='';
}

function  calculate(){
    try{  
        Result.value = eval(Result.value);
}
catch(error){
    Result.value ="rror";
}

}











