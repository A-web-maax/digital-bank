
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        
        nav.classList.toggle("active");
        menuToggle.classList.toggle("active");
        
        if (nav.classList.contains("active")) {
            
            menuToggle.innerHTML = "&times;"; 
        } else {
        
            menuToggle.innerHTML = '<img src="icon-hamburger.svg" alt="Menu" class="hamburger-icon">'; 
        }
    });
}


const inviteButtons = document.querySelectorAll("button:not(.menu-toggle)");
inviteButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Thanks for your interest! Invitation request submitted.");
    });
});