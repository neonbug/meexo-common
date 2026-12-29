var list = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/assets/admin_assets/js/app/src/modules/global.js
  var require_global = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/global.js"(exports, module) {
      module.exports = {};
      function showToast(type, message) {
        noty({
          layout: "customTopRight",
          type,
          text: message,
          timeout: 5e3,
          theme: "custom_relax",
          animation: {
            open: "animated bounceInDown",
            // Animate.css class names
            close: "animated fadeOutUp"
            // Animate.css class names
          }
        });
      }
      module.exports.showToast = function(type, message) {
        showToast(type, message);
      };
    }
  });

  // src/assets/admin_assets/js/app/src/modules/list.js
  var require_list = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/list.js"(exports, module) {
      var global = require_global();
      module.exports = {};
      var app_data = {};
      function initDelete() {
        if (app_data.config.delete_route != null) {
          $(document).on("click", ".delete-item", function() {
            var id_item = this.dataset.idItem;
            var modal = $(".delete-item-modal");
            modal.modal({
              blurring: true,
              onApprove: function() {
                $(".ui.ok", modal).addClass("loading");
                $.post(app_data.config.delete_route, { id: id_item }, function(data) {
                  modal.modal("hide");
                  $(".ui.ok", modal).removeClass("loading");
                  global.showToast("success", app_data.trans.messages.deleted);
                  setTimeout(function() {
                    document.location.reload();
                  }, 3e3);
                }, "json");
                return false;
              }
            }).modal("show");
          });
        }
      }
      module.exports.init = function(trans, config) {
        app_data.trans = trans;
        app_data.config = config;
        $(document).ready(function() {
          initDelete();
        });
      };
    }
  });
  return require_list();
})();
