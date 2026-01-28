const cart = [
    {GamingTime:`${hours}`,price: 150 * `${hours}` }
]
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

let total = 0;
cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    cartItemsContainer.appendChild(li);
    total += item.price;
});
cartTotalEl.textContent = total.toFixed(2);
const stripe = Stripe(`${hours}`)
document.getElementById("submit-btn").addEventListener("click", () => {
    fetch("/create-checkout-session", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ cart })
    })
        .then(res => res.json())
        .then(data => {
            return stripe.redirectToCheckout({ sessionId: data.sessionId });
        })
        .catch(error => {
            console.error("Error:", error);
        });
});