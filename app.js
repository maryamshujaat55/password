var lenght=parseInt(prompt("enter your password length (8 to 20)"));
if(lenght < 8){
    alert("password must be at least 8 character")
}else if(lenght >20){
    alert("maximum 20 character allowed")
}
else{
    var lowercase=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
    var uppercase=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
     var numbers=["0","1","2","3","4","5","6","7","8","9"];
     var symbols=["!","@","$","#","%","&","*"];

     var allArray=[lowercase,uppercase,numbers,symbols];

     var password="";

     for(var i=0 ; i< lenght; i++){
        var randomArray= allArray[Math.floor(Math.random() * allArray.length)];
        var randomChar= randomArray[Math.floor(Math.random() * randomArray.length)]
        password +=randomChar;
     }
   alert("your password is: " + password + "(lenght: "+ password.length +")");
}