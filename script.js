const startScreen = document.getElementById("startScreen");
const car = document.getElementById("car");
const engine = document.getElementById("engine");
const authBox = document.getElementById("authBox");
const homePage = document.getElementById("homePage");

/* ===============================
   CHECK LOGIN WHEN PAGE LOADS
================================= */
window.addEventListener("load", () => {

    if (sessionStorage.getItem("loggedIn") === "true") {

        // REMOVE start screen completely
        if (startScreen) startScreen.remove();

        // Hide login + animation section
        if (authBox) authBox.style.display = "none";
        if (car) car.style.display = "none";

        const colors = document.getElementById("colors");
        const tagline = document.getElementById("tagline");

        if (colors) colors.style.display = "none";
        if (tagline) tagline.style.display = "none";

        // Show homepage directly
        if (homePage) homePage.style.display = "block";
    }
});


/* ===============================
   START SCREEN ANIMATION
================================= */
if (startScreen) {
    startScreen.addEventListener("click", () => {
        startScreen.style.display = "none";

        if (engine) engine.play();

        if (car) {
            gsap.to(car, {
                right: "35%",
                duration: 2
            });
        }
    });
}


/* ===============================
   LOGIN BUTTON
================================= */
const submitBtn = document.querySelector(".submit");

if (submitBtn) {
    submitBtn.addEventListener("click", () => {

        const inputs = document.querySelectorAll("#authBox input");

        const username = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value.trim();

        if (username === "" || !email.includes("@") || password.length < 6) {
            alert("Enter valid details");
            return;
        }

        // SAVE LOGIN
        sessionStorage.setItem("loggedIn", "true");

        // REMOVE LOGIN SECTION
        if (authBox) authBox.remove();
        if (car) car.remove();
        if (startScreen) startScreen.remove();

        const colors = document.getElementById("colors");
        const tagline = document.getElementById("tagline");

        if (colors) colors.style.display = "none";
        if (tagline) tagline.style.display = "none";

        // SHOW HOMEPAGE
        if (homePage) homePage.style.display = "block";
    });
}

document.querySelectorAll(".orderBtn").forEach(function(btn) {

    btn.addEventListener("click", function() {

        var card = this.closest(".carCard");
        if (!card) return;

        var nameElement = card.querySelector("h3");
        var priceElement = card.querySelector(".price");
        var imageElement = card.querySelector("img");

        var name = nameElement ? nameElement.innerText : "";
        var price = priceElement ? priceElement.innerText : "";
        var image = imageElement ? imageElement.src : "";

        if (name !== "" && price !== "" && image !== "") {

            localStorage.setItem("carName", name);
            localStorage.setItem("carPrice", price);
            localStorage.setItem("carImage", image);

            window.location.href = "details.html";
        }

    });

});