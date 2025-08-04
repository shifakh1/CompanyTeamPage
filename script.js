document.addEventListener('DOMContentLoaded', function() {
    // Hide loading animation after page loads
    setTimeout(() => {
        document.querySelector('.loading-animation').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.loading-animation').style.display = 'none';
        }, 500);
    }, 1500);

    // Animate stats counting
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = target;
            }
        };
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.unobserve(stat);
            }
        });
        
        observer.observe(stat);
    });

    // Team member data for modals
    const teamMembers = [
        {
            id: 1,
            name: "Sarah Johnson",
            role: "Lead Designer",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
            bio: "Sarah specializes in UI/UX design with 8 years of experience. She's passionate about design systems and accessibility, creating interfaces that are both beautiful and functional. Before joining KS & Company, she led design teams at several tech startups and has won multiple design awards for her innovative work.",
            skills: ["UI/UX Design", "Design Systems", "User Research", "Prototyping", "Accessibility"],
            social: {
                linkedin: "#",
                dribbble: "#",
                twitter: "#"
            }
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Senior Developer",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            bio: "Michael is a full-stack developer specializing in React, Node.js, and cloud architecture. With over 10 years of experience, he's built scalable applications for Fortune 500 companies. He's passionate about clean code and mentoring junior developers. Michael holds a Master's degree in Computer Science from Stanford University.",
            skills: ["JavaScript", "React", "Node.js", "AWS", "Database Design"],
            social: {
                linkedin: "#",
                github: "#",
                twitter: "#"
            }
        },
        {
            id: 3,
            name: "David Wilson",
            role: "Project Manager",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            bio: "David is an Agile certified project manager with 10+ years experience managing digital projects. He excels at bridging the gap between technical teams and stakeholders, ensuring projects are delivered on time and exceed expectations. David has successfully managed projects with budgets up to $5M and teams of 50+ members across multiple countries.",
            skills: ["Agile Methodologies", "Scrum", "Risk Management", "Team Leadership", "Client Relations"],
            social: {
                linkedin: "#",
                twitter: "#"
            }
        },
        {
            id: 4,
            name: "Emily Rodriguez",
            role: "Frontend Developer",
            image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            bio: "Emily specializes in Vue.js and CSS animations, with a strong focus on web accessibility. She's been with KS & Company for 4 years and has contributed to over 30 client projects. Emily is a certified accessibility specialist and regularly conducts workshops on inclusive design practices. She holds a degree in Computer Science from MIT.",
            skills: ["Vue.js", "CSS/SCSS", "Web Accessibility", "Animation", "Responsive Design"],
            social: {
                linkedin: "#",
                github: "#",
                codepen: "#"
            }
        }
    ];

    // Team filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const teamCards = document.querySelectorAll('.team-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter team cards
            teamCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-role') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Modal functionality
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalContainer = document.querySelector('.modal-container');
    const closeModal = document.querySelector('.close-modal');
    const modalContent = document.querySelector('.modal-content');
    const viewProfileButtons = document.querySelectorAll('.view-profile');

    // Open modal
    viewProfileButtons.forEach(button => {
        button.addEventListener('click', () => {
            const memberId = parseInt(button.getAttribute('data-member'));
            const member = teamMembers.find(m => m.id === memberId);
            
            if (member) {
                // Create modal content
                let skillsHTML = '';
                member.skills.forEach(skill => {
                    skillsHTML += `<span class="skill-tag">${skill}</span>`;
                });
                
                let socialHTML = '';
                for (const [platform, url] of Object.entries(member.social)) {
                    socialHTML += `<a href="${url}" target="_blank"><i class="fab fa-${platform}"></i></a>`;
                }
                
                modalContent.innerHTML = `
                    <div class="modal-header">
                        <div class="modal-image">
                            <img src="${member.image}" alt="${member.name}">
                        </div>
                        <div class="modal-title">
                            <h2>${member.name}</h2>
                            <p class="modal-role">${member.role}</p>
                            <div class="modal-social">
                                ${socialHTML}
                            </div>
                        </div>
                    </div>
                    <div class="modal-bio">
                        <p>${member.bio}</p>
                        <h3>Skills & Expertise</h3>
                        <div class="skills-container">
                            ${skillsHTML}
                        </div>
                    </div>
                `;
                
                // Show modal
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside content
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Add animation to elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-from-left, .animate-from-right, .animate-fade-in');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateX(0) translateY(0)';
            }
        });
    };

    // Initial check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});