/**
 * Suitability Restructured UI - Interaction Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('is-active');
            
            // Toggle icon path for menu open/close
            const svgPath = mobileToggle.querySelector('path');
            if (mobileMenu.classList.contains('is-active')) {
                svgPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            } else {
                svgPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            }
        });

        // Close menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('is-active');
                mobileToggle.querySelector('path').setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            });
        });
    }

    // 2. Intersection Observer for Scroll Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const revealElements = document.querySelectorAll('.fade-up, .fade-up-delay, .fade-up-delay-2, .fade-up-delay-3');

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Unobserve after animating once to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => scrollObserver.observe(el));

    // 3. Navbar Sticky Shrink Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 4. Live Local Time Update
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const updateTime = () => {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            timeElement.textContent = `${hours}:${minutes} ${ampm}`;
        };
        updateTime(); // Initial call
        setInterval(updateTime, 1000); // Update every second
    }

    // 5. Dynamic Social Media Feed (Simulated API for FB, IG, LinkedIn)
    const socialFeedContainer = document.getElementById('social-feed-container');
    if (socialFeedContainer) {
        // Mock data representing the latest fetched posts from Graph API / LinkedIn V2 API
        const latestPosts = [
            {
                platform: "linkedin",
                time: "2 hours ago",
                text: "Thrilled to announce our new batch of Full Stack interns! 🚀 These bright minds are already building real-world enterprise apps. #Imicrons",
                link: "https://linkedin.com/company/imicrons"
            },
            {
                platform: "instagram",
                time: "5 hours ago",
                text: "Behind the scenes at our Krishnankovil campus! 📸 Students deeply focused during the 24-hour Python Hackathon today. Great energy! ⚡",
                link: "https://instagram.com/imicrons"
            },
            {
                platform: "facebook",
                time: "1 day ago",
                text: "Just wrapped up an incredible UI/UX workshop with industry experts! Thank you to everyone who participated and made it a huge success. 🎨💻",
                link: "https://www.facebook.com/profile.php?id=61577651405456"
            }
        ];

        let currentPostIndex = 0;

        function renderFeed() {
            const post = latestPosts[currentPostIndex];
            
            // Generate HTML for the post
            socialFeedContainer.innerHTML = `
                <div class="social-feed-item">
                    <div class="feed-header">
                        <span class="platform-badge ${post.platform}">${post.platform}</span>
                        <span class="post-time">${post.time}</span>
                    </div>
                    <p class="post-text">${post.text}</p>
                    <a href="${post.link}" target="_blank" class="read-more">View on ${post.platform.charAt(0).toUpperCase() + post.platform.slice(1)} ↗</a>
                </div>
            `;
            
            // Rotate to next post
            currentPostIndex = (currentPostIndex + 1) % latestPosts.length;
        }

        // Initial render
        renderFeed();

        // Rotate posts every 5 seconds to simulate a live updating widget
        setInterval(renderFeed, 5000);
    }

    // 6. Forma Studio "Our Services" Hover Effect for "Why Join Us" List
    const featureRows = document.querySelectorAll('.feature-interact-row');
    const featureImages = document.querySelectorAll('.features-preview-img');

    if (featureRows.length > 0 && featureImages.length > 0) {
        featureRows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                const targetId = row.getAttribute('data-target');
                
                // Hide all images
                featureImages.forEach(img => {
                    img.classList.remove('active');
                });
                
                // Show the target image
                const targetImg = document.getElementById(targetId);
                if (targetImg) {
                    targetImg.classList.add('active');
                }
            });
        });
    }

});
