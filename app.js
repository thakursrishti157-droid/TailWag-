document.addEventListener("DOMContentLoaded", function () {

    // Load pets from mongoDB

    const petsContainer = document.querySelector(".pets-container");
    let petcards = [];

    fetch("http://localhost:8080/api/pets")
        .then(response => response.json())
        .then(pets => {

            pets.forEach(pet => {
                const petCard = document.createElement("div");

                petCard.classList.add("pet-card");

                petCard.dataset.category = pet.category;
                petCard.dataset.vaccination = pet.vaccination;

                petCard.innerHTML = `
                    <img src="./${pet.image}" alt="${pet.name}">

                    <div class="pet-info">
                        <h3 class="pet-name">${pet.name}</h3>
                        <p class="pet-breed">${pet.breed}</p>
                        <p class="pet-details">${pet.age} years, ${pet.gender}</p>
                        <p class="pet-location">${pet.location}</p>

                        <button class="view-details">View Details</button>

                        <button type="button" class="favourite-btn">
                            <i class="fa-regular fa-heart"></i>
                        </button>
                    </div>
                `;

                petsContainer.appendChild(petCard);
            });
            petcards = document.querySelectorAll(".pet-card");

        })

        .catch(error => {
            console.log("Error fetching pets:", error);
        });
});

// view details

document.addEventListener("DOMContentLoaded", function () {

    const petsContainer = document.querySelector(".pets-container");

    petsContainer.addEventListener("click", function (event) {

        if (event.target.classList.contains("view-details")) {

            const button = event.target;
            const petCard = button.closest(".pet-card");

            const petName = petCard.querySelector(".pet-name").textContent;
            const petImage = petCard.querySelector("img").src;
            const petBreed = petCard.querySelector(".pet-breed").textContent;
            const petDetails = petCard.querySelector(".pet-details").textContent;
            const petLocation = petCard.querySelector(".pet-location").textContent;
            const petVaccination = petCard.dataset.vaccination;

            document.querySelector("#modelName").textContent = petName;
            document.querySelector("#modelImage").src = petImage;
            document.querySelector("#modelBreed").textContent = petBreed;
            document.querySelector("#modelAge").textContent = petDetails;
            document.querySelector("#modelLocation").textContent = petLocation;

            document.querySelector("#modalGender").textContent =
                petDetails.split(",")[1].trim();

            document.querySelector("#modalVaccination").textContent =
                petVaccination;

            document.querySelector("#petModel").style.display = "block";

            const adoptBtn = document.querySelector("#adoptBtn");
            const adoptionModel = document.querySelector("#adoptionModel");
            const selectedPetName = document.querySelector("#selectedPetName");

            adoptBtn.onclick = function () {
                selectedPetName.textContent = petName;
                adoptionModel.style.display = "block";
            };
        }
    });
});

// close model
document.addEventListener("DOMContentLoaded", function () {

    const closeModel = document.querySelector("#closeModel");

    closeModel.addEventListener("click", function () {
        document.querySelector("#petModel").style.display = "none";
    });

});


// adoption form
document.addEventListener("DOMContentLoaded", function () {

    const adoptBtn = document.querySelector("#adoptBtn");
    const adoptionModel = document.querySelector("#adoptionModel");


    adoptBtn.addEventListener("click", function () {
        adoptionModel.style.display = "block";
    });
});

// close adoption button
document.addEventListener("DOMContentLoaded", function () {
    const adoptionModel = document.querySelector("#adoptionModel");
    const closeAdoption = document.querySelector("#closeAdoption");

    closeAdoption.addEventListener("click", function () {
        adoptionModel.style.display = "none";
    });
});

