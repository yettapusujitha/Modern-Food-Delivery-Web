// ==============================
// Food Data
// ==============================

const foods = [
    {
        id: 1,
        name: "Cheese Burger",
        category: "Burger",
        price: 199,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 349,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Cold Coffee",
        category: "Drinks",
        price: 129,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 249,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Veg Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "French Fries",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80"
    }
];

// ==============================
// Elements
// ==============================

const foodContainer = document.getElementById("foodContainer");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const search = document.getElementById("search");
const themeBtn = document.getElementById("themeBtn");
const checkout = document.getElementById("checkout");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==============================
// Display Foods
// ==============================

function displayFoods(foodArray){

    foodContainer.innerHTML = "";

    foodArray.forEach(food=>{

        foodContainer.innerHTML += `

        <div class="food-card">

            <img src="${food.image}" alt="${food.name}">

            <div class="food-content">

                <h3>${food.name}</h3>

                <p>${food.category}</p>

                <div class="price">₹${food.price}</div>

                <div class="actions">

                    <button onclick="addToCart(${food.id})">

                        Add to Cart

                    </button>

                    <span class="favorite">❤️</span>

                </div>

            </div>

        </div>

        `;

    });

}

displayFoods(foods);

// ==============================
// Add To Cart
// ==============================

function addToCart(id){

    let item = cart.find(food=>food.id===id);

    if(item){

        item.qty++;

    }else{

        let food = foods.find(f=>f.id===id);

        cart.push({

            ...food,

            qty:1

        });

    }

    saveCart();

}

// ==============================
// Save Cart
// ==============================

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

// ==============================
// Display Cart
// ==============================

function displayCart(){

    cartItems.innerHTML="";

    let sum=0;

    cart.forEach(item=>{

        sum += item.price * item.qty;

        cartItems.innerHTML += `

        <li>

        <div>

        <strong>${item.name}</strong>

        <br>

        ₹${item.price} × ${item.qty}

        </div>

        <div>

        <button onclick="increase(${item.id})">+</button>

        <button onclick="decrease(${item.id})">-</button>

        </div>

        </li>

        `;

    });

    total.textContent=sum;

}

displayCart();

// ==============================
// Increase Quantity
// ==============================

function increase(id){

    let item=cart.find(food=>food.id===id);

    item.qty++;

    saveCart();

}

// ==============================
// Decrease Quantity
// ==============================

function decrease(id){

    let item=cart.find(food=>food.id===id);

    item.qty--;

    if(item.qty<=0){

        cart=cart.filter(food=>food.id!==id);

    }

    saveCart();

}

// ==============================
// Search
// ==============================

search.addEventListener("keyup",()=>{

    let value=search.value.toLowerCase();

    let filtered=foods.filter(food=>

        food.name.toLowerCase().includes(value)

    );

    displayFoods(filtered);

});

// ==============================
// Category Filter
// ==============================

const cats=document.querySelectorAll(".cat");

cats.forEach(btn=>{

    btn.addEventListener("click",()=>{

        cats.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        let cat=btn.textContent;

        if(cat==="All"){

            displayFoods(foods);

        }else{

            displayFoods(

                foods.filter(food=>food.category===cat)

            );

        }

    });

});

// ==============================
// Dark Mode
// ==============================

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.textContent="☀️";

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.textContent="☀️";

    }else{

        localStorage.setItem("theme","light");

        themeBtn.textContent="🌙";

    }

});

// ==============================
// Checkout
// ==============================

checkout.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Your cart is empty!");

        return;

    }

    alert("🎉 Order Placed Successfully!");

    cart=[];

    saveCart();

});