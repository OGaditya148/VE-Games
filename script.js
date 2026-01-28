
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('btn1');

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const console = document.getElementById('console').value;
        const date = document.getElementById('date').value;
        const hours = document.getElementById('hours').value;

        if (console === "") {
            alert("Please select a console.");
            return;
        }
        // const confirmationMessage =
         console.log("--- Booking Request ---");
         console.log("Console:", console);
         console.log("Date:", date);
         console.log("Hours:", hours);
         console.log("-------------------------------");
        
        // const confirmationDiv = document.getElementById("confirmation");
        // confirmationDiv.innerHTML = confirmationMessage;
        // confirmationDiv.style.display = "block";

        alert("Thank you for your interest! A real booking system and payment gateway need to be integrated for this to work. You've requested a ${hours}-hour slot for the ${console.toUpperCase()} on ${date}.");
    });
});