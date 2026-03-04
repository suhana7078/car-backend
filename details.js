// const name = localStorage.getItem("selectedCar");
// const price = localStorage.getItem("selectedPrice");
// const image = localStorage.getItem("selectedImage");

// if (!name) {
//     window.location.href = "index.html";
// }

// document.getElementById("carTitle").innerText = name;
// document.getElementById("carPrice").innerText = price;
// document.getElementById("carImage").src = image;

// const specsList = document.getElementById("carSpecs");

// /* Car Specifications Database */
// const carData = {
//     "BMW X5": [
//         "Engine: 3.0L Turbo",
//         "Horsepower: 335 hp",
//         "Top Speed: 243 km/h",
//         "Fuel: Petrol",
//         "0-100 km/h: 5.5 sec"
//     ],
//     "BMW 3 Series": [
//         "Engine: 2.0L Turbo",
//         "Horsepower: 255 hp",
//         "Top Speed: 235 km/h",
//         "Fuel: Petrol",
//         "0-100 km/h: 5.8 sec"
//     ],
//     "BMW 7 Series": [
//         "Engine: 3.0L Turbo",
//         "Horsepower: 375 hp",
//         "Top Speed: 250 km/h",
//         "Fuel: Petrol",
//         "0-100 km/h: 5.2 sec"
//     ]
// };

// /* Load Specs */
// if (carData[name]) {
//     carData[name].forEach(spec => {
//         const li = document.createElement("li");
//         li.innerText = spec;
//         specsList.appendChild(li);
//     });
// }

// /* Buy Now Button */
// document.getElementById("buyNow").addEventListener("click", () => {

//     localStorage.setItem("carName", name);
//     localStorage.setItem("carPrice", price);
//     localStorage.setItem("carImage", image);

//     window.location.href = "cart.html";
// });

const name = localStorage.getItem("carName");
const price = localStorage.getItem("carPrice");
const image = localStorage.getItem("carImage");

if (!name || !price || !image) {
    window.location.href = "index.html";
}

document.getElementById("carTitle").innerText = name;
document.getElementById("carPrice").innerText = price;
document.getElementById("carImage").src = image;

const specsList = document.getElementById("carSpecs");

const carData = {
    "BMW X5": [
        "Engine: 3.0L Turbo",
        "Horsepower: 335 hp",
        "Top Speed: 243 km/h",
        "Fuel: Petrol",
        "0-100 km/h: 5.5 sec"
    ],
    "BMW 3 Series": [
        "Engine: 2.0L Turbo",
        "Horsepower: 255 hp",
        "Top Speed: 235 km/h",
        "Fuel: Petrol",
        "0-100 km/h: 5.8 sec"
    ],
    "BMW 7 Series": [
        "Engine: 3.0L Turbo",
        "Horsepower: 375 hp",
        "Top Speed: 250 km/h",
        "Fuel: Petrol",
        "0-100 km/h: 5.2 sec"
    ]
};

if (carData[name]) {
    carData[name].forEach(function(spec) {
        const li = document.createElement("li");
        li.innerText = spec;
        specsList.appendChild(li);
    });
}

document.getElementById("buyNow").addEventListener("click", function() {
    window.location.href = "cart.html";
});