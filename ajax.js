// Array to store the tickets
let tickets = [];
let totalTicketsCount = 0;

// When the form is submitted, prevent the default behavior and add the ticket
document.getElementById("ticketForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent the form from actually submitting

    // Get values from the form
    const passengerName = document.getElementById("passengerName").value;
    const destination = document.getElementById("destination").value;
    const flightNumber = document.getElementById("flightNumber").value;
    const ticketCount = parseInt(document.getElementById("ticketCount").value);

    // Validate the input values
    if (!passengerName || !destination || !flightNumber || !ticketCount) {
        alert("Please fill out all fields");
        return;
    }

    // Create a new ticket object
    const newTicket = {
        passengerName,
        destination,
        flightNumber,
        ticketCount
    };

    // Add the new ticket to the tickets array
    tickets.push(newTicket);
    totalTicketsCount += ticketCount; // Update the total ticket count

    // Update the ticket count and display the list
    updateTicketCount();
    displayTickets();

    // Clear the form fields after submission
    document.getElementById("ticketForm").reset();
});

// Function to update the displayed ticket count
function updateTicketCount() {
    document.getElementById("ticketCountDisplay").innerText = totalTicketsCount;
}

// Function to display the list of tickets
function displayTickets() {
    const ticketList = document.getElementById("ticketList");
    ticketList.innerHTML = ""; // Clear the list before adding new items

    // Add each ticket to the list
    tickets.forEach(ticket => {
        const listItem = document.createElement("li");
        listItem.textContent = `${ticket.passengerName} - ${ticket.destination} - Flight: ${ticket.flightNumber} - ${ticket.ticketCount} ticket(s)`;
        ticketList.appendChild(listItem);
    });
}

// Initial load of ticket count and list when the page loads
document.addEventListener("DOMContentLoaded", function() {
    updateTicketCount(); // Display initial ticket count
    displayTickets(); // Display the ticket list (if any)
});
