 //  Fetch JSON and load products
fetch("blinkit.json")
    .then(res => res.json())
    .then(data => {
        product = data.products;
        loadCart();      // load UI
    });


// Render Cart Table
function loadCart() {
    const cartBody = document.getElementById("cartBody");

    cartBody.innerHTML = "";

    product.forEach((product, index) => {
        let subtotal = product.qty * product.price;

        cartBody.innerHTML += `
            <tr>
                <td><img src="${product.img}" class="product-img"></td>
                <td>${product.name}</td>
                <td>
                    <div class="qty-box">
                        <button class="qty-btn" onclick="decreaseQty(${index})">-</button>
                        <span class="qty-value">${product.qty}</span>
                        <button class="qty-btn" onclick="increaseQty(${index})">+</button>
                    </div>
                </td>
                <td>$${subtotal}</td>
            </tr>
        `;
    });
}


// Increase Quantity
function increaseQty(i) {
    product[i].qty++;
    loadCart();
}
function decreaseQty(i) {
    if (product[i].qty > 1) {
        product[i].qty--;
    }
    loadCart();
}
