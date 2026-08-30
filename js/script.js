'use strict';

function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1600);
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.nav-overlay');

  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    const btt = document.querySelector('.back-to-top');

    if (btt) {
      if (window.scrollY > 400) {
        btt.classList.add('visible');
      } else {
        btt.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hamburger && mobileNav && overlay) {
    const toggleMobileNav = (open) => {
      hamburger.classList.toggle('open', open);
      mobileNav.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      toggleMobileNav(!isOpen);
    });

    overlay.addEventListener('click', () => {
      toggleMobileNav(false);
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggleMobileNav(false);
      });
    });
  }

  const currentPage = location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href') || '';

    if (
      href === currentPage ||
      (currentPage === '' && href === 'index.html')
    ) {
      link.classList.add('active');
    }
  });
}

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');

  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right'
  );

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach(el => observer.observe(el));
}

function initRipple() {
  document
    .querySelectorAll(
      '.btn, .booking-submit-btn, .contact-submit-btn, .service-card-btn'
    )
    .forEach(btn => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');

        const size = Math.max(rect.width, rect.height);

        ripple.classList.add('ripple');

        ripple.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${e.clientX - rect.left - size / 2}px;
          top: ${e.clientY - rect.top - size / 2}px;
        `;

        this.appendChild(ripple);

        setTimeout(() => {
          ripple.remove();
        }, 700);
      });
    });
}

function showToast(message, icon = '✅') {
  let toast = document.querySelector('.toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>${icon}</span> ${message}`;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function initPromoCopy() {
  const copyBtn = document.querySelector('.promo-code-copy');
  const codeText = document.querySelector('.promo-code-text');

  if (!copyBtn || !codeText) return;

  copyBtn.addEventListener('click', () => {
    navigator.clipboard
      .writeText(codeText.textContent.trim())
      .then(() => {
        showToast('Promo code copied!', '🎉');

        copyBtn.textContent = 'Copied!';

        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      })
      .catch(() => {
        showToast(
          'Code: ' + codeText.textContent.trim(),
          '📋'
        );
      });
  });
}

function initFareEstimator() {
  const pickupInput = document.getElementById('pickup');
  const dropInput = document.getElementById('drop');
  const fareEst = document.querySelector('.fare-estimator');

  if (!pickupInput || !dropInput || !fareEst) return;

  const fareRates = {
    economy: 12,
    premium: 22,
    suv: 28,
    auto: 8
  };

  const baseFares = [45, 60, 80, 100, 120, 150];

  const computeFare = () => {
    if (
      pickupInput.value.trim() &&
      dropInput.value.trim()
    ) {
      const rideType = document.querySelector(
        'input[name="rideType"]:checked'
      );

      const type = rideType
        ? rideType.value
        : 'economy';

      const rate = fareRates[type] || 12;

      const base =
        baseFares[
          Math.floor(Math.random() * baseFares.length)
        ];

      const total = (
        base +
        rate * (Math.random() * 3 + 2)
      ).toFixed(0);

      const minTime = Math.floor(
        Math.random() * 10 + 8
      );

      const fareValue =
        document.querySelector('.fare-est-value');

      const fareEta =
        document.querySelector('.fare-est-eta');

      if (fareValue) {
        fareValue.textContent = '₹' + total;
      }

      if (fareEta) {
        fareEta.textContent = `~${minTime} min`;
      }

      fareEst.classList.add('visible');
    }
  };

  pickupInput.addEventListener('blur', computeFare);
  dropInput.addEventListener('blur', computeFare);

  document
    .querySelectorAll('input[name="rideType"]')
    .forEach(radio => {
      radio.addEventListener('change', computeFare);
    });
}

function updateStepDots(activeStep) {
  const dots = document.querySelectorAll('.step-dot');

  dots.forEach((dot, index) => {
    dot.classList.toggle(
      'active',
      index < activeStep
    );
  });
}

function initBookingForm() {
  const form = document.getElementById('booking-form');

  if (!form) return;

  const submitBtn =
    form.querySelector('.booking-submit-btn');

  const successOverlay =
    document.getElementById('success-overlay');

  const successClose =
    document.getElementById('success-close');

  function genBookingId() {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    let id = 'GC-';

    for (let i = 0; i < 8; i++) {
      id += chars[
        Math.floor(Math.random() * chars.length)
      ];
    }

    return id;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const pickup =
      document.getElementById('pickup');

    const drop =
      document.getElementById('drop');

    const rideDate =
      document.getElementById('rideDate');

    const rideTime =
      document.getElementById('rideTime');

    const passengerName =
      document.getElementById('passengerName');

    const phone =
      document.getElementById('phone');

    const notes =
      document.getElementById('notes');

    const terms =
      document.getElementById('terms');

    const rideType =
      document.querySelector(
        'input[name="rideType"]:checked'
      );

    if (!pickup.value.trim()) {
      alert('Please enter pickup location.');
      pickup.focus();
      return;
    }

    if (!drop.value.trim()) {
      alert('Please enter drop location.');
      drop.focus();
      return;
    }

    if (
      pickup.value.trim().toLowerCase() ===
      drop.value.trim().toLowerCase()
    ) {
      alert(
        'Pickup and drop locations must be different.'
      );
      drop.focus();
      return;
    }

    if (!rideDate.value) {
      alert('Please select a date.');
      rideDate.focus();
      return;
    }

    if (!rideTime.value) {
      alert('Please select a time.');
      rideTime.focus();
      return;
    }

    if (!rideType) {
      alert('Please select a ride type.');
      return;
    }

    if (!passengerName.value.trim()) {
      alert('Please enter passenger name.');
      passengerName.focus();
      return;
    }

    if (!phone.value.trim()) {
      alert('Please enter mobile number.');
      phone.focus();
      return;
    }

    if (!terms.checked) {
      alert(
        'Please agree to the terms and conditions.'
      );
      return;
    }

    const payload = {
      booking_id: genBookingId(),
      pickup: pickup.value.trim(),
      drop: drop.value.trim(),
      rideDate: rideDate.value,
      rideTime: rideTime.value,
      rideType: rideType.value,
      passengerName: passengerName.value.trim(),
      phone: phone.value.trim(),
      notes: notes ? notes.value.trim() : '',
      termsAccepted: terms.checked
    };

    console.log('Sending booking:', payload);

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      const response = await fetch(
        'http://localhost:3000/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json();

      console.log('Server response:', data);

      if (data.success) {
        const bookingIdEl =
          document.getElementById(
            'booking-id-display'
          );

        if (bookingIdEl) {
          bookingIdEl.textContent =
            payload.booking_id;
        }

        if (successOverlay) {
          successOverlay.classList.add('show');
        }

        form.reset();

        form
          .querySelectorAll('.form-control')
          .forEach(el => {
            el.classList.remove(
              'success',
              'error'
            );
          });

        document
          .querySelector('.fare-estimator')
          ?.classList.remove('visible');

        updateStepDots(3);

        showToast(
          'Booking saved successfully!',
          '✅'
        );

      } else {
        alert(
          'Booking failed: ' +
          (data.message || 'Unknown error')
        );
      }

    } catch (error) {
      console.error(
        'Booking error:',
        error
      );

      alert(
        'Server error. Make sure your Node.js server is running on port 3000.'
      );
    }

    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  });

  if (successClose) {
    successClose.addEventListener(
      'click',
      () => {
        successOverlay?.classList.remove('show');
        updateStepDots(1);
      }
    );
  }

  if (successOverlay) {
    successOverlay.addEventListener(
      'click',
      (e) => {
        if (e.target === successOverlay) {
          successOverlay.classList.remove('show');
        }
      }
    );
  }
}

function initServiceCards() {
  document
    .querySelectorAll('.service-card-btn')
    .forEach(btn => {
      btn.addEventListener(
        'click',
        function (e) {
          e.stopPropagation();

          const card =
            this.closest('.service-card');

          const type =
            card?.dataset?.type ||
            'economy';

          window.location.href =
            `booking.html?type=${type}`;
        }
      );
    });

  const params =
    new URLSearchParams(
      window.location.search
    );

  const rideType =
    params.get('type');

  if (rideType) {
    const radioInput =
      document.querySelector(
        `input[name="rideType"][value="${rideType}"]`
      );

    if (radioInput) {
      radioInput.checked = true;
    }
  }
}

function initFAQ() {
  document
    .querySelectorAll('.faq-question')
    .forEach(btn => {
      btn.addEventListener(
        'click',
        function () {
          const item =
            this.closest('.faq-item');

          if (!item) return;

          const wasOpen =
            item.classList.contains('open');

          document
            .querySelectorAll(
              '.faq-item.open'
            )
            .forEach(el =>
              el.classList.remove('open')
            );

          if (!wasOpen) {
            item.classList.add('open');
          }
        }
      );
    });
}

function initCounters() {
  const counters =
    document.querySelectorAll(
      '.stat-number[data-target]'
    );

  if (!counters.length) return;

  const observer =
    new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const el = entry.target;

          const target =
            parseInt(
              el.dataset.target,
              10
            );

          const suffix =
            el.dataset.suffix || '';

          const prefix =
            el.dataset.prefix || '';

          let current = 0;

          const step = Math.max(
            1,
            Math.floor(target / 80)
          );

          const timer =
            setInterval(() => {
              current += step;

              if (current >= target) {
                current = target;
                clearInterval(timer);
              }

              el.innerHTML =
                prefix +
                current.toLocaleString() +
                `<span>${suffix}</span>`;
            }, 20);

          observer.unobserve(el);
        });
      },
      {
        threshold: 0.5
      }
    );

  counters.forEach(c =>
    observer.observe(c)
  );
}

