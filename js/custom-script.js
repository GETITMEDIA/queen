(function($) {
	
	"use strict";
	
	//Hide Loading Box (Preloader)
	function handlePreloader() {
		if($('.preloader').length){
			$('body').addClass('page-loaded');
			$('.preloader').delay(1000).fadeOut(0);
		}
	}

	//Update Header Style and Scroll to Top
	function headerStyle() {
		if($('.main-header').length){
			var windowpos = $(window).scrollTop();
			var siteHeader = $('.main-header');
			var scrollLink = $('.scroll-to-top');
			var sticky_header = $('.main-header .sticky-header');
			if (windowpos > 120) {
				siteHeader.addClass('fixed-header');
				sticky_header.addClass("animated slideInDown");
				scrollLink.fadeIn(300);
			} else {
				siteHeader.removeClass('fixed-header');
				sticky_header.removeClass("animated slideInDown");
				scrollLink.fadeOut(300);
			}
		}
	}
	
	headerStyle();

	//Submenu Dropdown Toggle
	if($('.main-header li.dropdown ul').length){
		$('.main-header .navigation li.dropdown').append('<div class="dropdown-btn"><span class="fa fa-angle-right"></span></div>');
		
	}

	//Mobile Nav Hide Show
	if($('.mobile-menu').length){
		
		$('.mobile-menu .menu-box').mCustomScrollbar();
		
		var mobileMenuContent = $('.main-header .nav-outer .main-menu').html();
		$('.mobile-menu .menu-box .menu-outer').append(mobileMenuContent);
		$('.sticky-header .main-menu').append(mobileMenuContent);
		
		//Dropdown Button
		$('.mobile-menu .navigation li.dropdown > a').on('click', function(e) {
			e.preventDefault();
			//$(this).parent('li').toggleClass('current');
			$(this).next('ul').slideToggle(500);
		});
		//Menu Toggle Btn
		$('.mobile-nav-toggler').on('click', function() {
			$('body').addClass('mobile-menu-visible');
		});

		//Menu Toggle Btn
		$('.mobile-menu .menu-backdrop,.mobile-menu .close-btn').on('click', function() {
			$('body').removeClass('mobile-menu-visible');
		});

		$(document).keydown(function(e){
	        if(e.keyCode === 27) {
	            $('body').removeClass('mobile-menu-visible');
	        }
	    });
	}
	
	//Main Slider / Banner Carousel
	if ($('.banner-carousel').length) {
		$('.banner-carousel').owlCarousel({
			loop:true,
			animateOut: 'fadeOut',
            animateIn: 'fadeIn',
			margin:0,
			nav:true,
			smartSpeed: 500,
			autoplay: 6000,
			autoplayTimeout:7000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				800:{
					items:1
				},
				1024:{
					items:1
				}
			}
		});
	}

	//Testimonial Carousel
	if ($('.testimonial-carousel').length) {
		$('.testimonial-carousel').owlCarousel({
			loop:true,
			margin:0,
			nav:true,
			smartSpeed: 700,
			autoplay: 5000,
			autoplayTimeout:5000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				768:{
					items:2
				},
				992:{
					items:2
				},
				1200:{
					items:3
				}
			}
		});
	}

	//Rooms Carousel
	if ($('.rooms-carousel').length) {
		$('.rooms-carousel').owlCarousel({
			loop:true,
			margin:0,
			nav:true,
			smartSpeed: 700,
			autoplay: 5000,
			autoplayTimeout:5000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				768:{
					items:2
				},
				992:{
					items:2
				},
				1200:{
					items:3
				}
			}
		});
	}

	//Gallery Carousel
	if ($('.gallery-carousel').length) {
		$('.gallery-carousel').owlCarousel({
			loop:true,
			margin:0,
			nav:true,
			smartSpeed: 700,
			autoplay: 5000,
			autoplayTimeout:5000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:2
				},
				768:{
					items:2
				},
				992:{
					items:3
				},
				1200:{
					items:4
				}
			}
		});
	}

	//Default Carousel
	if ($('.default-carousel').length) {
		$('.default-carousel').owlCarousel({
			loop:true,
			animateOut: 'fadeOut',
            animateIn: 'fadeIn',
			margin:0,
			nav:true,
			smartSpeed: 500,
			autoplay: 5000,
			autoplayTimeout:5000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				800:{
					items:1
				},
				1024:{
					items:1
				}
			}
		});
	}

	//Single Item Carousel
	if ($('.single-item-carousel').length) {
		$('.single-item-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			smartSpeed: 500,
			autoplay: 5000,
			autoplayTimeout:5000,
			navText: [ '<span class="icon flaticon-left-arrow-1"></span>', '<span class="icon flaticon-arrows-10"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:1
				},
				800:{
					items:1
				},
				1024:{
					items:1
				}
			}
		});
	}
	
	//Fact Counter + Text Count
	if($('.count-box').length){
		$('.count-box').appear(function(){
	
			var $t = $(this),
				n = $t.find(".count-text").attr("data-stop"),
				r = parseInt($t.find(".count-text").attr("data-speed"), 10);
				
			if (!$t.hasClass("counted")) {
				$t.addClass("counted");
				$({
					countNum: $t.find(".count-text").text()
				}).animate({
					countNum: n
				}, {
					duration: r,
					easing: "linear",
					step: function() {
						$t.find(".count-text").text(Math.floor(this.countNum));
					},
					complete: function() {
						$t.find(".count-text").text(this.countNum);
					}
				});
			}
			
		},{accY: 0});
	}

	//Custom Checkbox List
	if($('.check-sel-box').length){
		var thisBox = $('.check-sel-box');
		var thisBoxSelBtn = $(thisBox).find('.check-sel-btn');
		var thisBoxSelList = $(thisBox).find('.check-sel-droplist');
		var SelBtnAdultBox = $(thisBoxSelBtn).find('.adult-info');
		var SelBtnChildBox = $(thisBoxSelBtn).find('.child-info');

		//Menu Toggle Btn
		$(thisBoxSelBtn).on('click', function() {
			$(thisBox).find(thisBoxSelList).fadeToggle(300);
		});

		$(thisBox).find('.adult-block').on('click', function() {
			var CheckVal = $(this).find('input[type="radio"]').attr('value');
			$(SelBtnAdultBox).html(CheckVal);
		});

		$(thisBox).find('.child-block').on('click', function() {
			var CheckVal = $(this).find('input[type="radio"]').attr('value');
			$(SelBtnChildBox).html(CheckVal);
		});

		$(document).keydown(function(e){
	        if(e.keyCode === 27) {
	            $('.check-sel-droplist').fadeOut(300);
	        }
	    });
	}
	 
	
	//Tabs Box
	if($('.tabs-box').length){
		$('.tabs-box .tab-buttons .tab-btn').on('click', function(e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));
			
			if ($(target).is(':visible')){
				return false;
			}else{
				target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
				target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
				$(target).fadeIn(300);
				$(target).addClass('active-tab');
			}
		});
	}
	
	//Accordion Box
	if($('.accordion-box').length){
		$(".accordion-box").on('click', '.acc-btn', function() {
			
			var outerBox = $(this).parents('.accordion-box');
			var target = $(this).parents('.accordion');
			
			if ($(this).next('.acc-content').is(':visible')){
				//return false;
				$(this).removeClass('active');
				$(this).next('.acc-content').slideUp(300);
				$(outerBox).children('.accordion').removeClass('active-block');
			}else{
				$(outerBox).find('.accordion .acc-btn').removeClass('active');
				$(this).addClass('active');
				$(outerBox).children('.accordion').removeClass('active-block');
				$(outerBox).find('.accordion').children('.acc-content').slideUp(300);
				target.addClass('active-block');
				$(this).next('.acc-content').slideDown(300);	
			}
		});	
	}
	
	//Custom Seclect Box
	if($('.custom-select-box').length){
		$('.custom-select-box').selectmenu().selectmenu('menuWidget').addClass('overflow');
	}

	//Datepicker
	if($('.date-picker').length){
		$('.date-picker').datepicker();
	}

	//LightBox / Fancybox
	if($('.lightbox-image').length) {
		$('.lightbox-image').fancybox({
			openEffect  : 'fade',
			closeEffect : 'fade',
			helpers : {
				media : {}
			}
		});
	}

	//MixitUp Gallery Filters
	 if($('.filter-list').length){
	 	 $('.filter-list').mixItUp({});
	 }

	//Default Masonry
	function enableDefaultMasonry() {
		if($('.masonry-container').length){

			var winDow = $(window);
			// Needed variables
			var $container=$('.masonry-container');

			$container.isotope({
				itemSelector: '.masonry-item',
				 masonry: {
					columnWidth : '.column-width'
				 },
				animationOptions:{
					duration:500,
					easing:'linear'
				}
			});
		}
	}
	enableDefaultMasonry();

	//Sortable Masonary with Filters
	function sortableMasonry() {
		if($('.sortable-masonry').length){
	
			var winDow = $(window);
			// Needed variables
			var $container=$('.sortable-masonry .items-container');
			var $filter=$('.filter-btns');
	
			$container.isotope({
				filter:'*',
				 masonry: {
					columnWidth : '.masonry-item'
				 },
				animationOptions:{
					duration:500,
					easing:'linear'
				}
			});
			
	
			// Isotope Filter 
			$filter.find('li').on('click', function(){
				var selector = $(this).attr('data-filter');
	
				try {
					$container.isotope({ 
						filter	: selector,
						animationOptions: {
							duration: 500,
							easing	: 'linear',
							queue	: false
						}
					});
				} catch(err) {
	
				}
				return false;
			});
	
	
			winDow.on('resize', function(){
				var selector = $filter.find('li.active').attr('data-filter');

				$container.isotope({ 
					filter	: selector,
					animationOptions: {
						duration: 500,
						easing	: 'linear',
						queue	: false
					}
				});
			});
	
	
			var filterItemA	= $('.filter-btns li');
	
			filterItemA.on('click', function(){
				var $this = $(this);
				if ( !$this.hasClass('active')) {
					filterItemA.removeClass('active');
					$this.addClass('active');
				}
			});
		}
	}
	sortableMasonry();
	
	//Contact Form Validation
	if($('#contact-form').length){
		$('#contact-form').validate({
			rules: {
				username: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				phone: {
					required: true
				},
				message: {
					required: true
				}
			}
		});
	}
	
	// Scroll to a Specific Div
	if($('.scroll-to-target').length){
		$(".scroll-to-target").on('click', function(e) {
			e.preventDefault();
			var target = $(this).attr('data-target');
		   // animate
		   $('html, body').animate({
			   scrollTop: $(target).offset().top
			 }, 1500);
	
		});
	}
	
	// Elements Animation
	//if($('.wow').length){
		//var wow = new WOW(
		  //{
			//boxClass:     'wow',      // animated element css class (default is wow)
			//animateClass: 'animated', // animation css class (default is animated)
			//offset:       0,          // distance to the element when triggering the animation (default is 0)
			//mobile:       false,       // trigger animations on mobile devices (default is true)
			//live:         true       // act on asynchronously loaded content (default is true)
		  //}
		//);
		//wow.init();
	//}


