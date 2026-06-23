// ================= PRODUCTS DATA =================

const products = [
    {
        id: 1,
        name: "SS Cricket Bat",
        price: 4999,
        category: "Cricket",
        rating: 5,
        image: "images/cricket-bat.jpg"
    },

    {
        id: 2,
        name: "Nike Sports T-Shirt",
        price: 1499,
        category: "Clothing",
        rating: 4,
        image: "images/tshirt.jpg"
    },

    {
        id: 3,
        name: "Adidas Running Shoes",
        price: 3999,
        category: "Shoes",
        rating: 5,
        image: "images/shoes.jpg"
    },

    {
        id: 4,
        name: "Pro Hockey Stick",
        price: 2999,
        category: "Hockey",
        rating: 4,
        image: "images/hockey-stick.jpg"
    },

    {
        id: 5,
        name: "Sports Jacket",
        price: 2499,
        category: "Clothing",
        rating: 5,
        image: "images/jacket.jpg"
    },

    {
        id: 6,
        name: "Track Pants",
        price: 1299,
        category: "Clothing",
        rating: 4,
        image: "images/trackpant.jpg"
    },

    {
        id: 7,
        name: "Volleyball",
        price: 899,
        category: "Sports",
        rating: 4,
        image: "images/volleyball.jpg"
    },

    {
        id: 8,
        name: "Sports Accessories Kit",
        price: 999,
        category: "Accessories",
        rating: 5,
        image: "images/accessories.jpg"
    }
];

// ================= DISPLAY PRODUCTS =================

function displayProducts(items) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    items.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p><strong>₹${product.price}</strong></p>

                <p>${"⭐".repeat(product.rating)}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Show products when page loads
displayProducts(products);


// ================= FILTER PRODUCTS =================

document.getElementById("categoryFilter")
.addEventListener("change", applyFilters);

document.getElementById("sort")
.addEventListener("change", applyFilters);


function applyFilters() {

    let filteredProducts = [...products];

    // Category Filter
    const category =
        document.getElementById("categoryFilter").value;

    if (category !== "all") {

        filteredProducts =
            filteredProducts.filter(product =>
                product.category === category
            );
    }

    // Sorting
    const sortValue =
        document.getElementById("sort").value;

    if (sortValue === "low") {

        filteredProducts.sort(
            (a, b) => a.price - b.price
        );

    } else if (sortValue === "high") {

        filteredProducts.sort(
            (a, b) => b.price - a.price
        );
    }

    displayProducts(filteredProducts);
}


// ================= CART =================

let cart = [];

function addToCart(id) {

    const product =
        products.find(item => item.id === id);

    cart.push(product);

    updateCart();

    alert(`${product.name} added to cart!`);
}


function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const totalElement =
        document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-bottom:15px;
                border-bottom:1px solid #ddd;
                padding-bottom:10px;
            ">

                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>

                <button onclick="removeFromCart(${index})"
                    style="
                        background:red;
                        color:white;
                        border:none;
                        padding:8px 12px;
                        border-radius:5px;
                        cursor:pointer;
                    ">
                    Remove
                </button>

            </div>
        `;
    });

    cartCount.innerText = cart.length;

    totalElement.innerText = `₹${total}`;
}


// ================= REMOVE ITEM =================

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// ================= CHECKOUT =================

const checkoutBtn =
    document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert("Order placed successfully!");

    cart = [];

    updateCart();
});


// ================= NEWSLETTER =================

const subscribeButton =
    document.querySelector(".newsletter button");

subscribeButton.addEventListener("click", () => {

    const email =
        document.querySelector(".newsletter input").value;

    if (email === "") {

        alert("Please enter your email.");

        return;
    }

    alert("Thank you for subscribing!");

    document.querySelector(".newsletter input").value = "";
});


// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({
            behavior: "smooth"
        });

    });

});