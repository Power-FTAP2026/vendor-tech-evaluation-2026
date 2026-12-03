// =====================================================================
//  EVENT SETTINGS — edit this file to customise the app.
// =====================================================================
export const EVENT = {
  title: "2026 Vendor's Technicians Evaluation",
  org: "Frontier Tower Associates Philippines",
};

// ---------------------------------------------------------------------
//  GOOGLE CONNECTION
//  SCRIPT_URL = the "Web app URL" you get after Deploy → New deployment in Apps Script.
//  While it says PASTE…, the app runs in DEMO MODE (data saved only in this browser).
// ---------------------------------------------------------------------
// true only on the separate DEMO website (set automatically by tools/build-demo.mjs) — never connects to Google.
export const DEMO_SITE = false;
export const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxbtzd_Qe_gqeqm9pgeHSp0Pa01GJlC6IPu7iJBSvuGFeosSPkR_F5oJCg3herhY-zp/exec";
// Separate FEEDBACK backend ("[FEEDBACK] Vendors Technician Evaluation 2026" Sheet + its own Apps Script).
// Empty = the Feedback page runs in practice mode (nothing saved).
export const FEEDBACK_URL = "https://script.google.com/macros/s/AKfycbwdA8oNo0v8NsJHyaQobiycm7ysxHz56yFMcvolgiDnbLSjLg2Pty2PmogK8lDV437j/exec";
// MAINTENANCE NOTICE: until this moment (Philippine time) the real website shows a "under maintenance" cover on every page.
// It switches off by itself at that time. Staff can still use the site by opening any page once with ?staff at the end.
// PAGES OPENING LATER (real website only): these pages show a "opens at …" cover until the given moment (Philippine
// time), then open by themselves. Staff can still open them with ?staff at the end of the address.
export const OPENS_AT = { until: "2026-11-28T08:00:00+08:00", pages: ["register", "exam"], label: "8:00 AM, Saturday, November 28" };
// openPages: pages that stay open during maintenance (e.g. "monitor" = Live Monitoring).
// title / message (optional) replace the usual "under maintenance … back by" text.
export const MAINTENANCE = { // the evaluation is over: everything locked (no end date) except Live Monitoring and Feedback
  until: "2099-12-31T00:00:00+08:00", backBy: "", openPages: ["monitor", "feedback"],
  title: "The evaluation has ended",
  message: "The 2026 Vendor's Technicians Evaluation is complete. Thank you to all participants, evaluators and organizers!",
}; // off: { until: "", backBy: "", openPages: [] }

// LIVE MONITORING, daily progress: how many people registered on each FINISHED evaluation day, in order.
// The live list comes in registration order (top to bottom of the Registration tab), so the first 38 are Day 1, and so on.
// Everyone after the listed days counts as today. After each evaluation day, add that day's final count here.
export const REG_DAY_COUNTS = [
  ["2026-11-27", 38], // Mindanao Day 1
  ["2026-11-28", 25], // Mindanao Day 2
  ["2026-11-30", 18], // Visayas Day 1
  ["2026-12-01", 15], // Visayas Day 2
  ["2026-12-02", 50], // Luzon Day 1
  ["2026-12-03", 54], // Luzon Day 2
];
export const LINKS = {
  sheet: "https://docs.google.com/spreadsheets/d/1EZZeUC1hAoFhFl8BjAgx6lt3n1vE-Ujz34KnoPbahp4/edit",
  drive: "https://drive.google.com/drive/folders/1Nh2C8AY5nLaSFCTqsJig-uTuRNn5_7cL",
  script: "https://script.google.com/home/projects/1reSeE1NPKwCw1LsCcaAKqx6CHFVYUrQf7z29AYBl8f7R3ZGtLERkxETq/edit",
};

// Registration dropdowns
export const COMPANIES = ["QNSI / QROI", "Edgecomm", "FMIDC", "IENG", "ARDOM"];

// EXPECTED PARTICIPANTS per vendor, per evaluation day (from the "Summary of Participant" plan).
// Shown on the Dashboard and Live Monitoring as "today: registered / expected". Company names must match COMPANIES.
export const EXPECTED = {
  "2026-11-27": { "QNSI / QROI": 15, "Edgecomm": 25 },                              // Mindanao Day 1 (40)
  "2026-11-28": { "QNSI / QROI": 13, "Edgecomm": 13 },                              // Mindanao Day 2 (26)
  "2026-11-30": { "QNSI / QROI": 10, "FMIDC": 7 },                                  // Visayas Day 1 (17)
  "2026-12-01": { "QNSI / QROI": 13, "FMIDC": 6 },                                  // Visayas Day 2 (19)
  "2026-12-02": { "IENG": 6, "ARDOM": 16, "FMIDC": 21, "Edgecomm": 10 },            // Luzon Day 1 (53)
  "2026-12-03": { "IENG": 8, "ARDOM": 17, "FMIDC": 20, "Edgecomm": 11 },            // Luzon Day 2 (56)
};
export const EMPLOYMENT = ["Direct", "Subcon"];
export const ROLES = ["Field Technician", "Lead Technician"];
export const REGIONS = ["Luzon", "Visayas", "Mindanao"];
// Area → its Region (choosing an Area fills in the Region automatically)
export const AREAS = {
  "South Luzon": "Luzon",
  "North Luzon": "Luzon",
  "NCR": "Luzon",
  "Visayas": "Visayas",
  "Mindanao": "Mindanao",
};

