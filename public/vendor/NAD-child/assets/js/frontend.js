jQuery(document).ready(function(){
    searchFunction();
    NKSwiper();
    NKcustomSelect();
    AOSInit();
    if (!jQuery('body').hasClass('home')) {
        TTInitSelect2();
    }
    menuMobile();
    active_scroll_bar();
    changeTabs();
    // if(jQuery('.counter').size()){
    //     jQuery('.counter').countUp();
    // }
})
function changeTabs(){
    jQuery(document).on("click", ".tabs-container .tab-title", function(e){
        e.preventDefault();
        if(jQuery(this).hasClass("active")){
            return;
        }

        var thisEl = jQuery(this),
            parentEl = thisEl.closest(".tabs-container"),
            id = thisEl.attr("data-id");

        parentEl.find(".active").removeClass("active");
        parentEl.find(".tab-content.tab-"+id).addClass("active");
        thisEl.addClass("active");
    })
}
function active_scroll_bar() {
    jQuery('.nav-scroll a').click(function(e){
        e.preventDefault();
        var target = jQuery(jQuery(this).attr('href'));
        console.log(jQuery(this).attr('href'));

        if(target.length){

            var scrollTo = target.offset().top;
            jQuery('body, html').animate({scrollTop: scrollTo+'px'}, 1000);
        }
    });

    jQuery(window).on("scroll", function () {
        var scrollPos = jQuery(window).scrollTop();
        var offsetTop = 200; // KhoĂ¡ÂºÂ£ng cÄ‚Â¡ch Ă„â€˜Ă¡Â»Æ’ trigger active

        jQuery(".wrap-process .item-process").each(function () {
            var section = jQuery(this);
            var sectionTop = section.offset().top - offsetTop;
            var sectionId = section.attr("id");

            if (scrollPos >= sectionTop && scrollPos < sectionTop + section.outerHeight()) {
                jQuery(".nav-scroll a").removeClass("active");
                jQuery('.nav-scroll a[href="#' + sectionId + '"]').addClass("active");
            }
        });
    });


}
function menuMobile(){
    jQuery(document).on("click", ".click-toggle-menu-mobile", function(e){
        e.preventDefault();
        e.stopPropagation()

        var headerHeight = jQuery("header .header-wrapper").outerHeight();
        var menuHeight = screen.availHeight - headerHeight;

        jQuery(this).toggleClass("active");
        jQuery("#main-menu").css({"top": headerHeight + 'px', "height": menuHeight + 'px'}).toggleClass("active");
    })
    jQuery(document).on("click", "#main-menu .sidebar-menu", function(e){
        e.stopPropagation()
    })
    jQuery(document).on("click", function(e){
        jQuery("#main-menu").removeClass("active");
        jQuery(".click-toggle-menu-mobile").removeClass("active");
    })
}
function NKcustomSelect() {
    if(jQuery('.fake-select-values').length){
        jQuery('.fake-select-values').each(function(){
            var options = jQuery(this).html();
            var name = jQuery(this).data('name');

            jQuery('.cf7-fake-select[data-name="'+name+'"]').html(options);
        })
    }
    jQuery('select.custom-sl').each(function () {
        var $this = jQuery(this), numberOfOptions = jQuery(this).children('option').length
        $this.addClass('select-hidden')
        var val = jQuery(this).val();
        $this.wrap('<div class="select"></div>')
        $this.after('<div class="select-styled"><span></span></div>')
        jQuery(this).hide();
        var $styledSelect = $this.next('div.select-styled')
        var $list = jQuery('<ul />', {'class': 'select-options'}).insertAfter($styledSelect)
        for (var i = 0; i < numberOfOptions; i++) {
            var active = (val == $this.children('option').eq(i).val()) ? 'active' : '';
            $styledSelect.children("span").text($this.children('option:selected').text());
            jQuery('<li />', {
                text: $this.children('option').eq(i).text(),
                rel: $this.children('option').eq(i).val(),
                crclass: $this.children('option').eq(i).attr('class'),
                'data-class-section': $this.children('option').eq(i).attr('data-class-section'),
                class: active,
            }).appendTo($list)
        }
        var $listItems = $list.children('li')
        $styledSelect.click(function (e) {
            e.stopPropagation()
            jQuery('div.select-styled.active').not(this).each(function () {
                jQuery(this).removeClass('active').next('ul.select-options').slideUp()
            })
            jQuery(this).toggleClass('active').next('ul.select-options').slideToggle()
        })
        $listItems.click(function (e) {
            $listItems.removeClass("active")
            jQuery(this).addClass("active")
            e.stopPropagation();
            $styledSelect.children("span").text(jQuery(this).text()).removeClass('active');
            $this.val(jQuery(this).attr('rel'));
            $this.trigger('change');
            $list.slideUp();
        })
        jQuery(document).click(function () {
            $styledSelect.removeClass('active')
            $list.slideUp()
        })
        jQuery("ul.select-options").slideUp();
    });
}
function TTInitSelect2(){
    jQuery('.nk-select-2').select2({

    })
}
function NKSwiper(){
    new Swiper(".slider-logo", {
        spaceBetween: 0,
        slidesPerView: 3,
        speed: 800,
        loop: false,
        grid: {
            rows: 3,
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".slider-logo .swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            767: {
                slidesPerView: 3,
                spaceBetween: 0,

            }
        },
    });
    var relatedCareers = new Swiper('.related-careers', {
        slidesPerView: 3,
        speed: 800,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        navigation:{
            nextEl: '.career-related .next',
            prevEl: '.career-related .prev',
        },
        pagination:{
            el: '.career-related .swiper-pagination',
            clickable: true,
        },
        breakpoints:{
            992:{
                slidesPerView: 3,
            },
            768:{
                slidesPerView: 2,
            },
            300:{
                slidesPerView: 1.4,
            }
        }
    })
    var homePosts = new Swiper('.home-posts', {
        slidesPerView: 3,
        speed: 800,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        navigation:{
            nextEl: '.home-6 .next',
            prevEl: '.home-6 .prev',
        },
        pagination:{
            el: '.home-6 .swiper-pagination',
            clickable: true,
        },
        loop: true,
        breakpoints:{
            992:{
                slidesPerView: 3,
            },
            768:{
                slidesPerView: 2,
            },
            300:{
                slidesPerView: 1.4,
            }
        }
    })
    var testimonials = new Swiper('.testimonials', {
        slidesPerView: 3,
        speed: 800,
        direction: 'vertical',
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination:{
            el: '.testimonials-wrap .swiper-pagination',
            clickable: true,
        },
        slideToClickedSlide: true,
        loop: true,
        centeredSlides: true,
        navigation:{
            nextEl: '.home-5 .next',
            prevEl: '.home-5 .prev',
        },
    })
    var testimonialsContent = new Swiper('.testimonials-content', {
        effect: 'fade',
        speed: 800,
        loop: true,
    })
    testimonials.on('slideChange', function(){
        var index = testimonials.realIndex;
        testimonialsContent.slideToLoop(index, 800, false);
    })
    var homeBanner = new Swiper('.home-banner', {
        speed: 800,
        effect: 'fade',
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        }
    })
    var homeCert = new Swiper('.home-certificate', {
        speed: 800,
        loop: true,
        slidesPerView: 2,
        navigation:{
            nextEl: '.home-4 .next',
            prevEl: '.home-4 .prev',
        },
        pagination:{
            el: '.home-4 .swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        }
    })
}
function initBlobMorph() {
    // Tôn trọng người dùng bật "giảm chuyển động"
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    jQuery('.blob-svg').each(function (index, svg) {
        var $svg    = jQuery(svg);
        var start   = svg.querySelector('.blob-start');
        var targets = svg.querySelectorAll('.blob-target');
        if (!start || !targets.length) return;

        // Phòng chính cái lỗi bạn vừa tìm ra: vô hiệu transition trên svg và path,
        // kể cả khi CSS chung của theme có "transition: all"
        svg.style.transition   = 'none';
        start.style.transition = 'none';

        // Ẩn các hình đích (không cần nhớ thêm CSS)
        jQuery(targets).css('visibility', 'hidden');

        // Thông số riêng từng blob, có mặc định
        var duration = parseFloat($svg.data('duration')) || 3;
        var ease     = $svg.data('ease') || 'power1.inOut';

        // Chống tween trùng nếu hàm bị gọi lại (ajax load, builder re-render...)
        gsap.killTweensOf(start);

        // Timeline: morph lần lượt qua từng hình đích, yoyo quay ngược về hình gốc
        var tl = gsap.timeline({ repeat: -1, yoyo: true });
        jQuery(targets).each(function (i, target) {
            tl.to(start, {
                duration: duration * (0.85 + Math.random() * 0.3), // lệch nhịp ±15%
                morphSVG: target,
                ease: ease
            });
        });

        // Mỗi blob khởi đầu ở một pha ngẫu nhiên -> cả trang không "thở" đồng loạt
        tl.progress(Math.random());
    });
}

