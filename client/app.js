const API_URL = "http://localhost:5000/api/products";

// LOAD PRODUCTS
async function loadProducts() {

    const response = await fetch(API_URL);

    const products = await response.json();

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(product => {

        productList.innerHTML += `
        
            <div class="product-card">

                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>

                <p>Price: ₱${product.price}</p>

                <p>Stock: ${product.stock}</p>

            </div>

        `;
    });
}

// ADD PRODUCT
async function addProduct() {

    const name = document.getElementById("name").value;

    const category = document.getElementById("category").value;

    const price = document.getElementById("price").value;

    const stock = document.getElementById("stock").value;

    await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            category,
            price,
            stock
        })

    });

    loadProducts();
}

// LOAD PRODUCTS AUTOMATICALLY
loadProducts();