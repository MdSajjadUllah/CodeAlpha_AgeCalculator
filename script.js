function calculateAge() {
    const dobInput = document.getElementById("dob").value;
    const error = document.getElementById("error");

    if (!dobInput) {
        error.textContent = "Please select your date of birth!";
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    if (dob > today) {
        error.textContent = "Date cannot be in the future!";
        return;
    }

    error.textContent = "";

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    // ⭐ Total Days Calculation
    const diffTime = today - dob;
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    document.getElementById("totalDays").textContent =
        "Total Days: " + totalDays;
}

/* 🌙 Dark Mode Toggle */
function toggleTheme() {
    document.body.classList.toggle("dark");
}