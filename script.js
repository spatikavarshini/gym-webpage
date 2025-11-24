// --- 1. NAVIGATION & ACTIVE LINK HIGHLIGHTING ---
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLi.forEach(a => {
        a.style.color = "var(--text-color)";
        if (a.getAttribute('href').includes(current)) {
            a.style.color = "var(--primary-color)";
        }
    });
});

// --- 2. MOBILE MENU TOGGLE ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

if(hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
    
    document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));
}

// --- 3. WEEKLY SCHEDULE TABS ---
function openDay(evt, dayName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(dayName).style.display = "block";
    evt.currentTarget.className += " active";
}

// --- 4. TESTIMONIAL SLIDER ---
const reviews = [
    { text: "IronCore changed my life. I lost 20kg in 6 months!", name: "- Sarah Conner" },
    { text: "The trainers here are actually world class. Highly recommend.", name: "- John Wick" },
    { text: "Clean facilities, great community, and hardcore equipment.", name: "- Tony Stark" }
];

let currentReview = 0;
const textEl = document.getElementById('testimonial-text');
const nameEl = document.getElementById('testimonial-name');

if(textEl) {
    setInterval(() => {
        currentReview = (currentReview + 1) % reviews.length;
        textEl.style.opacity = 0;
        nameEl.style.opacity = 0;
        setTimeout(() => {
            textEl.textContent = `"${reviews[currentReview].text}"`;
            nameEl.textContent = reviews[currentReview].name;
            textEl.style.opacity = 1;
            nameEl.style.opacity = 1;
        }, 500);
    }, 4000);
}

// --- 5. BMI CALCULATOR ---
const btnBMI = document.getElementById('calculate-btn');
const resultBMI = document.getElementById('bmi-result');

if(btnBMI) {
    btnBMI.addEventListener('click', () => {
        const height = parseInt(document.getElementById('height').value);
        const weight = parseInt(document.getElementById('weight').value);
        
        if (height === "" || isNaN(height)) {
            resultBMI.innerHTML = "Enter valid Height!";
            resultBMI.style.color = "red";
        } else if (weight === "" || isNaN(weight)) {
            resultBMI.innerHTML = "Enter valid Weight!";
            resultBMI.style.color = "red";
        } else {
            const bmi = (weight / ((height * height) / 10000)).toFixed(2);
            let category = '';
            if (bmi < 18.6) category = 'Underweight';
            else if (bmi >= 18.6 && bmi < 24.9) category = 'Normal';
            else category = 'Overweight';
            resultBMI.innerHTML = `BMI: <span style="color:#fff">${bmi}</span> (${category})`;
            resultBMI.style.color = "var(--primary-color)";
        }
    });
}

// --- 6. MODAL POPUP LOGIC (NEW) ---
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close-btn");
const planNameSpan = document.getElementById("modal-plan-name");

// Open modal on button click
document.querySelectorAll('.plan-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const plan = e.target.getAttribute('data-plan');
        planNameSpan.innerText = plan;
        modal.style.display = "block";
    });
});

// Also open modal for "Join Now" nav button
const joinBtn = document.querySelector('.join-nav-btn');
if(joinBtn) {
    joinBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Stop anchor jump
        planNameSpan.innerText = "IronCore";
        modal.style.display = "block";
    });
}

// Close modal
if(closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });
}

// Close if clicking outside box
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// --- 7. BACK TO TOP BUTTON ---
const backBtn = document.getElementById("backToTop");

window.addEventListener('scroll', () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backBtn.style.display = "block";
    } else {
        backBtn.style.display = "none";
    }
});

if(backBtn){
    backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- 8. SCROLL ANIMATIONS ---
const hiddenElements = document.querySelectorAll('.facility-card, .trainer-card, .service-card, .plan, .section-title, .bmi-form, .contact-form');
hiddenElements.forEach((el) => el.classList.add('hidden'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
hiddenElements.forEach((el) => observer.observe(el));