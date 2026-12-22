// All Eli Foods details in one place. Change here, the whole site updates.
// Anything marked TBC must be confirmed by the owner before this becomes the real site.
window.SITE = {
  name: "Eli Foods and Events",
  short: "Eli Foods",
  phone: "073 428 2317",
  phoneIntl: "+27734282317",
  whatsapp: "27734282317", // TBC: is this number on WhatsApp?
  address: "3017 Emdeni ext, Qoaga St, Soweto, 1868",
  // Legal page details. "To be confirmed" items need the owner's answer before this becomes Eli Foods' real site.
  concept: true, // shows "sample" labels. Set to false once the owner confirms everything.
  tradingName: "Eli Foods and Events",
  legalName: "To be confirmed (sole trader or registered company)",
  regNo: "To be confirmed",
  email: "To be confirmed",
  infoOfficer: "the owner (name to be confirmed)",
  hoursText: "To be confirmed. Google shows Eli Foods opening at 11:00 and closing at 20:30.",
  payment: "Payment methods to be confirmed",
  deposit: "Catering deposits are still to be confirmed. If one is needed, Eli Foods tells you the amount and how it's refunded before you pay.",
  lateRule: "Order collection and catering cancellation rules are still to be confirmed.",
  claimDays: "7 days",
  chatRetention: "1 year",
  rating: 4.9,
  reviewCount: 80,
  ratingDate: "19 December 2026",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Eli%20Foods%20and%20Events%20Emdeni",
  // TBC: Google shows "opens 11 am, closes 8:30 pm". 0 = Sunday ... 6 = Saturday. null = closed.
  hours: [
    ["Sunday", "11:00", "20:30"],
    ["Monday", "11:00", "20:30"],
    ["Tuesday", "11:00", "20:30"],
    ["Wednesday", "11:00", "20:30"],
    ["Thursday", "11:00", "20:30"],
    ["Friday", "11:00", "20:30"],
    ["Saturday", "11:00", "20:30"]
  ],
  // TBC: sample menu and prices, to be replaced with Eli Foods' real list.
  menu: [
    { cat: "Kotas", items: [
      ["Classic kota (chips, polony, atchar)", "from R30", "10 min"],
      ["Full house kota (russian, cheese, egg, vienna)", "from R55", "15 min"],
      ["Ribs kota", "from R75", "15 min"]
    ]},
    { cat: "Burgers & plates", items: [
      ["Beef burger & chips", "from R60", "15 min"],
      ["Chicken burger & chips", "from R55", "15 min"],
      ["Pap, wors & chakalaka", "from R50", "10 min"]
    ]},
    { cat: "Catering & events", items: [
      ["Kota platter (10 mini kotas)", "from R250", "order a day ahead"],
      ["Party catering (per guest)", "quote", "book ahead"],
      ["Weddings, funerals & family events", "quote", "book ahead"]
    ]}
  ]
};
