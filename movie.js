function bookTicket() {

    let name = document.getElementById("name").value.trim();
    let age = parseInt(document.getElementById("age").value);
    let mobile = document.getElementById("mobile").value.trim();
    let movie = document.getElementById("movie").value;
    let theatre = document.getElementById("theatre").value;
    let time = document.getElementById("time").value;
    let seat = document.getElementById("seat");
    let seatType = seat.options[seat.selectedIndex].text;
    let ticketPrice = parseInt(seat.value);
    let tickets = parseInt(document.getElementById("tickets").value);

    // Validation
    if (
        name === "" ||
        isNaN(age) ||
        mobile === "" ||
        movie === "" ||
        theatre === "" ||
        isNaN(tickets) ||
        tickets <= 0
    ) {
        alert("Please fill all the details.");
        return;
    }

    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Enter a valid 10-digit mobile number.");
        return;
    }

    // Calculate amount
    let amount = ticketPrice * tickets;

    // Age Discount
    let discount = 0;

    if (age < 12) {
        discount = amount * 0.50;      // 50%
    }
    else if (age >= 60) {
        discount = amount * 0.30;      // 30%
    }

    let subtotal = amount - discount;

    // GST 18%
    let gst = subtotal * 0.18;

    let total = subtotal + gst;

    // Booking ID
    let bookingId = "MOV" + Math.floor(Math.random() * 100000);

    // Display Summary
    document.getElementById("bookingId").innerHTML = bookingId;
    document.getElementById("customerName").innerHTML = name;
    document.getElementById("movieName").innerHTML = movie;
    document.getElementById("theatreName").innerHTML = theatre;
    document.getElementById("showTime").innerHTML = time;
    document.getElementById("seatType").innerHTML = seatType;
    document.getElementById("ticketCount").innerHTML = tickets;
    document.getElementById("ticketPrice").innerHTML = amount.toFixed(2);
    document.getElementById("discount").innerHTML = discount.toFixed(2);
    document.getElementById("gst").innerHTML = gst.toFixed(2);
    document.getElementById("totalAmount").innerHTML = total.toFixed(2);

    document.getElementById("summary").style.display = "block";
}

// Reset Form
function resetForm() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("movie").selectedIndex = 0;
    document.getElementById("theatre").selectedIndex = 0;
    document.getElementById("time").selectedIndex = 0;
    document.getElementById("seat").selectedIndex = 0;
    document.getElementById("tickets").value = "";

    document.getElementById("summary").style.display = "none";
}