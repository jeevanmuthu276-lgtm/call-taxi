// ==================== Navigation Toggle ====================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== Smooth Scrolling ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Date Input - Set Minimum Date ====================

const dateInput = document.getElementById('date');
const today = new Date();
const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

dateInput.min = today.toISOString().split('T')[0];
dateInput.max = nextMonth.toISOString().split('T')[0];

// ==================== Form Submission ====================

const bookingForm = document.getElementById('bookingForm');
const successModal = document.getElementById('successModal');
const closeBtn = document.querySelector('.close');
const modalBtn = document.querySelector('.modal-btn');

bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const pickup = document.getElementById('pickup').value;
    const dropoff = document.getElementById('dropoff').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const passengers = document.getElementById('passengers').value;
    const cartype = document.getElementById('cartype').value;

    // Generate booking number
    const bookingNumber = 'TC' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Format date
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Update modal with booking details
    const bookingDetails = document.getElementById('bookingDetails');
    bookingDetails.innerHTML = `
        <strong>From:</strong> ${pickup}<br>
        <strong>To:</strong> ${dropoff}<br>
        <strong>Date & Time:</strong> ${formattedDate} at ${time}<br>
        <strong>Passengers:</strong> ${passengers}<br>
        <strong>Car Type:</strong> ${cartype.charAt(0).toUpperCase() + cartype.slice(1)}
    `;

    document.getElementById('bookingNumber').textContent = bookingNumber;

    // Show modal
    successModal.style.display = 'block';

    // Reset form
    bookingForm.reset();
});

// Close modal functionality
closeBtn.addEventListener('click', () => {
    successModal.style.display = 'none';
});

modalBtn.addEventListener('click', () => {
    successModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === successModal) {
        successModal.style.display = 'none';
    }
});

// ==================== Scroll Animation - Trigger animations on scroll ====================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getComputedStyle(entry.target).animation;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.service-card, .contact-item, .stat-item').forEach(el => {
    observer.observe(el);
});

// ==================== CTA Button Scroll to Booking ====================

document.querySelector('.cta-button').addEventListener('click', () => {
    const bookingSection = document.getElementById('book');
    bookingSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// ==================== Dynamic pricing calculation (bonus feature) ====================

const pickupInput = document.getElementById('pickup');
const dropoffInput = document.getElementById('dropoff');

pickupInput.addEventListener('input', () => {
    addInputFocus(pickupInput);
});

dropoffInput.addEventListener('input', () => {
    addInputFocus(dropoffInput);
});

function addInputFocus(element) {
    if (element.value.trim() !== '') {
        element.style.borderColor = 'var(--primary-color)';
    } else {
        element.style.borderColor = 'var(--border-color)';
    }
}

// ==================== Parallax Effect for Hero ====================

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.pageYOffset;

    if (scrollPosition < window.innerHeight) {
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ==================== Car Model Animation Enhancement ====================

const carImage = document.querySelector('.car-image');
const heroCar = document.querySelector('.hero-car');

// Add interactive hover effect to car
heroCar.addEventListener('mouseenter', () => {
    carImage.style.animationPlayState = 'paused';
});

heroCar.addEventListener('mouseleave', () => {
    carImage.style.animationPlayState = 'running';
});

// ==================== Active Navigation Link ====================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');

                const href = link.getAttribute('href');
                if (href === '#' + section.id) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ==================== Add Loading Animation for Better UX ====================

bookingForm.addEventListener('submit', function () {
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }, 1500);
});

// ==================== Form Input Validation ====================

const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateInput(input);
    });

    input.addEventListener('focus', () => {
        input.parentElement.style.borderColor = 'var(--primary-color)';
    });
});

function validateInput(input) {
    if (input.hasAttribute('required') && input.value.trim() === '') {
        input.parentElement.classList.add('error');
        input.parentElement.style.borderColor = 'var(--accent-color)';
    } else {
        input.parentElement.classList.remove('error');
        input.parentElement.style.borderColor = 'var(--border-color)';
    }
}

// ==================== Animate Stats on Scroll ====================

const statNumbers = document.querySelectorAll('.stat-number');

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalValue = target.textContent;

            if (finalValue.includes('+')) {
                const numericValue = parseInt(finalValue);
                animateCounter(target, numericValue, '+');
            } else if (finalValue.includes('★')) {
                target.style.opacity = '1';
            } else {
                animateCounter(target, parseInt(finalValue), '');
            }

            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