// Shown before the Theoretical Exam; examinees must tick "I agree" to start.
export const PRIVACY_DISCLAIMER = {
  title: "Privacy Disclaimer",
  text: "Frontier Tower Associates Philippines Inc. values the privacy and confidentiality of its employees. " +
    "All information disclosed by an employee during any survey/registration with the company, including information " +
    "submitted through the registration/survey form, shall be treated as strictly confidential and shall be limited " +
    "solely to the Vendor and O&M and Power. Frontier does not access, store, or process any information disclosed " +
    "during the registration. Accordingly, Frontier shall not be liable for any disclosure, use, or handling of " +
    "information made by or between the Vendor and the O&M and Power Department. By registering for and participating " +
    "in evaluation, the Vendor acknowledges and agrees to the foregoing.",
};

// Morning / afternoon sessions.
// Participants are split by registration order: 1st → Practical first, 2nd → Theoretical first, 3rd → Practical first…
// so with an odd attendance the extra person always goes to Practical. In the afternoon the groups swap.
export const SESSION = {
  pmStartsAt: "12:00", // 24-hour clock on each device. Before this = Morning, from this time = Afternoon.
};

// Theoretical exam. The questions, the 4 sets and the correct answers live in the Google Sheet
// ("Questions" and "Exam Sets" tabs) — never in this website.
export const EXAM = {
  timeLimitMinutes: 60,       // 0 = no time limit. When time is up the timer counts overtime (no auto-submit); late submissions are still received.
  shuffleQuestionOrder: true, // shuffle the order of the 50 set questions on each device
};

// Practical evaluation time per technician per station (countdown on the evaluator's screen).
export const PRACTICAL = {
  minutesPerStation: 10,
  warnAtMinutes: 2, // timer turns orange when this much time is left
};

// ---------------------------------------------------------------------
//  EVENTS & PRACTICAL EVALUATORS
//  Evaluators pick the event (pre-selected from today's date) and their name; after the PIN they go
//  straight to their station. "station" must match a Station name in the Sheet's "Practical Setup" tab.
//  The PIN is checked by the server (Apps Script → Project Settings → Script properties → EVALUATOR_PIN).
// ---------------------------------------------------------------------
export const EVENTS = [
  {
    id: "mindanao", name: "Mindanao · Davao WH", region: "Mindanao",
    setup: "2026-11-26", days: ["2026-11-27", "2026-11-28"],
    proctor: "Trishia Anne Molo", seminar: ["Allen Val Lastimosa"],
    evaluators: [
      { name: "April Dream Torino", station: "AC" },
      { name: "Faye Mariano", station: "ACU" },
      { name: "Wyler Bongac", station: "DG" },
      { name: "Ahmad Musa", station: "RS + Battery System" },
    ],
  },
  {
    id: "visayas", name: "Visayas · Cebu WH", region: "Visayas",
    setup: "2026-11-30", days: ["2026-11-30", "2026-12-01"],
    proctor: "Trishia Anne Molo", seminar: ["Allen Val Lastimosa"],
    evaluators: [
      { name: "April Dream Torino", station: "AC" },
      { name: "Faye Mariano", station: "ACU" },
      { name: "Jerwin Moldez", station: "DG" },
      { name: "Michael Andrew Barcelon", station: "RS + Battery System" },
      { name: "Ahmad Musa", station: "RS + Battery System" },
    ],
  },
  {
    id: "luzon", name: "Luzon · Bulacan WH", region: "Luzon",
    setup: "2026-12-01", days: ["2026-12-02", "2026-12-03"],
    proctor: "Clarence Del Carmen", seminar: ["Frederick Bunque", "Gene Andrei Napolis"],
    evaluators: [
      { name: "CJ Del Carmen", station: "AC" },
      { name: "Hazel Masangcay", station: "AC" },
      { name: "Jason Juguilon", station: "ACU" },
      { name: "Jeffrey Cauilan", station: "DG" },
      { name: "John Paul Castro", station: "DG" },
      { name: "Aldrin Aquino", station: "RS + Battery System" },
      { name: "Daniel James Clarin", station: "RS + Battery System" },
      { name: "Jose Brigino", station: "RS + Battery System" },
    ],
  },
];

/** The event happening today (or the next one coming up; the last one once all are over). */
export function todaysEvent(now = new Date()) {
  // local date as YYYY-MM-DD (not UTC, so 8 AM in Manila is still "today")
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  return EVENTS.find(e => e.days.includes(today)) || EVENTS.find(e => e.days[0] >= today) || EVENTS[EVENTS.length - 1];
}