// submit Adoption
document.addEventListener("DOMContentLoaded", function () {

    const submitAdoption = document.querySelector("#submitAdoption");

    submitAdoption.addEventListener("click", async function () {

        const petName = document.querySelector("#selectedPetName").textContent;
        const nameInput = document.querySelector("#adopterName").value;
        const emailInput = document.querySelector("#adopterEmail").value;
        const phoneInput = document.querySelector("#adopterPhone").value;
        const messageInput = document.querySelector("#adopterMessage").value;

        if (nameInput === "" || emailInput === "" || phoneInput === "" || messageInput === "") {
            alert("Please fill all the fields");
            return;
        }

        try {

            const response = await fetch("http://localhost:8080/api/adoptions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    petName: petName,
                    adopterName: nameInput,
                    email: emailInput,
                    phone: phoneInput,
                    message: messageInput
                })
            });

            const data = await response.json();

            if (response.ok) {

                alert("Your adoption request has been submitted!");

                document.querySelector("#adoptionModel").style.display = "none";

                document.querySelector("#adopterName").value = "";
                document.querySelector("#adopterEmail").value = "";
                document.querySelector("#adopterPhone").value = "";
                document.querySelector("#adopterMessage").value = "";

            } else {
                alert(data.message);
            }

        } catch (error) {

            console.log("Adoption error:", error);
            alert("Something went wrong. Please try again.");

        }

    });

});

// view all button

document.addEventListener("DOMContentLoaded", function () {

    const petCards = document.querySelectorAll(".pets-container .pet-card");
    const viewAllBtn = document.getElementById("viewAllBtn");

    const showCount = 6;
    let isShowingAll = false;

    // Initially only first 6 cards
    petCards.forEach(function (card, index) {

        if (index >= showCount) {
            card.style.setProperty("display", "none", "important");
        }

    });


    viewAllBtn.addEventListener("click", function () {

        isShowingAll = !isShowingAll;

        petCards.forEach(function (card, index) {

            if (isShowingAll) {

                // Show all
                card.style.removeProperty("display");

            } else {

                // Show only first 6
                if (index >= showCount) {
                    card.style.setProperty("display", "none", "important");
                } else {
                    card.style.removeProperty("display");
                }
            }

        });


        if (isShowingAll) {
            viewAllBtn.textContent = "Show Less";
        } else {
            viewAllBtn.textContent = "View All Pets";
        }

    });

});


document.addEventListener("DOMContentLoaded", function () {
    const favouriteButtons = document.querySelectorAll(".favourite-btn");
    const favouritePets = document.getElementById("favouritePets");


    for (let i = 0; i < favouriteButtons.length; i++) {
        favouriteButtons[i].onclick = function () {
            const heart = favouriteButtons[i].querySelector("i");

            if (heart.classList.contains("fa-regular")) {
                heart.classList.remove("fa-regular");
                heart.classList.add("fa-solid");
                heart.style.color = "red";
            } else {
                heart.classList.remove("fa-solid");
                heart.classList.add("fa-regular");
                heart.style.color = "black";
            }
        };
    }
});

// update favourite section

function updateFavoriteHearts() {

    let savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let favoriteButtons = document.querySelectorAll(".favourite-btn");

    for (let i = 0; i < favoriteButtons.length; i++) {

        let petCard = favoriteButtons[i].closest(".pet-card");

        let petName = petCard.querySelector(".pet-name").textContent;

        let heartIcon = favoriteButtons[i].querySelector("i");

        let isFavorite = savedFavorites.some(function (pet) {
            return pet.name === petName;
        });

        if (isFavorite) {

            favoriteButtons[i].classList.add("active");

            heartIcon.classList.remove("fa-regular");
            heartIcon.classList.add("fa-solid");

            heartIcon.style.color = "red";

        } else {

            favoriteButtons[i].classList.remove("active");

            heartIcon.classList.remove("fa-solid");
            heartIcon.classList.add("fa-regular");

            heartIcon.style.color = "black";

        }
    }
}
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") {
        updateFavoriteHearts();
    }
});

// Favourite Button Click

document.addEventListener("DOMContentLoaded", function () {

    const petsContainer = document.querySelector(".pets-container");

    petsContainer.addEventListener("click", function (event) {

        const favouriteButton = event.target.closest(".favourite-btn");

        if (!favouriteButton) {
            return;
        }

        const heart = favouriteButton.querySelector("i");

        if (heart.classList.contains("fa-regular")) {

            heart.classList.remove("fa-regular");
            heart.classList.add("fa-solid");
            heart.style.color = "red";

        } else {

            heart.classList.remove("fa-solid");
            heart.classList.add("fa-regular");
            heart.style.color = "black";

        }

    });

});


// sidebar menu 


