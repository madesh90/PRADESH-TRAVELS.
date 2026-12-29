// ==================================
// PRADESH TRAVELS
// WEBSITE FUNCTIONALITY
// ==================================


// ENTER YOUR WHATSAPP BUSINESS NUMBER HERE
// Use country code without + or spaces.
// Example: 919876543210

const WHATSAPP_NUMBER = "917019024635";


// SELECTED DETAILS

let selectedDestination = "";
let selectedVehicle = "";


// PAGE TRANSITION FUNCTION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    nextPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// PAGE 1: AUTOMATIC INTRODUCTION

window.addEventListener("load", function() {

    setTimeout(function() {

        showPage("destinations");

    }, 2000);

});


// PAGE 2: DESTINATION SELECTION
// Clicking a destination automatically opens transport.

const destinationCards =
    document.querySelectorAll(".destination-card");

let destinationTransitionStarted = false;


destinationCards.forEach(card => {

    card.addEventListener("click", function() {

        if (destinationTransitionStarted) return;


        destinationCards.forEach(item => {
            item.classList.remove("selected");
        });


        this.classList.add("selected");

        selectedDestination = this.dataset.destination;


        destinationTransitionStarted = true;


        setTimeout(function() {

            showPage("transport");

            destinationTransitionStarted = false;

        }, 500);

    });

});


// PAGE 3: TRANSPORT SELECTION
// Clicking a transport card automatically opens enquiry.

const transportCards =
    document.querySelectorAll(".transport-card");

let transportTransitionStarted = false;


transportCards.forEach(card => {

    card.addEventListener("click", function() {

        if (transportTransitionStarted) return;


        transportCards.forEach(item => {
            item.classList.remove("selected");
        });


        this.classList.add("selected");

        selectedVehicle = this.dataset.vehicle;


        // Automatically fill destination and vehicle.

        document.getElementById("customerDestination").value =
            selectedDestination;

        document.getElementById("customerVehicle").value =
            selectedVehicle;


        // Show additional destination field for Others.

        const otherBox =
            document.getElementById("otherDestinationBox");

        const otherInput =
            document.getElementById("otherDestination");


        if (selectedDestination === "Others") {

            otherBox.classList.remove("hidden");

            otherInput.required = true;

        } else {

            otherBox.classList.add("hidden");

            otherInput.required = false;

            otherInput.value = "";

        }


        transportTransitionStarted = true;


        setTimeout(function() {

            showPage("enquiry");

            transportTransitionStarted = false;

        }, 500);

    });

});


// PAGE 4: SEND WHATSAPP ENQUIRY

const enquiryForm =
    document.getElementById("enquiryForm");


enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("customerName").value.trim();


    let destination = selectedDestination;


    // If Others was selected, get the entered destination.

    if (selectedDestination === "Others") {

        destination = document
            .getElementById("otherDestination")
            .value.trim();

    }


    if (!name || !destination || !selectedVehicle) {

        alert("Please complete all required details.");

        return;

    }


    // WhatsApp message.

    const message =

        "Hello PRADESH TRAVELS!\n\n" +

        "I would like to enquire about a trip.\n\n" +

        "Name: " + name + "\n" +

        "Destination: " + destination + "\n" +

        "Vehicle: " + selectedVehicle + "\n\n" +

        "Please share the travel details.\n\n" +

        "Thank you!";


    const whatsappLink =

        "https://wa.me/" +

        WHATSAPP_NUMBER +

        "?text=" +

        encodeURIComponent(message);


    // Open WhatsApp.
    // Customer must press Send in WhatsApp.

    window.open(whatsappLink, "_blank");


    // Show Thank You page.

    showPage("thankyou");

});
