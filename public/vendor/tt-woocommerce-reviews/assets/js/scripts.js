jQuery(document).ready(function(){
    triggerClickStar();
    reviewAttachMedia();
    submitReviewForm();
    reviewsFilter();
})
function reviewAttachMedia() {
    jQuery('input.review-images-input').on("change", function () {
        var thisInput = jQuery(this),
            file = this.files[0];

        var thisFileURL = URL.createObjectURL(file);
        thisInput.closest(".attachment-item").find("div").hide();

        jQuery(this).closest(".attachment-item").find("img").remove();
        thisInput.closest(".attachment-item").addClass("attached-image").append(`<span class="remove-attached-media"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.75 5.25L5.25 18.75" stroke="#272D35" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.75 18.75L5.25 5.25" stroke="#272D35" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><img src="${thisFileURL}">`);
    });
    jQuery(document).on("click", ".remove-attached-media", function () {
        jQuery(this).closest(".attachment-item").removeClass("attached-image");
        jQuery(this).closest(".attachment-item").removeClass("attached-video");
        jQuery(this).closest(".attachment-item").find("img").remove();
        jQuery(this).closest(".attachment-item").find("video").remove();
        jQuery(this).closest(".attachment-item").find("input").val('');
        jQuery(this).closest(".attachment-item").find("div").show();
        jQuery(this).remove();
    });
    jQuery('input.review-video-input').on("change", function () {
        var thisInput = jQuery(this),
            file = this.files[0];

        var thisFileURL = URL.createObjectURL(file);
        thisInput.closest(".attachment-item").find("div").hide();

        jQuery(this).closest(".attachment-item").find("video").remove();
        thisInput.closest(".attachment-item").addClass("attached-video").append(`<span class="remove-attached-media"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.75 5.25L5.25 18.75" stroke="#272D35" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.75 18.75L5.25 5.25" stroke="#272D35" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><video src="${thisFileURL}" muted></video>`);
    })
}
function triggerClickStar(){
    jQuery(document).on("click", ".comment-form-pick-stars > span", function(){
        var thisValue = jQuery(this).data("value");

        jQuery("input.picked-stars").val(thisValue);
        jQuery(".comment-form-pick-stars > span").removeClass("picked");
        for(i = 1; i <= parseInt(thisValue); i++){
            jQuery(".comment-form-pick-stars > span[data-value='"+i+"']").addClass("picked");
        }
    })
}
function submitReviewForm(){
    jQuery(document).delegate("form#commentform", "submit", function(e){
        e.preventDefault();

        var thisForm = jQuery(this),
            formData = new FormData(this);
        
        if(thisForm.hasClass("is-submitting")){
            return;
        }

        jQuery.ajax({
            url: `${woocommerce_params.ajax_url}?action=TT_submit_review_form`,
            data: formData,
            dataType: 'json',
            processData: false,
            contentType: false,
            method: "POST",
            beforeSend: function () {
                thisForm.find(".invalid").removeClass("invalid");
                thisForm.find(".form-respond-warning").remove();
                thisForm.removeClass("is-failed").removeClass("is-success");
                thisForm.addClass("is-submitting");
            }
        }).done(function (response) {
            if(response.success){
                jQuery.fancybox.close();
                thisForm.find('input:not([type="hidden"]):not([type="submit"])').val('');
                thisForm.find('textarea[name="comment"]').val('');
                jQuery('#review_form_wrapper #review_form .comment-form-pick-stars > span[data-value="5"]').trigger("click");
                jQuery('#review_form_wrapper .remove-attached-media').trigger("click");
                Swal.fire({
                    title: response.data.success_mess,
                    icon: "success",
                    submitButtonText: "Close",
                })
                thisForm.addClass("is-success");
            }
            else{
                thisForm.addClass("is-failed");
            }
        }).always(function(){
            thisForm.removeClass("is-submitting");
        })
    })
}
function reviewsFilter(){
    jQuery(document).delegate(".tt-reviews-filters .filter-item", "click", function(e){
        e.preventDefault();
        var thisItem = jQuery(this),
            star = 0,
            productID = thisItem.data('id'),
            hasAttachment = false;
            thisValue = thisItem.data("filter");

        if(thisValue == 'all'){
            jQuery('.filter-item').removeClass("active");

            if(thisItem.hasClass("active")){
                return;
            }
            thisItem.addClass("active");
        }
        else {
            jQuery('.filter-item[data-filter="all"]').removeClass("active");
            if(thisItem.hasClass("active")){
                thisItem.removeClass("active");
                if(!jQuery('.filter-item.active').length){
                    jQuery('.filter-item[data-filter="all"]').addClass("active");
                }
            }
            else{
                if(thisValue == 'star'){
                    jQuery('.filter-item[data-filter="star"].active').removeClass("active");
                }
                thisItem.addClass("active");
            }
        }

        if(jQuery('.filter-item[data-filter="has-attachment"]').hasClass("active")){
            hasAttachment = true;
        }
        if(jQuery('.filter-item[data-filter="star"].active').length){
            var star = jQuery('.filter-item[data-filter="star"].active').data('star');
        }

        jQuery.ajax({
            url: `${nk.ajax_url}?action=TT_load_reviews_filter`,
            method: "POST",
            data: {
                filter: thisValue,
                star: star,
                has_attachment: hasAttachment,
                product_id: productID,
            },
            beforeSend: function(){
                jQuery("#tt-reviews-list").empty().addClass("loading")
            }
        }).done(function(response){
            jQuery("#tt-reviews-list").html(response.html)
        }).fail(function(error){

        }).always(function(){
            jQuery("#tt-reviews-list").removeClass("loading")
        })
    })
}