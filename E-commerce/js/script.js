document.addEventListener("DOMContentLoaded", function () {

  let form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let msg = document.getElementById("contact-msg");

      msg.innerText = "Message sent successfully";
      msg.style.color = "green";

      form.reset();
    });
  }

});

// login-form
document.addEventListener("DOMContentLoaded", function () {

  let form = document.getElementById("login-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;

      let msg = document.getElementById("login-msg");

      if (email === "test@gmail.com" && password === "1234") {
        msg.innerText = "Login Successful";
        msg.style.color = "green";
      } else {
        msg.innerText = "Invalid Email or Password";
        msg.style.color = "red";
      }
    });
  }

});

// Checkout
document.addEventListener("DOMContentLoaded", function () {
  let form = document.getElementById("checkout-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value;
      let phone = document.getElementById("phone").value;
      let address = document.getElementById("address").value;

      if (name === "" || phone === "" || address === "") {
        alert("Please fill all fields!");
        return;
      }

      localStorage.removeItem("cart");

      document.getElementById("message").innerText =
        "Your order has been placed successfully";

      form.reset();
    });
  }
});


// cart
function addToCart(name, price) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
    quantity: 1
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}

//  displayCart
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");
  let total = 0;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: $${item.price}</p>

        <button onclick="changeQuantity(${index}, 1)">+</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, -1)">-</button>

        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

//  changeQuantity
function changeQuantity(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

//  removeItem
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
displayCart();


