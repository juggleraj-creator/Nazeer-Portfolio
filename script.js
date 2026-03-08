/**
 * Vanilla JS implementation of the React BlurText Animation
 */
function createBlurTextAnimation(elementId, text, delay = 50, animateBy = "words", direction = "top") {
    const container = document.getElementById(elementId);
    if (!container) return;

    // Clear existing content
    container.innerHTML = '';
    
    // Split text into segments
    const segments = animateBy === "words" ? text.split(" ") : text.split("");

    // Create spans for each segment
    segments.forEach((segment, i) => {
        const span = document.createElement('span');
        const content = segment + (animateBy === "words" && i < segments.length - 1 ? "\u00A0" : "");
        span.textContent = content;
        
        // Initial Styles (Blurred Out)
        span.style.display = "inline-block";
        span.style.filter = "blur(10px)";
        span.style.opacity = "0";
        span.style.transform = `translateY(${direction === "top" ? "-20px" : "20px"})`;
        span.style.transition = `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${i * delay}ms`;
        
        container.appendChild(span);
    });

    // Intersection Observer to trigger animation when scrolled into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const spans = container.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.filter = "blur(0px)";
                    span.style.opacity = "1";
                    span.style.transform = "translateY(0)";
                });
                // Unobserve after animating once
                observer.unobserve(container);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(container);
}

document.addEventListener("DOMContentLoaded", () => {
    
    /**
     * 1. Initialize Hero BlurText Animations
     */
    // Name - animate by letters
    createBlurTextAnimation("heroText1", "MOHAMMED", 100, "letters", "top");
    createBlurTextAnimation("heroText2", "NAZEER", 100, "letters", "top");
    
    // Tagline - animate by words
    createBlurTextAnimation("heroTagline", "Designing healthcare revenue cycles with precision.", 150, "words", "top");

    /**
     * 2. Theme Toggle Logic
     */
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeKnob = document.getElementById("themeKnob");
    
    // Set initial theme based on HTML class (defaults to dark in index.html)
    let isDark = document.documentElement.classList.contains("dark");

    const updateThemeUI = () => {
        if (isDark) {
            document.documentElement.classList.add("dark");
            themeKnob.classList.add("translate-x-8");
            themeKnob.classList.remove("translate-x-0");
        } else {
            document.documentElement.classList.remove("dark");
            themeKnob.classList.remove("translate-x-8");
            themeKnob.classList.add("translate-x-0");
        }
    };

    themeToggleBtn.addEventListener("click", () => {
        isDark = !isDark;
        updateThemeUI();
        // Optional: Save to localStorage here
    });

    /**
     * 3. Dropdown Menu Logic
     */
    const menuBtn = document.getElementById("menuBtn");
    const menuIcon = document.getElementById("menuIcon");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const menuItems = document.querySelectorAll(".menu-item");
    let isMenuOpen = false;

    const toggleMenu = (overrideState = null) => {
        isMenuOpen = overrideState !== null ? overrideState : !isMenuOpen;
        
        if (isMenuOpen) {
            dropdownMenu.classList.remove("opacity-0", "pointer-events-none");
            dropdownMenu.classList.add("opacity-100", "pointer-events-auto");
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark"); // Note: fa-xmark is FontAwesome 6 equivalent for 'X'
        } else {
            dropdownMenu.classList.add("opacity-0", "pointer-events-none");
            dropdownMenu.classList.remove("opacity-100", "pointer-events-auto");
            menuIcon.classList.add("fa-bars");
            menuIcon.classList.remove("fa-xmark");
        }
    };

    menuBtn.addEventListener("click", () => toggleMenu());

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (isMenuOpen && !menuBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
            toggleMenu(false);
        }
    });

    /**
     * 4. Menu Item Hover Logic (Highlight Color injection)
     */
    menuItems.forEach(item => {
        const isHighlight = item.getAttribute("data-highlight") === "true";
        
        // Define dynamic hover states based on theme
        item.addEventListener("mouseenter", function() {
            this.style.color = "#C3E41D";
        });
        
        item.addEventListener("mouseleave", function() {
            if (isHighlight) {
                this.style.color = "#C3E41D";
            } else {
                this.style.color = ""; // Resets to inherited text color
            }
        });
        
        // Ensure default highlight is applied on load
        if (isHighlight) {
            item.style.color = "#C3E41D";
        }

        // Close menu on click
        item.addEventListener("click", () => toggleMenu(false));
    });

});