function animateCounter(element, target, suffix) {
    let current = 0;
    const increment = target / 30;
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(interval);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 20);
}

// ==================== Keyboard Event Handlers ====================

document.addEventListener('keydown', (e) => {
    // Escape key to close modal
    if (e.key === 'Escape') {
        successModal.style.display = 'none';
    }
});

// ==================== Page Load Animation ====================

window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

// ==================== Prevent form submission for demo ====================

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all required fields
    const requiredInputs = bookingForm.querySelectorAll('[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
        if (input.value.trim() === '') {
            isValid = false;
            input.style.borderColor = 'var(--accent-color)';
        }
    });

    if (isValid) {
        // Get form values
        const pickup = document.getElementById('pickup').value;
        const dropoff = document.getElementById('dropoff').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const passengers = document.getElementById('passengers').value;
        const cartype = document.getElementById('cartype').value;

        // Generate booking number
        const bookingNumber = 'TC' + Math.random().toString(36).substr(2, 9).toUpperCase();

        // Format date
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Update modal with booking details
        const bookingDetails = document.getElementById('bookingDetails');
        bookingDetails.innerHTML = `
            <strong>From:</strong> ${pickup}<br>
            <strong>To:</strong> ${dropoff}<br>
            <strong>Date & Time:</strong> ${formattedDate} at ${time}<br>
            <strong>Passengers:</strong> ${passengers}<br>
            <strong>Car Type:</strong> ${cartype.charAt(0).toUpperCase() + cartype.slice(1)}
        `;

        document.getElementById('bookingNumber').textContent = bookingNumber;

        // Show modal with animation
        successModal.style.display = 'block';

        // Reset form
        bookingForm.reset();
    }
});

// ==================== Customer Form Handling ====================

const customerForm = document.getElementById('customerForm');

customerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;

    // Store customer data (in a real app, this would be sent to a server)
    const customerData = {
        firstName,
        lastName,
        email,
        phone,
        address,
        savedAt: new Date().toISOString()
    };

    // Save to localStorage for demo purposes
    localStorage.setItem('customerData', JSON.stringify(customerData));

    // Show success message
    showNotification('Customer details saved successfully!', 'success');

    // Reset form
    customerForm.reset();
});

// ==================== Trip Details Interactions ====================

// Add click handlers for trip options
document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', function() {
        // Remove active class from all cards
        document.querySelectorAll('.option-card').forEach(c => c.classList.remove('active'));
        // Add active class to clicked card
        this.classList.add('active');

        // Show relevant information based on selection
        const optionType = this.querySelector('h4').textContent;
        showTripInfo(optionType);
    });
});

// Function to show trip information
function showTripInfo(optionType) {
    const infoMessages = {
        'Route Planning': 'Our advanced route planning uses real-time traffic data to find the fastest and most efficient routes.',
        'Estimated Time': 'Get accurate arrival times based on current traffic conditions and historical data.',
        'Fare Calculator': 'Calculate your trip cost before booking with our transparent pricing system.',
        'Traffic Updates': 'Receive live traffic updates and alternative route suggestions during your trip.'
    };

    showNotification(infoMessages[optionType], 'info');
}

// ==================== Booking History Simulation ====================

// Simulate updating booking status
setInterval(() => {
    const bookingItems = document.querySelectorAll('.booking-item');
    bookingItems.forEach(item => {
        const status = item.querySelector('.booking-status');
        if (status.textContent === 'Confirmed') {
            // Randomly update some bookings to completed
            if (Math.random() > 0.95) {
                status.textContent = 'Completed';
                status.style.background = '#28a745';
                showNotification('Booking status updated!', 'success');
            }
        }
    });
}, 10000); // Check every 10 seconds

// ==================== Notification System ====================

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span class="notification-message">${message}</span>
        <span class="notification-close">&times;</span>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Auto hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    // Close on click
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

// ==================== Load Saved Customer Data ====================

window.addEventListener('load', function() {
    const savedData = localStorage.getItem('customerData');
    if (savedData) {
        const customerData = JSON.parse(savedData);
        // Pre-fill form with saved data
        document.getElementById('firstName').value = customerData.firstName || '';
        document.getElementById('lastName').value = customerData.lastName || '';
        document.getElementById('email').value = customerData.email || '';
        document.getElementById('phone').value = customerData.phone || '';
        document.getElementById('address').value = customerData.address || '';

        showNotification('Welcome back! Your details have been loaded.', 'info');
    }
});
