var login = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/assets/admin_assets/js/app/src/modules/login.js
  var require_login = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/login.js"(exports, module) {
      module.exports = {};
      function initLogin() {
        $("form").submit(function(e) {
          $('button[type="submit"]').addClass("loading");
        });
      }
      module.exports.init = function() {
        $(document).ready(function() {
          initLogin();
        });
      };
    }
  });
  return require_login();
})();
