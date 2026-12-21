// =====================================================
// explore.js - Explore page (a PREVIEW of the seats, not for buying)
//
//   Step 1  "stands"  - the stadium photo, point at a stand and click it
//   Step 2  "seats"   - photo of that stand, click any seat
//   Step 3  "view"    - the view from that seat
//
//   Between the steps the screen goes black for 1.5 seconds.
// =====================================================

const sleepTime = 1500;          // 1500 milliseconds = 1.5 seconds

let step = "stands";             // which step we are on
let chosenStand = 0;             // 1 to 8
let chosenSeatText = "";         // for example "Row C · Seat 12"

const photo = document.getElementById("photo");
const standShapes = document.getElementById("stand-shapes");
const glow = document.getElementById("glow");
const black = document.getElementById("black");
const statusLine = document.getElementById("status");
const backButton = document.getElementById("back-button");
const bookButton = document.getElementById("book-button");

// ---------- the black "sleep" screen ----------
// show black, wait 1.5 seconds, change the picture, hide black
function sleep(changePicture) {
  step = "sleeping";                       // clicks are ignored while sleeping
  black.style.display = "block";

  setTimeout(function () {
    changePicture();
    black.style.display = "none";
  }, sleepTime);
}

// ---------- step 1: point at a stand ----------
function showName(number) {
  if (step !== "stands") return;
  const s = stands[number - 1];
  statusLine.textContent = "Stand " + s.num + " · " + s.name + " · " + rupees(s.price) + " a seat · " + freeSeats(s) + " seats left";
}

// ---------- step 1 -> 2: click a stand ----------
function pickStand(number) {
  if (step !== "stands") return;
  chosenStand = number;

  sleep(function () {
    photo.setAttribute("href", "../images/block-" + number + ".jpg");
    standShapes.style.display = "none";
    statusLine.textContent = "Stand " + number + " · " + stands[number - 1].name + " · click any seat";
    backButton.style.display = "inline-block";
    step = "seats";
  });
}

// ---------- step 2: the seat glow follows the mouse ----------
function moveGlow(event) {
  if (step !== "seats") return;
  const box = photo.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width * 1344;     // position inside the 1344 x 756 picture
  const y = (event.clientY - box.top) / box.height * 756;
  glow.setAttribute("x", x - 22);
  glow.setAttribute("y", y - 18);
  glow.style.display = "block";
}

// ---------- step 2 -> 3: click a seat ----------
function pickSeat(event) {
  if (step !== "seats") return;

  const stand = stands[chosenStand - 1];
  const box = photo.getBoundingClientRect();
  const across = (event.clientX - box.left) / box.width;       // 0 (left) to 1 (right)
  const down = (event.clientY - box.top) / box.height;         // 0 (top) to 1 (bottom)

  // bottom of the photo = front rows (A), top = back rows
  let rowNumber = Math.floor((1 - down) * stand.rows.length);
  if (rowNumber > stand.rows.length - 1) rowNumber = stand.rows.length - 1;
  const seatNumber = Math.floor(across * stand.seats) + 1;
  const rowLetter = stand.rows[rowNumber];

  // a sold seat cannot be chosen
  if (isSold(stand, rowLetter, seatNumber)) {
    statusLine.textContent = "Row " + rowLetter + " · Seat " + seatNumber + " is sold. Click another seat.";
    return;
  }

  // front third = lower view (0), middle third = 1, back third = upper view (2)
  const tier = Math.floor(rowNumber * 3 / stand.rows.length);

  chosenSeatText = "Row " + rowLetter + " · Seat " + seatNumber;
  sleep(function () {
    photo.setAttribute("href", "../images/seat-" + chosenStand + "-" + tier + ".jpg");
    glow.style.display = "none";
    statusLine.textContent = "Stand " + chosenStand + " · " + stand.name + " · " + chosenSeatText + " · " + rupees(stand.price);
    bookButton.style.display = "inline-block";
    step = "view";
  });
}

// ---------- Back button ----------
function goBack() {
  if (step === "view") {
    // view -> stand photo
    sleep(function () {
      photo.setAttribute("href", "../images/block-" + chosenStand + ".jpg");
      statusLine.textContent = "Stand " + chosenStand + " · " + stands[chosenStand - 1].name + " · click any seat";
      bookButton.style.display = "none";
      step = "seats";
    });
  } else if (step === "seats") {
    // stand photo -> stadium photo
    sleep(function () {
      photo.setAttribute("href", "../images/overview.jpg");
      standShapes.style.display = "block";
      glow.style.display = "none";
      statusLine.textContent = "Point at a stand, then click it.";
      backButton.style.display = "none";
      step = "stands";
    });
  }
}

// ---------- Book tickets button: go to the seats page of this stand ----------
function bookTickets() {
  save("stand", chosenStand);
  location.href = "seats.html";
}
