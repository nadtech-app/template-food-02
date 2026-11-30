jQuery(document).ready(function(){
    loadMoreSearch();
    filterCareers();
    storesFilter();
})

function storesFilter(){
    var $form = jQuery('.stores-filter');
    if(!$form.length){
        return;
    }

    // Load danh sách cửa hàng theo tỉnh/thành + phường/xã (ưu tiên phường/xã)
    function loadStores(){
        var province = $form.find('select[name="store-province"]').val();
        var ward = $form.find('select[name="store-ward"]').val();

        jQuery.ajax({
            url: `${nk.ajax_url}?action=load_stores`,
            method: "POST",
            data:{
                province : province,
                ward : ward,
            },
            beforeSend: function(){
                jQuery('.stores-list').addClass("box-loading");
            }
        }).done(function(respond){
            jQuery('.stores-list').html(respond.html);
        }).fail(function(error){

        }).always(function(){
            jQuery('.stores-list').removeClass("box-loading");
        })
    }

    // Nạp options phường/xã theo tỉnh, ẩn/hiện + re-init select2
    function loadWards(province){
        var $ward = $form.find('select[name="store-ward"]');

        if(!province){
            resetWard($ward);
            return;
        }

        jQuery.ajax({
            url: `${nk.ajax_url}?action=load_store_wards`,
            method: "POST",
            data:{
                province : province,
            },
            beforeSend: function(){
                $form.addClass("box-loading");
            }
        }).done(function(respond){
            if(respond.has_wards){
                // Huỷ select2 cũ trước khi thay options rồi init lại
                if($ward.hasClass('select2-hidden-accessible')){
                    $ward.select2('destroy');
                }
                $ward.html(respond.html).val('').show().select2({});
            }
            else{
                resetWard($ward);
            }
        }).fail(function(error){
        }).always(function(){
            $form.removeClass("box-loading");
        })
    }

    // Đưa select phường/xã về trạng thái rỗng và ẩn đi
    function resetWard($ward){
        if($ward.hasClass('select2-hidden-accessible')){
            $ward.select2('destroy');
        }
        $ward.html('<option value="">Chọn Phường/Xã</option>').val('').hide();
    }

    // Đổi tỉnh/thành: load ngay cửa hàng theo tỉnh + nạp lại phường/xã
    $form.on('change', 'select[name="store-province"]', function(){
        var province = jQuery(this).val();
        loadWards(province);
        loadStores();
    });

    // Đổi phường/xã: lọc lại cửa hàng
    $form.on('change', 'select[name="store-ward"]', function(){
        loadStores();
    });

    $form.on('submit', function(e){
        e.preventDefault();
        loadStores();
    });
}
function filterCareers(){
    var $form = jQuery(".careers-filter");
    if(!$form.length){
        return;
    }

    var baseUrl = $form.data("base-url");
    var limit = jQuery(".career-list").data("limit");

    // Seed state ban đầu để back về trạng thái đầu tiên hoạt động đúng
    (function seedInitialState(){
        var urlParams = new URLSearchParams(window.location.search);
        var match = window.location.pathname.match(/\/page\/(\d+)\//);
        window.history.replaceState({
            filters: {
                category : urlParams.get("category") || "",
                location : urlParams.get("location") || "",
                salary   : urlParams.get("salary") || "",
                sort     : urlParams.get("sort") || "date-desc",
            },
            paged: match ? parseInt(match[1], 10) : 1
        }, "", window.location.href);
    })();

    // Đọc filter hiện tại từ các select
    function getFilters(){
        return {
            category : $form.find("[name=category]").val(),
            location : $form.find("[name=location]").val(),
            salary   : $form.find("[name=salary]").val(),
            sort     : $form.find("[name=sort]").val(),
        };
    }

    // Dựng query string từ filter (bỏ giá trị rỗng)
    function buildQueryString(filters){
        var params = [];
        jQuery.each(filters, function(key, value){
            if(value){
                params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
            }
        });
        return params.length ? "?" + params.join("&") : "";
    }

    // Dựng URL đầy đủ (kèm /page/N/ nếu > 1) để pushState
    function buildUrl(filters, paged){
        var url = baseUrl.replace(/\/$/, "") + "/";
        if(paged > 1){
            url += "page/" + paged + "/";
        }
        return url + buildQueryString(filters);
    }

    // Gọi AJAX và render lại list + paging
    function loadCareers(filters, paged, push){
        jQuery.ajax({
            url: `${nk.ajax_url}?action=filter_careers`,
            method: "POST",
            data: {
                category : filters.category,
                location : filters.location,
                salary   : filters.salary,
                sort     : filters.sort,
                paged    : paged,
                limit    : limit,
                base_url : baseUrl,
            },
            beforeSend: function(){
                jQuery(".career-list").addClass("box-loading");
            }
        }).done(function(respond){
            jQuery(".career-grid").html(respond.html);
            jQuery(".career-paging").html(respond.paging);

            if(push){
                var state = { filters: filters, paged: paged };
                window.history.pushState(state, "", buildUrl(filters, paged));
            }
        }).fail(function(error){
        }).always(function(){
            jQuery(".career-list").removeClass("box-loading");
        });
    }

    // Lọc ngay khi select thay đổi -> luôn về trang 1
    $form.on("change", "select", function(){
        loadCareers(getFilters(), 1, true);
    });

    // Chặn submit form (đã lọc theo change)
    $form.on("submit", function(e){
        e.preventDefault();
        loadCareers(getFilters(), 1, true);
    });

    // Phân trang qua AJAX, giữ nguyên filter
    jQuery(document).on("click", ".career-paging .load-paging", function(e){
        e.preventDefault();
        var paged = parseInt(jQuery(this).data("paging"), 10) || 1;
        loadCareers(getFilters(), paged, true);
    });

    // Nhấn back/forward -> load lại theo history
    window.addEventListener("popstate", function(event){
        var state = event.state;
        var filters, paged;

        if(state && state.filters){
            filters = state.filters;
            paged = state.paged || 1;
        }
        else{
            // Không có state (vd back về URL ban đầu) -> đọc lại từ URL
            var urlParams = new URLSearchParams(window.location.search);
            filters = {
                category : urlParams.get("category") || "",
                location : urlParams.get("location") || "",
                salary   : urlParams.get("salary") || "",
                sort     : urlParams.get("sort") || "date-desc",
            };
            var match = window.location.pathname.match(/\/page\/(\d+)\//);
            paged = match ? parseInt(match[1], 10) : 1;
        }

        // Đồng bộ lại giá trị các select
        $form.find("[name=category]").val(filters.category);
        $form.find("[name=location]").val(filters.location);
        $form.find("[name=salary]").val(filters.salary);
        $form.find("[name=sort]").val(filters.sort || "date-desc");

        loadCareers(filters, paged, false);
    });
}

function loadMoreSearch(){
    jQuery(document).delegate(".load-more-search", "click", function(e){
        e.preventDefault();

        var thisBtn = jQuery(this),
            max = thisBtn.data("max"),
            page = thisBtn.data("page"),
            postType = thisBtn.data("post-type"),
            limit = thisBtn.data("limit"),
            search = thisBtn.data("search");


        jQuery.ajax({
            url: `${nk.ajax_url}?action=load_more_search`,
            method: "POST",
            data:{
                page : page,
                postType : postType,
                limit : limit,
                search : search,
            },
            beforeSend: function(){
                thisBtn.addClass("btn-loading");
            }
        }).done(function(respond){
            jQuery(".search-tab-content.tab-"+postType+" .search-grid").append(respond.html);
            page++;
            if(page > max){
                thisBtn.remove();
            }
            else{
                thisBtn.data("page", page);
            }
        }).fail(function(error){

        }).always(function(){
            thisBtn.removeClass("btn-loading");
        })
   })
}