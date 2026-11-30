jQuery(document).ready(function(){
    jQuery(document.body).on('added_to_cart', function(event, fragments, cart_hash, $button) {
        if ( $button && $button.hasClass('single_add_to_cart_button') ) {
            Swal.fire({
                title: tt_translate_text('Thank you'),
                text: tt_translate_text('Successfully add to cart'),
                icon: "success",
                showCancelButton: true,
                confirmButtonText: tt_translate_text('View cart'),
                cancelButtonText: tt_translate_text('Continue Shopping'),
                confirmButtonColor: "#4A68A8",
                cancelButtonColor: "#a9a9a9",
                reverseButtons: true
            }).then((result) => {
                if(result.isConfirmed){
                    location.href = tt_wc_urls.cart_page
                }
            })
        }
    });
    productTabs();
    checkoutFunc();
    updateVariation();
    productFilters();
})
function formatCurrency(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function checkoutFunc(){
    jQuery(document).on("click", ".woocommerce-NoticeGroup-checkout", function(){
        jQuery(this).slideUp();
    })

    jQuery(document).on("click", ".nk-checkout-page .review-order-table-heading", function(e){
        e.preventDefault();
        jQuery(this).next().slideToggle();
        jQuery(this).find("button").toggleClass("active");
    })

    jQuery(document).delegate(".checkout-product-quantity button", "click", function(e){
        e.preventDefault();
        var thisBtn = jQuery(this),
            input = thisBtn.parent().find("input"),
            cartKey = input.attr("data-cart-key"),
            qty = input.val();

        if(thisBtn.hasClass("minus")){
            qty--;
            if(qty < 1){
                Swal.fire({
                    title: tt_translate_text('Are you sure you want to delete this product?'),
                    icon: "warning",
                    confirmButtonText: tt_translate_text("Delete"),
                    cancelButtonText: tt_translate_text("Cancel"),
                    showCancelButton: true,
                    confirmButtonColor: "#5d5d5d",
                    cancelButtonColor: "#ff0000",
                }).then((result) => {
                    if (result.isConfirmed) {
                        thisBtn.parents(".checkout-product-item").remove();
                        Swal.fire({
                            title: tt_translate_text("Product removed from cart"),
                            icon: "success"
                        });
                        updateCartItem(cartKey, 0);
                    }
                });
            }
            else{
                updateCartItem(cartKey, qty);
                input.val(qty);
            }
        }
        else if(jQuery(this).hasClass("plus")){
            qty++;
            input.val(qty);
            updateCartItem(cartKey, qty);
        }
    })

    jQuery(document).delegate(".checkout-product-remove", "click", function(e){
        var cartKey = jQuery(this).attr("data-cart-key");

        Swal.fire({
            title: tt_translate_text('Are you sure you want to delete this product?'),
            icon: "warning",
            confirmButtonText: tt_translate_text("Delete"),
            cancelButtonText: tt_translate_text("Cancel"),
            showCancelButton: true,
            confirmButtonColor: "#5d5d5d",
            cancelButtonColor: "#ff0000",
        }).then((result) => {
            if (result.isConfirmed) {
                jQuery(this).parents(".checkout-product-item").remove();
                Swal.fire({
                    title: tt_translate_text("Product removed from cart"),
                    icon: "success"
                });
                updateCartItem(cartKey, 0);
            }
        });
    })

    jQuery(document).delegate(".checkout-product-quantity input", "change, keyup", function(){
        var input = jQuery(this),
            cartKey = input.attr("data-cart-key"),
            qty = input.val();

        if(qty < 1){
            Swal.fire({
                title: tt_translate_text('Are you sure you want to delete this product?'),
                icon: "warning",
                confirmButtonText: tt_translate_text("Delete"),
                cancelButtonText: tt_translate_text("Cancel"),
                showCancelButton: true,
                confirmButtonColor: "#5d5d5d",
                cancelButtonColor: "#ff0000",
            }).then((result) => {
                if (result.isConfirmed) {
                    input.parents(".checkout-product-item").remove();
                    Swal.fire({
                        title: tt_translate_text("Product removed from cart"),
                        icon: "success"
                    });
                    updateCartItem(cartKey, 0);
                }
            });
        }
        else{
            updateCartItem(cartKey, qty);
        }
    })

    jQuery(document).delegate(".checkout_coupon button", "click", function(e){
        e.preventDefault();
        var coupon_code = jQuery(this).parent().find("input").val();

        applyCoupon(coupon_code);
    })
    jQuery(document).delegate(".checkout_coupon input", "keydown", function(e){
        if(e.which === 13){
            e.preventDefault();
            var coupon_code = jQuery(this).val();
            if(jQuery(this).val() != ''){
                applyCoupon(coupon_code);
            }
        }
    })
}
function applyCoupon(coupon){
    jQuery.ajax({
        url: `${nk.ajax_url}?action=TT_apply_coupon`,
        method: "POST",
        data:{
            'coupon': coupon,
        },
        beforeSend: function(){
            jQuery( '.woocommerce-checkout-review-order-table' ).block({
                message: null,
                overlayCSS: {
                    background: '#f4f4f4',
                    opacity: 0.8
                }
            });
        }
    }).done(function(res){
        console.log(res.result)
        if(res.result){
            Swal.fire({
                title: res.message,
                icon: "success"
            })
            jQuery(".nk-checkout-page #order-review .column-inner").html(res.html);
        }
        else{
            Swal.fire({
                title: res.message,
                icon: "warning"
            })
        }
    }).fail(function(error){

    }).always(function(){
        jQuery( '.woocommerce-checkout-payment, .woocommerce-checkout-review-order-table' ).unblock();
    })
}
function updateCartItem(cartKey, qty){
    jQuery.ajax({
        url: `${nk.ajax_url}?action=TT_update_cart`,
        method: "POST",
        data:{
            'cart_key': cartKey,
            'qty': qty,
        },
        beforeSend: function(){
            jQuery( '.woocommerce-checkout-review-order-table' ).block({
                message: null,
                overlayCSS: {
                    background: '#f4f4f4',
                    opacity: 0.8
                }
            });
            jQuery( '.woocommerce-checkout-payment' ).block({
                message: null,
                overlayCSS: {
                    background: '#FFF',
                    opacity: 0.8
                }
            });
        }
    }).done(function(res){
        jQuery("#order-review .sticky-column").html(res.html);
        jQuery("#order-review .woocommerce-checkout-review-order-table").css("display", "block");
        jQuery(".review-order-table-heading .heading-inner > button").addClass("active");
    }).fail(function(error){

    }).always(function(){
        if(!jQuery(".nk-checkout-page .checkout-products .checkout-product-item").length){
            location.reload();
        }
        jQuery( '.woocommerce-checkout-payment, .woocommerce-checkout-review-order-table' ).unblock();
    })
}
function addToWishList(){
    jQuery(document).delegate(".add-to-wishlist","click",function(e){
        e.preventDefault();

        jQuery(this).toggleClass("added");
        var id = jQuery(this).attr("data-id");

        jQuery.ajax({
            url: `${nk.ajax_url}?action=TT_add_to_wishlist`,
            method: "POST",
            data:{
                'product_id': id,
            },
        }).done(function(respond){
            if(respond.success){
                Swal.fire({
                    title: respond.data.message,
                    icon: "success",
                    button: tt_translate_text('Close')
                });
            }
            else{
                Swal.fire({
                    title: respond.data.message,
                    icon: "error",
                    button: tt_translate_text('Close')
                });
            }
        }).fail(function(error){

        })
    })
}
function updateVariation(){
    var productsSwiper = new Swiper('.products-swiper', {
        slidesPerView: 3,
        loop: true,
        speed: 800,
        pagination:{
            el: ".product-cat-sec-4 .swiper-pagination",
            clickable: true,
        },
        navigation:{
            nextEl: ".product-cat-sec-4 .next",
            prevEl: ".product-cat-sec-4 .prev",
        },
        breakpoints:{
            1200:{
                slidesPerView: 3,
            },
            992:{
                slidesPerView: 2,
            },
            768:{
                slidesPerView: 3,
            },
            300:{
                slidesPerView: 2,
            },
        }
    })
    var relatedProducts = new Swiper(".related-products", {
        slidesPerView: 3,
        loop: true,
        speed: 800,
        pagination:{
            el: ".related-products-sec .swiper-pagination",
            clickable: true,
        },
        navigation:{
            nextEl: ".related-products-sec .next",
            prevEl: ".related-products-sec .prev",
        },
        breakpoints:{
            992:{
                slidesPerView: 4,
            },
            768:{
                slidesPerView: 3,
            },
            300:{
                slidesPerView: 2,
            },
        }
    })
    var variation_form = jQuery('form.variations_form');

    var galleryThumb = new Swiper(".product-gallery-thumb",{
        slidesPerView: 2,
        speed: 800,
        breakpoints:{
            992:{
                direction: 'vertical',
                slidesPerView: 2,
            },
            768:{
                slidesPerView: 2,
            },
            300:{
                slidesPerView: 2,
            }
        }
    })
    var productGallery = new Swiper(".product-gallery",{
        slidesPerView: 1,
        speed: 800,
        thumbs:{
            swiper: galleryThumb,
        },
        navigation:{
            nextEl: '.product-gallery-images .next',
            prevEl: '.product-gallery-images .prev',
        }
    })

    variation_form.on('found_variation', function(event, variation){
        if (variation.variation_id) {
            var newPrice = variation.price_html;
            var sku = variation.sku;
            var regularPrice = variation.display_regular_price;
            var salePrice = variation.display_price;
            var variationID = variation.variationID;
            var imageID = variation.imageID;
            var saleBadge = '';

            if(regularPrice != salePrice) {
                saleBadge = `<span class="sale-badge">-${100 - Math.round(salePrice / regularPrice * 100)}%</span>`;
            }
            if(newPrice == '' || newPrice    == null || newPrice == undefined){
                if(regularPrice != salePrice){
                    newPrice = `<del><span class="woocommerce-Price-amount amount"><bdi>${formatCurrency(regularPrice)}<span class="woocommerce-Price-currencySymbol">Đ</span></bdi></span></del> <ins><span class="woocommerce-Price-amount amount"><bdi>${formatCurrency(salePrice)}<span class="woocommerce-Price-currencySymbol">Đ</span></bdi></span></ins>${saleBadge}`;
                }
                else{
                    newPrice = `<span class="woocommerce-Price-amount amount"><bdi>${formatCurrency(salePrice)}<span class="woocommerce-Price-currencySymbol">Đ</span></bdi></span>`;
                }
            }
            jQuery(".single-product-summary .price-wrapper .price").html(newPrice + saleBadge);
            jQuery(".single-product-summary .meta-sku-item strong").html(sku);

            if(jQuery(".product-gallery").length && jQuery(`.product-gallery .swiper-slide img[data-id="${imageID}"]`).length){
                var targetIndex = -1;
                jQuery('.product-gallery .swiper-slide').each(function(index) {
                    if (jQuery(this).find("img").data('id') == imageID) {
                        targetIndex = index;
                        return false;
                    }
                })
                if (targetIndex >= 0) {
                    productGallery.slideTo(targetIndex, 800);
                }
            }
        }
    })
}
function productTabs(){
    jQuery(document).on("click", ".product-tabs .tab .tab-title", function(){
        jQuery(this).parent().toggleClass("active");
        jQuery(this).next().slideToggle();
    })
}
function productFilters(){
    var inputEl = jQuery("input#all-data-filters");

    jQuery(document).delegate(".products-filter .filter-item input", "keyup", function(e){
        var value = jQuery(this).val();

        inputEl.data("search", value);
        loadProductsFilter();
    })
    jQuery(document).delegate(".products-filter .filter-item select", "change", function(e){
        var name = jQuery(this).attr("name"),
            value = jQuery(this).val();

        inputEl.data(name, value);
        loadProductsFilter();
    })
    jQuery(document).delegate(".product-nav .orderby", "change", function(e){
        var value = jQuery(this).val();

        inputEl.data("order", value);
        loadProductsFilter();
    })
    jQuery(document).delegate(".tastes input", "change", function(e){
        var tastes = [];

        if(jQuery(".tastes input:checked").length){
            jQuery(".tastes input:checked").each(function(){
                tastes.push(jQuery(this).val());
            })

            inputEl.data("taste", tastes.join(","));
        }
        else{
            inputEl.data("taste", "all");
        }
        loadProductsFilter();
    })
    jQuery(document).delegate(".products-list .ajax-paging a", "click", function(e){
        e.preventDefault();
        if(jQuery(this).hasClass("active")){
            return;
        }
        var page = jQuery(this).data("paging");

        loadProductsFilter(page);
    })
}
function loadProductsFilter(paging = 1){
    var inputEl = jQuery("input#all-data-filters");
    inputEl.data("page", paging);

    jQuery.ajax({
        url: `${nk.ajax_url}?action=load_products_filter`,
        method: "POST",
        data:inputEl.data(),
        beforeSend: function(){
            jQuery("#products-list").empty().addClass("box-loading")
            window.scrollTo({
                top:  jQuery(".product-cat-sec-2").offset().top - 250,
                behavior: 'smooth'
            });
        }
    }).done(function(respond){
        jQuery("#products-list").html(respond.html)
        jQuery(".product-nav .product-results-count").html(respond.result_count)
        AOSInit();
    }).fail(function(error){

    }).always(function(){
        jQuery("#products-list").removeClass("box-loading")
    })
}