const cartIcon  = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");
cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));

// iska use sabhi produts ko add to acrt me jodne ke liye kiya jata hai

// यह फ़ंक्शन कार्ट के नंबर को अपडेट करेगा
function updateCartCount(count) {
    // अपनी HTML क्लास के हिसाब से ".cart-count" का नाम बदल लें
    const cartIconCount = document.querySelector(".cart-count"); 
    
    // अगर वह एलिमेंट HTML में मिल जाता है, तो उसका टेक्स्ट बदलें
    if (cartIconCount) {
        cartIconCount.innerText = count;
    }
}



const addCartButtons = document.querySelectorAll(".add-cart");
// iska use prodocts ko cart me store karne ke liye kiya jata hai
addCartButtons.forEach(button => {
    button.addEventListener("click",event => {
        const productBox = event.target.closest(".product-box");
        addToCart(productBox);
    });
});

const cartContent = document.querySelector(".cart-content");
// is function ka use shopping cart me ek products elemente jodene ke liye kiya jata hai
// products ka nam price milne kie liya kiya jata hai

const addToCart = productBox => {
    const prodoctImgsrc = productBox.querySelector("img").src;
     const prodoctTitle = productBox.querySelector(".product-title").textContent;
const prodocPrice = productBox.querySelector(".price").textContent;

// cart me ek he products ko bar bar na addd karne ke liyr


    const cartItems = cartContent.querySelectorAll(".cart-product-title");

    for (let item of cartItems) {
        if (item.textContent.trim().toLowerCase() === prodoctTitle.trim().toLowerCase()) {
            alert("This item is already in the cart.");
            return; // Agar match mil gaya toh yahin Ruk jao! Aage ka code chalne hi mat do.
        }
    }
    


const cartBox = document.createElement("div");
cartBox.classList.add("cart-box");
cartBox.innerHTML = `
<img src="${prodoctImgsrc}" class="cart-img">
            <div class="cart-detail">
                <h2 class="cart-product-title">${prodoctTitle}</h2>
                <span class="cart-price">${prodocPrice}</span>
                <div class="cart-quanity">
                    <button id="decrement">-</button>
                    <span class="number">1</span>
                    <button id="increment">+</button>
                    <i class="fa-solid fa-trash-can cart-remove"></i>
                
`;

cartContent.appendChild(cartBox);
cartBox.querySelector(".cart-remove").addEventListener("click", () => {
    cartBox.remove();
    updateTotalPrice();
    
});

// FIX 1: Naya item add hote hi Total Price Update hoga
    updateTotalPrice();
};


// Cart ke andar event listener (Plus / Minus / Remove ke liye)
cartContent.addEventListener("click", event => {
    const target = event.target;

    // Cart Box (Parent Element) dhundho jahan click hua hai
    const cartBox = target.closest(".cart-box");
    if (!cartBox) return; // Agar cart box ke bahar click hua toh return kar jao

    // Current item ke UI elements ko select karo
    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");
    
    // Total quantity ko number mein convert karo
    let quantity = parseInt(numberElement.textContent);

    // -----------------------------------------------------------
    // DECREMENT (-) BUTTON LOGIC
    // -----------------------------------------------------------
    if (target.id === "decrement" || target.closest("#decrement")) {
        if (quantity > 1) {
            quantity--;
            numberElement.textContent = quantity;
        }

        // Agar quantity 1 ho jaye toh "-" button ka color light kardo
        if (quantity === 1) {
            decrementButton.style.color = "#999";
            decrementButton.style.cursor = "not-allowed"; // Mouse cursor disable dikhane ke liye
        }
    } 
    
    // -----------------------------------------------------------
    // INCREMENT (+) BUTTON LOGIC (Fixed "incerment" spelling typo)
    // -----------------------------------------------------------
    else if (target.id === "increment" || target.closest("#increment")) {
        quantity++;
        numberElement.textContent = quantity;

        // Minus button ko waapas dark/active kardo chunki quantity > 1 hai
        decrementButton.style.color = "#333";
        decrementButton.style.cursor = "pointer";
        updateTotalPrice(); 

    }
    
    updateCartcount();
});




   


const updateTotalPrice = () => {
    const totalPriceElement = document.querySelector(".total-price");
    const cartBoxes = cartContent.querySelectorAll(".cart-box");
    let total = 0;

    cartBoxes.forEach(cartBox => {
        // Step 1: Elements ko sahi variable names ke saath select karein
        const priceElement = cartBox.querySelector(".cart-price");
        const quantityElement = cartBox.querySelector(".number");

        if (priceElement && quantityElement) {
            // Step 2: Currency symbol (₹, $) hata kar number nikaalein
            const priceText = priceElement.textContent.replace(/[^0-9.]/g, "");
            const price = parseFloat(priceText) || 0;
            const quantity = parseInt(quantityElement.textContent) || 0;

            total += price * quantity;
        }
    });

    // Step 3: Screen par update karein
    if (totalPriceElement) {
        totalPriceElement.textContent = `₹${total.toFixed(2)}`;
    }
};

const buyButton = document.querySelector(".btn-buy");
buyButton.addEventListener("click", () => {
    const cartBoxes = cartContent.querySelectorAll(".cart-box");
    if (cartBoxes.length === 0) {
        alert("You cart is empty.Please add item to your cart before buying.");
        return;
    }
    cartBoxes.forEach(cartBox => cartBox.remove());
    cartItemCount = 0;
    updateCartCount(0);

    updateTotalPrice();

    alert("Thank you for your Purchase!");
})