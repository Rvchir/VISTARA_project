// =====================================================
// confirmation.js - ticket page: show what checkout.js saved
// =====================================================

showSteps(4);

const stand = stands[Number(read("stand", "1")) - 1];
const seatIds = read("seats", "A1,A2").split(",");
const orderNo = read("order", "VST-4471-092");

document.getElementById("order-no").textContent = orderNo;
document.getElementById("code-no").textContent = orderNo;
document.getElementById("email").textContent = read("email", "you@example.com");
document.getElementById("who").textContent = read("name", "Guest");
document.getElementById("stand").textContent = "Stand " + stand.num + " · " + stand.name;
document.getElementById("paid").textContent = rupees(Number(read("paid", 24300)));

// seats like "Row C seat 12" (loop over the list)
let seatText = "";
for (let i = 0; i < seatIds.length; i++) {
  if (i > 0) seatText += ", ";
  seatText += "Row " + seatIds[i][0] + " seat " + seatIds[i].slice(1);
}
document.getElementById("seats").textContent = seatText;