function initPageTransitions() {
  const links =
    document.querySelectorAll(
      'a[href$=".html"]'
    );

  links.forEach(link => {
    link.addEventListener(
      'click',
      function (e) {
        const href =
          this.getAttribute('href');

        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('http')
        ) {
          return;
        }

        e.preventDefault();

        document.body.style.opacity = '0';
        document.body.style.transition =
          'opacity 0.35s ease';

        setTimeout(() => {
          window.location.href = href;
        }, 350);
      }
    );
  });

  document.body.style.opacity = '0';
  document.body.style.transition =
    'opacity 0.4s ease';

  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
}

function initTypingEffect() {
  const el =
    document.querySelector(
      '.hero-typing'
    );

  if (!el) return;

  const words =
    el.dataset.words?.split('|') ||
    [
      'Fast',
      'Safe',
      'Smart',
      'Reliable'
    ];

  let wi = 0;
  let ci = 0;
  let deleting = false;

  const type = () => {
    const word = words[wi];

    if (!deleting) {
      ci++;

      el.textContent =
        word.slice(0, ci);

      if (ci === word.length) {
        deleting = true;

        setTimeout(type, 1500);

        return;
      }

    } else {
      ci--;

      el.textContent =
        word.slice(0, ci);

      if (ci === 0) {
        deleting = false;

        wi =
          (wi + 1) %
          words.length;
      }
    }

    setTimeout(
      type,
      deleting ? 60 : 110
    );
  };

  type();
}

