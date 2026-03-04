function qunt_p(old)
{
    return old+1
}
function qunt_n(old)
{
    if(old>0)
        return old-1
    else
        return 0;
}
function prix_tn(t,p,elem){
    if(t>=p && elem>0)
        return (t-p+"Dt")
    return t
}

function app_q_p(){
    var old =document.getElementsByClassName("quant")[0];
    old.innerText = parseInt(old.innerText)+1;
     var prix =document.getElementById("elem1");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
}
function app_q_n(){
    var old =document.getElementsByClassName("quant")[0];
    var prix =document.getElementById("elem1");
     var pt =document.getElementById("p_totale");
    pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
     old.innerText = qunt_n(parseInt(old.innerText));
}

function app_q_p1(){
    var old =document.getElementsByClassName("quant_1")[0];
    old.innerText = parseInt(old.innerText)+1;
     var prix =document.getElementById("elem2");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
}
function app_q_n1(){
    var old =document.getElementsByClassName("quant_1")[0];
     var prix =document.getElementById("elem2");
     var pt =document.getElementById("p_totale");
     pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
     old.innerText = qunt_n(parseInt(old.innerText));

}

function app_q_p2(){
    var old =document.getElementsByClassName("quant_2")[0];
    old.innerText = parseInt(old.innerText)+1;
     var prix =document.getElementById("elem3");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
    
}
function app_q_n2(){
    var old =document.getElementsByClassName("quant_2")[0];
     var prix =document.getElementById("elem3");
     var pt =document.getElementById("p_totale");
   pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
    old.innerText = qunt_n(parseInt(old.innerText));
}

function app_q_p3(){
    var old =document.getElementsByClassName("quant_3")[0];
    old.innerText = parseInt(old.innerText)+1;
    var prix =document.getElementById("elem4");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
}
function app_q_n3(){
    var old =document.getElementsByClassName("quant_3")[0];
    var prix =document.getElementById("elem4");
     var pt =document.getElementById("p_totale");
    pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
    old.innerText = qunt_n(parseInt(old.innerText));
}

function app_q_p4(){
    var old =document.getElementsByClassName("quant_4")[0];
    old.innerText = parseInt(old.innerText)+1;
    var prix =document.getElementById("elem5");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
    
}
function app_q_n4(){
    var old =document.getElementsByClassName("quant_4")[0];
    var prix =document.getElementById("elem5");
     var pt =document.getElementById("p_totale");
   pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
   old.innerText = qunt_n(parseInt(old.innerText));
}

function app_q_p5(){
    var old =document.getElementsByClassName("quant_5")[0];
    old.innerText = parseInt(old.innerText)+1;
    var prix =document.getElementById("elem6");
     var pt =document.getElementById("p_totale");
    pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
}
function app_q_n5(){
    var old =document.getElementsByClassName("quant_5")[0];
    var prix =document.getElementById("elem6");
     var pt =document.getElementById("p_totale");
    pt.innerText =(prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)+"Dt")
    old.innerText = qunt_n(parseInt(old.innerText));
    
}
