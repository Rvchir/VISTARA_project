// =====================================================
// seats.js - seat picking page
//   1. show which stand we are in
//   2. make the rows and seats with loops (free seats only)
//   3. click a seat = pick / un-pick, totals change
// =====================================================

showSteps(2);

// ---------- 1. the stand saved by the page before ----------
const stand = stands[Number(read("stand", "1")) - 1];

document.getElementById("stand-num").textContent = stand.num;
document.getElementById("stand-name").textContent = stand.name;
document.getElementById("stand-view").textContent = stand.view;
document.getElementById("stand-price").textContent = rupees(stand.price);

// ---------- 2. rows and seats ----------
function makeSeatMap() {
  let html = "";

  // one line for every row letter of this stand
  for (let r = 0; r < stand.rows.length; r++) {
    const letter = stand.rows[r];
    let seatsHtml = "";

    // one box for every FREE seat in the row (sold seats are skipped)
    for (let n = 1; n <= stand.seats; n++) {
      if (!isSold(stand, letter, n)) {
        seatsHtml += `<button class="seat" data-id="${letter}${n}" onclick="clickSeat(this)">${n}</button>`;
      }
    }

    html += `<div class="row"><span class="row-letter">${letter}</span>${seatsHtml}</div>`;
  }

  document.getElementById("seat-map").innerHTML = html;
}

// ---------- 3. pick / un-pick a seat ----------
function clickSeat(button) {
  button.classList.toggle("picked");     // adds the class, or removes it if it is there
  updateTotals();
}

function updateTotals() {
  const picked = document.querySelectorAll(".seat.picked");

  const subtotal = picked.length * stand.price;
  const fee = picked.length * bookingFee;

  document.getElementById("t-count").textContent = picked.length;
  document.getElementById("t-sub").textContent = rupees(subtotal);
  document.getElementById("t-fee").textContent = rupees(fee);
  document.getElementById("t-total").textContent = rupees(subtotal + fee);

  // show the button only when at least one seat is picked
  if (picked.length > 0) {
    document.getElementById("t-go").style.display = "inline-block";
    document.getElementById("t-empty").style.display = "none";
  } else {
    document.getElementById("t-go").style.display = "none";
    document.getElementById("t-empty").style.display = "block";
  }
}

// "Continue to payment": remember the seats, then go on
function goToCheckout() {
  const picked = document.querySelectorAll(".seat.picked");
  const ids = [];

  for (let i = 0; i < picked.length; i++) {
    ids.push(picked[i].dataset.id);       // for example "C12"
  }

  save("seats", ids.join(","));           // for example "C12,C13"
  location.href = "checkout.html";
}

makeSeatMap();
updateTotals();
