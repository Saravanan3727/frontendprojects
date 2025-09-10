var guessnumber=Math.round(Math.random()*100)
var lives=10;
console.log(guessnumber);
function submit(){
        lives--;
        value=parseInt(document.getElementById("value").value)
        if(value>guessnumber){
            document.getElementById("demo").innerHTML = "you guessed very high";
        }else if(value<guessnumber){
            document.getElementById("demo").innerHTML = "you guessed very low";
        }else 
            if(value==guessnumber){
            window.location.href ="./win.html";
        }
        else{
            
            window.location.href ="./loose.html";
        }
        document.getElementById("live").innerHTML =  lives;
        if(lives==0){
            window.location.href ="./loose.html";
        }
        //alert(lives);
    }
















//     function submit(){
//     window.location.href ="./win.html";
// }