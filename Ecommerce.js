let products = [];

function FetchData() {
  fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((val) => {
      products = val.products;
      console.log(products);
      localStorage.setItem("products", JSON.stringify(products));
      fetchProduct(products);
    });
}

FetchData();

function fetchProduct(products) {
  let output = "";
  products.map((v) => {
    let price = Math.ceil(v.price * 80); 
    let rate = Math.round(v.rating);
    output += `
      <main>
        <div id="prodImage">
          <img src="${v.images[0]}" alt="Product Image" />
        </div>
        <p id="prodName">${v.title}</p>
        <div id="rating"><span id="rating-box">Rating: ${"⭐".repeat(rate)}</span></div>
        <div id="pricebox">
          <strong>Price:</strong>
          <span id="cost"><i class="fa-solid fa-indian-rupee-sign"></i> ${price}</span>
        </div>
        <div><button id="view" onclick="ViewMore(${v.id})">View More</button></div>
      </main>`;
  });
  document.getElementById("containerBox").innerHTML = output;
}

// Search functionality
document.getElementById("searchProduct").addEventListener("input", function (event) {
  let searchTerm = event.target.value.toLowerCase();
  let filteredProduct = products.filter((val) => {
    return (
      val.title.toLowerCase().includes(searchTerm) ||
      val.category.toLowerCase().includes(searchTerm)
    );
  });
  fetchProduct(filteredProduct);
});

function ViewMore(productID){
    console.log(productID);
    localStorage.setItem("productId",productID);
    window.location.href="ViewMore.html"
}