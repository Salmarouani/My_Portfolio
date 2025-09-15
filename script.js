  // Handle the search box click
        document.getElementById('search-box').addEventListener('click', function() {
            this.classList.add('active');
            
            // After a short delay, transition to portfolio
            setTimeout(function() {
                const browserScreen = document.getElementById('browser-screen');
                const portfolioContent = document.getElementById('portfolio-content');
                
                // Slide up the browser screen
                browserScreen.style.transform = 'translateY(-100vh)';
                
                // Show the portfolio content with a delay
                setTimeout(function() {
                    portfolioContent.style.display = 'block';
                    setTimeout(function() {
                        portfolioContent.style.opacity = '1';
                    }, 100);
                }, 800);
            }, 1000);
        });
        
        // Fixed header on scroll
        window.addEventListener('scroll', function() {
            const header = document.getElementById('main-header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Navigation buttons
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                navButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Scroll to target section
                const targetId = this.getAttribute('data-target');
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Make project cards draggable
        const cards = document.querySelectorAll('.project-card');
        let activeCard = null;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;
        let zIndexCounter = 1;
        
        cards.forEach(card => {
            card.addEventListener('mousedown', dragStart);
            card.addEventListener('mouseup', dragEnd);
            card.addEventListener('mousemove', drag);
        });
        
        function dragStart(e) {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
            
            if (e.target === this || this.contains(e.target)) {
                activeCard = this;
                this.style.zIndex = zIndexCounter++;
            }
        }
        
        function dragEnd(e) {
            initialX = currentX;
            initialY = currentY;
            
            activeCard = null;
        }
        
        function drag(e) {
            if (activeCard) {
                e.preventDefault();
                
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
                
                xOffset = currentX;
                yOffset = currentY;
                
                setTranslate(currentX, currentY, activeCard);
            }
        }
        
        function setTranslate(xPos, yPos, el) {
            el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0) rotate(${xPos/20}deg)`;
        }
        
        // Form submission handling
        const contactForm = document.getElementById('contact-form');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // In a real application, you would send this data to a server
            // For this example, we'll just show a confirmation message
            alert(`Thank you for your message, ${name}! I will get back to you at ${email} soon.`);
            
            // Reset the form
            contactForm.reset();
        });
   
   const audioElement = document.createElement("audio");
audioElement.setAttribute("src", "funny.mp3");
audioElement.setAttribute("id", "funnySound");

const btn = document.querySelectorAll(".nav-btn");

btn.forEach((e) => {
  e.addEventListener("click", () => {
    audioElement.currentTime = 0.1;
    audioElement.play();
    console.log("Clicked");
  });
});
