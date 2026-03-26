/* ============================================================
   Bark Ornament Pvt Ltd — Leave Management System
   config.js  ←  EDIT THIS FILE to update employees & leave data
   ============================================================ */

// ── EMPLOYEE LIST ──────────────────────────────────────────
// Add or remove employees here.
// balance = total annual leave days allowed
var employees = [
  { id: "EMP001", name: "Amara Silva",       dept: "Design",     email: "amara@barkornament.com",    balance: 21 },
  { id: "EMP002", name: "Rohan Perera",      dept: "Operations", email: "rohan@barkornament.com",    balance: 21 },
  { id: "EMP003", name: "Nisha Fernando",    dept: "Sales",      email: "nisha@barkornament.com",    balance: 21 },
  { id: "EMP004", name: "Kasun Mendis",      dept: "HR",         email: "kasun@barkornament.com",    balance: 21 },
  { id: "EMP005", name: "Dilani Wijesinghe", dept: "Finance",    email: "dilani@barkornament.com",   balance: 21 },
];

// ── LEAVE RECORDS ──────────────────────────────────────────
// These are the initial leave records loaded on startup.
// When connected to Google Sheet, this will be replaced by live data.
var leaves = [
  { empId:"EMP001", type:"Sick",   start:"2025-01-10", end:"2025-01-11", days:2, reason:"Fever",           status:"Approved",  applied:"2025-01-09", comment:"" },
  { empId:"EMP002", type:"Annual", start:"2025-02-03", end:"2025-02-07", days:5, reason:"Family vacation", status:"Approved",  applied:"2025-01-28", comment:"" },
  { empId:"EMP003", type:"Casual", start:"2025-02-20", end:"2025-02-20", days:1, reason:"Personal work",   status:"Rejected",  applied:"2025-02-19", comment:"Busy period" },
  { empId:"EMP004", type:"Sick",   start:"2025-03-05", end:"2025-03-06", days:2, reason:"Medical checkup", status:"Approved",  applied:"2025-03-04", comment:"" },
  { empId:"EMP005", type:"Annual", start:"2025-04-14", end:"2025-04-18", days:5, reason:"Holiday trip",    status:"Pending",   applied:"2025-04-10", comment:"" },
  { empId:"EMP001", type:"Casual", start:"2025-04-22", end:"2025-04-22", days:1, reason:"",               status:"Pending",   applied:"2025-04-21", comment:"" },
  { empId:"EMP002", type:"Sick",   start:"2025-05-01", end:"2025-05-02", days:2, reason:"Cold",           status:"Approved",  applied:"2025-04-30", comment:"" },
  { empId:"EMP003", type:"Annual", start:"2025-06-10", end:"2025-06-14", days:5, reason:"",               status:"Pending",   applied:"2025-06-08", comment:"" },
];

// ── GOOGLE SHEET INTEGRATION ───────────────────────────────
// Replace this URL with your Google Apps Script Web App URL
// after deploying the script from the Setup Guide tab.
var GOOGLE_SHEET_WEBAPP_URL = ""; // e.g. "https://script.google.com/macros/s/YOUR_ID/exec"
