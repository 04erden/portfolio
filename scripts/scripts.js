// kaydırma  Navigation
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

// kaydırma animasyonları için intersection observer 
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Animate-on-scroll sınıfıyla tüm öğeleri gözlemle
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Kartları kademeli animasyonlarla gözlemle
document.querySelectorAll('.skill-card, .project-card, .cert-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.animation = `slideInUp 0.6s ease ${index * 0.1}s forwards`;
    observer.observe(el);
});

// Ana bölümde parallax efekti
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Ana başlık için yazı efekti
const heroTitle = document.querySelector('.hero-content h1');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Kaydırma sırasında yetenek kartları için ölçeklendirme animasyonu
const observeCounters = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.skill-card');
            cards.forEach((card, index) => {
                card.style.animation = `scaleIn 0.5s ease ${index * 0.1}s forwards`;
            });
        }
    });
}, { threshold: 0.2 });

const skillsSection = document.querySelector('#yetenekler');
if (skillsSection) {
    observeCounters.observe(skillsSection);
}

//Düğmeler ve sosyal bağlantılar için geliştirilmiş gezinme efektleri
document.querySelectorAll('.social-btn, .btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Gezinme çubuğu kaydırma efekti
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Kaydırma sırasında aktif gezinme bağlantısı
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - 100)) {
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

// Proje kartları için 3D eğilme efekti
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Yetenek kartları sayaç animasyonu
document.querySelectorAll('.skill-card').forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Sertifika kartları kaydırma animasyonu
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
    });
});

// Yükleme animasyonu
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Geliştiriciler için konsol mesajı
console.log('%c👋 Merhaba! Portfolio\'yu beğendin mi?', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c📧 İletişim: oerden602@gmail.com', 'color: #764ba2; font-size: 14px;');

// Performans optimizasyonu: Resimleri gecikmeli yükleme
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

function showGitHubAlert() {
    Swal.fire({
        title: '🚀 GitHub Profilim',
        text: 'Projelerimi ve kodlarımı GitHub\'da incelemek ister misiniz?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#333',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Evet, Git!',
        cancelButtonText: 'İptal',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://github.com/04erden', '_blank');
            toastr.success('GitHub profilim açılıyor...', 'Başarılı!');
        }
    });
}

function showLinkedInAlert() {
    Swal.fire({
        title: '💼 LinkedIn Profilim',
        text: 'Profesyonel ağımı LinkedIn\'de görmek ister misiniz?',
        icon: 'info',
        showCancelButton: true,
        confirmButtonColor: '#0077b5',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Profilimi Gör',
        cancelButtonText: 'İptal',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://www.linkedin.com/in/%C3%B6mer-erden-5aaa722a5/', '_blank');
            toastr.success('LinkedIn profilim açılıyor...', 'Başarılı!');
        }
    });
}

function showInstagramAlert() {
    Swal.fire({
        title: '📸 Instagram',
        text: 'Instagram hesabımı takip etmek ister misiniz?',
        icon: 'success',
        showCancelButton: true,
        confirmButtonColor: '#E4405F',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Takip Et',
        cancelButtonText: 'İptal',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://instagram.com/omer_erden_04', '_blank');
            toastr.success('Instagram hesabım açılıyor...', 'Başarılı!');
        }
    });
}

function showWhatsAppAlert() {
    Swal.fire({
        title: '💬 WhatsApp',
        text: 'WhatsApp üzerinden mesaj göndermek ister misiniz?',
        icon: 'success',
        showCancelButton: true,
        confirmButtonColor: '#25D366',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Mesaj Gönder',
        cancelButtonText: 'İptal',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://wa.me/905418916939', '_blank');
            toastr.success('WhatsApp açılıyor...', 'Başarılı!');
        }
    });
}

function showPhoneAlert() {
    Swal.fire({
        title: '📞 Telefon',
        text: 'Telefon numaramı aramak ister misiniz?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#28a745',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Ara',
        cancelButtonText: 'İptal',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('tel:+905418916939', '_self');
            toastr.success('Telefon numarası aranıyor...', 'Başarılı!');
        }
    });
}

function copyEmail() {
    const email = 'oerden602@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        toastr.success('Email adresi panoya kopyalandı!', 'Başarılı!');
    }).catch(() => {
        // Eski tarayıcılar için yedek çözüm
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        toastr.success('Email adresi panoya kopyalandı!', 'Başarılı!');
    });
}

// Toastr Yapılandırması
toastr.options = {
    "closeButton": true,
    "debug": false,
    "newestOnTop": false,
    "progressBar": true,
    "positionClass": "toast-top-right",
    "preventDuplicates": false,
    "onclick": null,
    "showDuration": "300",
    "hideDuration": "1000",
    "timeOut": "3000",
    "extendedTimeOut": "1000",
    "showEasing": "swing",
    "hideEasing": "linear",
    "showMethod": "fadeIn",
    "hideMethod": "fadeOut"
};

// jQuery Döküman Hazır
$(document).ready(function() {
    // Bootstrap ipuçları
    $('[title]').tooltip();
    
    // jQuery ile geliştirilmiş animasyonlar
    $('.social-btn').hover(
        function() {
            $(this).addClass('animate__animated animate__pulse');
        },
        function() {
            $(this).removeClass('animate__animated animate__pulse');
        }
    );
    
    // CTA düğmeleri için yumuşak kaydırma
    $('.btn').on('click', function(e) {
        const href = $(this).attr('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: $(href).offset().top - 80
            }, 800);
        }
    });
    
    // Sayfa yüklendiğinde karşılama bildirimi
    setTimeout(() => {
        toastr.info('Portfolyoma hoş geldiniz! 🎉', 'Merhaba!');
    }, 1500);
});