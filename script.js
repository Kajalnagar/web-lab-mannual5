         const btn = document.getElementById("changeColorBtn");
        const colorText = document.getElementById("colorName");

        const colors = ["buttermilk yellow", "green", "powder blue", "orange", "purple", "pink", "yellow", "cyan", "magenta", "brown"];        

        btn.addEventListener("click", function () {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.background = randomColor;
            colorText.textContent = `Current Color: ${randomColor}`;
        });
    