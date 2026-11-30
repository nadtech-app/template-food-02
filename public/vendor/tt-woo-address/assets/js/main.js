jQuery(document).on("ready", function() {
  var ttPluginWooAddressInit = new ttPluginWooAddress;

  ttPluginWooAddressInit.init();
});

function ttPluginWooAddress() {
  var self = this;

  self.init = function() {
    self.initSelect2js();
    self.changeSelectCity();
    self.changeSelectWard();
  }

  self.initSelect2js = function() {
    var options = {};

    jQuery(".tt-select2js").each(function() {
      options = jQuery(this).data("options") || {};
      jQuery(this).select2(options);
    });
  }

  self.changeSelectCity = function() {
    jQuery(document).on("change", ".tt-woo-address-city-select2js", function() {
      jQuery(".tt-woo-address-ward-select2js").parent().find("> .select2-container").addClass("tt-loading");
      jQuery(".tt-woo-address-ward-select2js option").remove();
      jQuery.ajax({
        url: `${tt_plugin_woo_address_checkout.ajax_url}?action=tt_plugin_woo_address_get_ward`,
        method: "get",
        data: {
          city_id: jQuery(this).val()
        },
        processData: true
      })
      .done(function(res) {
        jQuery(".tt-woo-address-ward-select2js").empty().append(res.result.ward_html);
        if (jQuery("body").hasClass("page-template-page-checkout") && !jQuery("body").hasClass("logged-in")) {
          jQuery('body').trigger('update_checkout');
        }
      })
      .fail(function() {

      })
      .always(function() {
        jQuery(".tt-woo-address-ward-select2js").parent().find("> .select2-container").removeClass("tt-loading");
      });
    });
  }

  self.changeSelectWard = function() {
    jQuery(document).on("change", ".tt-woo-address-ward-select2js", function() {
      jQuery( document.body ).trigger( 'update_checkout' );
    });
  }
  return this;
}