document.addEventListener("DOMContentLoaded", () => {
  const cart = getCart();
  if (!cart || cart.length === 0) {
    alert("Your cart is empty.");
    window.location.href = "events.html";
    return;
  }
  const eventsBox = document.getElementById("checkoutEvents");
  const totalEl = document.getElementById("checkoutTotal");
  let total = 0;
  eventsBox.innerHTML = "";
  cart.forEach(item => {
    total += Number(item.fee);
    const div = document.createElement("div");
    div.className = "order-item";
    div.innerHTML = `
            <span>${item.eventTitle}</span>
            <strong>₹${item.fee}</strong>
        `;
    eventsBox.appendChild(div);
  });
  totalEl.textContent = total;
});

async function proceedToPayment() {
  if (
    !document.getElementById("fullName") ||
    !document.getElementById("email") ||
    !document.getElementById("phone")
  ) {
    alert("Checkout form not loaded properly.");
    return;
  }
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  if (!name || !email || !phone) {
    alert("Please fill all details.");
    return;
  }
  localStorage.setItem(
    "psai_checkout_user",
    JSON.stringify({ name, email, phone })
  );
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + Number(i.fee), 0);
  try {
    const res = await fetch(
      `${API_URL}?createOrder=true&amount=${total}`
    );
    const data = await res.json();

    if (!data.success) {
      alert(data.error || "Unable to create payment order.");
      return;
    }

    const options = {
      key: data.key,
      amount: data.amount,
      currency: "INR",
      name: "Para Shooting Association of India",
      description: "Event Registration",
      order_id: data.orderId,
      prefill: { name, email, contact: phone },
      handler: function (response) {
        finalizeRegistration(response);
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error(err);
    alert("Payment initialization failed.");
  }
}

async function finalizeRegistration(payment) {
  const user = JSON.parse(localStorage.getItem("psai_checkout_user"));
  const cart = getCart();
  const files = {};
  async function addFile(id, key) {
    const input = document.getElementById(id);
    if (input && input.files.length > 0) {
      files[key] = {
        name: input.files[0].name,
        mimeType: input.files[0].type,
        data: await fileToBase64(input.files[0])
      };
    }
  }
  await addFile("photo", "photo");
  await addFile("idProof", "idProof");
  await addFile("pciCard", "pciCard");
  await addFile("stateLetter", "stateApproval");
  await addFile("mqsProof", "mqsProof");
  await addFile("medProof", "medProof");
  await addFile("parentSignature", "parentSignature");
  const payload = {
    payment,
    user,
    events: cart,
    files
  };
  const res = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!data.success) {
    alert("Payment successful, but registration failed.");
    return;
  }
  localStorage.removeItem("psai_cart");
  localStorage.removeItem("psai_checkout_user");
  alert(
    "Registration successful!\n\nRegistration Numbers:\n" +
    data.registrationNumbers.join("\n")
  );
  window.location.href = "index.html";
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}