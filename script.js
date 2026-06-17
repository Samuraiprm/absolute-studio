document.addEventListener('DOMContentLoaded', function () {
    // ===== Preloader =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
        }, 800);
    });

    // ===== Custom Cursor =====
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');

    if (window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            follower.style.left = followerX + 'px';
            follower.style.top = followerY + 'px';
            requestAnimationFrame(animateFollower);
        }
        animateFollower();

        document.querySelectorAll('a, button, .portfolio-link, .service-item').forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                follower.classList.add('hover');
            });
            el.addEventListener('mouseleave', function () {
                follower.classList.remove('hover');
            });
        });
    }

    // ===== Header Scroll =====
    const header = document.getElementById('header');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ===== Mobile Menu =====
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                var offset = 80;
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    // ===== Counter Animation =====
    function animateCounters() {
        document.querySelectorAll('.stat-num').forEach(function (counter) {
            var target = parseInt(counter.getAttribute('data-count'));
            var current = 0;
            var increment = target / 60;
            var timer = setInterval(function () {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 30);
        });
    }

    // ===== Reveal on Scroll =====
    var revealElements = document.querySelectorAll('.about-left, .about-right, .service-item, .portfolio-item, .contact-left, .contact-right, .cta-content');
    revealElements.forEach(function (el) {
        el.classList.add('reveal');
    });

    function revealOnScroll() {
        revealElements.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                el.classList.add('visible');
            }
        });
    }

    var counterAnimated = false;
    window.addEventListener('scroll', function () {
        revealOnScroll();
        if (!counterAnimated) {
            var statsSection = document.querySelector('.hero-stats');
            if (statsSection) {
                var rect = statsSection.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    animateCounters();
                    counterAnimated = true;
                }
            }
        }
    });

    revealOnScroll();
    setTimeout(revealOnScroll, 100);

    // ===== Contact Form =====
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var data = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };

            var btn = contactForm.querySelector('button[type="submit"]');
            var originalHTML = btn.innerHTML;
            btn.innerHTML = '<span>Отправка...</span>';
            btn.disabled = true;

            fetch('send-email.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(function (response) {
                if (response.ok) {
                    showNotification('Заявка отправлена! Мы свяжемся с вами.', 'success');
                    contactForm.reset();
                } else {
                    showNotification('Ошибка отправки. Попробуйте ещё раз.', 'error');
                }
            })
            .catch(function () {
                showNotification('Ошибка отправки. Попробуйте ещё раз.', 'error');
            })
            .finally(function () {
                btn.innerHTML = originalHTML;
                btn.disabled = false;
            });
        });
    }

    function showNotification(message, type) {
        var notification = document.createElement('div');
        notification.style.cssText = 'position:fixed;bottom:30px;right:30px;padding:16px 24px;background:' + (type === 'success' ? 'var(--accent)' : '#ff4757') + ';color:' + (type === 'success' ? 'var(--bg)' : '#fff') + ';border-radius:12px;font-weight:500;z-index:10000;animation:slideIn 0.3s ease';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(function () {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s ease';
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===== Active Nav Link =====
    var sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function () {
        var scrollY = window.pageYOffset;
        sections.forEach(function (section) {
            var top = section.offsetTop - 200;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav-link[href="#' + id + '"]');
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.style.color = 'var(--accent)';
                } else {
                    link.style.color = '';
                }
            }
        });
    });
});
