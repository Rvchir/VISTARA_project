// =====================================================
// data.js - the information used by the pages
// (an array is a list, each { } is one thing in the list)
// =====================================================

// ---------- the matches ----------
const fixtures = [
  { order: 1, type: "Cup",         day: "SAT", date: "04", time: "Oct · 19:45", comp: "Durand Cup",
    match: "Mumbai City FC vs Bengaluru FC",  venue: "Mumbai Football Arena, Mumbai",           price: 6200 },
  { order: 2, type: "League",      day: "SAT", date: "04", time: "Oct · 15:00", comp: "Indian Super League",
    match: "Kerala Blasters FC vs Chennaiyin FC", venue: "Mumbai Football Arena, Mumbai", price: 4900 },
  { order: 3, type: "League",      day: "SUN", date: "05", time: "Oct · 16:30", comp: "Indian Super League",
    match: "FC Goa vs Mumbai City FC",         venue: "Mumbai Football Arena, Mumbai",                 price: 7600 },
  { order: 4, type: "Continental", day: "TUE", date: "07", time: "Oct · 20:00", comp: "AFC Champions League Two",
    match: "Bengaluru FC vs Lion City Sailors FC", venue: "Mumbai Football Arena, Mumbai", price: 10800 },
  { order: 5, type: "Cup",         day: "WED", date: "08", time: "Oct · 19:45", comp: "Durand Cup",
    match: "Chennaiyin FC vs Hyderabad FC",    venue: "Mumbai Football Arena, Mumbai",       price: 3700 },
  { order: 6, type: "League",      day: "SAT", date: "11", time: "Oct · 12:30", comp: "Indian Super League",
    match: "Hyderabad FC vs FC Goa",           venue: "Mumbai Football Arena, Mumbai", price: 5600 },
  { order: 7, type: "League",      day: "SAT", date: "11", time: "Oct · 17:30", comp: "Indian Women's League",
    match: "Mumbai City FC Women vs Kerala Blasters FC Women", venue: "Mumbai Football Arena, Mumbai", price: 2000 },
  { order: 8, type: "League",      day: "SUN", date: "12", time: "Oct · 14:00", comp: "Indian Super League",
    match: "Bengaluru FC vs Kerala Blasters FC", venue: "Mumbai Football Arena, Mumbai",   price: 7000 }
];

// ---------- the 8 stands (used by the seats page AND the Explore page) ----------
// rows  = the row letters that still have seats (sold-out rows are not listed)
// seats = number of seats in each row
const stands = [
  { num: 1, name: "East",       price: 19100, rows: "ABCDEFGHIJ",   seats: 24, view: "Halfway line, long side" },
  { num: 2, name: "South-East", price: 12000, rows: "CDEFGHIJ",     seats: 18, view: "Corner, close to the pitch" },
  { num: 3, name: "South",      price: 6200,  rows: "BCDEFGHIJK",   seats: 26, view: "Behind the goal" },
  { num: 4, name: "South-West", price: 12000, rows: "ABCDEFG",      seats: 18, view: "Corner, close to the pitch" },
  { num: 5, name: "West",       price: 20800, rows: "ABCDEFGHIJKL", seats: 28, view: "Main stand, halfway line" },
  { num: 6, name: "North-West", price: 6200,  rows: "DEFGHIJK",     seats: 20, view: "Corner, high up" },
  { num: 7, name: "North",      price: 6200,  rows: "ABCDEFGHIJ",   seats: 26, view: "Kop End, loud and standing-style" },
  { num: 8, name: "North-East", price: 6200,  rows: "CDEFGHI",      seats: 20, view: "Corner, high up" }
];

const bookingFee = 150;    // per seat

// ---------- is a seat already sold? ----------
// The answer is always the same for the same seat,
// so the seats page and the Explore page always agree.
function isSold(stand, row, seat) {
  const rowNumber = stand.rows.indexOf(row);
  return (rowNumber * 7 + seat * 3 + stand.num) % 5 === 0;
}

// ---------- how many seats are still free in a stand ----------
function freeSeats(stand) {
  let count = 0;
  for (let r = 0; r < stand.rows.length; r++) {
    for (let s = 1; s <= stand.seats; s++) {
      if (!isSold(stand, stand.rows[r], s)) {
        count = count + 1;
      }
    }
  }
  return count;
}

// ---------- put a list in order, cheapest first ----------
function sortByPrice(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[j].price < list[i].price) {
        const temp = list[i];
        list[i] = list[j];
        list[j] = temp;
      }
    }
  }
}

// ---------- one match row (used on the home page and the fixtures page) ----------
function fixtureCard(f) {
  return `
    <div class="fixture">
      <div class="fixture-date">
        ${f.day}
        <b>${f.date}</b>
        ${f.time}
      </div>
      <div class="fixture-info">
        <p>${f.comp}</p>
        <h3>${f.match}</h3>
        <p>${f.venue}</p>
      </div>
      <div class="fixture-buy">
        <span>from</span>
        <a class="btn btn-gold" href="event.html">${rupees(f.price)}</a>
      </div>
    </div>`;
}
