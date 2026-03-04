// window.addEventListener("load", function() {
//     const storedCarName = localStorage.getItem("carName");
//     const storedCarPrice = localStorage.getItem("carPrice");
//     const storedCarImage = localStorage.getItem("carImage");

//     if (storedCarName && storedCarPrice && storedCarImage) {
//         document.getElementById("carName").innerText = storedCarName;
//         document.getElementById("carPrice").innerText = storedCarPrice;
//         document.getElementById("carImage").src = storedCarImage;
//     } else {
//         alert("No car selected!");
//         window.location.href = "index.html";
//     }
// });

// document.getElementById("paymentForm").addEventListener("submit", function(e) {
//     e.preventDefault();

//     const form = this;
//     const buyerName = form.querySelector("input[placeholder='Full Name']").value.trim();
//     const buyerEmail = form.querySelector("input[placeholder='Email']").value.trim();
//     const buyerPhone = form.querySelector("input[placeholder='Phone']").value.trim();
//     const paymentMethod = form.querySelector("select").value;

//     if (buyerPhone.length < 10) {
//         alert("Enter a valid phone number");
//         return;
//     }

//     const storedCarName = localStorage.getItem("carName");
//     const storedCarPrice = localStorage.getItem("carPrice");

//     fetch("http://localhost:3000/orders", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//                 name: buyerName,
//                 email: buyerEmail,
//                 phone: buyerPhone,
//                 car: storedCarName,
//                 price: storedCarPrice,
//                 payment: paymentMethod,
//                 date: new Date().toLocaleDateString()
//             })
//         })
//         .then(res => res.json())
//         .then(data => {
//             if (data.success) {
//                 alert("Order Successful! ✅");
//                 localStorage.clear();
//                 window.location.href = "index.html";
//             } else {
//                 alert(data.message || "Server error");
//             }
//         })
//         .catch(() => {
//             alert("Backend not running!");
//         });
// });

// Load selected car details on page load
window.addEventListener("load", function() {
    const storedCarName = localStorage.getItem("carName");
    const storedCarPrice = localStorage.getItem("carPrice");
    const storedCarImage = localStorage.getItem("carImage");

    if (storedCarName && storedCarPrice && storedCarImage) {
        document.getElementById("carName").innerText = storedCarName;
        document.getElementById("carPrice").innerText = storedCarPrice;
        document.getElementById("carImage").src = storedCarImage; // ✅ image shows correctly
    } else {
        alert("No car selected!");
        window.location.href = "index.html";
    }
});

// Handle payment form submission
document.getElementById("paymentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const form = this;
    const buyerName = form.querySelector("input[placeholder='Full Name']").value.trim();
    const buyerEmail = form.querySelector("input[placeholder='Email']").value.trim();
    let buyerPhone = form.querySelector("input[placeholder='Phone']").value.trim();
    const paymentMethod = form.querySelector("select").value;

    if (buyerPhone.length < 10) {
        alert("Enter a valid phone number");
        return;
    }

    // ✅ Ensure phone is in E.164 format for Twilio
    if (!buyerPhone.startsWith('+')) {
        buyerPhone = '+91' + buyerPhone; // Change +91 to your country code
    }

    const storedCarName = localStorage.getItem("carName");
    const storedCarPrice = localStorage.getItem("carPrice");
    const storedCarImage = localStorage.getItem("carImage");

    // Send order data to backend
    fetch("http://localhost:3000/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: buyerName,
                email: buyerEmail,
                phone: buyerPhone,
                car: storedCarName,
                price: storedCarPrice,
                payment: paymentMethod,
                date: new Date().toLocaleDateString(),
                image: storedCarImage // optional, if you want to store image in DB
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Order Successful! ✅ Check your SMS for confirmation.");
                // Clear cart
                localStorage.removeItem("carName");
                localStorage.removeItem("carPrice");
                localStorage.removeItem("carImage");
                // Redirect to homepage
                window.location.href = "index.html";
            } else {
                alert(data.message || "Server error");
            }
        })
        .catch(() => {
            alert("Backend not running!");
        });
});