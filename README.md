# VISTARA - Stadium Ticket Booking

VISTARA is a front-end demonstration of a football ticket booking website. It lets supporters browse fixtures, review stadium stands, choose seats, and follow a sample checkout and ticket confirmation flow.

The project is built with HTML, CSS, and vanilla JavaScript. It uses sample fixture and booking data, and browser local storage to carry selections between pages. It has no server-side application or real payment processing.

## Features

- Homepage with a full-width stadium photo, featured competitions and upcoming fixtures
- Fixture listings, competition filters, and match details
- Stadium seating plan, stand overview, and seat-view preview
- Seat selection with booking totals
- Sample checkout, ticket confirmation, and order lookup pages
- Responsive layouts for common screen sizes

## Run locally

No package installation or build step is required. From the project root, start a local static server:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/html/index.html](http://localhost:8000/html/index.html) in a browser.

The site can also be opened by launching `html/index.html` directly, though some browser features may work more reliably through a local server.

## Project structure

```text
.
├── css/       # Page and shared styles
├── docs/      # Project report and synopsis
├── html/      # Website pages
├── images/    # Stadium, fixture, and ticket images
└── js/        # Page behavior and sample data
```

## Pages

The site's pages are in `html/`:

- `index.html` - Homepage
- `competitions.html` - Competition selection
- `fixtures.html` - Fixture listings
- `event.html` - Match information and stadium stands
- `explore.html` - Stadium and seat-view preview
- `seats.html` - Seat selection
- `checkout.html` - Demonstration checkout
- `confirmation.html` - Sample ticket confirmation
- `track.html` - Order lookup

All fixtures are played at Mumbai Football Arena, Mumbai. Fixture and price details are sample content. The checkout does not submit personal or payment information.
