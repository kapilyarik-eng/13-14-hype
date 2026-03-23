 const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}



document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});



const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.about-section');

function animateCounters() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });
}


let animated = false;
window.addEventListener('scroll', () => {
    const sectionPosition = statsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (sectionPosition < screenPosition && !animated) {
        animateCounters();
        animated = true;
    }
});




const teachers = [
    {
        name: "Кирюха Гараевич Слэев",
        subject: "Слэй-мода",
        experience: "25 лет опыта",
        img: "",
    },
    {
        name: "Антон Чигурников Волосатый",
        subject: "Информатика",
        experience: "20 лет опыта",
        img: ""
    },
    {
        name: "Славик Чикулавик Пинкхуякович",
        subject: "Тяжелое туалетоведенье",
        experience: "18 лет опыта",
        img: ""
    },
    {
        name: "Стасик Дояров настоящий",
        subject: "Жиронабор",
        experience: "15 лет опыта",
        img: ""
    },
    {
        name: "Максимильян Пиколлини Перчинни",
        subject: "Тяжелое люксоведенье",
        experience: "22 года опыта",
        img: ""
    },
    {
        name: "Саша Виолетов Нахлебник ",
        subject: "История туалета",
        experience: "30 лет опыта",
        img: ""
    }
];

const teachersContainer = document.getElementById('teachersContainer');

function renderTeachers() {
    teachersContainer.innerHTML = '';
    
    teachers.forEach(teacher => {
        const teacherCard = document.createElement('div');
        teacherCard.className = 'teacher-card';
        
        teacherCard.innerHTML = `
            <div class="teacher-image">
                <img src="${teacher.img}" alt="${teacher.name}">
            </div>
            <div class="teacher-info">
                <h3 class="teacher-name">${teacher.name}</h3>
                <p class="teacher-subject">${teacher.subject}</p>
                <p class="teacher-exp"><i class="fas fa-award"></i> ${teacher.experience}</p>
            </div>
        `;
        
        teachersContainer.appendChild(teacherCard);
    });
}



const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name.length < 2) {
            showFormMessage('Пожалуйста, введите корректное имя', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showFormMessage('Пожалуйста, введите корректный email', 'error');
            return;
        }
        
        if (message.length < 10) {
            showFormMessage('Сообщение должно содержать не менее 10 символов', 'error');
            return;
        }
        
        showFormMessage('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'success');
        
        contactForm.reset();

        const feedback = {
            name,
            email,
            message,
            date: new Date().toISOString()
        };
        
        let allFeedback = JSON.parse(localStorage.getItem('schoolFeedback')) || [];
        allFeedback.push(feedback);
        localStorage.setItem('schoolFeedback', JSON.stringify(allFeedback));
    });
}

function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.style.display = 'block';
    formMessage.style.backgroundColor = type === 'success' ? '#d4edda' : '#f8d7da';
    formMessage.style.color = type === 'success' ? '#155724' : '#721c24';
    formMessage.style.border = type === 'success' ? '1px solid #c3e6cb' : '1px solid #f5c6cb';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    renderTeachers();
    
    const sectionPosition = statsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (sectionPosition < screenPosition && !animated) {
        animateCounters();
        animated = true;
    }
});