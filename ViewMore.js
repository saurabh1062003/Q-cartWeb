document.addEventListener("DOMContentLoaded", () => {
    let products = JSON.parse(localStorage.getItem("products"));
    let productId = localStorage.getItem("productId");
    console.log(products);
    console.log(productId);

    let productDetails = document.getElementById("productDetails");

    if (products && productId) {
        let selectedProduct = products.find((v) => {
            return v.id === Number(productId); // Correct comparison & type match
        });

        console.log(selectedProduct);

        if (selectedProduct) {
            productDetails.innerHTML = `
            <main>
                <div id="prodImage">
                    <div id="img">
                        <img src="${selectedProduct.images[0]}" alt="Product Image" />
                    </div>
                    <div id="pricebox">
                        <h2>${selectedProduct.title}</h2>
                        <p><strong>Brand:</strong> ${selectedProduct.brand}</p>
                        <p><strong>Category:</strong> ${selectedProduct.category}</p>
                        <p><strong>Description:</strong> ${selectedProduct.description}</p>
                        <p><strong>Price: ₹</strong> ${Math.ceil(selectedProduct.price * 80)}</p>
                        <div id="buttonBox">
                            <button id="addToCart">Add to Cart</button>
                             <button id="buy" onClick="goToCart()">Buy Now </button>
                        </div>
                        <br>
                       <hr>
                       ${selectedProduct.reviews.map(
                        (review)=>`
                        <div id="ratings">${"❤️".repeat(review.rating)}${"🖤".repeat( 5 - review.rating)}</div>
                        <p id="comment">${review.comment}</p>
                        <p id="nam">By <strong>${
                            review.reviewerName}</strong> on ${new Date(review.date)}</p> <hr>  `
                       )}

                    </div>
                </div>
            </main>
            `;

            document.getElementById("backToHome").addEventListener("click",()=>{
                window.location.href="Ecommerce.html"
            })

            document.getElementById("addToCart").addEventListener("click",()=>{
                addToCart(selectedProduct)
            })
        } else {
            productDetails.innerHTML = `<p>Product not found.</p>`; 
        }
    } else {
        productDetails.innerHTML = `<p>No products available.</p>`;
    }
});


function addToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("product Added Successfully")
}
function goToCart(val){

    window.location.href="Cart.html"
}