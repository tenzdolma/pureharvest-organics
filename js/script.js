// Mobile navigation functionality

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

}

// =================================
// Product catalogue
// =================================

const products = [

    {
        id: 1,
        name: "Organic Apples",
        category: "fruits",
        price: 5.99,
        unit: "1 kg",
        image: "images/apples.jpg",
        description: "Crisp, juicy and naturally sweet."
    },

    {
        id: 2,
        name: "Organic Bananas",
        category: "fruits",
        price: 4.49,
        unit: "1 kg",
        image: "images/bananas.jpg",
        description: "A naturally delicious everyday snack."
    },

    {
        id: 3,
        name: "Organic Strawberries",
        category: "fruits",
        price: 6.99,
        unit: "1 punnet",
        image: "images/strawberries.jpg",
        description: "Sweet and colourful seasonal berries."
    },

    {
        id: 4,
        name: "Organic Carrots",
        category: "vegetables",
        price: 3.99,
        unit: "1 kg",
        image: "images/carrots.jpg",
        description: "Fresh and crunchy kitchen essentials."
    },

    {
        id: 5,
        name: "Organic Broccoli",
        category: "vegetables",
        price: 4.99,
        unit: "1 kg",
        image: "images/broccoli.jpg",
        description: "Fresh greens for wholesome meals."
    },

    {
        id: 6,
        name: "Organic Tomatoes",
        category: "vegetables",
        price: 5.49,
        unit: "1 kg",
        image: "images/tomatoes.jpg",
        description: "Juicy tomatoes full of natural flavour."
    },

    {
        id: 7,
        name: "Organic Brown Rice",
        category: "pantry",
        price: 8.99,
        unit: "1 kg",
        image: "images/rice.jpg",
        description: "A wholesome wholegrain pantry essential."
    },

    {
        id: 8,
        name: "Organic Rolled Oats",
        category: "pantry",
        price: 6.49,
        unit: "500 g",
        image: "images/oats.jpg",
        description: "Perfect for a nourishing breakfast."
    },

    {
        id: 9,
        name: "Organic Honey",
        category: "pantry",
        price: 12.99,
        unit: "500 g",
        image: "images/honey.jpg",
        description: "Golden sweetness for everyday enjoyment."
    }

];


// =================================
// Shopping cart storage
// =================================

