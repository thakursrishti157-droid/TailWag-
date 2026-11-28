function renderFavorites() {
    let favoriteContainer = document.getElementById("favoriteContainer");
    let emptyMessage = document.getElementById("emptyMessage");
    let savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favoriteContainer.innerHTML = "";

    for (let i = 0; i < savedFavorites.length; i++) {

        favoriteContainer.innerHTML +=
            "<div class='favorite-card'>" +
            "<img src='" + savedFavorites[i].image + "'>" +
            "<h3>" + savedFavorites[i].name + "</h3>" +
            "<p>" + savedFavorites[i].breed + "</p>" +
            "<button class='favorite-heart'><i class='fa-solid fa-heart'></i></button>" +
            "</div>";
    }
    if (savedFavorites.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    let favoriteHearts = document.querySelectorAll(".favorite-heart");

    for (let i = 0; i < favoriteHearts.length; i++) {
        favoriteHearts[i].addEventListener("click", function () {
    
    let index = this.getAttribute("data-index");

            savedFavorites.splice(index, 1);

            localStorage.setItem(
                "favorites",
                JSON.stringify(savedFavorites)
            );

            renderFavorites();
        });
  }

    }

    document.addEventListener("DOMContentLoaded", function () {
    renderFavorites();
});
      
window.addEventListener("pageshow", function () {
    renderFavorites();
});





