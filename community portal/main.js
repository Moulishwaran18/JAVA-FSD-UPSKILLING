// ==========================================
// 1. JavaScript Basics & Setup
// ==========================================

console.log("Welcome to the Community Portal");

window.onload = () => {
    alert("Page Fully Loaded");
};

// ==========================================
// 2. Syntax, Data Types, Operators
// ==========================================

const portalName = "Community Event Portal";
const portalDate = "2026";

let totalSeats = 100;

console.log(`${portalName} - ${portalDate}`);

totalSeats++;
console.log("Seats Increased:", totalSeats);

// ==========================================
// 3. Arrays and Objects
// ==========================================

let events = [];

// ==========================================
// 4. Constructor Function & Prototype
// ==========================================

function Event(id, name, category, date, seats){

    this.id = id;
    this.name = name;
    this.category = category;
    this.date = date;
    this.seats = seats;
}

Event.prototype.checkAvailability = function(){

    return this.seats > 0;
};

// ==========================================
// 5. Closure Example
// ==========================================

function registrationTracker(){

    let count = 0;

    return function(){

        count++;
        return count;
    };
}

const musicRegistration = registrationTracker();

// ==========================================
// 6. Functions
// ==========================================

function addEvent(event){

    events.push(event);
}

function registerUser(eventId){

    try{

        let event = events.find(e => e.id === eventId);

        if(!event){
            throw new Error("Event not found");
        }

        if(event.seats <= 0){
            throw new Error("No seats available");
        }

        event.seats--;

        renderEvents();

        alert("Registration Successful");

    }
    catch(error){

        console.error(error.message);
    }
}

function filterEventsByCategory(category, callback){

    let filtered = events.filter(event => event.category === category);

    callback(filtered);
}

// ==========================================
// 7. Fetch API using then/catch
// ==========================================

function fetchEvents(){

    document.getElementById("loading").style.display = "block";

    fetch("events.json")

    .then(response => response.json())

    .then(data => {

        events = data.map(
            e => new Event(
                e.id,
                e.name,
                e.category,
                e.date,
                e.seats
            )
        );

        renderEvents();

        document.getElementById("loading").style.display = "none";
    })

    .catch(error => {

        console.log(error);

        document.getElementById("loading").style.display = "none";
    });
}

// ==========================================
// 8. Async Await Version
// ==========================================

async function fetchEventsAsync(){

    try{

        document.getElementById("loading").style.display = "block";

        const response = await fetch("events.json");

        const data = await response.json();

        console.log(data);

        document.getElementById("loading").style.display = "none";
    }
    catch(error){

        console.log(error);
    }
}

// ==========================================
// 9. DOM Manipulation
// ==========================================

const container = document.querySelector("#eventContainer");

function renderEvents(){

    container.innerHTML = "";

    events.forEach(event => {

        let currentDate = new Date();
        let eventDate = new Date(event.date);

        // Conditionals
        if(eventDate < currentDate || event.seats <= 0){

            return;
        }

        // Create Card
        const card = document.createElement("div");

        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>Category: ${event.category}</p>
            <p>Date: ${event.date}</p>
            <p>Seats: ${event.seats}</p>
            <button onclick="registerUser(${event.id})">
                Register
            </button>

            <button onclick="cancelRegistration(${event.id})">
                Cancel
            </button>
        `;

        container.appendChild(card);
    });
}

// ==========================================
// 10. Cancel Registration
// ==========================================

function cancelRegistration(id){

    let event = events.find(e => e.id === id);

    event.seats++;

    renderEvents();
}

// ==========================================
// 11. Array Methods
// ==========================================

// push()
addEvent(
    new Event(
        4,
        "Dance Show",
        "Music",
        "2026-08-10",
        20
    )
);

// filter()
let musicEvents = events.filter(
    event => event.category === "Music"
);

console.log(musicEvents);

// map()
let cards = events.map(
    event => `Workshop on ${event.name}`
);

console.log(cards);

// ==========================================
// 12. Object.entries()
// ==========================================

const sampleEvent = new Event(
    5,
    "Coding Camp",
    "Workshop",
    "2026-09-01",
    30
);

Object.entries(sampleEvent).forEach(([key, value]) => {

    console.log(key, value);
});

// ==========================================
// 13. Form Handling
// ==========================================

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = form.elements["name"].value;
    const email = form.elements["email"].value;
    const selectedEvent = form.elements["event"].value;

    let valid = true;

    // Clear Errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("eventError").innerText = "";

    // Validation
    if(name === ""){

        document.getElementById("nameError").innerText =
        "Name Required";

        valid = false;
    }

    if(email === ""){

        document.getElementById("emailError").innerText =
        "Email Required";

        valid = false;
    }

    if(selectedEvent === ""){

        document.getElementById("eventError").innerText =
        "Select Event";

        valid = false;
    }

    if(!valid){

        return;
    }

    submitRegistration({
        name,
        email,
        selectedEvent
    });
});

// ==========================================
// 14. AJAX POST Request
// ==========================================

function submitRegistration(userData){

    document.getElementById("message").innerText =
    "Submitting...";

    setTimeout(() => {

        fetch("https://jsonplaceholder.typicode.com/posts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        })

        .then(response => response.json())

        .then(data => {

            console.log(data);

            document.getElementById("message").innerText =
            "Registration Successful";
        })

        .catch(error => {

            console.log(error);

            document.getElementById("message").innerText =
            "Registration Failed";
        });

    }, 2000);
}

// ==========================================
// 15. Event Handling
// ==========================================

// onchange
document.getElementById("categoryFilter")
.addEventListener("change", function(){

    let category = this.value;

    if(category === "all"){

        renderEvents();
    }
    else{

        filterEventsByCategory(category, function(filtered){

            container.innerHTML = "";

            filtered.forEach(event => {

                let div = document.createElement("div");

                div.className = "event-card";

                div.innerHTML = `
                    <h3>${event.name}</h3>
                `;

                container.appendChild(div);
            });
        });
    }
});

// keydown
document.getElementById("searchBox")
.addEventListener("keydown", function(){

    let searchText = this.value.toLowerCase();

    let filtered = events.filter(event =>
        event.name.toLowerCase().includes(searchText)
    );

    container.innerHTML = "";

    filtered.forEach(event => {

        let div = document.createElement("div");

        div.className = "event-card";

        div.innerHTML = `
            <h3>${event.name}</h3>
        `;

        container.appendChild(div);
    });
});

// ==========================================
// 16. Modern JavaScript Features
// ==========================================

// Destructuring
const {
    name,
    category,
    seats
} = sampleEvent;

console.log(name, category, seats);

// Spread Operator
const clonedEvents = [...events];

console.log(clonedEvents);

// Default Parameters
function greetUser(username = "Guest"){

    console.log(`Welcome ${username}`);
}

greetUser();

// ==========================================
// 17. jQuery
// ==========================================

$("#registerBtn").click(function(){

    console.log("Register Button Clicked");
});

// fadeIn
$(".event-card").fadeIn();

// fadeOut
$(".event-card").fadeOut(2000);

// ==========================================
// 18. Debugging Tips
// ==========================================

console.log("Form Loaded");

function debugRegistration(){

    debugger;

    console.log("Debugging Registration");
}

// ==========================================
// Start Application
// ==========================================

fetchEvents();