function getCart() {

    try {

        const savedCart = JSON.parse(
            localStorage.getItem("pureHarvestCart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.filter(item =>
            item &&
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );

    } catch (error) {

        return [];

    }

}

function saveCart(cart) {

    try {

        localStorage.setItem(
            "pureHarvestCart",
            JSON.stringify(cart)
        );

        updateCartCount();

        return true;

    } catch (error) {

        return false;

    }

}


// =================================
// Update shopping cart count
// =================================

function updateCartCount() {

    const cart = getCart();

    const totalItems = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

}


// =================================
// Add product to shopping cart
// =================================

function addToCart(productId) {

    const product = products.find(function (item) {

        return item.id === productId;

    });

    if (!product) {
        return;
    }

    const cart = getCart();

    const existingItem = cart.find(function (item) {

        return item.id === productId;

    });

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    const saved = saveCart(cart);

    const message = document.getElementById("cart-message");

    if (message) {

        message.textContent = saved
            ? product.name + " added to your cart."
            : "Unable to save your cart. Please check your browser settings.";

    }

}


// =================================
// Display product cards
// =================================

const productGrid = document.getElementById("product-grid");

const searchInput = document.getElementById("product-search");

const categoryFilter = document.getElementById("category-filter");

const productResults = document.getElementById("product-results");


function renderProducts(productList) {

    if (!productGrid) {
        return;
    }

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productResults.textContent = "No products found.";

        return;

    }

    productResults.textContent =
        productList.length + " product(s) found.";

    productList.forEach(function (product) {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p class="product-price">
                    $${product.price.toFixed(2)}
                    <span class="product-unit">
                        / ${product.unit}
                    </span>
                </p>

                <button class="btn add-to-cart"
                        type="button"
                        aria-label="Add ${product.name} to cart">
                    Add to Cart
                </button>

            </div>
        `;

        card.querySelector(".add-to-cart")
            .addEventListener("click", function () {

                addToCart(product.id);

            });

        productGrid.appendChild(card);

    });

}


// =================================
// Product search and filtering
// =================================

function filterProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function (product) {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    renderProducts(filteredProducts);

}


// =================================
// Initialise Products page
// =================================

if (productGrid && searchInput && categoryFilter) {

    // Read category from homepage links

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const category = urlParams.get("category");

    if (["fruits", "vegetables", "pantry"].includes(category)) {

        categoryFilter.value = category;

    }

    searchInput.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

    filterProducts();

}

updateCartCount();



// =================================
// Shopping cart page elements
// =================================

const cartItemsContainer = document.getElementById("cart-items");

const cartSubtotal = document.getElementById("cart-subtotal");

const deliveryCost = document.getElementById("delivery-cost");

const cartTotal = document.getElementById("cart-total");

const clearCartButton = document.getElementById("clear-cart");

const checkoutButton = document.getElementById("checkout-btn");

const cartStatus = document.getElementById("cart-status");


// =================================
// Format Australian dollar prices
// =================================

function formatPrice(amount) {

    return "$" + amount.toFixed(2);

}


// =================================
// Display shopping cart
// =================================

function renderCart() {

    if (!cartItemsContainer) {
        return;
    }

    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    let subtotal = 0;

    // Display an empty cart message

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">

                <h3>Your cart is empty</h3>

                <p>Discover our fresh organic products
                   and add your favourites to your basket.</p>

                <a href="products.html" class="btn">
                    Explore Products
                </a>

            </div>
        `;

    }

    // Display each selected product

    cart.forEach(function (item) {

        const product = products.find(function (product) {

            return product.id === item.id;

        });

        if (!product) {
            return;
        }

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;

        const cartItem = document.createElement("article");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}">

            <div class="cart-item-details">

                <h3>${product.name}</h3>

                <p>
                    ${formatPrice(product.price)} / ${product.unit}
                </p>

                <div class="quantity-controls">

                    <button class="quantity-btn decrease-btn"
                            type="button"
                            aria-label="Decrease quantity of ${product.name}"
                            ${item.quantity === 1 ? "disabled" : ""}>
                        −
                    </button>

                    <span class="quantity-number"
                          aria-label="Quantity ${item.quantity}">
                        ${item.quantity}
                    </span>

                    <button class="quantity-btn increase-btn"
                            type="button"
                            aria-label="Increase quantity of ${product.name}">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                        type="button"
                        aria-label="Remove ${product.name} from cart">
                    Remove
                </button>

            </div>

            <p class="cart-item-total">
                ${formatPrice(itemTotal)}
            </p>
        `;

        cartItem.querySelector(".decrease-btn")
            .addEventListener("click", function () {

                changeQuantity(product.id, -1);

            });

        cartItem.querySelector(".increase-btn")
            .addEventListener("click", function () {

                changeQuantity(product.id, 1);

            });

        cartItem.querySelector(".remove-btn")
            .addEventListener("click", function () {

                removeFromCart(product.id);

            });

        cartItemsContainer.appendChild(cartItem);

    });


    // Calculate delivery and total price

    subtotal = Math.round(subtotal * 100) / 100;

    let delivery = 0;

    if (subtotal > 0 && subtotal < 50) {

        delivery = 5.99;

    }

    const total = subtotal + delivery;

    cartSubtotal.textContent = formatPrice(subtotal);

    deliveryCost.textContent =
        subtotal >= 50 ? "FREE" : formatPrice(delivery);

    cartTotal.textContent = formatPrice(total);

    clearCartButton.hidden = cart.length === 0;

    checkoutButton.disabled = cart.length === 0;

}


// =================================
// Increase or decrease quantities
// =================================

function changeQuantity(productId, amount) {

    const cart = getCart();

    const item = cart.find(function (item) {

        return item.id === productId;

    });

    if (item) {

        item.quantity += amount;

        if (item.quantity < 1) {

            item.quantity = 1;

        }

        if (saveCart(cart)) {

            renderCart();

            cartStatus.textContent =
                "Quantity updated to " + item.quantity + ".";

            // Restore keyboard focus after updating the cart

            const updatedIndex = cart.findIndex(
                entry => entry.id === productId
            );

            const updatedCard =
                cartItemsContainer.children[updatedIndex];

            if (updatedCard) {

                const selector = amount > 0
                    ? ".increase-btn"
                    : ".decrease-btn";

                const updatedButton =
                    updatedCard.querySelector(selector);

                if (updatedButton.disabled) {

                    updatedCard.querySelector(".increase-btn").focus();

                } else {

                    updatedButton.focus();

                }

            }

        } else {

            cartStatus.textContent = "Unable to update the cart.";

        }

    }

}


// =================================
// Remove a product
// =================================

function removeFromCart(productId) {

    const updatedCart = getCart().filter(function (item) {

        return item.id !== productId;

    });

    if (saveCart(updatedCart)) {

        renderCart();

        cartStatus.textContent = "Product removed from your cart.";

        const nextRemoveButton =
            cartItemsContainer.querySelector(".remove-btn");

        if (nextRemoveButton) {

            nextRemoveButton.focus();

        } else {

            document.querySelector(".continue-shopping").focus();

        }

    } else {

        cartStatus.textContent = "Unable to remove the product.";

    }

}


// =================================
// Clear shopping cart
// =================================

if (clearCartButton) {

    clearCartButton.addEventListener("click", function () {

        const confirmed = window.confirm(
            "Are you sure you want to clear your shopping cart?"
        );

        if (confirmed) {

            if (saveCart([])) {

                renderCart();

                cartStatus.textContent =
                    "Your shopping cart has been cleared.";

                document.querySelector(".continue-shopping").focus();

            } else {

                cartStatus.textContent = "Unable to clear the cart.";

            }

        }

    });

}


// =================================
// Demonstration checkout
// =================================

if (checkoutButton) {

    checkoutButton.addEventListener("click", function () {

        const cart = getCart();

        if (cart.length === 0) {
            return;
        }

        const confirmed = window.confirm(
            "Complete this demonstration checkout? " +
            "No real payment will be collected."
        );

        if (confirmed) {

            if (saveCart([])) {

                renderCart();

                cartStatus.textContent =
                    "Thank you for shopping with PureHarvest! " +
                    "Your demonstration checkout is complete.";

                document.querySelector(".continue-shopping").focus();

            } else {

                cartStatus.textContent =
                    "Unable to complete demonstration checkout.";

            }

        }

    });

}


// =================================
// Initialise shopping cart page
// =================================

if (cartItemsContainer) {

    renderCart();

}


// =================================
// Contact form validation
// =================================

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


if (contactForm) {

    // JavaScript handles the demonstration submission

    contactForm.noValidate = true;
    contactForm.querySelector(".submit-btn").disabled = false;

    contactForm.addEventListener("submit", function (event) {

        // Prevent actual form submission

        event.preventDefault();

        formStatus.textContent = "";
        formStatus.classList.remove("error");

        const fullName = document
            .getElementById("full-name");

        const email = document
            .getElementById("email");

        const subject = document
            .getElementById("subject");

        const message = document
            .getElementById("message");


        // Check the customer's name

        if (fullName.value.trim().length < 2) {

            showFormError(
                "Please enter your full name.",
                fullName
            );

            return;

        }


        // Check the email address

        if (!email.value.trim() || !email.validity.valid) {

            showFormError(
                "Please enter a valid email address.",
                email
            );

            return;

        }


        // Check the selected subject

        if (subject.value === "") {

            showFormError(
                "Please select a subject.",
                subject
            );

            return;

        }


        // Check the message length

        if (message.value.trim().length < 10) {

            showFormError(
                "Please enter a message of at least 10 characters.",
                message
            );

            return;

        }


        // Check other HTML validation requirements

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        // Display successful demonstration message

        formStatus.textContent =
            "Thank you, " + fullName.value.trim() +
            "! Your demonstration form was completed successfully. " +
            "No message has been transmitted.";

        contactForm.reset();

    });


    // Reusable validation error function

    function showFormError(errorMessage, field) {

        formStatus.textContent = errorMessage;

        formStatus.classList.add("error");

        field.focus();

    }

}


// =================================
// Interactive photo gallery
// =================================

const galleryDialog =
    document.getElementById("gallery-dialog");

const galleryButtons =
    document.querySelectorAll(".gallery-button");

const galleryLargeImage =
    document.getElementById("gallery-large-image");

const galleryCaption =
    document.getElementById("gallery-caption");

const closeGalleryButton =
    document.getElementById("close-gallery");


if (galleryDialog && closeGalleryButton) {

    let lastGalleryButton = null;

    // Open the enlarged photograph

    galleryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button.querySelector("img");

            const caption = button
                .closest("figure")
                .querySelector("figcaption");

            lastGalleryButton = button;

            galleryLargeImage.src = image.src;

            galleryLargeImage.alt = image.alt;

            galleryCaption.textContent =
                caption.textContent;

            galleryDialog.showModal();

            closeGalleryButton.focus();

        });

    });


    // Close the enlarged photograph

    closeGalleryButton.addEventListener("click", function () {  

        galleryDialog.close();

    });


    // Restore keyboard focus after closing

    galleryDialog.addEventListener("close", function () {

        if (lastGalleryButton) {

            lastGalleryButton.focus();

        }

    });

}
