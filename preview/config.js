/* The Thirty-One Run settings for this published copy.
   sheetUrl: the Google Sheet web app URL (ends in /exec). Once it is filled in,
   everyone who opens the site or the installed app is connected to your sheet. */
window.T31_CONFIG = {
  /* preview: sign-ups stay on this device. demo: the live event settings, since no sheet is connected. */
  preview: true,
  demo: { regOpens: "2026-12-09", regCloses: "2027-01-29", shirtPrice: "18", shirtDeadline: "2027-01-05" },
  /* fit: on iPad and Mac screens the layout is shown larger, as tall as the screen allows. */
  fit: true,
  /* plan2: the updated one-week-at-a-time training plan page. */
  plan2: true,
  /* dash2: the dashboard shows an encouraging tile and a countdown clock. timeZone: the event's own zone, so the clock is right for guests elsewhere. */
  dash2: true,
  timeZone: "America/Chicago",
  /* cal: "Add to calendar". file is the race as a calendar file; the other values are what it was written from, so the app
     can tell when Organizer > Settings has since changed them and write the entry itself instead. */
  cal: {"file": "the-thirty-one-run.ics", "raceDay": "2027-02-06", "startTime": "8:00 AM", "venue": "Orchard Bend Park, 5605 Pettus Rd, Antioch, TN", "checkIn": "7:00 AM", "url": "https://the31run.com/"},
  sheetUrl: "",
  /* Payment links. {amount} is replaced with the guest's amount.
     A link entered in Organizer > Settings takes priority over these. */
  donationLink: "https://cash.app/$MariahMcClerkin/{amount}",
  shirtLink: "https://cash.app/$MariahMcClerkin/{amount}",
  /* Event facts shown until the same field is saved in Organizer > Settings. mapLink has no setting: change it here. */
  eventDate: "Saturday, February 6, 2027",
  venue: "Orchard Bend Park, 5605 Pettus Rd, Antioch, TN",
  raceDay: "2027-02-06",
  mapLink: "https://maps.apple/p/a9ZC9E7pkyxt_8",
  startTime: "8:00 AM",
  /* warmUpTime has no setting either: it is the warm-up line on the Race morning card. */
  warmUpTime: "7:45 AM",
  donationAmount: "31"
};
