
        // Smooth scroll for navbar
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const targetID = this.getAttribute('href');
                const targetSection = document.querySelector(targetID);
                
                window.scrollTo({
                    top: targetSection.offsetTop - 50, // Adjust offset for navbar
                    behavior: 'smooth'
                });
            });
        });

        // Back to Top Button
        const backToTopBtn = document.querySelector('.back-to-top');
        window.onscroll = function () {
            if (window.scrollY > 500) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        };

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

