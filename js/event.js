// =====================================================
// event.js - match page
//   1. list of the 8 stands (filter by price)
//   2. three-dot menu on the stadium picture
// =====================================================

showSteps(1);

// the colour circle next to each stand name follows the price
function colourOf(price) {
  if (price >= 19000) return "gold";
  if (price >= 12000) return "silver";
  return "bronze";
}

// ---------- show the stands ----------
function showStands() {
  const max = Number(document.getElementById("max").value);   // 0 = no limit

  // keep the stands that are cheap enough
  const list = [];
  for (let i = 0; i < stands.length; i++) {
    if (max === 0 || stands[i].price <= max) {
      list.push(stands[i]);
    }
  }
  sortByPrice(list);

  let html = "";
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const firstRow = s.rows[0];
    const lastRow = s.rows[s.rows.length - 1];

    html += `
      <div class="offer">
        <div>
          <h3><span class="dot ${colourOf(s.price)}"></span>Stand ${s.num} · ${s.name}</h3>
          <p class="offer-sub">Rows ${firstRow} to ${lastRow}</p>
          <ul class="offer-facts">
            <li>${s.view}</li>
            <li>${freeSeats(s)} seats left</li>
          </ul>
        </div>
        <div class="offer-buy">
          <p class="offer-price">${rupees(s.price)}<span>per seat</span></p>
          <select id="qty-${s.num}">
            <option value="1">1 seat</option>
            <option value="2">2 seats</option>
            <option value="3">3 seats</option>
            <option value="4">4 seats</option>
          </select>
          <button class="btn btn-gold" onclick="chooseStand(${s.num})">Choose seats</button>
        </div>
      </div>`;
  }

  document.getElementById("offer-list").innerHTML = html;
  document.getElementById("count").textContent = list.length;
}

// "Choose seats" button: remember the stand, then open the seats page
function chooseStand(number) {
  save("stand", number);
  save("qty", document.getElementById("qty-" + number).value);
  location.href = "seats.html";
}

// three-dot button: show or hide the menu
function toggleMenu() {
  const menu = document.getElementById("dots-menu");
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

showStands();
