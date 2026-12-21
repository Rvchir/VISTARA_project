// =====================================================
// index.js - home page
//   1. first 5 matches   2. list of clubs   3. search box
// =====================================================

// ---------- 1. matches ----------
let html = "";
for (let i = 0; i < 5; i++) {
  html += fixtureCard(fixtures[i]);
}
document.getElementById("fixture-list").innerHTML = html;

// ---------- 2. clubs ----------
const clubs = [
  { name: "Mumbai City FC",     count: 7 },
  { name: "Bengaluru FC",       count: 6 },
  { name: "Kerala Blasters FC", count: 5 },
  { name: "FC Goa",             count: 5 },
  { name: "Chennaiyin FC",      count: 4 },
  { name: "Hyderabad FC",       count: 4 }
];

let clubHTML = "";
for (let i = 0; i < clubs.length; i++) {
  clubHTML += `<li><a href="fixtures.html">${clubs[i].name} <span>${clubs[i].count} fixtures</span></a></li>`;
}
document.getElementById("club-list").innerHTML = clubHTML;

// ---------- 3. search box in the top part ----------
function heroSearch() {
  save("search", document.getElementById("hero-box").value);
  location.href = "fixtures.html";
}
