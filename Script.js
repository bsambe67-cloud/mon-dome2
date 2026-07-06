document.addEventListener("DOMContentLoaded", function () {

    const colorBox = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");

    // Fonction qui génère une couleur hexadécimale aléatoire
    function getRandomColor() {
        let letters = "0123456789ABCDEF";
        let color = "#";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        return color;
    }

    // Quand on clique sur le bouton
    button.addEventListener("click", function () {
        let newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
    });

});