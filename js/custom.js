// ===== SMOOTH SCROLL BEGIN HUNT BUTTON =====
document.addEventListener('DOMContentLoaded', function () {
    const btn = document.querySelector('.begin-hunt-btn');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector('#mhw-basic-info');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// MAP BUTTON FOR ECOLOGY SECTION
const section = document.getElementById("ecology-section");
const buttons = document.querySelectorAll(".map-btn");

buttons.forEach(btn => {
  btn.addEventListener("click", function() {
    buttons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");

    const bg = this.getAttribute("data-bg");
    section.style.backgroundImage = `url('${bg}')`;
  });
});

// ===== CINEMATIC SMOOTH SCROLL BEGIN HUNT =====
const beginBtn = document.querySelector(".begin-hunt-btn");

if (beginBtn) {
    beginBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.getElementById("mhw-basic-info");
        if (!target) return;

        const startPosition = window.pageYOffset;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 0; // offset navbar
        const distance = targetPosition - startPosition;

        const duration = 900; // ms (makin besar makin cinematic)
        let start = null;

        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;

            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);

            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    });
}

// ===== WEAPON USAGE CHART =====
document.addEventListener("DOMContentLoaded", function () {

    const ctx = document.getElementById("weaponChart");
    if (!ctx) return;

    fetch("chart/get_weapon_data.php")
        .then(response => response.json())
        .then(data => {

            console.log("DATA DARI PHP:", data); // Debugging line

            const labels = data.map(item => item.weapon_name);
            const values = data.map(item => item.usage_percent);

            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Usage (%)',
                        data: values,
                        backgroundColor: [
                            '#ff6600',
                            '#cc3300',
                            '#ff9933',
                            '#ff3300'
                        ],
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            ticks: {
                                stepSize: 10
                            }
                        }
                    }
                }
            });

        })
        .catch(error => {
            console.error("FETCH ERROR:", error);
        });

});

setInterval(() => {
    fetch("chart/get_weapon_data.php")
        .then(res => res.json())
        .then(data => {
            chart.data.labels = data.map(d => d.weapon_name);
            chart.data.datasets[0].data = data.map(d => d.usage_percent);
            chart.update();
        });
}, 5000); // tiap 5 detik



// ===== BLOG CAROUSEL MULTI ITEM =====
$('#blogCarousel').on('slide.bs.carousel', function (e) {
  var $e = $(e.relatedTarget);
  var idx = $e.index();
  var itemsPerSlide = 3;
  var totalItems = $('.carousel-item').length;

  if (idx >= totalItems - (itemsPerSlide - 1)) {
    var it = itemsPerSlide - (totalItems - idx);
    for (var i = 0; i < it; i++) {
      if (e.direction == "left") {
        $('.carousel-item').eq(i).appendTo('.carousel-inner');
      } else {
        $('.carousel-item').eq(0).appendTo('.carousel-inner');
      }
    }
  }
});

// ===== NAVIGATION SMOOTH SCROLL =====
document.addEventListener("DOMContentLoaded", function () {

    function smoothScrollTo(target, duration = 1000, offset = 80) {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function easeInOutCubic(t) {
            return t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
        }

        function animation(currentTime) {
            if (!startTime) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            window.scrollTo(
                0,
                startPosition + distance * easeInOutCubic(progress)
            );

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        requestAnimationFrame(animation);
    }

    /* ===== HOME BUTTON ===== */
    const homeBtn = document.getElementById("homeBtn");
    const homeSection = document.getElementById("home");

    if (homeBtn && homeSection) {
        homeBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(homeSection, 900);
        });
    }

    /* ===== BUY GAME BUTTON ===== */
    const buyBtn = document.getElementById("buyGameBtn");
    const buySection = document.getElementById("buy-mhw");

    if (buyBtn && buySection) {
        buyBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(buySection, 1100);
        });
    }
    /* ===== CONTACT BUTTON ===== */
    const contactBtn = document.getElementById("contactBtn");
    const contactSection = document.getElementById("contact");

    if (contactBtn && contactSection) {
        contactBtn.addEventListener("click", function (e) {
            e.preventDefault();
            smoothScrollTo(contactSection, 1100);
        });
    }

});

// ===== CONTACT OVERLAY =====
document.addEventListener("DOMContentLoaded", function () {

    const openBtn = document.getElementById("openContact");
    const closeBtn = document.getElementById("closeContact");
    const overlay = document.getElementById("contactOverlay");

    if (!openBtn || !closeBtn || !overlay) return;

    openBtn.addEventListener("click", function (e) {
        e.preventDefault();
        overlay.style.display = "flex";
    });

    closeBtn.addEventListener("click", function () {
        overlay.style.display = "none";
    });

    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
            overlay.style.display = "none";
        }
    });

});
