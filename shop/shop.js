
var container=document.getElementById("produit")
var elem = container.getElementsByClassName("elem")
var cl_totale=document.getElementById("total")
var totale=cl_totale.querySelector("span")
console.log(totale)

for (let i=0;i<elem.length;i++)
{
    const prix=parseInt(elem[i].querySelector("h4").innerText)
    const clbtn=elem[i].getElementsByClassName("boutom")[0]
    const btnp=clbtn.getElementsByClassName("plus")[0]
    const btnn=clbtn.getElementsByClassName("moin")[0]
    const qunt=clbtn.querySelector("span")
    const clf=elem[i].getElementsByClassName("final")[0]
    const btnd=clf.querySelector(".delete")
    const btnj=clf.getElementsByClassName("jador")[0]
    console.log(btnd)
    var list=document.createElement("div")
    const name=clf.querySelector("label").innerText

    btnp.addEventListener("click",() =>{
        qunt.innerText ++
        totale.innerText=parseInt(totale.innerText)+prix+"Dt"
        const shop=document.createElement("h5")
        var nauv=">"+name+":"+qunt.innerText
        const prod=cl_totale.querySelectorAll("h5")
        shop.innerText=">"+name
        list.appendChild(shop)
        list.className="list"
        list.style.position= "relative"
        list.style.left= "33%"
        cl_totale.appendChild(list)

    })
    btnn.addEventListener("click",() =>{
        if(qunt.innerText>0)
        {
           
           totale.innerText=parseInt(totale.innerText)-prix+"Dt"
           const prod=cl_totale.querySelectorAll("h5")
           console.log(prod)
           const name=clf.querySelector("label").innerText
           for (p of prod){
            if(p.innerText==">"+name)
                {p.remove()
                 break
                }
           }
           qunt.innerText --

        }
    })
    btnd.addEventListener("click", () => {
        if (qunt.innerText >0){
            totale.innerText=parseInt(totale.innerText)-prix*parseInt(qunt.innerText)+"Dt"
        }
        const prod=cl_totale.querySelectorAll("h5")
           console.log(prod)
           const name=clf.querySelector("label").innerText
            for (p of prod){
            if(p.innerText==">"+name)
                {p.remove()
                }
           }
        elem[i].remove()
        console.log(elem[i])
    })

}




















// const shoppingCart = document.getElementById("container");
// const items = shoppingCart.getElementsByClassName("box");
// const totalPrice = document.getElementById("total-cost");

// let total = 0;

// for (let i = 0; i < items.length; i++) {
//   const item = items[i];

//   const minus = item.getElementsByClassName("minus")[0];
//   console.log(minus)
//   const plus = item.getElementsByClassName("plus")[0];
//   const quantityInput = item.getElementsByTagName("input")[0];
//   const deleteBtn = item.getElementsByClassName("delete-btn")[0];
  
//   const price = parseInt(
//     item.getElementsByClassName("price")[0].innerText.substring(1)
//   );

//   minus.addEventListener("click", () => {
//     if (quantityInput.value > 1) {
//       quantityInput.value--;
//       total -= price;
//       totalPrice.innerText = `Total Price: $${total}`;
//     }
//   });

//   plus.addEventListener("click", () => {
//     quantityInput.value++;
//     total += price;
//     totalPrice.innerText = `Total Price: $${total}`;
//   });

//   deleteBtn.addEventListener("click", () => {
//     item.remove();
//     total -= price * quantityInput.value;
//     totalPrice.innerText = `Total Price: $${total}`;
//   });

         
//         }

//         $(".heart.fa").click(function() {
//           $(this).toggleClass("fa-heart fa-heart-o");
//         });


































// function app_q_p(){
//     var old =document.getElementsByClassName("quant")[0];
//     old.innerText = parseInt(old.innerText)+1;
//      var prix =document.getElementById("elem1");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
// }
// function app_q_n(){
//     var old =document.getElementsByClassName("quant")[0];
//     var prix =document.getElementById("elem1");
//      var pt =document.getElementById("p_totale");
//     pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
//      old.innerText = qunt_n(parseInt(old.innerText));
// }

// function app_q_p1(){
//     var old =document.getElementsByClassName("quant_1")[0];
//     old.innerText = parseInt(old.innerText)+1;
//      var prix =document.getElementById("elem2");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
// }
//function app_q_n1(){
//     var old =document.getElementsByClassName("quant_1")[0];
//      var prix =document.getElementById("elem2");
//      var pt =document.getElementById("p_totale");
//      pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
//      old.innerText = qunt_n(parseInt(old.innerText));

// }

// function app_q_p2(){
//     var old =document.getElementsByClassName("quant_2")[0];
//     old.innerText = parseInt(old.innerText)+1;
//      var prix =document.getElementById("elem3");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
    
// }
// function app_q_n2(){
//     var old =document.getElementsByClassName("quant_2")[0];
//      var prix =document.getElementById("elem3");
//      var pt =document.getElementById("p_totale");
//    pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
//     old.innerText = qunt_n(parseInt(old.innerText));
// }

// function app_q_p3(){
//     var old =document.getElementsByClassName("quant_3")[0];
//     old.innerText = parseInt(old.innerText)+1;
//     var prix =document.getElementById("elem4");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
// }
// function app_q_n3(){
//     var old =document.getElementsByClassName("quant_3")[0];
//     var prix =document.getElementById("elem4");
//      var pt =document.getElementById("p_totale");
//     pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
//     old.innerText = qunt_n(parseInt(old.innerText));
// }

// function app_q_p4(){
//     var old =document.getElementsByClassName("quant_4")[0];
//     old.innerText = parseInt(old.innerText)+1;
//     var prix =document.getElementById("elem5");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
    
// }
// function app_q_n4(){
//     var old =document.getElementsByClassName("quant_4")[0];
//     var prix =document.getElementById("elem5");
//      var pt =document.getElementById("p_totale");
//    pt.innerText =prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)
//    old.innerText = qunt_n(parseInt(old.innerText));
// }

// function app_q_p5(){
//     var old =document.getElementsByClassName("quant_5")[0];
//     old.innerText = parseInt(old.innerText)+1;
//     var prix =document.getElementById("elem6");
//      var pt =document.getElementById("p_totale");
//     pt.innerText = parseInt(pt.innerText)+parseInt(prix.innerText)+"DT";
// }
// function app_q_n5(){
//     var old =document.getElementsByClassName("quant_5")[0];
//     var prix =document.getElementById("elem6");
//      var pt =document.getElementById("p_totale");
//     pt.innerText =(prix_tn(parseInt(pt.innerText),parseInt(prix.innerText),old.innerText)+"Dt")
//     old.innerText = qunt_n(parseInt(old.innerText));
    
// }
// ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// var produit=document.getElementsByClassName(".produit")
// console.log("prod :\n",produit)
// var elem=document.getElementsByClassName(".elem")
// console.log("elem\n",elem)
// var qun=elem.querySelector(".quant")
// console.log(qun)