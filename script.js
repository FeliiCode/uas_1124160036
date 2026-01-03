
    // More Illustration Pagination
document.addEventListener('DOMContentLoaded', () => {
    const itemsPerPage = 6; // ubah sesuai kebutuhan (6 atau 4 atau 8)
    const grid = document.getElementById('moreGrid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageNumbers = document.getElementById('pageNumbers');

    // Array gambar contoh (ganti dengan path gambar aslimu)
    const illustrations = [
        { src: "assets/1.jpg", alt: "Illustration 1" },
        { src: "assets/2.jpg", alt: "Illustration 2" },
        { src: "assets/3.jpg", alt: "Illustration 3" },
        { src: "assets/4.jpg", alt: "Illustration 4" },
        { src: "assets/5.jpg", alt: "Illustration 5" },
        { src: "assets/6.jpg", alt: "Illustration 6" },
        { src: "assets/7.jpg", alt: "Illustration 7" },
        { src: "assets/8.jpg", alt: "Illustration 8" },
        { src: "assets/9.jpg", alt: "Illustration 9" },
        { src: "assets/10.jpg", alt: "Illustration 10" },
        { src: "assets/11.jpg", alt: "Illustration 11" },
        { src: "assets/12.jpg", alt: "Illustration 12" }
    ];

    let currentPage = 1;
    const totalPages = Math.ceil(illustrations.length / itemsPerPage);

    function renderPage(page) {
        grid.classList.add('fading');

        setTimeout(() => {
            grid.innerHTML = '';

            const start = (page - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const pageItems = illustrations.slice(start, end);

            pageItems.forEach(item => {
                const col = document.createElement('div');
                col.className = 'col-md-3 col-sm-4 col-6 mb-4';

                col.innerHTML = `
                    <div class="more-item">
                        <img src="${item.src}" alt="${item.alt}" class="img-fluid">
                    </div>
                `;
                grid.appendChild(col);
            });

            grid.classList.remove('fading');
        }, 400); // sesuai durasi transition opacity
    }

    function updatePagination() {
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;

        pageNumbers.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            if (i === currentPage) btn.classList.add('active');
            btn.addEventListener('click', () => {
                currentPage = i;
                renderPage(currentPage);
                updatePagination();
            });
            pageNumbers.appendChild(btn);
        }
    }

    // Event listener tombol
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderPage(currentPage);
            updatePagination();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderPage(currentPage);
            updatePagination();
        }
    });

    // Render halaman pertama
    renderPage(currentPage);
    updatePagination();
});
    // 1. Smooth Scroll untuk semua link navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Highlight active nav link saat scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Hover effect lebih hidup pada service-card, poster-item, more-item, dll
    const interactiveCards = document.querySelectorAll(
        '.service-card, .poster-item, .more-item, .character-item'
    );

    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-12px) scale(1.04)';
            card.style.boxShadow = '0 25px 50px rgba(255, 51, 102, 0.25)';
            card.style.transition = 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = 'none';
        });
    });

    // 4. Fade-in saat scroll (reveal effect)
    const revealElements = document.querySelectorAll(
        '.service-card, .mockup-content, .comic-content, .poster-grid, .character-grid, .more-grid, .certificate'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 5. Parallax ringan pada shape decorative (opsional - bisa dihapus jika terlalu berat)
    const shapes = document.querySelectorAll('.shape');
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        shapes.forEach(shape => {
            const speed = parseFloat(shape.dataset.speed) || 0.05;
            const x = (mouseX - 0.5) * 60 * speed;
            const y = (mouseY - 0.5) * 60 * speed;
            
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // 6. Animasi typing sederhana di hero (opsional)
    const typingElement = document.querySelector('#hero h1');
    if (typingElement) {
        const text = typingElement.innerHTML;
        typingElement.innerHTML = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                typingElement.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 60);
            }
        }

        // Mulai setelah 800ms
        setTimeout(typeWriter, 800);
    }

    // 7. Klik gambar placeholder → efek zoom sederhana (untuk future image replacement)
    document.querySelectorAll('.mockup-image, .comic-image, .more-item, .poster-item, .character-item').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            item.classList.toggle('zoomed');
        });
    });
