const images = [
  {
    id: "Bulbasaur",
    original: "/Pokedex/ImagesPokemon/250px-0001Bulbasaur.png",
    selected: "./images/clickBulbasaur.png",
  },
  {
    id: "Charmander",
    original: "/Pokedex/ImagesPokemon/250px-0004Charmander.png",
    selected: "./images/clickCharmander.png",
  },
  {
    id: "Squirtle",
    original: "/Pokedex/ImagesPokemon/250px-0007Squirtle.png",
    selected: "./images/clickSquirtle.png",
  },
];

// Reset all images back to their original version
function resetAll() {
  images.forEach((imgData) => {
    const img = document.getElementById(imgData.id);
    img.setAttribute("src", imgData.original);
  });
}

// Add click listeners for each image
images.forEach((imgData) => {
  const img = document.getElementById(imgData.id);
  img.addEventListener("click", () => {
    if (img.getAttribute("src") === imgData.selected) {
      // If already selected, clicking again deselects it
      img.setAttribute("src", imgData.original);
    } else {
      resetAll(); // first reset everything
      img.setAttribute("src", imgData.selected); // then select the clicked one
    }
  });
});
