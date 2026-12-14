
// 1. WELCOME ALERT
alert("Welcome to Aura Clicks! Let's capture beautiful memories.");


// 2. TIME-BASED GREETING
let greeting = document.getElementById("greeting");

let currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good Morning! Have a beautiful day.";
}
else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! Make every moment special.";
}
else {
    greeting.textContent = "Good Evening! Let's create beautiful memories.";
}


// 3. AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// 4. SERVICES ARRAY
let services = [
    {
        name: "Wedding Photography",
        description: "Capture every beautiful moment of your special day.",
        price: 5000,
        image: "assets/wedding.jpg"
    },

    {
        name: "Pre-Wedding Shoot",
        description: "Beautiful romantic photographs before your wedding.",
        price: 4000,
        image:"assets/prewedding.jpg"
    },

    {
        name: "Portrait Photography",
        description: "Professional portraits that show your personality.",
        price: 2000,
        image: "assets/protrait.jpg"
    },

    {
        name: "Birthday Photography",
        description: "Save your birthday celebrations as special memories.",
        price: 3000,
        image: "assets/birthday.jpg"
    },

    {
        name: "Event Photography",
        description: "Capture every memorable moment of your events.",
        price: 6000,
        image: "assets/event.jpg"
    },

    {
        name: "Product Photography",
        description: "Creative product images for your business and brand.",
        price: 2500,
        image: "assets/product.jpg"
    }
];


// 5. GENERATE SERVICE CARDS USING LOOP
let serviceList = document.getElementById("service-list");

services.forEach(function(service, index) {

    let card = document.createElement("article");

    card.className = "service-card";

    card.innerHTML = `
        <img src="${service.image}" alt="${service.name}">

        <div class="service-content">

            <h3>${service.name}</h3>

            <p>${service.description}</p>

            <div class="service-bottom">

                <span class="service-price">
                    ₹${service.price.toLocaleString("en-IN")}
                </span>

                <button class="add-cart" data-index="${index}">
                    Add to Cart
                </button>

            </div>

        </div>
    `;

    serviceList.appendChild(card);

});
// 6. ADD TO CART AND REMOVE ITEMS
let cartItems = [];
let cartCount = 0;
let cartCounter = document.getElementById("cart-count");
let cartButtons = document.querySelectorAll(".add-cart");
let cartToggle = document.getElementById("cart-toggle");
let cartPopup = document.getElementById("cart-popup");
let cartContainer = document.getElementById("cart-items");
let closeCart = document.getElementById("close-cart");
let cartMessage = document.getElementById("cart-message");
// ADD ITEMS TO CART
cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let index = Number(button.dataset.index);

        let selectedService = services[index];

        cartItems.push({
            id: Date.now() + Math.random(),
            name: selectedService.name
        });

        updateCart();

        cartMessage.textContent =
            selectedService.name + " added to your cart!";

    });

});
// OPEN AND CLOSE CART
cartToggle.addEventListener("click", function() {

    cartPopup.hidden = !cartPopup.hidden;

    updateCart();

});
// CLOSE CART BUTTON
closeCart.addEventListener("click", function() {

    cartPopup.hidden = true;

});


// UPDATE CART

function updateCart() {

    cartCount = cartItems.length;

    cartCounter.textContent = cartCount;

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {

        cartContainer.textContent = "Your cart is empty!";

        return;
    }

    cartItems.forEach(function(item) {

        let itemDiv = document.createElement("div");

        itemDiv.className = "cart-item";

        let itemName = document.createElement("span");

        itemName.textContent = item.name;

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.className = "remove-btn";

        // REMOVE SELECTED ITEM

        removeButton.addEventListener("click", function() {

            cartItems = cartItems.filter(function(cartItem) {

                return cartItem.id !== item.id;

            });

            updateCart();

            cartMessage.textContent =
                item.name + " removed from your cart!";

        });

        itemDiv.appendChild(itemName);

        itemDiv.appendChild(removeButton);

        cartContainer.appendChild(itemDiv);

    });

}
// 7. DARK AND LIGHT THEME TOGGLE
let themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "☾";
    }
    else {
        themeButton.textContent = "☀";
    }

});


// 8. CONTACT FORM VALIDATION
let contactForm = document.getElementById("contact-form");

let formError = document.getElementById("form-error");

let formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    formError.textContent = "";

    formSuccess.textContent = "";

    // Check name
    if (name.length < 3) {
        formError.textContent =
            "Please enter a name with at least 3 characters.";
        return;
    }

    // Check email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formError.textContent =
            "Please enter a valid email address.";
        return;
    }

    // Check message
    if (message.length < 10) {
        formError.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    // Success message
    formSuccess.textContent =
        "Thank you, " + name + "! Your enquiry has been validated.";

    contactForm.reset();

});


// 9. BACK TO TOP BUTTON
let topButton = document.getElementById("top-btn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    }
    else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 10. CONFIRM BEFORE OPENING EXTERNAL LINKS
let externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let confirmation = confirm(
            "Do you want to open this external website?"
        );

        if (!confirmation) {
            event.preventDefault();
        }

    });

});
