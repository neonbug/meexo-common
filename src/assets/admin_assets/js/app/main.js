var main = (() => {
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

  // src/assets/admin_assets/js/app/src/modules/main.js
  var require_main = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/main.js"(exports, module) {
      var global = require_global();
      module.exports = {};
      var app_data = {};
      function initTokenChecking() {
        startTokenChecking();
      }
      var token_interval = -1;
      function startTokenChecking() {
        token_interval = setInterval(checkToken, 2e4);
      }
      function stopTokenChecking() {
        if (token_interval != -1) {
          clearInterval(token_interval);
          token_interval = -1;
        }
      }
      var current_login_modal = null;
      function checkToken() {
        $.post(app_data.config.check_token_route, function(data) {
          if (data == true) return;
          stopTokenChecking();
          var modal = $($(".login-modal-template").html());
          $("body").append(modal);
          current_login_modal = modal;
          modal.modal({
            blurring: true,
            closable: false
          }).modal("show");
          var submit = $(".login-button", modal);
          submit.click(function() {
            $(".login-button", modal).addClass("loading");
            loginUser(
              $('[name="username"]', modal).val(),
              $('[name="password"]', modal).val(),
              {
                success: function() {
                  global.showToast("success", app_data.trans.messages.logged_in);
                },
                failure: function() {
                  $(".login-button", modal).removeClass("loading");
                }
              }
            );
          });
          $(".field", modal).keyup(function(e) {
            if (e.which == 13) {
              submit.click();
            }
          });
        }, "json");
      }
      function loginUser(username, password, options) {
        $.get(app_data.config.token_route, function(token) {
          $('meta[name="csrf_token"]').attr("content", token.token);
          $.post(app_data.config.login_route, { username, password }, function(data) {
            if (data.success === true) {
              if (current_login_modal != null) {
                $(".field .input", current_login_modal).val("");
                current_login_modal.modal("hide");
                current_login_modal.remove();
              }
              startTokenChecking();
              $('[name="_token"]').val(data.token);
              $('meta[name="csrf_token"]').attr("content", data.token);
              if (options.success != void 0) options.success();
            } else {
              if (options.failure != void 0) options.failure();
            }
          }, "json").fail(function(jqXHR, textStatus, errorThrown) {
            var errors = jqXHR.responseJSON;
            $(".field .input", current_login_modal).removeClass("error");
            $(".error.message", current_login_modal).addClass("hidden");
            $(".error.message .content", current_login_modal).html("");
            for (var field_name in errors) {
              $('[data-name="' + field_name + '"]', current_login_modal).addClass("error");
              $(".error.message .content", current_login_modal).append($("<p />").text(errors[field_name]));
            }
            if (Object.keys(errors).length > 0) {
              $(".error.message", current_login_modal).removeClass("hidden");
            }
            if (options.failure != void 0) options.failure();
          });
        }, "json");
      }
      function initSidebar() {
        $(".open-menu").click(function() {
          $(".main-menu").toggleClass("visible");
        });
      }
      module.exports.init = function(trans, config) {
        app_data.trans = trans;
        app_data.config = config;
        $.ajaxPrefilter(function(options, originalOptions, xhr) {
          var token = $('meta[name="csrf_token"]').attr("content");
          if (token) {
            return xhr.setRequestHeader("X-CSRF-TOKEN", token);
          }
        });
        $(document).ready(function() {
          initTokenChecking();
          initSidebar();
        });
      };
    }
  });
  return require_main();
})();
