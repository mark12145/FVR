let index = 0;
        const slides = document.querySelectorAll(".slide");
        const indicatorsContainer = document.querySelector(".indicators");
        slides.forEach((_, i) => {
            const dot = document.createElement("div");
            dot.classList.add("indicator");
            dot.addEventListener("click", () => goToSlide(i));
            indicatorsContainer.appendChild(dot);
        });
        const indicators = document.querySelectorAll(".indicator");

        function updateIndicators() {
            indicators.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });
        }
        
        function showSlide(n) {
            if (n >= slides.length) index = 0;
            if (n < 0) index = slides.length - 1;
            document.querySelector(".sliderr").style.transform = `translateX(${-index * 100}%)`;
            updateIndicators();
        }
        
        function nextSlide() {
            index++;
            showSlide(index);
        }
        
        function prevSlide() {
            index--;
            showSlide(index);
        }
        
        function goToSlide(n) {
            index = n;
            showSlide(index);
        }
        
        showSlide(index);

