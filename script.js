// ================= REGISTER DONOR =================
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("donorForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let age = document.getElementById("age").value;
            let phone = document.getElementById("phone").value;

            if (age < 18) {
                alert("Donor must be 18+ years old.");
                return;
            }

            if (phone.length != 10) {
                alert("Phone number must be 10 digits.");
                return;
            }

            let donor = {
                name: document.getElementById("name").value,
                age: age,
                gender: document.getElementById("gender").value,
                blood: document.getElementById("blood").value,
                phone: phone,
                city: document.getElementById("city").value
            };

            let donors = JSON.parse(localStorage.getItem("donors")) || [];
            donors.push(donor);
            localStorage.setItem("donors", JSON.stringify(donors));

            alert("Registration Successful ❤️");
            form.reset();
        });
    }

    // CHECK ADMIN LOGIN WHEN PAGE LOADS
    if (localStorage.getItem("isAdmin") === "true") {
        showDashboard();
    }
});


// ================= SEARCH DONOR =================
function searchDonor() {

    let blood = document.getElementById("searchBlood").value;

    let donors = JSON.parse(localStorage.getItem("donors")) || [];
    let results = document.getElementById("results");

    results.innerHTML = "";

    // FILTER BY BLOOD GROUP
    let filtered = donors.filter(d => d.blood === blood);

    // SORT ASCENDING (A → Z)
    filtered.sort((a, b) => a.name.localeCompare(b.name));

    if (filtered.length === 0) {
        results.innerHTML =
        `<tr><td colspan="4">No donors found</td></tr>`;
        return;
    }

    // DISPLAY DATA
    filtered.forEach(d => {
        results.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td>${d.blood}</td>
            <td><a href="tel:${d.phone}">${d.phone}</a></td>
            <td>${d.city}</td>
        </tr>`;
    });
}

// ================= ADMIN LOGIN =================
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        localStorage.setItem("isAdmin", "true");
        showDashboard();
    } else {
        document.getElementById("error").innerText = "Invalid Login!";
    }
}


// ================= SHOW DASHBOARD =================
function showDashboard() {

    let loginSection = document.getElementById("loginSection");
    let dashboard = document.getElementById("dashboard");

    if (!loginSection || !dashboard) return;

    loginSection.style.display = "none";
    dashboard.style.display = "block";

    displayDonors();
}


// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("isAdmin");
    location.reload();
}


// ================= DISPLAY REGISTERED DONORS =================
function displayDonors() {

    let donorList = document.getElementById("donorList");
    if (!donorList) return;

    donorList.innerHTML = "";

    let donors = JSON.parse(localStorage.getItem("donors")) || [];

    if (donors.length === 0) {
        donorList.innerHTML = "<p>No donors registered yet.</p>";
        return;
    }

    donors.forEach(donor => {
        donorList.innerHTML += `
            <div class="card">
                <h3>${donor.name}</h3>
                <p>Blood: ${donor.blood}</p>
                <p>Phone: ${donor.phone}</p>
                <p>City: ${donor.city}</p>
            </div>
        `;
    });
}