/* ==========================================================================
   When document is Scrollig, do
   ========================================================================== */
	
	$(window).on('scroll', function() {
		headerStyle();
	});

/* ==========================================================================
   When document is Resized, do
   ========================================================================== */
	
	$(window).on('resize', function() {
		
	});	

/* ==========================================================================
   When document is loading, do
   ========================================================================== */
	
	$(window).on('load', function() {
		handlePreloader();
		enableDefaultMasonry();
		sortableMasonry();
	});	

	// Auto-update footer copyright year across all pages
	$(function() {
		var year = new Date().getFullYear();
		$('.js-footer-year').text(year);
	});

	// Unified Luxury Scroll Fade Animation System (All 18 Pages)
	document.addEventListener('DOMContentLoaded', function() {
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		document.documentElement.classList.add('qp-anim-ready');

		var rules = [
			{ sel: '.video-hero-section h1, .video-hero-section .text, .video-hero-section .theme-btn, .page-banner h1, .page-banner .page-nav, .banner-section .content-box h1, .banner-section .content-box .text', anim: 'qp-fade-up', stagger: 110 },
			{ sel: '.about-section .text-column, .fluid-section:not(.alternate) .image-column, .offers-section-three .image-column', anim: 'qp-fade-left', stagger: 0 },
			{ sel: '.about-section .image-column, .fluid-section:not(.alternate) .text-column, .offers-section-three .text-column', anim: 'qp-fade-right', stagger: 0 },
			{ sel: '.fluid-section.alternate .image-column', anim: 'qp-fade-right', stagger: 0 },
			{ sel: '.fluid-section.alternate .text-column', anim: 'qp-fade-left', stagger: 0 },
			{ sel: '.room-block-one, .offer-block, .offer-block-two, .news-block, .feature-box-two, .image-block, .qp-villa-card', anim: 'qp-fade-zoom', stagger: 90 },
			{ sel: '.sec-title, .about-quote, .amenity-tab-item, .amenity-tab-slider, .qp-collab-card, .qp-pet-card, .qp-villas-filters, .featured-block, .history-block, .info-block, .form-box, .map-section, .room-single .upper-box, .qp-footer-col', anim: 'qp-fade-up', stagger: 80 }
		];

		var targets = [];
		rules.forEach(function(rule) {
			var nodes = document.querySelectorAll(rule.sel);
			nodes.forEach(function(el, idx) {
				if (el.classList.contains('qp-fade-el')) return;
				el.classList.add('qp-fade-el', rule.anim);
				if (rule.stagger) {
					el.style.transitionDelay = ((idx % 4) * rule.stagger) + 'ms';
				}
				targets.push(el);
			});
		});

		if (!targets.length) return;

		if ('IntersectionObserver' in window) {
			var observer = new IntersectionObserver(function(entries) {
				entries.forEach(function(entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('qp-in-view');
						observer.unobserve(entry.target);
					}
				});
			}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

			targets.forEach(function(el) {
				observer.observe(el);
			});

			// Immediate reveal for elements already in the initial viewport
			setTimeout(function() {
				var vh = window.innerHeight || 900;
				targets.forEach(function(el) {
					var rect = el.getBoundingClientRect();
					if (rect.top < vh * 0.98) {
						el.classList.add('qp-in-view');
					}
				});
			}, 120);
		} else {
			targets.forEach(function(el) {
				el.classList.add('qp-in-view');
			});
		}
	});

	// Universal Click-to-View Gallery Lightbox (Gallery, Villas, Cottages, Activities, Reviews)
	$(window).on('load', function() {
		var lb = null;
		var lbImg = null;
		var lbCounter = null;
		var lbPrev = null;
		var lbNext = null;
		var currentList = [];
		var currentIndex = 0;

		function ensureLightbox() {
			if (lb) return;
			lb = document.createElement('div');
			lb.className = 'qp-lightbox';
			lb.setAttribute('role', 'dialog');
			lb.setAttribute('aria-modal', 'true');
			lb.setAttribute('aria-label', 'Image viewer');
			lb.innerHTML =
				'<button type="button" class="qp-lb-btn qp-lb-close" aria-label="Close"><i class="fas fa-times"></i></button>' +
				'<button type="button" class="qp-lb-btn qp-lb-prev" aria-label="Previous image"><i class="fas fa-chevron-left"></i></button>' +
				'<figure class="qp-lightbox-stage"><img src="" alt="Gallery preview"><figcaption class="qp-lightbox-counter"></figcaption></figure>' +
				'<button type="button" class="qp-lb-btn qp-lb-next" aria-label="Next image"><i class="fas fa-chevron-right"></i></button>';
			document.body.appendChild(lb);

			lbImg = lb.querySelector('img');
			lbCounter = lb.querySelector('.qp-lightbox-counter');
			lbPrev = lb.querySelector('.qp-lb-prev');
			lbNext = lb.querySelector('.qp-lb-next');

			lb.querySelector('.qp-lb-close').addEventListener('click', closeLb);
			lbPrev.addEventListener('click', function() { stepLb(-1); });
			lbNext.addEventListener('click', function() { stepLb(1); });
			lb.addEventListener('click', function(e) {
				if (e.target === lb) closeLb();
			});

			document.addEventListener('keydown', function(e) {
				if (!lb.classList.contains('is-open')) return;
				if (e.key === 'Escape') closeLb();
				if (e.key === 'ArrowLeft') stepLb(-1);
				if (e.key === 'ArrowRight') stepLb(1);
			});

			var touchStartX = 0;
			lb.addEventListener('touchstart', function(e) {
				touchStartX = e.touches[0].clientX;
			}, { passive: true });
			lb.addEventListener('touchend', function(e) {
				var diff = touchStartX - e.changedTouches[0].clientX;
				if (Math.abs(diff) > 45) stepLb(diff > 0 ? 1 : -1);
			}, { passive: true });
		}

		function openLb(list, startSrc) {
			if (!list.length) return;
			ensureLightbox();
			currentList = list;
			var found = list.indexOf(startSrc);
			currentIndex = found >= 0 ? found : 0;
			renderLb();
			lb.classList.add('is-open');
			document.body.style.overflow = 'hidden';
		}

		function closeLb() {
			if (!lb) return;
			lb.classList.remove('is-open');
			document.body.style.overflow = '';
		}

		function stepLb(dir) {
			if (!currentList.length) return;
			currentIndex = (currentIndex + dir + currentList.length) % currentList.length;
			renderLb();
		}

		function renderLb() {
			lbImg.src = currentList[currentIndex];
			lbCounter.textContent = (currentIndex + 1) + ' / ' + currentList.length;
			var multi = currentList.length > 1;
			lbPrev.style.display = multi ? 'inline-flex' : 'none';
			lbNext.style.display = multi ? 'inline-flex' : 'none';
		}

		function extractBgUrl(el) {
			var bg = window.getComputedStyle(el).backgroundImage || el.style.backgroundImage || '';
			var m = bg.match(/url\(["']?([^"')]+)["']?\)/i);
			return m ? m[1] : '';
		}

		function collectUnique(arr) {
			var seen = {};
			var out = [];
			arr.forEach(function(src) {
				if (src && !seen[src]) {
					seen[src] = true;
					out.push(src);
				}
			});
			return out;
		}

		// Delegated click handler works seamlessly with Owl Carousel cloned items
		$(document).on('click', '.gallery-block .image img, .room-single .image-block .image img, .slider2 .slide2 img', function(e) {
			e.preventDefault();
			var src = this.getAttribute('src');
			if (!src) return;
			var $container = $(this).closest('.gallery-section, .room-single, .slider2');
			var list = [];
			$container.find('.gallery-block .image img, .image-block .image img, .slide2 img').each(function() {
				var s = this.getAttribute('src');
				if (s) list.push(s);
			});
			openLb(collectUnique(list), src);
		});

		// Villa & Cottage detail carousels (.rooms-section-three .image-layer)
		$(document).on('click', '.rooms-section-three .room-block-three .image-box', function(e) {
			if ($(e.target).closest('a, .hover-box').length) return;
			var layer = this.querySelector('.image-layer');
			if (!layer) return;
			var src = extractBgUrl(layer);
			if (!src) return;
			var $section = $(this).closest('.rooms-section-three');
			var list = [];
			$section.find('.room-block-three .image-layer').each(function() {
				var u = extractBgUrl(this);
				if (u) list.push(u);
			});
			openLb(collectUnique(list), src);
		});
	});

})(window.jQuery);