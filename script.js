// =====================================
// NOVA MOBILE - COMPLETE JAVASCRIPT
// =====================================


// 1. MOBILE MENU

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });
}


// 2. SEARCH FUNCTION

const searchButton = document.querySelector(
    '.nav-icons button[aria-label="Search"]'
);

if (searchButton) {
    searchButton.addEventListener("click", function () {

        const searchValue = prompt("Search for a product:");

        if (searchValue === null) return;

        const searchText = searchValue.toLowerCase().trim();
        const products = document.querySelectorAll(".product-card");

        let found = false;

        products.forEach(function (product) {

            const productName =
                product.querySelector("h3")?.textContent.toLowerCase() || "";

            if (searchText === "" || productName.includes(searchText)) {
                product.style.display = "";
                found = true;
            } else {
                product.style.display = "none";
            }

        });

        if (!found) {
            alert("No matching products found!");
        }

        document.getElementById("shop")?.scrollIntoView({
            behavior: "smooth"
        });

    });
}


// 3. SHOPPING CART

let cart = [];

const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.querySelector(".cart-count");

const cartButton = document.querySelector(
    '.nav-icons button[aria-label="Cart"]'
);

const closeCart = document.getElementById("closeCart");
const checkoutBtn = document.getElementById("checkoutBtn");


// ADD TO CART

document.querySelectorAll(".add-cart").forEach(function (button) {

    button.addEventListener("click", function () {

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const nameElement = productCard.querySelector("h3");
        const imageElement = productCard.querySelector("img");

        const productName = nameElement
            ? nameElement.textContent.trim()
            : "NOVA Product";

        const productImage = imageElement
            ? imageElement.src
            : "";

        const priceText = productCard.innerText.match(/₹\s*[\d,]+/);

        const productPrice = priceText
            ? Number(priceText[0].replace(/[₹,\s]/g, ""))
            : 0;

        const existingProduct = cart.find(function (item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: productName,
                image: productImage,
                price: productPrice,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "Added ✓";

        setTimeout(function () {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});


// UPDATE CART DISPLAY

function updateCart() {

    if (!cartItems || !cartTotal || !cartCount) return;

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-cart";

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-cart-shopping";

        const heading = document.createElement("h3");
        heading.textContent = "Your cart is empty!";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Add some products to get started.";

        empty.append(icon, heading, paragraph);
        cartItems.appendChild(empty);

    }


    cart.forEach(function (item, index) {

        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        const itemBox = document.createElement("div");
        itemBox.className = "cart-item";

        // PRODUCT IMAGE

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        // PRODUCT INFORMATION

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            "₹" + item.price.toLocaleString("en-IN");

        // QUANTITY CONTROLS

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minusButton = document.createElement("button");
        minusButton.textContent = "-";
        minusButton.dataset.action = "minus";
        minusButton.dataset.index = index;

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.dataset.action = "plus";
        plusButton.dataset.index = index;

        controls.append(minusButton, quantity, plusButton);

        info.append(name, price, controls);

        // REMOVE BUTTON

        const removeButton = document.createElement("button");
        removeButton.className = "remove-item";
        removeButton.dataset.action = "remove";
        removeButton.dataset.index = index;

        const trashIcon = document.createElement("i");
        trashIcon.className = "fa-solid fa-trash";

        removeButton.appendChild(trashIcon);

        // ADD ALL ELEMENTS

        itemBox.append(image, info, removeButton);

        cartItems.appendChild(itemBox);

    });


    cartTotal.textContent =
        "₹" + total.toLocaleString("en-IN");

    cartCount.textContent = totalQuantity;

}


// QUANTITY AND REMOVE BUTTONS

if (cartItems) {

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        if (!cart[index]) return;

        if (action === "plus") {
            cart[index].quantity++;
        }

        if (action === "minus") {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

        }

        if (action === "remove") {
            cart.splice(index, 1);
        }

        updateCart();

    });

}


// OPEN CART

if (cartButton && cartOverlay) {

    cartButton.addEventListener("click", function () {
        cartOverlay.classList.add("active");
    });

}


// CLOSE CART

if (closeCart && cartOverlay) {

    closeCart.addEventListener("click", function () {
        cartOverlay.classList.remove("active");
    });

}


// CLICK OUTSIDE TO CLOSE

if (cartOverlay) {

    cartOverlay.addEventListener("click", function (event) {

        if (event.target === cartOverlay) {
            cartOverlay.classList.remove("active");
        }

    });

}


// CHECKOUT

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your shopping cart is empty!");
            return;
        }

        alert(
            "Thank you for exploring NOVA MOBILE! " +
            "Online checkout is not connected in this demo website."
        );

    });

}

updateCart();


// 4. ACCOUNT BUTTON

const accountButton = document.querySelector(
    '.nav-icons button[aria-label="Account"]'
);

if (accountButton) {

    accountButton.addEventListener("click", function () {
        alert("Welcome to NOVA MOBILE! Account login is coming soon.");
    });

}


// 5. NEWSLETTER

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you for subscribing to NOVA MOBILE!");

        newsletterForm.reset();

    });

}


// 6. FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", function () {

        const isOpen = item.classList.contains("active");

        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("active");

            const otherQuestion =
                otherItem.querySelector(".faq-question");

            if (otherQuestion) {
                otherQuestion.setAttribute("aria-expanded", "false");
            }

        });

        if (!isOpen) {

            item.classList.add("active");

            question.setAttribute("aria-expanded", "true");

        }

    });

});


// 7. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .brand-card, .section-heading, .why-card"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(30px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 700,
                        easing: "ease-out",
                        fill: "both"
                    }
                );

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

}


// 8. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.className = "back-to-top";
backToTop.style.display = "none";

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 9. FOOTER YEAR

const yearElement = document.querySelector(".current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 10. ANIMATED STATISTICS COUNTER

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = Number(counter.dataset.target);

                let current = 0;

                const increment = Math.max(1, Math.ceil(target / 100));

                const timer = setInterval(function () {

                    current += increment;

                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }

                    counter.textContent =
                        current.toLocaleString("en-IN");

                }, 20);

                counterObserver.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

}


// 11. SCROLL PROGRESS BAR

window.addEventListener("scroll", function () {

    const progressBar = document.getElementById("scrollProgress");

    if (!progressBar) return;

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

});


// WEBSITE LOADED

console.log("NOVA MOBILE Website Loaded Successfully!");