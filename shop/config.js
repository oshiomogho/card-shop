// Shop settings — edit these, no code changes needed.
window.SHOP = {
  brandTop: "Collector's Choice by",
  brand: "Oshiomogho",
  tagline: "Good cards, good prices, great finds",
  ebayUser: "oshiomogho",
  instagram: "oshiomogho",
  trust: ["Top Rated Seller", "100% positive feedback", "Ships in 1 business day"],

  // Public Card Shop Feed web app URL (ends in /exec). Leave blank to use cards.json instead.
  feedUrl: "https://script.google.com/macros/s/AKfycbyumoqDA44LpQrD0w0HdiBplNo2Sxjs3xA5UZ0I6P1jLU6gOwLr4QBcHRb6kqyMsZ4k/exec",

  // Your logo in the menu bar, and the little icon in the browser tab. Swap the files in /images to change them.
  logo: "images/logo.jpg",
  favicon: "images/favicon.png",

  // Optional art for the top of the homepage (e.g. "images/hero.jpg", about 2400x900).
  // Leave blank for the built-in color glow.
  heroImage: "",

  // "Shop by" tiles under the hero. Each can have its own image ("images/tile-rookies.jpg"); without one it uses its colors.
  tiles: [
    { label: "Rookies", link: "#/shop?flag=rookie", colors: ["#ff3d7f", "#ff8a3d"] },
    { label: "Autographs", link: "#/shop?flag=auto", colors: ["#7b2ff7", "#f107a3"] },
    { label: "Numbered", link: "#/shop?flag=numbered", colors: ["#00a6ff", "#5b5bff"] },
    { label: "Graded slabs", link: "#/shop?flag=graded", colors: ["#0f9b8e", "#3ad29f"] },
    { label: "Rams", link: "#/shop?team=Los%20Angeles%20Rams", colors: ["#003594", "#ffa300"] },
    { label: "Under $5", link: "#/shop?max=5", colors: ["#ffb000", "#ff5e3a"] }
  ],

  // Card photos. Your own photos win when they exist:
  // 1) photoPattern: a link pattern for your lister's GitHub photos, with {sku} where the file name goes.
  photoPattern: "https://raw.githubusercontent.com/oshiomogho/card-photos/main/{sku}_front.jpg",
  photoPatternBack: "https://raw.githubusercontent.com/oshiomogho/card-photos/main/{sku}_back.jpg",
  // 2) tryEbayPhotos: tested Dec 5 and it doesn't work, so it stays off.
  tryEbayPhotos: false,
  // 3) otherwise the photo saved in your sheet is used.

  hotNames: ["Chris Chambers", "Anthony Richardson", "Jerry Jeudy", "Spencer Rattler", "Shemar Stewart", "Jalen Royals"],
  about: [
    "I'm Shawn, a lifelong football card collector and designer in Los Angeles. I got hooked around 2001 by an Adam Archuleta rookie card and never looked back.",
    "Collector's Choice by Oshiomogho is my eBay store: fair prices, careful packing and fast shipping, built one card at a time."
  ],
  lookingFor: ["Chris Chambers 2025 Mosaic and Prizm rainbow pieces", "Adam Archuleta autos and numbered cards", "Low-numbered Rams autos"],
  shippingRates: [
    ["Cards under $20", "eBay Standard Envelope (tracked). $1.21 for one card; extra cards combine in one envelope."],
    ["$20+ or thick cards", "USPS Ground Advantage at the real label cost plus $0.50 for supplies."],
    ["Handling", "Ships within 1 business day from Canoga Park, CA."]
  ]
};