document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");
    const closeBtn = document.getElementById("closeBtn");



    menuBtn.addEventListener("click", function () {
        navLinks.classList.add("active");
    });

    closeBtn.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// how adoption work

function showStep(step) {
    const modal = document.querySelector("#stepModal");
    const title = document.querySelector("#stepTitle");
    const description = document.querySelector("#stepDescription");


    if (step === "find") {
        title.textContent = "Find a Pet";
        description.innerHTML = `
    <p>Browse available pets and find a companion that matches your lifestyle.</p>
    <ul>
        <li>Check pet age and breed</li>
        <li>See location and vaccination details</li>
        <li>View complete pet information</li>
    </ul>
`;
    }

    if (step === "apply") {
        title.textContent = "Apply";
        description.innerHTML = `
    <p>Tell us a little about yourself and why you want to adopt a pet.</p>
    <ul>
        <li>Enter your basic contact details</li>
        <li>Select the pet you want to adopt</li>
        <li>Share your reason for adoption</li>
    </ul>
`;
    }

    if (step === "meet") {
        title.textContent = "Meet";
        description.innerHTML = `
    <p>Spend some time with your future companion before making the final decision.</p>
    <ul>
        <li>Meet the pet in a comfortable environment</li>
        <li>Observe their behavior and comfort</li>
        <li>Ask questions about their care and needs</li>
    </ul>
`;
    }

    if (step === "adopt") {
        title.textContent = "Adopt";
        description.innerHTML = `
    <p>Complete the adoption process and get ready to welcome your new companion home.</p>
    <ul>
        <li>Complete the final adoption formalities</li>
        <li>Prepare a safe and comfortable space</li>
        <li>Give your new companion love, care and attention</li>
    </ul>
`;
    }

    modal.style.display = "flex";
}

// close button

document.addEventListener("DOMContentLoaded", function () {

    const closeStepModal = document.querySelector("#closeStepModal");

    closeStepModal.addEventListener("click", function () {
        document.querySelector("#stepModal").style.display = "none";
    });
    const stepModal = document.querySelector("#stepModal");

    stepModal.addEventListener("click", function (event) {
        if (event.target === stepModal) {
            stepModal.style.display = "none";
        }
    });

});

//  Why adopt from us

function showWhyAdopt(type) {
    const modal = document.querySelector("#whyAdoptModal");
    const title = document.querySelector("#whyAdoptTitle");
    const description = document.querySelector("#whyAdoptDescription");

    if (type === "secondChance") {
        title.textContent = "Give a Second Chance";
        description.innerHTML = `
            <p>Every pet deserves a loving and safe forever home.</p>
            <ul>
                <li>Help a pet find a loving family</li>
                <li>Give them a fresh start</li>
                <li>Make a meaningful difference</li>
            </ul>
        `;
    }

    if (type === "safeTrusted") {
        title.textContent = "Safe & Trusted";
        description.innerHTML = `
            <p>We aim to make the adoption journey simple and trustworthy.</p>
            <ul>
                <li>View complete pet details</li>
                <li>Understand the adoption process</li>
                <li>Make informed adoption decisions</li>
            </ul>
        `;
    }

    if (type === "companion") {
        title.textContent = "Find Your Companion";
        description.innerHTML = `
            <p>Find a pet that can become a loving part of your family.</p>
            <ul>
                <li>Explore different pets</li>
                <li>Check their age, gender and location</li>
                <li>Find a companion that suits your lifestyle</li>
            </ul>
        `;
    }

    modal.style.display = "flex";
}

// close btn bahar bhi click karne se close ho jayega

document.addEventListener("DOMContentLoaded", function () {
    const closeWhyAdopt = document.querySelector("#closeWhyAdopt");
    const whyAdoptModal = document.querySelector("#whyAdoptModal");

    closeWhyAdopt.addEventListener("click", function () {
        whyAdoptModal.style.display = "none";
    });

    whyAdoptModal.addEventListener("click", function (event) {
        if (event.target === whyAdoptModal) {
            whyAdoptModal.style.display = "none";
        }
    });
});

// success stories

