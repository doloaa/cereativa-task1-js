function convertdata(){
    var dollar = document.getElementById("dollar").value ;
    var result = document.getElementById("result") ;


    if(dollar==""){
        result.innerHTML = ("Enter Number");
        return false;
    }else if(isNaN(dollar)){
        result.innerHTML = ("Enter Number Not Text");
        return false;
    }else if(dollar==0){
        result.innerHTML = ("Enter Number Rether Than Zero");
        return false;
    }
    else if(dollar<0){
        result.innerHTML = ("Enter postive Number");
        return false;
    }else{
        result.innerHTML = dollar*50 + " Egyptian Pound";
        return false
    }


}