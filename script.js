// ===============================
// SELECT ELEMENTS
// ===============================

const counter = document.querySelector("#counter");

const incrementBtn = document.querySelector("#incrementBtn");

const decrementBtn = document.querySelector("#decrementBtn");

const resetBtn = document.querySelector("#resetBtn");

const message = document.querySelector("#message");

const clicks = document.querySelector("#clicks");

const status = document.querySelector("#status");

// ===============================
// VARIABLES
// ===============================

let count = localStorage.getItem("counter");

if (count === null) {
    count = 0;
}
else {
    count = Number(count);
}

let totalClicks = localStorage.getItem("clicks");

if (totalClicks === null) {
    totalClicks = 0;
}
else {
    totalClicks = Number(totalClicks);
}

// ===============================
// DISPLAY FUNCTION
// ===============================

function updateDisplay() {

    counter.textContent = count;

    clicks.textContent = totalClicks;

    counter.classList.remove("low");
    counter.classList.remove("medium");
    counter.classList.remove("high");

    if (count <= 10) {

        counter.classList.add("low");

    }

    else if (count <= 20) {

        counter.classList.add("medium");

    }

    else {

        counter.classList.add("high");

    }

    counter.classList.add("pop");

    setTimeout(function () {

        counter.classList.remove("pop");

    }, 300);

    localStorage.setItem("counter", count);

    localStorage.setItem("clicks", totalClicks);

}

// ===============================
// INITIAL DISPLAY
// ===============================

updateDisplay();

// ===============================
// INCREMENT
// ===============================

incrementBtn.addEventListener("click", function () {

    count++;

    totalClicks++;

    message.textContent = "🎉 Counter Increased!";

    status.textContent = "Counting Up ⬆️";

    updateDisplay();

});

// ===============================
// DECREMENT
// ===============================

decrementBtn.addEventListener("click", function () {

    if (count > 0) {

        count--;

        totalClicks++;

        message.textContent = "📉 Counter Decreased!";

        status.textContent = "Counting Down ⬇️";

    }

    else {

        message.textContent = "🚫 Counter cannot go below 0!";

        status.textContent = "Minimum Reached";

    }

    updateDisplay();

});

// ===============================
// RESET
// ===============================

resetBtn.addEventListener("click", function () {

    count = 0;

    totalClicks++;

    message.textContent = "✅ Counter Reset!";

    status.textContent = "Reset Completed";

    updateDisplay();

});

// ===============================
// KEYBOARD SHORTCUTS
// ===============================

document.addEventListener("keydown", function (event) {

    if (event.key === "+") {

        incrementBtn.click();

    }

    else if (event.key === "-") {

        decrementBtn.click();

    }

    else if (event.key === "r" || event.key === "R") {

        resetBtn.click();

    }

});