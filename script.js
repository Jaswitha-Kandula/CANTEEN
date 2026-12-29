new Typed("#typed-text", {
  strings: [
    "Order your favourite food!",
    "Fresh food, happy campus!",
    "Good taste, great memories!"
  ],
  typeSpeed: 48,
  backSpeed: 28,
  backDelay: 1300,
  loop: true
});
if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 34,
        density: { enable: true, value_area: 900 }
      },
      color: { value: "#e9a16d" },
      shape: { type: "circle" },
      opacity: { value: 0.35, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 145,
        color: "#d9b99b",
        opacity: 0.22,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out"
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: { opacity: 0.45 }
        },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
}

// Menu items
const menu = {
  biryani: { name: "Chicken Biryani", price: 150 },
  friedrice: { name: "Veg Fried Rice", price: 80 },
  dosa: { name: "Masala Dosa", price: 60 },
  samosa: { name: "Samosa (2 pcs)", price: 30 },
  meals: { name: "South Indian Meals", price: 100 },
  lime: { name: "Fresh Lime Soda", price: 35 }
};

// Shopping cart
const cart = {};

// Currency format
const money = amount =>
  "₹" + amount.toFixed(2).replace(/\.00$/, "");

// Add food to cart
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;

  renderCart();

  console.log(
    "Added to cart:",
    menu[id].name,
    "Quantity:",
    cart[id]
  );
}

// Change item quantity
function changeQuantity(id, change) {
  cart[id] = (cart[id] || 0) + change;

  if (cart[id] <= 0) {
    delete cart[id];
  }

  renderCart();
}

// Calculate bill
function calculateBill() {
  const subtotal = Object.keys(cart).reduce(
    (sum, id) =>
      sum + menu[id].price * cart[id],
    0
  );

  const gst = subtotal * 0.05;
  const discount = subtotal * 0.05;

  return {
    subtotal,
    gst,
    discount,
    total: subtotal + gst - discount
  };
}

// Display cart and bill
function renderCart() {
  const container = document.getElementById("cart-items");
  const ids = Object.keys(cart);

  document.getElementById("cart-count").textContent =
    ids.reduce((sum, id) => sum + cart[id], 0);

  if (ids.length === 0) {
    container.innerHTML =
      '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
  } else {
    container.innerHTML = ids.map(id => `
      <div class="cart-row">
        <div>
          <strong>${menu[id].name}</strong>
          <small>${money(menu[id].price)} each</small>
        </div>

        <div class="quantity">
          <button onclick="changeQuantity('${id}', -1)">−</button>
          <span>${cart[id]}</span>
          <button onclick="changeQuantity('${id}', 1)">+</button>
        </div>

        <span class="row-price">
          ${money(menu[id].price * cart[id])}
        </span>
      </div>
    `).join("");
  }

  const bill = calculateBill();

  document.getElementById("subtotal").textContent =
    money(bill.subtotal);

  document.getElementById("gst").textContent =
    money(bill.gst);

  document.getElementById("discount").textContent =
    "−" + money(bill.discount);

  document.getElementById("total").textContent =
    money(bill.total);
}

// Add-to-cart click events
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.id);
  });
});

// Filter food menu
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    document.querySelectorAll(".food-card").forEach(card => {
      card.style.display =
        filter === "all" ||
        card.dataset.category === filter
          ? ""
          : "none";
    });
  });
});

// Clear cart
document.getElementById("clear-cart").addEventListener("click", () => {

  if (Object.keys(cart).length === 0) {
    alert("Your cart is already empty.");
    return;
  }

  if (confirm("Do you want to remove all items from your cart?")) {

    Object.keys(cart).forEach(id => {
      delete cart[id];
    });

    renderCart();
  }
});
document.getElementById("checkout-btn").addEventListener("click", () => {

  if (Object.keys(cart).length === 0) {
    alert("Please add at least one food item before confirming your order.");
    return;
  }

  const customer = prompt(
    "Please enter your name to confirm the order:"
  );

  if (customer === null) return;

  if (customer.trim() === "") {
    alert("Name cannot be empty. Please try again.");
    return;
  }

  const bill = calculateBill();

  const orderItems = Object.keys(cart)
    .map(id => `${menu[id].name} x ${cart[id]}`)
    .join("\n");

  alert(
    `Thank you, ${customer.trim()}!\n\n` +
    `Your RUCHICAN order is confirmed.\n\n` +
    `${orderItems}\n\n` +
    `Total: ${money(bill.total)}\n\n` +
    `Please collect your order at the canteen counter.`
  );

  console.log(
    "Order confirmed for:",
    customer.trim(),
    "Bill:",
    bill
  );

  Object.keys(cart).forEach(id => {
    delete cart[id];
  });

  renderCart();
});
if (window.VanillaTilt) {
  VanillaTilt.init(
    document.querySelectorAll("[data-tilt]"),
    {
      max: 7,
      speed: 450,
      glare: true,
      "max-glare": 0.12
    }
  );
}

// Initial cart display
renderCart();