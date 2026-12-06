
"use strict";

const getElement = selector => document.querySelector(selector);

// Get the calendar elements
const monthYear = getElement("#month_year");
const calendar = getElement("#calendar");

// Get today's date
const today = new Date();

const currentYear = today.getFullYear();
const currentMonth = today.getMonth();
const currentDate = today.getDate();

// Display the current month and year
const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

monthYear.textContent = monthNames[currentMonth] + " " + currentYear;

// Find the first weekday of the month
const firstDay = new Date(currentYear, currentMonth, 1);
const startingDay = firstDay.getDay();

// Find the number of days in the month
const lastDay = new Date(currentYear, currentMonth + 1, 0);
const totalDays = lastDay.getDate();

// Create calendar dates
let date = 1;

for (let row = 0; row < 6; row++) {

    const tr = document.createElement("tr");

    for (let column = 0; column < 7; column++) {

        const td = document.createElement("td");

        if ((row === 0 && column < startingDay) || date > totalDays) {
            td.textContent = "";
        } else {
            td.textContent = date;

            // Highlight today's date
            if (date === currentDate) {
                td.classList.add("today");
            }

            date++;
        }

        tr.appendChild(td);
    }

    calendar.appendChild(tr);

    if (date > totalDays) {
        break;
    }
}
