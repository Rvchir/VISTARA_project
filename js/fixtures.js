// =====================================================
// fixtures.js - fixtures page
// shows the matches, filtered by competition, ground and search word
// =====================================================

let chosenType = "All";       // changed by the round buttons

// the word typed in the header search box (saved by common.js)
const searchWord = read("search", "").toLowerCase();
save("search", "");

// ---------- round buttons: All / League / Cup / Continental ----------
function chooseType(type, button) {
  chosenType = type;

  const chips = document.querySelectorAll(".chip");
  for (let i = 0; i < chips.length; i++) {
    chips[i].classList.remove("on");
  }
  button.classList.add("on");

  showFixtures();
}

// ---------- show the list ----------
function showFixtures() {
  const ground = document.getElementById("ground").value;
  const sortBy = document.getElementById("sort").value;

  // 1. keep only the matches that pass every filter
  const list = [];
  for (let i = 0; i < fixtures.length; i++) {
    const f = fixtures[i];

    if (chosenType !== "All" && f.type !== chosenType) continue;
    if (ground !== "All grounds" && f.venue.indexOf(ground) === -1) continue;
    if (searchWord !== "" && (f.match + f.venue + f.comp).toLowerCase().indexOf(searchWord) === -1) continue;

    list.push(f);
  }

  // 2. sort (the list is already in date order)
  if (sortBy === "price") {
    sortByPrice(list);
  }

  // 3. build the cards
  let html = "";
  for (let i = 0; i < list.length; i++) {
    html += fixtureCard(list[i]);
  }
  document.getElementById("fixture-list").innerHTML = html;
  document.getElementById("count").textContent = list.length;

  if (list.length === 0) {
    document.getElementById("none").style.display = "block";
  } else {
    document.getElementById("none").style.display = "none";
  }
}

// ---------- side list: the 4 cheapest ----------
function showCheapest() {
  const copy = fixtures.slice();       // a copy, so the main list keeps its order
  sortByPrice(copy);

  let html = "";
  for (let i = 0; i < 4; i++) {
    html += `<li><a href="event.html">${copy[i].match} <span>${rupees(copy[i].price)}</span></a></li>`;
  }
  document.getElementById("cheap-list").innerHTML = html;
}

// ---------- reminder box ----------
function setReminder() {
  const input = document.getElementById("alert-email");
  const email = input.value;
  const message = document.getElementById("reminder-msg");

  if (email === "" || !input.checkValidity()) {
    message.textContent = "Please type a real email address.";
  } else {
    message.textContent = "Done. We will email " + email + " when new fixtures go on sale.";
  }
}

showFixtures();
showCheapest();