jQuery(function () {
    if (!jQuery('body').hasClass('home')) {
    gsap.registerPlugin(MorphSVGPlugin);
        initBlobMorph();
    }
});
function tt_translate_text(text){
    if( translateText[text] && translateText[text] != undefined ){
        return translateText[text];
    }
    return text;
}
function AOSInit(){
    AOS.init({
        // Global settings:
        // FIX: 'disable: false' chạy AOS.init() trên cả mobile, phải tính
        // getBoundingClientRect() cho từng phần tử data-aos ngay lúc DOM
        // ready -> gây "forced reflow" nặng dưới CPU throttle 4x của
        // Lighthouse mobile. Tắt animation scroll trên mobile (chỉ ảnh
        // hưởng hiệu ứng fade/slide trang trí, không mất nội dung).
        disable: 'mobile', // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
        startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
        initClassName: 'aos-init', // class applied after initialization
        animatedClassName: 'aos-animate', // class applied on animation
        useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
        disableMutationObserver: false, // disables automatic mutations' detections (advanced)
        debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
        throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)


        // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
        once: false,
        offset: 150, // offset (in px) from the original trigger point
        delay: 300, // values from 0 to 3000, with step 50ms
        duration: 1000, // values from 0 to 3000, with step 50ms
        easing: 'ease-out-back', // default easing for AOS animations
        mirror: false, // whether elements should animate out while scrolling past them
        anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation
    });
}
function searchFunction(){
    jQuery(document).on("click", ".search-tabs .search-tab-title", function(){
        var id = jQuery(this).data('id');

        jQuery(".search-tabs .search-tab-content").removeClass("active");

        jQuery(".search-tabs .search-tab-title").removeClass("active");
        jQuery(this).addClass("active");
        jQuery(".search-tabs .search-tab-content."+id).addClass("active");
    })

    if(!jQuery(".search-grid").length){
        jQuery(".empty-search-box").show();
        jQuery(".search-tabs").hide();
    }
    else{
        jQuery(".search-tab-title").eq(0).click();
    }
}
(function( $ ){
    "use strict";

    $.fn.countUp = function( options ) {

        // Defaults
        var settings = $.extend({
            'time': 3000,
            'delay': 10
        }, options);

        return this.each(function(){

            // Store the object
            var $this = $(this);
            var $settings = settings;

            var counterUpper = function() {
                if(!$this.data('counterupTo')) {
                    $this.data('counterupTo',$this.text());
                }
                var time = parseInt($this.data("counter-time")) > 0 ? parseInt($this.data("counter-time")) : $settings.time;
                var delay = parseInt($this.data("counter-delay")) > 0 ? parseInt($this.data("counter-delay")) : $settings.delay;
                var divisions = time / delay;
                var num = $this.data('counterupTo');
                var nums = [num];
                var isComma = /[0-9]+,[0-9]+/.test(num);
                num = num.replace(/,/g, '');
                var isInt = /^[0-9]+$/.test(num);
                var isFloat = /^[0-9]+\.[0-9]+$/.test(num);
                var decimalPlaces = isFloat ? (num.split('.')[1] || []).length : 0;

                // Generate list of incremental numbers to display
                for (var i = divisions; i >= 1; i--) {

                    // Preserve as int if input was int
                    var newNum = parseInt(Math.round(num / divisions * i));

                    // Preserve float if input was float
                    if (isFloat) {
                        newNum = parseFloat(num / divisions * i).toFixed(decimalPlaces);
                    }

                    // Preserve commas if input had commas
                    if (isComma) {
                        while (/(\d+)(\d{3})/.test(newNum.toString())) {
                            newNum = newNum.toString().replace(/(\d+)(\d{3})/, '$1'+','+'$2');
                        }
                    }

                    nums.unshift(newNum);
                }

                $this.data('counterup-nums', nums);
                // $this.data('counterup-nums', nums);
                // if (!$this.data('counterup-nums')) {
                //     return;
                // }
                $this.text('0');

                // Updates the number until we're done
                var f = function() {
                    if ($this.data('counterup-nums', nums).length) {
                        $this.text($this.data('counterup-nums').shift());
                    }
                    if ($this.data('counterup-nums').length) {
                        setTimeout($this.data('counterup-func'),delay);
                    } else {
                        delete $this.data('counterup-nums');
                        $this.data('counterup-nums', null);
                        $this.data('counterup-func', null);
                    }
                };

                // var f = function() {
                //     $this.text($this.data('counterup-nums').shift());
                //     if ($this.data('counterup-nums').length) {
                //         setTimeout($this.data('counterup-func'),delay);
                //     } else {
                //         delete $this.data('counterup-nums');
                //         $this.data('counterup-nums', null);
                //         $this.data('counterup-func', null);
                //     }
                // };
                $this.data('counterup-func', f);

                // Start the count up
                setTimeout($this.data('counterup-func'),delay);
            };

            // Perform counts when the element gets into view
            $this.waypoint(counterUpper, { offset: '100%', triggerOnce: true });
        });

    };

})( jQuery );