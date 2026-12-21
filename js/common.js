// =====================================================
// common.js - used by EVERY page
//   1. puts the same header and footer on every page
//   2. the 4 "steps" bar
//   3. small helpers: save(), read(), rupees()
// =====================================================

// ---------- 1. header and footer ----------
document.getElementById("header").innerHTML = `
  <div class="header">
    <div class="header-top">
      <a class="logo" href="index.html">VISTARA<span>See the game from the right seat</span></a>
      <div class="search">
        <input id="search-box" type="text" placeholder="Club, fixture or ground">
        <button onclick="searchFixtures()">Search</button>
      </div>
      <a class="btn btn-light btn-small" href="track.html">Find my order</a>
    </div>
    <div class="menu">
      <ul>
        <li><a href="index.html" id="menu-index">Home</a></li>
        <li><a href="fixtures.html" id="menu-fixtures">Fixtures</a></li>
        <li><a href="competitions.html" id="menu-competitions">Competitions</a></li>
        <li><a href="track.html" id="menu-track">Help</a></li>
      </ul>
    </div>
  </div>
  <div class="strip">
    <div class="shell">
      <span><b>4.7 / 5</b> from 21,212 supporters</span>
      <span>Selling seats since <b>2006</b></span>
      <span><b>1.2 million</b> fans seated</span>
      <span>Every order covered by the <b>Full House Guarantee</b></span>
    </div>
  </div>
`;

document.getElementById("footer").innerHTML = `
  <div class="footer">
    <div class="shell">
      <div class="footer-cols">
        <div>
          <a class="logo" href="index.html">VISTARA<span>See the game from the right seat</span></a>
        </div>
        <div>
          <h4>Buy</h4>
          <ul>
            <li><a href="fixtures.html">All fixtures</a></li>
            <li><a href="event.html">Seating plan</a></li>
            <li><a href="explore.html">Explore the stadium</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="track.html">Track an order</a></li>
            <li><a href="track.html">Ticket delivery</a></li>
            <li><a href="track.html">Refunds</a></li>
          </ul>
        </div>
      </div>
      <p class="legal">
        A student project. Clubs, grounds, fixtures and prices are invented for demonstration.
        Built with HTML, CSS and a little plain JavaScript.
      </p>
    </div>
  </div>
`;

// highlight the menu link of the page we are on (the page name is in the address)
const pageName = location.pathname.split("/").pop().replace(".html", "");
const activeLink = document.getElementById("menu-" + pageName);
if (activeLink) {
  activeLink.classList.add("active");
}

// search box in the header: remember the word, then open the fixtures page
function searchFixtures() {
  save("search", document.getElementById("search-box").value);
  location.href = "fixtures.html";
}


// ---------- 2. steps bar: showSteps(2) means "we are on step 2" ----------
function showSteps(current) {
  const names = ["Choose a stand", "Pick your seats", "Pay", "Get your tickets"];
  let html = "";

  for (let i = 0; i < names.length; i++) {
    let className = "";
    if (i + 1 < current) className = "done";
    if (i + 1 === current) className = "current";
    html += `<li class="${className}">${i + 1}. ${names[i]}</li>`;
  }

  document.getElementById("steps").innerHTML = html;
}


// ---------- 3. save and read values (so one page can pass them to the next) ----------
function save(key, value) {
  localStorage.setItem(key, value);
}

function read(key, fallback) {
  const value = localStorage.getItem(key);
  if (value === null) return fallback;
  return value;
}

// 12000 -> "₹12,000"
function rupees(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}
