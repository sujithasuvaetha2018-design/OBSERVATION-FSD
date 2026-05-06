let cart = [];
let total = 0;

function addToCart(name, price, image) {

    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (!found) {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {

    let cartDiv = document.getElementById("cartItems");
    cartDiv.innerHTML = "";

    total = 0;

    for (let i = 0; i < cart.length; i++) {

        total += cart[i].price * cart[i].quantity;

        let item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <img src="${cart[i].image}">
            <div class="cart-details">
                <p><b>${cart[i].name}</b></p>
                <p>₹${cart[i].price}</p>
                <p>
    <button onclick="decreaseQuantity(${i})">-</button>
    ${cart[i].quantity}
    <button onclick="increaseQuantity(${i})">+</button>
</p>

                <button class="remove-btn" onclick="removeItem(${i})">
                    Remove
                </button>
            </div>
        `;

        cartDiv.appendChild(item);
    }

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function increaseQuantity(index) {
    cart[index].quantity++;
    updateCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}
