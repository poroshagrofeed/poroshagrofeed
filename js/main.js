// $(function () {
//   // Sticky nav shadow + active link
//   $(window).on('scroll', function () {
//     $('.site-nav').toggleClass('scrolled', $(this).scrollTop() > 10);
//   });
//   $('.navbar-nav .nav-link').on('click', function () {
//     $('#menu').collapse('hide');
//   });

//   // Owl Carousel (3 cards on desktop, swipe on mobile)
//   $('.cards-carousel').owlCarousel({
//     margin: 24, nav: false, dots: true, loop: false,
//     responsive: { 0: { items: 1, stagePadding: 20, margin: 14 }, 768: { items: 2 }, 992: { items: 3, dots: false, mouseDrag: false } }
//   });

//   // GSAP animations
//   var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
//   if (!reduce && window.gsap) {
//     gsap.registerPlugin(ScrollTrigger);

//     // Hero intro (one orchestrated moment)
//     gsap.timeline({ defaults: { ease: 'power3.out' } })
//       .from('.hero .tag', { y: 20, opacity: 0, duration: .5 })
//       .from('.hero h1', { y: 40, opacity: 0, duration: .8 }, '-=.2')
//       .from('.hero .lead, .hero .btn, .hero-note', { y: 20, stagger: .1, duration: .5 }, '-=.4')
//       .from('.hero-img', { scale: .94, opacity: 0, duration: .9 }, 0.2)
//       .from('.hero-card', { y: 30, opacity: 0, duration: .6 }, '-=.3')

//     // Process steps reveal
//     gsap.from('.steps li', {
//       scrollTrigger: { trigger: '.steps', start: 'top 80%' },
//       x: 30, opacity: 0, stagger: .15, duration: .6, ease: 'power2.out'
//     });
//     // Dealer steps
//     gsap.from('.dealer-steps > div', {
//       scrollTrigger: { trigger: '.dealer-steps', start: 'top 90%' },
//       y: 20, opacity: 0, stagger: .12, duration: .5
//     });
//   }

//   // Contact form validation (front-end only)
//   $('#contactForm').on('submit', function (e) {
//     e.preventDefault();
//     var ok = true, $f = $(this), $msg = $('#formMsg').removeClass('ok err').text('');
//     $f.find('[required]').each(function () {
//       var bad = this.type === 'checkbox' ? !this.checked : !$.trim($(this).val());
//       $(this).toggleClass('is-invalid', bad);
//       if (bad) ok = false;
//     });
//     var phone = $f.find('[name=phone]').val();
//     if (phone && !/^01[3-9][0-9]{8}$/.test(phone)) { ok = false; $f.find('[name=phone]').addClass('is-invalid'); }
//     if (!ok) { $msg.addClass('err').text('অনুগ্রহ করে লাল দাগ দেওয়া ঘরগুলো সঠিকভাবে পূরণ করুন।'); return; }
//     // TODO: connect to your backend / WhatsApp / Google Form here
//     $msg.addClass('ok').text('ধন্যবাদ! আপনার অনুরোধ পাঠানো হয়েছে। শীঘ্রই যোগাযোগ করব।');
//     this.reset();
//   });
// });
