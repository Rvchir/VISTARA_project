// =====================================================
// track.js - find my order: compare what was typed with the saved order
// =====================================================

function findOrder() {
  const typedOrder = document.getElementById("ord").value.trim().toUpperCase();
  const typedEmail = document.getElementById("oem").value.trim().toLowerCase();
  const result = document.getElementById("result");

  // check the format first (rules are in track.html)
  const orderBox = document.getElementById("ord");
  const emailBox = document.getElementById("oem");
  if (!orderBox.checkValidity()) { alert(orderBox.title); return; }
  if (!emailBox.checkValidity()) { alert(emailBox.title); return; }

  const savedOrder = read("order", "");
  const savedEmail = read("email", "").toLowerCase();

  if (typedOrder !== "" && typedOrder === savedOrder && typedEmail === savedEmail) {
    location.href = "confirmation.html";
  } else {
    result.textContent = "We could not find that order. Check the number and the email and try again.";
  }
}
