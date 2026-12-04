// --- Hamburger Menu Toggle ---
const hamburgerBtn = document.getElementById('hamburgerBtn');
const sideMenu = document.getElementById('sideMenu');
const closeBtn = document.getElementById('closeBtn');
const menuOverlay = document.getElementById('menuOverlay');

function toggleMenu() {
    if (!sideMenu || !menuOverlay) return;
    sideMenu.classList.toggle('open');
    menuOverlay.classList.toggle('active');
}

if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);
if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
if (menuOverlay) menuOverlay.addEventListener('click', toggleMenu);

// --- Automatic Auto-Swiping Slideshow ---
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function autoSlide() {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove('active'));
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
}

if (slides.length > 0) {
    setInterval(autoSlide, 2800);
}

// --- Scroll to Top & WhatsApp Footer Hide Functionality ---
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
const whatsappFloat = document.querySelector('.whatsapp-float');
const footer = document.querySelector('.site-footer');

window.addEventListener('scroll', () => {
    if (scrollToTopBtn) {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    }

    if (!footer || !whatsappFloat) return;
    const footerRect = footer.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (footerRect.top <= windowHeight - 50) {
        whatsappFloat.classList.add('hidden');
    } else {
        whatsappFloat.classList.remove('hidden');
    }
});

if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// --- Interactive Search Bar Functionality ---
document.addEventListener('DOMContentLoaded', () => {
    const searchBtns = document.querySelectorAll('.search-icon-btn');

    if (!document.getElementById('searchModal')) {
        const modal = document.createElement('div');
        modal.id = 'searchModal';
        modal.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(36,33,31,0.85); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; z-index:999; opacity:0; visibility:hidden; transition:all 0.3s ease;';
        modal.innerHTML = `
            <div style="background:var(--bg-ivory); padding:40px; border-radius:12px; width:90%; max-width:600px; position:relative; border:1px solid var(--taupe-accent);">
                <button id="closeSearch" style="position:absolute; top:20px; right:20px; background:none; border:none; font-size:1.8rem; cursor:pointer; color:var(--soft-black);">&times;</button>
                <h3 style="font-family:'Cormorant Garamond',serif; font-size:2rem; margin-bottom:15px; color:var(--soft-black);">Search BodiedHair</h3>
                <input type="text" id="searchInput" placeholder="Search for wigs, bobs, wavy units..." style="width:100%; padding:15px; border-radius:8px; border:1px solid var(--taupe-accent); background:var(--white); font-size:1rem; outline:none; margin-bottom:15px;">
                <div id="searchResults" style="max-height:220px; overflow-y:auto; font-size:0.95rem; color:var(--soft-black);"></div>
            </div>
        `;
        document.body.appendChild(modal);

        const closeSearch = document.getElementById('closeSearch');
        const searchInput = document.getElementById('searchInput');

        searchBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.opacity = '1';
                modal.style.visibility = 'visible';
                searchInput.focus();
            });
        });

        closeSearch.addEventListener('click', () => {
            modal.style.opacity = '0';
            modal.style.visibility = 'hidden';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.opacity = '0';
                modal.style.visibility = 'hidden';
            }
        });

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            const resultsDiv = document.getElementById('searchResults');
            if (!query) {
                resultsDiv.innerHTML = '';
                return;
            }

            const items = [
                { name: 'Muse Bob', link: 'product.html?id=1' },
                { name: 'Glueless Muse Bob', link: 'product.html?id=2' },
                { name: 'Ubuhle', link: 'product.html?id=3' },
                { name: 'Ubuhle Blowout', link: 'product.html?id=4' },
                { name: 'Coco', link: 'product.html?id=5' },
                { name: 'Power Bob', link: 'product.html?id=6' },
                { name: 'Signature Wig', link: 'product.html?id=7' },
                { name: 'Bodied Sleek', link: 'product.html?id=8' },
                { name: 'Waterwave', link: 'product.html?id=9' },
                { name: 'Nobuhle', link: 'product.html?id=10' },
                { name: 'Nina Wig', link: 'product.html?id=11' }
            ];

            const filtered = items.filter(i => i.name.toLowerCase().includes(query));
            if (filtered.length > 0) {
                resultsDiv.innerHTML = filtered.map(f => `<a href="${f.link}" style="display:block; padding:10px 15px; background:var(--white); margin-bottom:5px; border-radius:6px; text-decoration:none; color:var(--soft-black); font-weight:500; border:1px solid rgba(195,170,145,0.2);">${f.name} &rarr;</a>`).join('');
            } else {
                resultsDiv.innerHTML = `<p style="padding:10px; color:rgba(36,33,31,0.7);">No matching hair units found.</p>`;
            }
        });
    }
});

// --- Yoco Payment Gateway Integration ---
const YOCO_PUBLIC_KEY = "yoco_live_b842bfa00f6d189e_c5b061b8535f4d65a1a64bf2f26b0ace";

function calculateYocoCharge(totalRands, isLaybuy) {
    const safeTotal = Math.max(0, Number(totalRands) || 0);
    const randsToCharge = isLaybuy ? Math.round(safeTotal * 0.5) : Math.round(safeTotal);
    return {
        rands: randsToCharge,
        cents: randsToCharge * 100,
        label: isLaybuy ? '50% Laybuy Deposit' : 'Full Payment'
    };
}

async function openYocoCheckout(amountInCents, productName) {
    try {
        const res = await fetch("/.netlify/functions/create-yoco-checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                amountInCents: amountInCents,
                description: productName
            })
        });

        const data = await res.json();

        if (!res.ok || !data.redirectUrl) {
            alert("Could not start Yoco checkout: " + (data.error || "Please try again."));
            return;
        }

        window.location.href = data.redirectUrl;
    } catch (err) {
        alert("Payment gateway connection error. Please try again.");
    }
}