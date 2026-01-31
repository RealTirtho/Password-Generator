document.getElementById("btn").onclick=function(){
    let total="";
    const size=document.getElementById("size").value;
    const NewSize=Number(size);
    let password="";

    let smallLetters="abcdefghijklmnopqrstuvwxyz";
    let BigLetters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let Numbs="1234567890";
    let Specials="!@#$%^&*()";
    
    if(document.getElementById("includeSmall").checked){
        total=total+smallLetters;
    }
    if(document.getElementById("includeBig").checked){
        total=total+BigLetters;
    }
    if(document.getElementById("num").checked){
        total=total+Numbs;
    }
    if(document.getElementById("special").checked){
        total=total+Specials;
    }

    for(let i=0;i<NewSize;i++){
        let rand=Math.floor(Math.random()*total.length)
        password=password+total.charAt(rand);
    }
    if (password==""){document.getElementById("res").textContent="Please enter a number  above 0 and select atleast one option below";}
    else {document.getElementById("res").textContent=`your unique password is ${password}`;}}