function initMapPulse() {
  const mapPins =
    document.querySelectorAll(
      '.map-pin'
    );

  mapPins.forEach(pin => {
    const ring =
      document.createElement('div');

    ring.style.cssText = `
      position:absolute;
      top:50%;
      left:50%;
      transform:translate(-50%,-50%);
      width:60px;
      height:60px;
      border-radius:50%;
      border:2px solid rgba(245,166,35,0.5);
      animation:ring-pulse 2s ease-out infinite;
    `;

    const style =
      document.createElement('style');

    style.textContent = `
      @keyframes ring-pulse {
        0% {
          transform:translate(-50%,-50%) scale(0);
          opacity:1;
        }

        100% {
          transform:translate(-50%,-50%) scale(2);
          opacity:0;
        }
      }
    `;

    document.head.appendChild(style);

    pin.appendChild(ring);
  });
}

function initScrollProgress() {
  const bar =
    document.createElement('div');

  bar.style.cssText = `
    position:fixed;
    top:0;
    left:0;
    height:3px;
    width:0%;
    z-index:1001;
    background:linear-gradient(90deg,#f5a623,#ffd07a);
    transition:width 0.1s linear;
    pointer-events:none;
  `;

  document.body.appendChild(bar);

  window.addEventListener(
    'scroll',
    () => {
      const scrollable =
        document.body.scrollHeight -
        window.innerHeight;

      if (scrollable <= 0) {
        bar.style.width = '0%';
        return;
      }

      const pct =
        (window.scrollY /
          scrollable) *
        100;

      bar.style.width =
        Math.min(pct, 100) + '%';
    },
    {
      passive: true
    }
  );
}

document.addEventListener(
  'DOMContentLoaded',
  () => {
    initLoader();
    initNavbar();
    initBackToTop();
    initScrollReveal();
    initRipple();
    initPromoCopy();
    initFareEstimator();
    initBookingForm();
    initContactForm();
    initServiceCards();
    initFAQ();
    initCounters();
    initPageTransitions();
    initTypingEffect();
    initMapPulse();
    initScrollProgress();
  }
);