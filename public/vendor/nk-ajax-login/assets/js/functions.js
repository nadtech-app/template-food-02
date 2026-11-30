jQuery(document).ready(function(){
    jQuery(document).delegate(".NK-form .invalid .NK-form-error-mess", "click", function(){
        jQuery(this).parents(".invalid").removeClass("invalid");
    })
    NKInitDatepicker();
    NKChangeFormsTabs();
    NKUpdateUsername();
    NKInitSelect2();
    NKAddressEvents();
})
function NKInitSelect2(){
    jQuery('.nk-select2').select2();
}
function NKAddressEvents(){
    // Select Province
    jQuery(document).on("change", "select#address_province", function(){
        jQuery(".add_address-address_ward > .NK-form-input").addClass("NK-is-loading");

        var type = 'ward',
            province = jQuery(this).val();

        NKLoadLocation(type, province);
    })
    // Update Exist Address
    jQuery(document).on("click", ".button-update-address", function(){
        var thisBtn = jQuery(this),
            province_id = '';

        jQuery("#NK-address-form").removeClass("is-failed").removeClass("is-success");
        jQuery("#popup-address input#address_name").val(thisBtn.data("name"));
        jQuery("#popup-address input#address_phone").val(thisBtn.data("phone"));
        jQuery("#popup-address input#address_address").val(thisBtn.data("address"));

        jQuery("#popup-address select#address_province").find('option').each(function() {
            if (jQuery(this).val() == thisBtn.data("province")) {
                jQuery("#popup-address select#address_province").val(jQuery(this).val()).trigger("change");
            }
        });

        jQuery("#popup-address input#address_id").val(thisBtn.data("id"));
    })
    // Add New Address
    jQuery(document).on("click", ".button-add-address", function(){
        jQuery("#NK-address-form").removeClass("is-failed").removeClass("is-success");
        jQuery("#popup-address input").val('');
        jQuery("#popup-address select#address_province").val('').trigger("change");
        jQuery("#popup-address select#address_ward").html('');
    })
    // Remove Address
    jQuery(document).delegate(".btn-submit-delete-address", "click", function(e){
        e.preventDefault();
        if(jQuery(this).hasClass("disabled")){
            return;
        }
        var id = jQuery(this).data("id");

        Swal.fire({
            icon: 'warning',
            title: 'Bạn có chắc muốn xoá địa chỉ này?',
            showCancelButton: true,
            cancelButtonText: "Huỷ",
            cancelButtonColor: "#333",
            confirmButtonColor: "#e11d38",
            confirmButtonText: "Xoá"
        }).then((result) => {
            if (result.isConfirmed) {
                jQuery.ajax({
                    url: `${login_ajax.ajax_url}?action=NK_remove_address`,
                    method: "POST",
                    data:{
                        "id": id,
                    },
                    beforeSend:function(){

                    }
                }).done(function(respond){
                    if(respond.success){
                        Swal.fire({
                            icon: 'success',
                            title: 'Địa chỉ đã xoá thành công',
                            cancelButtonText: 'Đóng',
                        })
                        jQuery(".my-addresses").html(respond.data.html);
                    }
                    else{
                        Swal.fire({
                            icon: 'error',
                            title: respond.data.message,
                            cancelButtonText: 'Đóng',
                        })
                    }
                }).fail(function(error){
                    console.log(error);
                }).always(function(){

                })
            }
        });
    })
    // Set as Default
    jQuery(document).on("click", ".btn-set-default-address", function(e){
        e.preventDefault();
        if(jQuery(this).hasClass("disabled")){
            return;
        }
        var id = jQuery(this).data("id");

        Swal.fire({
            icon: 'warning',
            title: 'Bạn muốn đặt địa chỉ này làm mặc định?',
            showCancelButton: true,
            cancelButtonText: "Huỷ",
            cancelButtonColor: "#333",
            confirmButtonColor: "#e11d38",
            confirmButtonText: "Đặt làm mặc định"
        }).then((result) => {
            if (result.isConfirmed) {
                jQuery.ajax({
                    url: `${login_ajax.ajax_url}?action=NK_set_default_address`,
                    method: "POST",
                    data:{
                        "id": id,
                    },
                    beforeSend:function(){

                    }
                }).done(function(respond){
                    if(respond.success){
                        Swal.fire({
                            icon: 'success',
                            title: 'Địa chỉ đã xoá thành công',
                            cancelButtonText: 'Đóng',
                        })
                        jQuery(".my-addresses").html(respond.data.html);
                    }
                    else{
                        Swal.fire({
                            icon: 'error',
                            title: respond.data.message,
                            cancelButtonText: 'Đóng',
                        })
                    }
                }).fail(function(error){
                    console.log(error);
                }).always(function(){

                })
            }
        });
    })
}
function NKLoadLocation(type, value){
    jQuery.ajax({
        url: `${login_ajax.ajax_url}?action=NK_load_location`,
        method: "POST",
        data:{
            "type": type,
            "value": value,
        },
        beforeSend:function(){

        }
    }).done(function(respond){
        jQuery("#address_"+type).html(respond.html);
        if(jQuery("#popup-address input#address_id").val() != ''){
            let id = jQuery("#popup-address input#address_id").val();
            let ward = jQuery('.button-update-address[data-id="'+id+'"]').data("ward");

            jQuery("#popup-address select#address_ward").find('option').each(function() {
                if (jQuery(this).val() == ward) {
                    jQuery("#popup-address select#address_ward").val(jQuery(this).val()).trigger("change");
                }
            });
        }
    }).always(function(){
        jQuery(".add_address-address_ward > .NK-form-input").removeClass("NK-is-loading");
    })
}
function NKInitDatepicker() {
    var options = null,
        defaultDate = null;

    jQuery("[use-datepicker]").each(function() {
        options = jQuery(this).data("options") || {};
        console.log(options)

        defaultDate = jQuery(this).val();

        jQuery(this).datepicker({
            changeYear: true,
            changeMonth: true,
            dateFormat: "dd-mm-yy",
            defaultDate: defaultDate,
            yearRange: `${(new Date()).getFullYear() - 100}:${new Date().getFullYear()}`,
            ...options
        });
    });
}
function NKChangeFormsTabs(){
    jQuery(".NK-forms-popup .popup-navigation > div").click(function(){
        var thisEl = jQuery(this),
            target = jQuery(this).attr("data-target"),
            direction = jQuery(this).attr("data-direction");

        jQuery(".NK-forms-popup .popup-item.is-active").removeClass("is-active");

        jQuery(".popup-item."+target).addClass("is-active");
    })
}
function NKUpdateUsername(){
    jQuery("#NK-update-profile-form input[name='update_profile-username']").keyup(function(){
        var value = jQuery(this).val();
        if(jQuery("h1.my-account-name").length){
            jQuery("h1.my-account-name").text(value);
        }
        if(jQuery("#wpadminbar .display-name").length){
            jQuery("#wpadminbar .display-name").text(value);
        }
    })
}
