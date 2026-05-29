document.addEventListener('DOMContentLoaded', () => {
    
    /* --- Fullscreen Mobile Menu --- */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll'); 
        });
    });

    /* --- High Performance Gallery Lightbox --- */
    const images = document.querySelectorAll('.gallery-img');
    const modal = document.getElementById('lightbox');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;

    if (images.length > 0 && modal && modalImg) {
        images.forEach((img, index) => {
            img.addEventListener('click', () => {
                currentIndex = index;
                modal.style.display = 'flex';
                document.body.classList.add('no-scroll');
                updateModalImage();
            });
        });

        const closeModal = () => {
            modal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal();
            });
        }

        const updateModalImage = () => {
            if (modalImg && images[currentIndex]) {
                modalImg.style.opacity = 0;
                setTimeout(() => {
                    modalImg.src = images[currentIndex].src;
                    modalImg.style.opacity = 1;
                }, 150);
            }
        };
        
        if (modalImg) modalImg.style.transition = "opacity 0.2s ease-in-out";

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation(); 
                currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
                updateModalImage();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
                updateModalImage();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (modal && modal.style.display === 'flex') {
                if (e.key === 'Escape') closeModal();
                if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
                if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
            }
        });
    }
});