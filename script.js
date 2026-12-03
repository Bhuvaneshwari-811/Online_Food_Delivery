
const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");
const errorMessage = document.getElementById("errorMessage");

// Fetch restaurant details using async/await
async function loadRestaurants() {

    try {
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to load restaurant data");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        // Display restaurants using DOM manipulation
        restaurants.forEach(function(restaurant) {

            restaurantList.innerHTML += `
                <div class="restaurant">
                    <h3>${restaurant.name}</h3>
                    <p>Category: ${restaurant.category}</p>
                    <p>Location: ${restaurant.location}</p>
                </div>
            `;

        });

        errorMessage.innerHTML = "";

    } catch (error) {
        errorMessage.innerHTML = "Error: " + error.message;
    }
}

// Button click event
loadBtn.addEventListener("click", loadRestaurants);