function showStory(pet) {
    const modal = document.querySelector("#storyModal");
    const title = document.querySelector("#storyTitle");
    const description = document.querySelector("#storyDescription");

    if (pet === "lusi") {
        title.textContent = "Lusi's Happy Story";
        description.innerHTML = `
            <p>Lusi found a loving family and a safe forever home.</p>
            <ul>
                <li>Adoption Status: Successfully Adopted</li>
                <li>New Home: Loving Family</li>
                <li>Happy Ending: <i class="fa-solid fa-heart"></i></li>
            </ul>
        `;
    }

    if (pet === "luna") {
        title.textContent = "Luna's Happy Story";
        description.innerHTML = `
        <p>Luna is now enjoying a happy and comfortable life with her new family.</p>
        <ul>
            <li>Adoption Status: Successfully Adopted</li>
            <li>New Home: Loving Family</li>
            <li>Happy Ending: <i class="fa-solid fa-heart"></i></li>
        </ul>
    `;
    }
    if (pet === "max") {
        title.textContent = "Max's Happy Story";
        description.innerHTML = `
        <p>Max found the perfect family and now enjoys a loving forever home.</p>
        <ul>
            <li>Adoption Status: Successfully Adopted</li>
            <li>New Home: Loving Family</li>
            <li>Happy Ending: <i class="fa-solid fa-heart"></i></li>
        </ul>
    `;
    }
    if (pet === "mak") {
        title.textContent = "Mak's Happy Story";
        description.innerHTML = `
        <p>Mak found a loving family and a forever home.</p>
        <ul>
            <li>Adoption Status: Successfully Adopted</li>
            <li>New Home: Loving Family</li>
            <li>Happy Ending: <i class="fa-solid fa-heart"></i></li>
        </ul>
    `;
    }

    modal.style.display = "flex";
}
// close btn

document.addEventListener("DOMContentLoaded", function () {
    const closeStory = document.querySelector("#closeStory");
    const storyModal = document.querySelector("#storyModal");

    closeStory.addEventListener("click", function () {
        storyModal.style.display = "none";
    });

    storyModal.addEventListener("click", function (event) {
        if (event.target === storyModal) {
            storyModal.style.display = "none";
        }
    });
});

// Category + Search + Location Filter

document.addEventListener("DOMContentLoaded", function () {

    const categoryButtons = document.querySelectorAll(".categories button");
    const petSearch = document.getElementById("petSearch");
    const locationFilter = document.getElementById("locationFilter");
    const ageFilter = document.getElementById("ageFilter");

    let selectedCategory = "All";

    function applyFilters() {

        const searchValue = petSearch.value.trim().toLowerCase();
        const selectedLocation = locationFilter.value.trim().toLowerCase();
        const selectedAge = ageFilter.value;

        const petcards = document.querySelectorAll(".pet-card");

        const noPetsMessage = document.getElementById("noPetsMessage");
        let foundPets = 0;

        petcards.forEach(function (card) {

            const petName =
                card.querySelector(".pet-name").textContent.toLowerCase();

            const petBreed =
                card.querySelector(".pet-breed").textContent.toLowerCase();

            const petAge =
                card.querySelector(".pet-details").textContent.toLowerCase();

            const petLocation =
                card.querySelector(".pet-location").textContent.trim().toLowerCase();

            const categoryMatch =
                selectedCategory === "All" ||
                card.dataset.category === selectedCategory;

            const searchMatch =
                searchValue === "" ||
                petName.includes(searchValue) ||
                petBreed.includes(searchValue) ||
                petAge.includes(searchValue);

            const locationMatch =
                selectedLocation === "all" ||
                petLocation === selectedLocation;

            const ageMatch =
                selectedAge === "all" ||
                petAge.includes(selectedAge);

            if (categoryMatch && searchMatch && locationMatch && ageMatch) {
                card.style.display = "block";
                foundPets++;

            } else {
                card.style.display = "none";
            }

        });


        if (foundPets === 0) {
            noPetsMessage.style.display = "block";
        } else {
            noPetsMessage.style.display = "none";
        }
    }

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = this.dataset.category;

            applyFilters();

        });

    });

    petSearch.addEventListener("input", function () {

        applyFilters();

    });

    locationFilter.addEventListener("change", function () {

        applyFilters();

    });

    ageFilter.addEventListener("change", function () {

        applyFilters();

    });

});

