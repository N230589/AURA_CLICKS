

/* =========================================
   1. WELCOME MESSAGE AND GREETING
========================================= */

// Display greeting according to the time
const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (greeting) {
    if (currentHour < 12) {
        greeting.textContent = "Good Morning! Welcome to Aura Clicks.";
    } 
    else if (currentHour < 17) {
        greeting.textContent = "Good Afternoon! Welcome to Aura Clicks.";
    } 
    else {
        greeting.textContent = "Good Evening! Welcome to Aura Clicks.";
    }
}


/* =========================================
   2. FOOTER YEAR
========================================= */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =========================================
   3. PHOTOGRAPHY SERVICES
========================================= */

// Array containing photography service details

const services = [
    {
        name: "Wedding Photography",
        image: "assets/wedding.jpg",
        description: "Capture your beautiful wedding moments.",
        price: 5000
    },

    {
        name: "Pre-Wedding Photography",
        image: "assets/prewedding.jpg",
        description: "Beautiful pre-wedding photoshoots.",
        price: 4000
    },

    {
        name: "Portrait Photography",
        image: "assets/protrait.jpg",
        description: "Creative and professional portraits.",
        price: 2000
    },

    {
        name: "Birthday Photography",
        image: "assets/birthday.jpg",
        description: "Save your birthday memories forever.",
        price: 2500
    },

    {
        name: "Event Photography",
        image: "assets/event.jpg",
        description: "Capture every special event.",
        price: 3500
    },

    {
        name: "Product Photography",
        image: "assets/product.jpg",
        description: "Professional photographs for products.",
        price: 3000
    }
];


// Get service container
const serviceList = document.getElementById("service-list");


// Display services on the webpage

if (serviceList) {

    services.forEach(function(service, index) {

        const serviceCard = document.createElement("div");

        serviceCard.className = "service-card";

        serviceCard.innerHTML = `
            <img src="${service.image}" alt="${service.name}">

            <div class="service-content">

                <h3>${service.name}</h3>

                <p>${service.description}</p>

                <div class="service-bottom">

                    <span class="service-price">
                        ₹${service.price}
                    </span>

                    <button
                        class="add-cart"
                        type="button"
                        data-index="${index}">

                        Add to Cart

                    </button>

                </div>

            </div>
        `;

        serviceList.appendChild(serviceCard);

    });

}


/* =========================================
   4. SHOPPING CART
========================================= */

// Store selected services
let cart = [];

const cartCount = document.getElementById("cart-count");
const cartToggle = document.getElementById("cart-toggle");
const cartPopup = document.getElementById("cart-popup");
const cartItems = document.getElementById("cart-items");
const closeCart = document.getElementById("close-cart");

const cartMessage = document.getElementById("cart-message");
const serviceCartMessage = document.getElementById("service-cart-message");


// Update cart count
function updateCartCount() {

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

}


// Display cart items
function displayCart() {

    if (!cartItems) {
        return;
    }

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        return;
    }

    cart.forEach(function(item, index) {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        const itemName = document.createElement("span");

        itemName.textContent = item.name;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.className = "remove-btn";

        removeButton.type = "button";

        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);

            updateCartCount();

            displayCart();

            if (cartMessage) {
                cartMessage.textContent = "Item removed from cart.";
            }

        });

        itemElement.appendChild(itemName);

        itemElement.appendChild(removeButton);

        cartItems.appendChild(itemElement);

    });

}


// Add services to cart using event delegation
if (serviceList) {

    serviceList.addEventListener("click", function(event) {

        const button = event.target.closest(".add-cart");

        if (!button) {
            return;
        }

        const serviceIndex = Number(button.dataset.index);

        const selectedService = services[serviceIndex];

        if (!selectedService) {
            return;
        }

        cart.push(selectedService);

        updateCartCount();

        displayCart();

        if (serviceCartMessage) {
            serviceCartMessage.textContent =
                selectedService.name + " added to cart successfully!";
        }

    });

}


// Open cart
if (cartToggle && cartPopup) {

    cartToggle.addEventListener("click", function() {

        cartPopup.hidden = !cartPopup.hidden;

        displayCart();

    });

}


// Close cart
if (closeCart && cartPopup) {

    closeCart.addEventListener("click", function() {

        cartPopup.hidden = true;

    });

}


/* =========================================
   5. DARK AND LIGHT THEME
========================================= */

const themeButton = document.getElementById("theme-btn");

if (themeButton) {

    themeButton.addEventListener("click", function() {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {

            themeButton.textContent = "☾";

        } 
        else {

            themeButton.textContent = "☀";

        }

    });

}


/* =========================================
   6. CONTACT FORM VALIDATION
========================================= */

const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const messageInput = document.getElementById("message");

const formError = document.getElementById("form-error");

const formSuccess = document.getElementById("form-success");


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Clear previous messages
        if (formError) {
            formError.textContent = "";
        }

        if (formSuccess) {
            formSuccess.textContent = "";
        }


        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const message = messageInput.value.trim();


        // Check empty fields
        if (name === "" || email === "" || message === "") {

            formError.textContent = "Please fill in all fields.";

            return;

        }


        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formError.textContent = "Please enter a valid email address.";

            return;

        }


        // Display success message
        formSuccess.textContent =
            "Thank you, " + name + "! Your enquiry has been submitted.";

        // Clear form fields
        contactForm.reset();

    });

}


/* =========================================
   7. BACK TO TOP BUTTON
========================================= */

const topButton = document.getElementById("top-btn");

if (topButton) {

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

}


/* =========================================
   8. CONFIRM BEFORE OPENING EXTERNAL LINKS
========================================= */

const externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const answer = confirm(
            "Do you want to visit this external website?"
        );

        if (!answer) {

            event.preventDefault();

        }

    });

});


/* =========================================
   9. LAB TASK 2 - PROMPT FUNCTION
========================================= */

const promptButton = document.getElementById("service-prompt-btn");

const promptResult = document.getElementById("prompt-result");

if (promptButton) {

    promptButton.addEventListener("click", function() {

        const choice = prompt(
            "Which photography service do you need?\n" +
            "1. Wedding Photography\n" +
            "2. Portrait Photography\n" +
            "3. Birthday Photography\n" +
            "4. Event Photography"
        );

        if (choice === null) {

            promptResult.textContent = "Service selection cancelled.";

            return;

        }

        const selectedChoice = choice.trim();

        const serviceChoices = {
            "1": "Wedding Photography",
            "2": "Portrait Photography",
            "3": "Birthday Photography",
            "4": "Event Photography"
        };

        if (serviceChoices[selectedChoice]) {

            promptResult.textContent =
                "You selected: " + serviceChoices[selectedChoice];

        } 
        else {

            promptResult.textContent =
                "Invalid choice. Please select a number from 1 to 4.";

        }

    });

}


/* =========================================
   10. LAB TASK 2 - AUDIO PLAYER
========================================= */

const backgroundMusic = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

if (backgroundMusic && musicButton) {

    musicButton.addEventListener("click", async function() {

        if (backgroundMusic.paused) {

            try {

                await backgroundMusic.play();

                musicButton.innerHTML =
                    '<i class="fa-solid fa-pause"></i> Music Off';

            } 
            catch (error) {

                alert("Please add the music file to the audio folder.");

            }

        } 
        else {

            backgroundMusic.pause();

            musicButton.innerHTML =
                '<i class="fa-solid fa-play"></i> Music On';

        }

    });


    // Update button when audio finishes
    backgroundMusic.addEventListener("ended", function() {

        musicButton.innerHTML =
            '<i class="fa-solid fa-play"></i> Music On';

    });

}
