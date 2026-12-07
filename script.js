/* EduLib Digital Library - script.js
   Module 4: Interactive Website using JavaScript
   One shared script, loaded with "defer" on every page.
   Each feature first checks that its element exists, so the same file is safe to use on all six pages.
*/
"use strict";
document.documentElement.classList.add("js"); // lets CSS know JavaScript is running

/* ---------- 1. Interactive menu (phones) ---------- */
function setupMenu() {
  const button = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!button || !nav) return;

  button.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- 2. Greeting by time of day (conditional statements) ---------- */
function getGreeting(hour) {
  if (hour < 12) return "Good morning";
  else if (hour < 17) return "Good afternoon";
  else return "Good evening";
}

function setupGreeting() {
  const box = document.getElementById("greeting");
  if (box) box.textContent = getGreeting(new Date().getHours()) + "! Welcome to EduLib.";
}

/* ---------- 3. Footer year ---------- */
function setupYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- 4. Catalogue search and filter (loops) ---------- */
function filterBooks(text, status) {
  const rows = document.querySelectorAll("#catalogue-table tbody tr");
  const query = text.trim().toLowerCase();
  let shown = 0;

  for (const row of rows) {
    const rowText = row.textContent.toLowerCase();
    const rowStatus = row.cells[4].textContent.trim();
    const matchText = rowText.includes(query);
    const matchStatus = status === "all" || rowStatus === status;
    row.hidden = !(matchText && matchStatus);
    if (!row.hidden) shown++;
  }
  return shown;
}

function setupSearch() {
  const search = document.getElementById("search");
  const filter = document.getElementById("status-filter");
  const count = document.getElementById("result-count");
  if (!search || !filter || !count) return;

  function update() {
    const shown = filterBooks(search.value, filter.value);
    count.textContent = shown === 0 ? "No books found." : shown + " book(s) shown.";
  }

  search.addEventListener("input", update);
  filter.addEventListener("change", update);
  update();
}

/* ---------- 5. Late-fine calculator (calculations) ---------- */
const LOAN_DAYS = { Student: 14, Faculty: 30, "Research Scholar": 21 };
const FINE_PER_DAY = { Student: 2, Faculty: 1, "Research Scholar": 2 };

function calculateFine(member, daysKept) {
  const lateDays = Math.max(0, daysKept - LOAN_DAYS[member]);
  return { lateDays: lateDays, fine: lateDays * FINE_PER_DAY[member] };
}

function setupFineCalculator() {
  const form = document.getElementById("fine-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const member = document.getElementById("member").value;
    const days = Number(document.getElementById("days").value);
    const out = document.getElementById("fine-result");

    if (!Number.isInteger(days) || days < 1 || days > 365) {
      out.textContent = "Please enter a whole number of days between 1 and 365.";
      return;
    }

    const result = calculateFine(member, days);
    out.textContent = result.lateDays === 0
      ? "No fine. The book is returned within the " + LOAN_DAYS[member] + "-day loan period."
      : result.lateDays + " day(s) late. Fine: Rs. " + result.fine + ".";
  });
}

/* ---------- 6. Contact form validation (functions, events, alerts) ---------- */
function validateName(value) {
  return /^[A-Za-z][A-Za-z .'-]{2,}$/.test(value.trim())
    ? ""
    : "Enter your full name (at least 3 letters).";
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
    ? ""
    : "Enter a valid email address.";
}

function validateMessage(value) {
  return value.trim().length >= 10 ? "" : "Message must be at least 10 characters.";
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = [
    { id: "name", check: validateName },
    { id: "email", check: validateEmail },
    { id: "msg", check: validateMessage }
  ];

  function showError(field) {
    const input = document.getElementById(field.id);
    const message = field.check(input.value);
    document.getElementById(field.id + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
    return message === "";
  }

  fields.forEach(function (f) {
    document.getElementById(f.id).addEventListener("blur", function () {
      showError(f);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allValid = true;

    for (const f of fields) {
      if (!showError(f)) allValid = false;
    }

    const status = document.getElementById("form-status");
    if (allValid) {
      const name = document.getElementById("name").value.trim();
      status.textContent = "Thank you, " + name + ". Your request has been received.";
      alert("Your message has been submitted successfully.");
      form.reset();
    } else {
      status.textContent = "";
      alert("Please correct the highlighted fields.");
    }
  });
}

/* ---------- start everything ---------- */
setupMenu();
setupGreeting();
setupYear();
setupSearch();
setupFineCalculator();
setupContactForm();
