// =====================================================
// checkout.js - payment page
//   1. read the picked seats   2. show the order   3. check the form and pay
// =====================================================

showSteps(3);

// ---------- 1. the stand and seats saved by the seats page ----------
const stand = stands[Number(read("stand", "1")) - 1];
const seatIds = read("seats", "A1,A2").split(",");

// ---------- 2. the order summary ----------
const subtotal = seatIds.length * stand.price;
const fee = seatIds.length * bookingFee;
const total = subtotal + fee;

let lines = "";
for (let i = 0; i < seatIds.length; i++) {
  const row = seatIds[i][0];                 // first letter = row
  const number = seatIds[i].slice(1);        // the rest = seat number
  lines += `<div class="line"><span>Stand ${stand.num}, row ${row}, seat ${number}</span><b>${rupees(stand.price)}</b></div>`;
}
lines += `<div class="line"><span>Booking fee, ${seatIds.length} seats</span><b>${rupees(fee)}</b></div>`;
lines += `<div class="line total"><span>Total</span><b>${rupees(total)}</b></div>`;

document.getElementById("order-lines").innerHTML = lines;
document.getElementById("pay").textContent = "Pay " + rupees(total);

// ---------- 3. the Pay button ----------
function pay() {
  const first = document.getElementById("fn").value;
  const last = document.getElementById("ln").value;
  const email = document.getElementById("em").value;

  // every box has its rule in checkout.html; show the message of the first wrong one
  const ids = ["fn", "ln", "em", "ph", "card", "exp", "cvc", "terms"];
  for (let i = 0; i < ids.length; i++) {
    const box = document.getElementById(ids[i]);
    if (!box.checkValidity()) {
      alert(box.title);
      box.focus();
      return;
    }
  }

  // the card must not be expired: it works until the end of its month
  const [month, year] = document.getElementById("exp").value.split("/").map(Number);
  if (new Date(2000 + year, month) <= new Date()) {
    alert("This card has expired.");
    return;
  }
  // make an order number like VST-4471-092
  const orderNo = "VST-" + Math.floor(1000 + Math.random() * 9000) + "-" + Math.floor(100 + Math.random() * 900);

  save("name", first + " " + last);
  save("email", email);
  save("paid", total);
  save("order", orderNo);
  save("seats", seatIds.join(","));
  location.href = "confirmation.html";
}

// ---------- seat hold countdown: 10 minutes ----------
let secondsLeft = 10 * 60;

function tick() {
  secondsLeft = secondsLeft - 1;
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  let secondsText = seconds;
  if (seconds < 10) secondsText = "0" + seconds;
  document.getElementById("timer").textContent = minutes + ":" + secondsText;

  if (secondsLeft <= 0) {
    clearInterval(timerId);
    document.getElementById("timer").textContent = "0:00 - time is up, please pick again";
  }
}
const timerId = setInterval(tick, 1000);
