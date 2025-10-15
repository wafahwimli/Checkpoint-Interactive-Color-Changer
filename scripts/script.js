

// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", function() {

  // Select elements using classic var
  var colorBox = document.getElementById("color-box");
  var changeColorBtn = document.getElementById("change-color-btn");

  // Function to generate a random hex color
  function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Add event listener for button click
  changeColorBtn.addEventListener("click", function() {
    var randomColor = getRandomColor();
    colorBox.style.backgroundColor = randomColor;
  });

});