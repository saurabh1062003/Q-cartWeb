document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})

function displayCart(){
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let cart=JSON.parse(localStorage.getItem("cart")) || []

    cartContent.innerHTML="";
    let totalBill=0;
    if(cart.length===0){
        cartContent.innerHTML=`<h3 class="h11">Your Cart is Empty.
        <br><br><br><h1 class="h11">Start Shopping !!!</h1></h3>
        <button id="Addbut" onClick="addToHome()">Start Shoping</button>
        
        `
        totalPrice.innerHTML="";
        return;
    }
    cart.map((product,i)=>{
        totalBill += product.price*80;

        let Elem=document.createElement("div");
        Elem.setAttribute("class","product-info");
        Elem.innerHTML=`
        <div id="main">
        <img src="${product.images[0]}" alt="Product Image" />
        <p> <b>${product.title}</b> <br> <br>   
        <b id="price">Price: ${product.price} <br> <br>
        Cetegory: ${product.category}</b> <br><br>
       <b> Description:</b> ${product.description}</b>

        </p>
        </div>
        <div> <button onClick="RemoveFromCart(${i})">Remove</button></div>
        `;
        cartContent.append(Elem)
    });
    totalPrice.innerHTML=`<h2> <b>Total Price :</b>${totalBill}</h2>`
    
}

function RemoveFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}
function addToHome(){
    window.location.href="index.html"
}