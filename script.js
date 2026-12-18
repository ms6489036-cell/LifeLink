// Get saved data from browser
let donors = JSON.parse(localStorage.getItem("lifelinkDonors")) || [];
let requests = JSON.parse(localStorage.getItem("lifelinkRequests")) || [];

// Donor Registration
document.getElementById("donorForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const donor = {
        id: Date.now(),
        name: document.getElementById("donorName").value.trim(),
        age: document.getElementById("donorAge").value,
        phone: document.getElementById("donorPhone").value.trim(),
        city: document.getElementById("donorCity").value.trim(),
        blood: document.getElementById("donorBlood").value
    };

    if (donor.age < 18 || donor.age > 65) {
        showMessage("registerMessage", "Please enter an age between 18 and 65.", false);
        return;
    }

    donors.push(donor);
    localStorage.setItem("lifelinkDonors", JSON.stringify(donors));

    showMessage("registerMessage", "Registration saved successfully!", true);
    this.reset();
});

// Find Donor
document.getElementById("searchForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const blood = document.getElementById("searchBlood").value;
    const city = document.getElementById("searchCity").value.trim().toLowerCase();

    const results = donors.filter(function(donor) {
        return donor.blood === blood &&
               donor.city.toLowerCase() === city;
    });

    const resultBox = document.getElementById("searchResults");
    resultBox.innerHTML = "";

    if (results.length === 0) {
        resultBox.textContent = "No matching registered donors found. Please contact a hospital or blood bank.";
        return;
    }

    results.forEach(function(donor) {
        const card = document.createElement("div");
        card.className = "donor-card";

        const name = document.createElement("h3");
        name.textContent = donor.name;

        const bloodText = document.createElement("p");
        bloodText.textContent = "Blood Group: " + donor.blood;

        const cityText = document.createElement("p");
        cityText.textContent = "City: " + donor.city;

        const phoneText = document.createElement("p");
        phoneText.textContent = "Contact: " + donor.phone;

        card.append(name, bloodText, cityText, phoneText);
        resultBox.appendChild(card);
    });
});

// Blood Request
document.getElementById("requestForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const request = {
        id: Date.now(),
        patient: document.getElementById("patientName").value.trim(),
        hospital: document.getElementById("hospitalName").value.trim(),
        city: document.getElementById("requestCity").value.trim(),
        blood: document.getElementById("requestBlood").value,
        phone: document.getElementById("requestPhone").value.trim()
    };

    requests.push(request);
    localStorage.setItem("lifelinkRequests", JSON.stringify(requests));

    showMessage("requestMessage", "Blood request saved successfully!", true);
    this.reset();
});

// Display messages
function showMessage(elementId, message, success) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.style.color = success ? "green" : "red";
}