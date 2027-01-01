var add = (() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __glob = (map) => (path) => {
    var fn = map[path];
    if (fn) return fn();
    throw new Error("Module not found in bundle: " + path);
  };
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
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

  // src/assets/admin_assets/js/app/src/deps/speakingurl.min.js
  var require_speakingurl_min = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/speakingurl.min.js"(exports, module) {
      /**
       * speakingurl
       * @version v6.0.0
       * @link http://pid.github.io/speakingurl/
       * @license BSD
       * @author Sascha Droste
       */
      !(function(e, a) {
        "use strict";
        var n = function(e2, a2) {
          var n2, t2, u, l, s, r, m, c, g, d, h, k, f, y, A, p = "-", b = [";", "?", ":", "@", "&", "=", "+", "$", ",", "/"], E = [";", "?", ":", "@", "&", "=", "+", "$", ","], z = [".", "!", "~", "*", "'", "(", ")"], S = "", j = "", O = true, w = {}, v = { "À": "A", "Á": "A", "Â": "A", "Ã": "A", "Ä": "Ae", "Å": "A", "Æ": "AE", "Ç": "C", "È": "E", "É": "E", "Ê": "E", "Ë": "E", "Ì": "I", "Í": "I", "Î": "I", "Ï": "I", "Ð": "D", "Ñ": "N", "Ò": "O", "Ó": "O", "Ô": "O", "Õ": "O", "Ö": "Oe", "Ő": "O", "Ø": "O", "Ù": "U", "Ú": "U", "Û": "U", "Ü": "Ue", "Ű": "U", "Ý": "Y", "Þ": "TH", "ß": "ss", "à": "a", "á": "a", "â": "a", "ã": "a", "ä": "ae", "å": "a", "æ": "ae", "ç": "c", "è": "e", "é": "e", "ê": "e", "ë": "e", "ì": "i", "í": "i", "î": "i", "ï": "i", "ð": "d", "ñ": "n", "ò": "o", "ó": "o", "ô": "o", "õ": "o", "ö": "oe", "ő": "o", "ø": "o", "ù": "u", "ú": "u", "û": "u", "ü": "ue", "ű": "u", "ý": "y", "þ": "th", "ÿ": "y", "ẞ": "SS", "ا": "a", "أ": "a", "إ": "i", "آ": "aa", "ؤ": "u", "ئ": "e", "ء": "a", "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h", "خ": "kh", "د": "d", "ذ": "th", "ر": "r", "ز": "z", "س": "s", "ش": "sh", "ص": "s", "ض": "dh", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "و": "w", "ي": "y", "ى": "a", "ة": "h", "ﻻ": "la", "ﻷ": "laa", "ﻹ": "lai", "ﻵ": "laa", "َ": "a", "ً": "an", "ِ": "e", "ٍ": "en", "ُ": "u", "ٌ": "on", "ْ": "", "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9", "က": "k", "ခ": "kh", "ဂ": "g", "ဃ": "ga", "င": "ng", "စ": "s", "ဆ": "sa", "ဇ": "z", "စျ": "za", "ည": "ny", "ဋ": "t", "ဌ": "ta", "ဍ": "d", "ဎ": "da", "ဏ": "na", "တ": "t", "ထ": "ta", "ဒ": "d", "ဓ": "da", "န": "n", "ပ": "p", "ဖ": "pa", "ဗ": "b", "ဘ": "ba", "မ": "m", "ယ": "y", "ရ": "ya", "လ": "l", "ဝ": "w", "သ": "th", "ဟ": "h", "ဠ": "la", "အ": "a", "ြ": "y", "ျ": "ya", "ွ": "w", "ြွ": "yw", "ျွ": "ywa", "ှ": "h", "ဧ": "e", "၏": "-e", "ဣ": "i", "ဤ": "-i", "ဉ": "u", "ဦ": "-u", "ဩ": "aw", "သြော": "aw", "ဪ": "aw", "၀": "0", "၁": "1", "၂": "2", "၃": "3", "၄": "4", "၅": "5", "၆": "6", "၇": "7", "၈": "8", "၉": "9", "္": "", "့": "", "း": "", "č": "c", "ď": "d", "ě": "e", "ň": "n", "ř": "r", "š": "s", "ť": "t", "ů": "u", "ž": "z", "Č": "C", "Ď": "D", "Ě": "E", "Ň": "N", "Ř": "R", "Š": "S", "Ť": "T", "Ů": "U", "Ž": "Z", "α": "a", "β": "v", "γ": "g", "δ": "d", "ε": "e", "ζ": "z", "η": "i", "θ": "th", "ι": "i", "κ": "k", "λ": "l", "μ": "m", "ν": "n", "ξ": "ks", "ο": "o", "π": "p", "ρ": "r", "σ": "s", "τ": "t", "υ": "y", "φ": "f", "χ": "x", "ψ": "ps", "ω": "o", "ά": "a", "έ": "e", "ί": "i", "ό": "o", "ύ": "y", "ή": "i", "ώ": "o", "ς": "s", "ϊ": "i", "ΰ": "y", "ϋ": "y", "ΐ": "i", "Α": "A", "Β": "B", "Γ": "G", "Δ": "D", "Ε": "E", "Ζ": "Z", "Η": "I", "Θ": "TH", "Ι": "I", "Κ": "K", "Λ": "L", "Μ": "M", "Ν": "N", "Ξ": "KS", "Ο": "O", "Π": "P", "Ρ": "R", "Σ": "S", "Τ": "T", "Υ": "Y", "Φ": "F", "Χ": "X", "Ψ": "PS", "Ω": "W", "Ά": "A", "Έ": "E", "Ί": "I", "Ό": "O", "Ύ": "Y", "Ή": "I", "Ώ": "O", "Ϊ": "I", "Ϋ": "Y", "ā": "a", "ē": "e", "ģ": "g", "ī": "i", "ķ": "k", "ļ": "l", "ņ": "n", "ū": "u", "Ā": "A", "Ē": "E", "Ģ": "G", "Ī": "I", "Ķ": "k", "Ļ": "L", "Ņ": "N", "Ū": "U", "Ќ": "Kj", "ќ": "kj", "Љ": "Lj", "љ": "lj", "Њ": "Nj", "њ": "nj", "Тс": "Ts", "тс": "ts", "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n", "ś": "s", "ź": "z", "ż": "z", "Ą": "A", "Ć": "C", "Ę": "E", "Ł": "L", "Ń": "N", "Ś": "S", "Ź": "Z", "Ż": "Z", "Є": "Ye", "І": "I", "Ї": "Yi", "Ґ": "G", "є": "ye", "і": "i", "ї": "yi", "ґ": "g", "ă": "a", "Ă": "A", "ș": "s", "Ș": "S", "ț": "t", "Ț": "T", "ţ": "t", "Ţ": "T", "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "yo", "ж": "zh", "з": "z", "и": "i", "й": "j", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "ch", "ш": "sh", "щ": "sh", "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "yu", "я": "ya", "А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D", "Е": "E", "Ё": "Yo", "Ж": "Zh", "З": "Z", "И": "I", "Й": "J", "К": "K", "Л": "L", "М": "M", "Н": "N", "О": "O", "П": "P", "Р": "R", "С": "S", "Т": "T", "У": "U", "Ф": "F", "Х": "H", "Ц": "C", "Ч": "Ch", "Ш": "Sh", "Щ": "Sh", "Ъ": "", "Ы": "Y", "Ь": "", "Э": "E", "Ю": "Yu", "Я": "Ya", "ђ": "dj", "ј": "j", "ћ": "c", "џ": "dz", "Ђ": "Dj", "Ј": "j", "Ћ": "C", "Џ": "Dz", "ľ": "l", "ĺ": "l", "ŕ": "r", "Ľ": "L", "Ĺ": "L", "Ŕ": "R", "ş": "s", "Ş": "S", "ı": "i", "İ": "I", "ğ": "g", "Ğ": "G", "ả": "a", "Ả": "A", "ẳ": "a", "Ẳ": "A", "ẩ": "a", "Ẩ": "A", "đ": "d", "Đ": "D", "ẹ": "e", "Ẹ": "E", "ẽ": "e", "Ẽ": "E", "ẻ": "e", "Ẻ": "E", "ế": "e", "Ế": "E", "ề": "e", "Ề": "E", "ệ": "e", "Ệ": "E", "ễ": "e", "Ễ": "E", "ể": "e", "Ể": "E", "ọ": "o", "Ọ": "o", "ố": "o", "Ố": "O", "ồ": "o", "Ồ": "O", "ổ": "o", "Ổ": "O", "ộ": "o", "Ộ": "O", "ỗ": "o", "Ỗ": "O", "ơ": "o", "Ơ": "O", "ớ": "o", "Ớ": "O", "ờ": "o", "Ờ": "O", "ợ": "o", "Ợ": "O", "ỡ": "o", "Ỡ": "O", "Ở": "o", "ở": "o", "ị": "i", "Ị": "I", "ĩ": "i", "Ĩ": "I", "ỉ": "i", "Ỉ": "i", "ủ": "u", "Ủ": "U", "ụ": "u", "Ụ": "U", "ũ": "u", "Ũ": "U", "ư": "u", "Ư": "U", "ứ": "u", "Ứ": "U", "ừ": "u", "Ừ": "U", "ự": "u", "Ự": "U", "ữ": "u", "Ữ": "U", "ử": "u", "Ử": "ư", "ỷ": "y", "Ỷ": "y", "ỳ": "y", "Ỳ": "Y", "ỵ": "y", "Ỵ": "Y", "ỹ": "y", "Ỹ": "Y", "ạ": "a", "Ạ": "A", "ấ": "a", "Ấ": "A", "ầ": "a", "Ầ": "A", "ậ": "a", "Ậ": "A", "ẫ": "a", "Ẫ": "A", "ắ": "a", "Ắ": "A", "ằ": "a", "Ằ": "A", "ặ": "a", "Ặ": "A", "ẵ": "a", "Ẵ": "A", "“": '"', "”": '"', "‘": "'", "’": "'", "∂": "d", "ƒ": "f", "™": "(TM)", "©": "(C)", "œ": "oe", "Œ": "OE", "®": "(R)", "†": "+", "℠": "(SM)", "…": "...", "˚": "o", "º": "o", "ª": "a", "•": "*", "၊": ",", "။": ".", $: "USD", "€": "EUR", "₢": "BRN", "₣": "FRF", "£": "GBP", "₤": "ITL", "₦": "NGN", "₧": "ESP", "₩": "KRW", "₪": "ILS", "₫": "VND", "₭": "LAK", "₮": "MNT", "₯": "GRD", "₱": "ARS", "₲": "PYG", "₳": "ARA", "₴": "UAH", "₵": "GHS", "¢": "cent", "¥": "CNY", "元": "CNY", "円": "YEN", "﷼": "IRR", "₠": "EWE", "฿": "THB", "₨": "INR", "₹": "INR", "₰": "PF" }, U = ["်"], C = { "ာ": "a", "ါ": "a", "ေ": "e", "ဲ": "e", "ိ": "i", "ီ": "i", "ို": "o", "ု": "u", "ူ": "u", "ေါင်": "aung", "ော": "aw", "ော်": "aw", "ေါ": "aw", "ေါ်": "aw", "်": "်", "က်": "et", "ိုက်": "aik", "ောက်": "auk", "င်": "in", "ိုင်": "aing", "ောင်": "aung", "စ်": "it", "ည်": "i", "တ်": "at", "ိတ်": "eik", "ုတ်": "ok", "ွတ်": "ut", "ေတ်": "it", "ဒ်": "d", "ိုဒ်": "ok", "ုဒ်": "ait", "န်": "an", "ာန်": "an", "ိန်": "ein", "ုန်": "on", "ွန်": "un", "ပ်": "at", "ိပ်": "eik", "ုပ်": "ok", "ွပ်": "ut", "န်ုပ်": "nub", "မ်": "an", "ိမ်": "ein", "ုမ်": "on", "ွမ်": "un", "ယ်": "e", "ိုလ်": "ol", "ဉ်": "in", "ံ": "an", "ိံ": "ein", "ုံ": "on" }, I = { en: {}, az: { "ç": "c", "ə": "e", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "C", "Ə": "E", "Ğ": "G", "İ": "I", "Ö": "O", "Ş": "S", "Ü": "U" }, cs: { "č": "c", "ď": "d", "ě": "e", "ň": "n", "ř": "r", "š": "s", "ť": "t", "ů": "u", "ž": "z", "Č": "C", "Ď": "D", "Ě": "E", "Ň": "N", "Ř": "R", "Š": "S", "Ť": "T", "Ů": "U", "Ž": "Z" }, fi: { "ä": "a", "Ä": "A", "ö": "o", "Ö": "O" }, hu: { "ä": "a", "Ä": "A", "ö": "o", "Ö": "O", "ü": "u", "Ü": "U", "ű": "u", "Ű": "U" }, lt: { "ą": "a", "č": "c", "ę": "e", "ė": "e", "į": "i", "š": "s", "ų": "u", "ū": "u", "ž": "z", "Ą": "A", "Č": "C", "Ę": "E", "Ė": "E", "Į": "I", "Š": "S", "Ų": "U", "Ū": "U" }, lv: { "ā": "a", "č": "c", "ē": "e", "ģ": "g", "ī": "i", "ķ": "k", "ļ": "l", "ņ": "n", "š": "s", "ū": "u", "ž": "z", "Ā": "A", "Č": "C", "Ē": "E", "Ģ": "G", "Ī": "i", "Ķ": "k", "Ļ": "L", "Ņ": "N", "Š": "S", "Ū": "u", "Ž": "Z" }, pl: { "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n", "ó": "o", "ś": "s", "ź": "z", "ż": "z", "Ą": "A", "Ć": "C", "Ę": "e", "Ł": "L", "Ń": "N", "Ó": "O", "Ś": "S", "Ź": "Z", "Ż": "Z" }, sk: { "ä": "a", "Ä": "A" }, sr: { "љ": "lj", "њ": "nj", "Љ": "Lj", "Њ": "Nj", "đ": "dj", "Đ": "Dj" }, tr: { "Ü": "U", "Ö": "O", "ü": "u", "ö": "o" } }, N = { ar: { "∆": "delta", "∞": "la-nihaya", "♥": "hob", "&": "wa", "|": "aw", "<": "aqal-men", ">": "akbar-men", "∑": "majmou", "¤": "omla" }, az: {}, ca: { "∆": "delta", "∞": "infinit", "♥": "amor", "&": "i", "|": "o", "<": "menys que", ">": "mes que", "∑": "suma dels", "¤": "moneda" }, cz: { "∆": "delta", "∞": "nekonecno", "♥": "laska", "&": "a", "|": "nebo", "<": "mene jako", ">": "vice jako", "∑": "soucet", "¤": "mena" }, de: { "∆": "delta", "∞": "unendlich", "♥": "Liebe", "&": "und", "|": "oder", "<": "kleiner als", ">": "groesser als", "∑": "Summe von", "¤": "Waehrung" }, en: { "∆": "delta", "∞": "infinity", "♥": "love", "&": "and", "|": "or", "<": "less than", ">": "greater than", "∑": "sum", "¤": "currency" }, es: { "∆": "delta", "∞": "infinito", "♥": "amor", "&": "y", "|": "u", "<": "menos que", ">": "mas que", "∑": "suma de los", "¤": "moneda" }, fr: { "∆": "delta", "∞": "infiniment", "♥": "Amour", "&": "et", "|": "ou", "<": "moins que", ">": "superieure a", "∑": "somme des", "¤": "monnaie" }, gr: {}, hu: { "∆": "delta", "∞": "vegtelen", "♥": "szerelem", "&": "es", "|": "vagy", "<": "kisebb mint", ">": "nagyobb mint", "∑": "szumma", "¤": "penznem" }, it: { "∆": "delta", "∞": "infinito", "♥": "amore", "&": "e", "|": "o", "<": "minore di", ">": "maggiore di", "∑": "somma", "¤": "moneta" }, lt: {}, lv: { "∆": "delta", "∞": "bezgaliba", "♥": "milestiba", "&": "un", "|": "vai", "<": "mazak neka", ">": "lielaks neka", "∑": "summa", "¤": "valuta" }, my: { "∆": "kwahkhyaet", "∞": "asaonasme", "♥": "akhyait", "&": "nhin", "|": "tho", "<": "ngethaw", ">": "kyithaw", "∑": "paungld", "¤": "ngwekye" }, mk: {}, nl: { "∆": "delta", "∞": "oneindig", "♥": "liefde", "&": "en", "|": "of", "<": "kleiner dan", ">": "groter dan", "∑": "som", "¤": "valuta" }, pl: { "∆": "delta", "∞": "nieskonczonosc", "♥": "milosc", "&": "i", "|": "lub", "<": "mniejsze niz", ">": "wieksze niz", "∑": "suma", "¤": "waluta" }, pt: { "∆": "delta", "∞": "infinito", "♥": "amor", "&": "e", "|": "ou", "<": "menor que", ">": "maior que", "∑": "soma", "¤": "moeda" }, ro: { "∆": "delta", "∞": "infinit", "♥": "dragoste", "&": "si", "|": "sau", "<": "mai mic ca", ">": "mai mare ca", "∑": "suma", "¤": "valuta" }, ru: { "∆": "delta", "∞": "beskonechno", "♥": "lubov", "&": "i", "|": "ili", "<": "menshe", ">": "bolshe", "∑": "summa", "¤": "valjuta" }, sk: { "∆": "delta", "∞": "nekonecno", "♥": "laska", "&": "a", "|": "alebo", "<": "menej ako", ">": "viac ako", "∑": "sucet", "¤": "mena" }, sr: {}, tr: { "∆": "delta", "∞": "sonsuzluk", "♥": "ask", "&": "ve", "|": "veya", "<": "kucuktur", ">": "buyuktur", "∑": "toplam", "¤": "para birimi" }, uk: { "∆": "delta", "∞": "bezkinechnist", "♥": "lubov", "&": "i", "|": "abo", "<": "menshe", ">": "bilshe", "∑": "suma", "¤": "valjuta" }, vn: { "∆": "delta", "∞": "vo cuc", "♥": "yeu", "&": "va", "|": "hoac", "<": "nho hon", ">": "lon hon", "∑": "tong", "¤": "tien te" } };
          if ("string" != typeof e2) return "";
          if ("string" == typeof a2 && (p = a2), m = N.en, c = I.en, "object" == typeof a2) {
            n2 = a2.maintainCase || false, w = a2.custom && "object" == typeof a2.custom ? a2.custom : w, u = +a2.truncate > 1 && a2.truncate || false, l = a2.uric || false, s = a2.uricNoSlash || false, r = a2.mark || false, O = a2.symbols === false || a2.lang === false ? false : true, p = a2.separator || p, l && (A += b.join("")), s && (A += E.join("")), r && (A += z.join("")), m = a2.lang && N[a2.lang] && O ? N[a2.lang] : O ? N.en : {}, c = a2.lang && I[a2.lang] ? I[a2.lang] : a2.lang === false || a2.lang === true ? {} : I.en, a2.titleCase && "number" == typeof a2.titleCase.length && Array.prototype.toString.call(a2.titleCase) ? (a2.titleCase.forEach(function(e3) {
              w[e3 + ""] = e3 + "";
            }), t2 = true) : t2 = !!a2.titleCase, a2.custom && "number" == typeof a2.custom.length && Array.prototype.toString.call(a2.custom) && a2.custom.forEach(function(e3) {
              w[e3 + ""] = e3 + "";
            }), Object.keys(w).forEach(function(a3) {
              var n3;
              n3 = a3.length > 1 ? new RegExp("\\b" + o(a3) + "\\b", "gi") : new RegExp(o(a3), "gi"), e2 = e2.replace(n3, w[a3]);
            });
            for (h in w) A += h;
          }
          for (A += p, t2 && (e2 = e2.replace(/(\w)(\S*)/g, function(e3, a3, n3) {
            var t3 = a3.toUpperCase() + (null !== n3 ? n3 : "");
            return Object.keys(w).indexOf(t3.toLowerCase()) < 0 ? t3 : t3.toLowerCase();
          })), A = o(A), e2 = e2.replace(/(^\s+|\s+$)/g, ""), f = false, y = false, d = 0, k = e2.length; k > d; d++) h = e2[d], i(h, w) ? f = false : c[h] ? (h = f && c[h].match(/[A-Za-z0-9]/) ? " " + c[h] : c[h], f = false) : h in v ? (k > d + 1 && U.indexOf(e2[d + 1]) >= 0 ? (j += h, h = "") : y === true ? (h = C[j] + v[h], j = "") : h = f && v[h].match(/[A-Za-z0-9]/) ? " " + v[h] : v[h], f = false, y = false) : h in C ? (j += h, h = "", d === k - 1 && (h = C[j]), y = true) : !m[h] || l && -1 !== b.join("").indexOf(h) || s && -1 !== E.join("").indexOf(h) ? (y === true ? (h = C[j] + h, j = "", y = false) : f && (/[A-Za-z0-9]/.test(h) || S.substr(-1).match(/A-Za-z0-9]/)) && (h = " " + h), f = false) : (h = f || S.substr(-1).match(/[A-Za-z0-9]/) ? p + m[h] : m[h], h += void 0 !== e2[d + 1] && e2[d + 1].match(/[A-Za-z0-9]/) ? p : "", f = true), S += h.replace(new RegExp("[^\\w\\s" + A + "_-]", "g"), p);
          return S = S.replace(/\s+/g, p).replace(new RegExp("\\" + p + "+", "g"), p).replace(new RegExp("(^\\" + p + "+|\\" + p + "+$)", "g"), ""), u && S.length > u && (g = S.charAt(u) === p, S = S.slice(0, u), g || (S = S.slice(0, S.lastIndexOf(p)))), n2 || t2 || (S = S.toLowerCase()), S;
        }, t = function(e2) {
          return function(a2) {
            return n(a2, e2);
          };
        }, o = function(e2) {
          return e2.replace(/[-\\^$*+?.()|[\]{}\/]/g, "\\$&");
        }, i = function(e2, a2) {
          for (var n2 in a2) if (a2[n2] === e2) return true;
        };
        if ("undefined" != typeof module && module.exports) module.exports = n, module.exports.createSlug = t;
        else if ("undefined" != typeof define && define.amd) define([], function() {
          return n;
        });
        else try {
          if (e.getSlug || e.createSlug) throw "speakingurl: globals exists /(getSlug|createSlug)/";
          e.getSlug = n, e.createSlug = t;
        } catch (u) {
        }
      })(exports);
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/af.js
  var require_af = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/af.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : afrikaans (af)
      //! author : Werner Mollentze : https://github.com/wernerm
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var af = moment.defineLocale("af", {
          months: "Januarie_Februarie_Maart_April_Mei_Junie_Julie_Augustus_September_Oktober_November_Desember".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Aug_Sep_Okt_Nov_Des".split("_"),
          weekdays: "Sondag_Maandag_Dinsdag_Woensdag_Donderdag_Vrydag_Saterdag".split("_"),
          weekdaysShort: "Son_Maa_Din_Woe_Don_Vry_Sat".split("_"),
          weekdaysMin: "So_Ma_Di_Wo_Do_Vr_Sa".split("_"),
          meridiemParse: /vm|nm/i,
          isPM: function(input) {
            return /^nm$/i.test(input);
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 12) {
              return isLower ? "vm" : "VM";
            } else {
              return isLower ? "nm" : "NM";
            }
          },
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Vandag om] LT",
            nextDay: "[Môre om] LT",
            nextWeek: "dddd [om] LT",
            lastDay: "[Gister om] LT",
            lastWeek: "[Laas] dddd [om] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "oor %s",
            past: "%s gelede",
            s: "'n paar sekondes",
            m: "'n minuut",
            mm: "%d minute",
            h: "'n uur",
            hh: "%d ure",
            d: "'n dag",
            dd: "%d dae",
            M: "'n maand",
            MM: "%d maande",
            y: "'n jaar",
            yy: "%d jaar"
          },
          ordinalParse: /\d{1,2}(ste|de)/,
          ordinal: function(number) {
            return number + (number === 1 || number === 8 || number >= 20 ? "ste" : "de");
          },
          week: {
            dow: 1,
            // Maandag is die eerste dag van die week.
            doy: 4
            // Die week wat die 4de Januarie bevat is die eerste week van die jaar.
          }
        });
        return af;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ar-ma.js
  var require_ar_ma = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ar-ma.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Moroccan Arabic (ar-ma)
      //! author : ElFadili Yassine : https://github.com/ElFadiliY
      //! author : Abdel Said : https://github.com/abdelsaid
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ar_ma = moment.defineLocale("ar-ma", {
          months: "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split("_"),
          monthsShort: "يناير_فبراير_مارس_أبريل_ماي_يونيو_يوليوز_غشت_شتنبر_أكتوبر_نونبر_دجنبر".split("_"),
          weekdays: "الأحد_الإتنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
          weekdaysShort: "احد_اتنين_ثلاثاء_اربعاء_خميس_جمعة_سبت".split("_"),
          weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[اليوم على الساعة] LT",
            nextDay: "[غدا على الساعة] LT",
            nextWeek: "dddd [على الساعة] LT",
            lastDay: "[أمس على الساعة] LT",
            lastWeek: "dddd [على الساعة] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "في %s",
            past: "منذ %s",
            s: "ثوان",
            m: "دقيقة",
            mm: "%d دقائق",
            h: "ساعة",
            hh: "%d ساعات",
            d: "يوم",
            dd: "%d أيام",
            M: "شهر",
            MM: "%d أشهر",
            y: "سنة",
            yy: "%d سنوات"
          },
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ar_ma;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ar-sa.js
  var require_ar_sa = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ar-sa.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Arabic Saudi Arabia (ar-sa)
      //! author : Suhail Alkowaileet : https://github.com/xsoh
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "١",
          "2": "٢",
          "3": "٣",
          "4": "٤",
          "5": "٥",
          "6": "٦",
          "7": "٧",
          "8": "٨",
          "9": "٩",
          "0": "٠"
        }, numberMap = {
          "١": "1",
          "٢": "2",
          "٣": "3",
          "٤": "4",
          "٥": "5",
          "٦": "6",
          "٧": "7",
          "٨": "8",
          "٩": "9",
          "٠": "0"
        };
        var ar_sa = moment.defineLocale("ar-sa", {
          months: "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split("_"),
          monthsShort: "يناير_فبراير_مارس_أبريل_مايو_يونيو_يوليو_أغسطس_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split("_"),
          weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
          weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
          weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          meridiemParse: /ص|م/,
          isPM: function(input) {
            return "م" === input;
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 12) {
              return "ص";
            } else {
              return "م";
            }
          },
          calendar: {
            sameDay: "[اليوم على الساعة] LT",
            nextDay: "[غدا على الساعة] LT",
            nextWeek: "dddd [على الساعة] LT",
            lastDay: "[أمس على الساعة] LT",
            lastWeek: "dddd [على الساعة] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "في %s",
            past: "منذ %s",
            s: "ثوان",
            m: "دقيقة",
            mm: "%d دقائق",
            h: "ساعة",
            hh: "%d ساعات",
            d: "يوم",
            dd: "%d أيام",
            M: "شهر",
            MM: "%d أشهر",
            y: "سنة",
            yy: "%d سنوات"
          },
          preparse: function(string) {
            return string.replace(/[١٢٣٤٥٦٧٨٩٠]/g, function(match) {
              return numberMap[match];
            }).replace(/،/g, ",");
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            }).replace(/,/g, "،");
          },
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ar_sa;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ar-tn.js
  var require_ar_tn = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ar-tn.js"(exports, module) {
      //! moment.js locale configuration
      //! locale  : Tunisian Arabic (ar-tn)
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ar_tn = moment.defineLocale("ar-tn", {
          months: "جانفي_فيفري_مارس_أفريل_ماي_جوان_جويلية_أوت_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split("_"),
          monthsShort: "جانفي_فيفري_مارس_أفريل_ماي_جوان_جويلية_أوت_سبتمبر_أكتوبر_نوفمبر_ديسمبر".split("_"),
          weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
          weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
          weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[اليوم على الساعة] LT",
            nextDay: "[غدا على الساعة] LT",
            nextWeek: "dddd [على الساعة] LT",
            lastDay: "[أمس على الساعة] LT",
            lastWeek: "dddd [على الساعة] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "في %s",
            past: "منذ %s",
            s: "ثوان",
            m: "دقيقة",
            mm: "%d دقائق",
            h: "ساعة",
            hh: "%d ساعات",
            d: "يوم",
            dd: "%d أيام",
            M: "شهر",
            MM: "%d أشهر",
            y: "سنة",
            yy: "%d سنوات"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return ar_tn;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ar.js
  var require_ar = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ar.js"(exports, module) {
      //! moment.js locale configuration
      //! Locale: Arabic (ar)
      //! Author: Abdel Said: https://github.com/abdelsaid
      //! Changes in months, weekdays: Ahmed Elkhatib
      //! Native plural forms: forabi https://github.com/forabi
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "١",
          "2": "٢",
          "3": "٣",
          "4": "٤",
          "5": "٥",
          "6": "٦",
          "7": "٧",
          "8": "٨",
          "9": "٩",
          "0": "٠"
        }, numberMap = {
          "١": "1",
          "٢": "2",
          "٣": "3",
          "٤": "4",
          "٥": "5",
          "٦": "6",
          "٧": "7",
          "٨": "8",
          "٩": "9",
          "٠": "0"
        }, pluralForm = function(n) {
          return n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n % 100 >= 3 && n % 100 <= 10 ? 3 : n % 100 >= 11 ? 4 : 5;
        }, plurals = {
          s: ["أقل من ثانية", "ثانية واحدة", ["ثانيتان", "ثانيتين"], "%d ثوان", "%d ثانية", "%d ثانية"],
          m: ["أقل من دقيقة", "دقيقة واحدة", ["دقيقتان", "دقيقتين"], "%d دقائق", "%d دقيقة", "%d دقيقة"],
          h: ["أقل من ساعة", "ساعة واحدة", ["ساعتان", "ساعتين"], "%d ساعات", "%d ساعة", "%d ساعة"],
          d: ["أقل من يوم", "يوم واحد", ["يومان", "يومين"], "%d أيام", "%d يومًا", "%d يوم"],
          M: ["أقل من شهر", "شهر واحد", ["شهران", "شهرين"], "%d أشهر", "%d شهرا", "%d شهر"],
          y: ["أقل من عام", "عام واحد", ["عامان", "عامين"], "%d أعوام", "%d عامًا", "%d عام"]
        }, pluralize = function(u) {
          return function(number, withoutSuffix, string, isFuture) {
            var f = pluralForm(number), str = plurals[u][pluralForm(number)];
            if (f === 2) {
              str = str[withoutSuffix ? 0 : 1];
            }
            return str.replace(/%d/i, number);
          };
        }, months = [
          "كانون الثاني يناير",
          "شباط فبراير",
          "آذار مارس",
          "نيسان أبريل",
          "أيار مايو",
          "حزيران يونيو",
          "تموز يوليو",
          "آب أغسطس",
          "أيلول سبتمبر",
          "تشرين الأول أكتوبر",
          "تشرين الثاني نوفمبر",
          "كانون الأول ديسمبر"
        ];
        var ar = moment.defineLocale("ar", {
          months,
          monthsShort: months,
          weekdays: "الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"),
          weekdaysShort: "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"),
          weekdaysMin: "ح_ن_ث_ر_خ_ج_س".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "D/‏M/‏YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          meridiemParse: /ص|م/,
          isPM: function(input) {
            return "م" === input;
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 12) {
              return "ص";
            } else {
              return "م";
            }
          },
          calendar: {
            sameDay: "[اليوم عند الساعة] LT",
            nextDay: "[غدًا عند الساعة] LT",
            nextWeek: "dddd [عند الساعة] LT",
            lastDay: "[أمس عند الساعة] LT",
            lastWeek: "dddd [عند الساعة] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "بعد %s",
            past: "منذ %s",
            s: pluralize("s"),
            m: pluralize("m"),
            mm: pluralize("m"),
            h: pluralize("h"),
            hh: pluralize("h"),
            d: pluralize("d"),
            dd: pluralize("d"),
            M: pluralize("M"),
            MM: pluralize("M"),
            y: pluralize("y"),
            yy: pluralize("y")
          },
          preparse: function(string) {
            return string.replace(/\u200f/g, "").replace(/[١٢٣٤٥٦٧٨٩٠]/g, function(match) {
              return numberMap[match];
            }).replace(/،/g, ",");
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            }).replace(/,/g, "،");
          },
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ar;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/az.js
  var require_az = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/az.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : azerbaijani (az)
      //! author : topchiyev : https://github.com/topchiyev
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var suffixes = {
          1: "-inci",
          5: "-inci",
          8: "-inci",
          70: "-inci",
          80: "-inci",
          2: "-nci",
          7: "-nci",
          20: "-nci",
          50: "-nci",
          3: "-üncü",
          4: "-üncü",
          100: "-üncü",
          6: "-ncı",
          9: "-uncu",
          10: "-uncu",
          30: "-uncu",
          60: "-ıncı",
          90: "-ıncı"
        };
        var az = moment.defineLocale("az", {
          months: "yanvar_fevral_mart_aprel_may_iyun_iyul_avqust_sentyabr_oktyabr_noyabr_dekabr".split("_"),
          monthsShort: "yan_fev_mar_apr_may_iyn_iyl_avq_sen_okt_noy_dek".split("_"),
          weekdays: "Bazar_Bazar ertəsi_Çərşənbə axşamı_Çərşənbə_Cümə axşamı_Cümə_Şənbə".split("_"),
          weekdaysShort: "Baz_BzE_ÇAx_Çər_CAx_Cüm_Şən".split("_"),
          weekdaysMin: "Bz_BE_ÇA_Çə_CA_Cü_Şə".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[bugün saat] LT",
            nextDay: "[sabah saat] LT",
            nextWeek: "[gələn həftə] dddd [saat] LT",
            lastDay: "[dünən] LT",
            lastWeek: "[keçən həftə] dddd [saat] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s sonra",
            past: "%s əvvəl",
            s: "birneçə saniyyə",
            m: "bir dəqiqə",
            mm: "%d dəqiqə",
            h: "bir saat",
            hh: "%d saat",
            d: "bir gün",
            dd: "%d gün",
            M: "bir ay",
            MM: "%d ay",
            y: "bir il",
            yy: "%d il"
          },
          meridiemParse: /gecə|səhər|gündüz|axşam/,
          isPM: function(input) {
            return /^(gündüz|axşam)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "gecə";
            } else if (hour < 12) {
              return "səhər";
            } else if (hour < 17) {
              return "gündüz";
            } else {
              return "axşam";
            }
          },
          ordinalParse: /\d{1,2}-(ıncı|inci|nci|üncü|ncı|uncu)/,
          ordinal: function(number) {
            if (number === 0) {
              return number + "-ıncı";
            }
            var a = number % 10, b = number % 100 - a, c = number >= 100 ? 100 : null;
            return number + (suffixes[a] || suffixes[b] || suffixes[c]);
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return az;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/be.js
  var require_be = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/be.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : belarusian (be)
      //! author : Dmitry Demidov : https://github.com/demidov91
      //! author: Praleska: http://praleska.pro/
      //! Author : Menelion Elensúle : https://github.com/Oire
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function plural(word, num) {
          var forms = word.split("_");
          return num % 10 === 1 && num % 100 !== 11 ? forms[0] : num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20) ? forms[1] : forms[2];
        }
        function relativeTimeWithPlural(number, withoutSuffix, key) {
          var format = {
            "mm": withoutSuffix ? "хвіліна_хвіліны_хвілін" : "хвіліну_хвіліны_хвілін",
            "hh": withoutSuffix ? "гадзіна_гадзіны_гадзін" : "гадзіну_гадзіны_гадзін",
            "dd": "дзень_дні_дзён",
            "MM": "месяц_месяцы_месяцаў",
            "yy": "год_гады_гадоў"
          };
          if (key === "m") {
            return withoutSuffix ? "хвіліна" : "хвіліну";
          } else if (key === "h") {
            return withoutSuffix ? "гадзіна" : "гадзіну";
          } else {
            return number + " " + plural(format[key], +number);
          }
        }
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "студзень_люты_сакавік_красавік_травень_чэрвень_ліпень_жнівень_верасень_кастрычнік_лістапад_снежань".split("_"),
            "accusative": "студзеня_лютага_сакавіка_красавіка_траўня_чэрвеня_ліпеня_жніўня_верасня_кастрычніка_лістапада_снежня".split("_")
          }, nounCase = /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function weekdaysCaseReplace(m, format) {
          var weekdays = {
            "nominative": "нядзеля_панядзелак_аўторак_серада_чацвер_пятніца_субота".split("_"),
            "accusative": "нядзелю_панядзелак_аўторак_сераду_чацвер_пятніцу_суботу".split("_")
          }, nounCase = /\[ ?[Вв] ?(?:мінулую|наступную)? ?\] ?dddd/.test(format) ? "accusative" : "nominative";
          return weekdays[nounCase][m.day()];
        }
        var be = moment.defineLocale("be", {
          months: monthsCaseReplace,
          monthsShort: "студ_лют_сак_крас_трав_чэрв_ліп_жнів_вер_каст_ліст_снеж".split("_"),
          weekdays: weekdaysCaseReplace,
          weekdaysShort: "нд_пн_ат_ср_чц_пт_сб".split("_"),
          weekdaysMin: "нд_пн_ат_ср_чц_пт_сб".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY г.",
            LLL: "D MMMM YYYY г., HH:mm",
            LLLL: "dddd, D MMMM YYYY г., HH:mm"
          },
          calendar: {
            sameDay: "[Сёння ў] LT",
            nextDay: "[Заўтра ў] LT",
            lastDay: "[Учора ў] LT",
            nextWeek: function() {
              return "[У] dddd [ў] LT";
            },
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                case 5:
                case 6:
                  return "[У мінулую] dddd [ў] LT";
                case 1:
                case 2:
                case 4:
                  return "[У мінулы] dddd [ў] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "праз %s",
            past: "%s таму",
            s: "некалькі секунд",
            m: relativeTimeWithPlural,
            mm: relativeTimeWithPlural,
            h: relativeTimeWithPlural,
            hh: relativeTimeWithPlural,
            d: "дзень",
            dd: relativeTimeWithPlural,
            M: "месяц",
            MM: relativeTimeWithPlural,
            y: "год",
            yy: relativeTimeWithPlural
          },
          meridiemParse: /ночы|раніцы|дня|вечара/,
          isPM: function(input) {
            return /^(дня|вечара)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "ночы";
            } else if (hour < 12) {
              return "раніцы";
            } else if (hour < 17) {
              return "дня";
            } else {
              return "вечара";
            }
          },
          ordinalParse: /\d{1,2}-(і|ы|га)/,
          ordinal: function(number, period) {
            switch (period) {
              case "M":
              case "d":
              case "DDD":
              case "w":
              case "W":
                return (number % 10 === 2 || number % 10 === 3) && (number % 100 !== 12 && number % 100 !== 13) ? number + "-і" : number + "-ы";
              case "D":
                return number + "-га";
              default:
                return number;
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return be;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/bg.js
  var require_bg = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/bg.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : bulgarian (bg)
      //! author : Krasen Borisov : https://github.com/kraz
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var bg = moment.defineLocale("bg", {
          months: "януари_февруари_март_април_май_юни_юли_август_септември_октомври_ноември_декември".split("_"),
          monthsShort: "янр_фев_мар_апр_май_юни_юли_авг_сеп_окт_ное_дек".split("_"),
          weekdays: "неделя_понеделник_вторник_сряда_четвъртък_петък_събота".split("_"),
          weekdaysShort: "нед_пон_вто_сря_чет_пет_съб".split("_"),
          weekdaysMin: "нд_пн_вт_ср_чт_пт_сб".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "D.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY H:mm",
            LLLL: "dddd, D MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[Днес в] LT",
            nextDay: "[Утре в] LT",
            nextWeek: "dddd [в] LT",
            lastDay: "[Вчера в] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                case 6:
                  return "[В изминалата] dddd [в] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[В изминалия] dddd [в] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "след %s",
            past: "преди %s",
            s: "няколко секунди",
            m: "минута",
            mm: "%d минути",
            h: "час",
            hh: "%d часа",
            d: "ден",
            dd: "%d дни",
            M: "месец",
            MM: "%d месеца",
            y: "година",
            yy: "%d години"
          },
          ordinalParse: /\d{1,2}-(ев|ен|ти|ви|ри|ми)/,
          ordinal: function(number) {
            var lastDigit = number % 10, last2Digits = number % 100;
            if (number === 0) {
              return number + "-ев";
            } else if (last2Digits === 0) {
              return number + "-ен";
            } else if (last2Digits > 10 && last2Digits < 20) {
              return number + "-ти";
            } else if (lastDigit === 1) {
              return number + "-ви";
            } else if (lastDigit === 2) {
              return number + "-ри";
            } else if (lastDigit === 7 || lastDigit === 8) {
              return number + "-ми";
            } else {
              return number + "-ти";
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return bg;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/bn.js
  var require_bn = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/bn.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Bengali (bn)
      //! author : Kaushik Gandhi : https://github.com/kaushikgandhi
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "১",
          "2": "২",
          "3": "৩",
          "4": "৪",
          "5": "৫",
          "6": "৬",
          "7": "৭",
          "8": "৮",
          "9": "৯",
          "0": "০"
        }, numberMap = {
          "১": "1",
          "২": "2",
          "৩": "3",
          "৪": "4",
          "৫": "5",
          "৬": "6",
          "৭": "7",
          "৮": "8",
          "৯": "9",
          "০": "0"
        };
        var bn = moment.defineLocale("bn", {
          months: "জানুয়ারী_ফেবুয়ারী_মার্চ_এপ্রিল_মে_জুন_জুলাই_অগাস্ট_সেপ্টেম্বর_অক্টোবর_নভেম্বর_ডিসেম্বর".split("_"),
          monthsShort: "জানু_ফেব_মার্চ_এপর_মে_জুন_জুল_অগ_সেপ্ট_অক্টো_নভ_ডিসেম্".split("_"),
          weekdays: "রবিবার_সোমবার_মঙ্গলবার_বুধবার_বৃহস্পত্তিবার_শুক্রুবার_শনিবার".split("_"),
          weekdaysShort: "রবি_সোম_মঙ্গল_বুধ_বৃহস্পত্তি_শুক্রু_শনি".split("_"),
          weekdaysMin: "রব_সম_মঙ্গ_বু_ব্রিহ_শু_শনি".split("_"),
          longDateFormat: {
            LT: "A h:mm সময়",
            LTS: "A h:mm:ss সময়",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, A h:mm সময়",
            LLLL: "dddd, D MMMM YYYY, A h:mm সময়"
          },
          calendar: {
            sameDay: "[আজ] LT",
            nextDay: "[আগামীকাল] LT",
            nextWeek: "dddd, LT",
            lastDay: "[গতকাল] LT",
            lastWeek: "[গত] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s পরে",
            past: "%s আগে",
            s: "কএক সেকেন্ড",
            m: "এক মিনিট",
            mm: "%d মিনিট",
            h: "এক ঘন্টা",
            hh: "%d ঘন্টা",
            d: "এক দিন",
            dd: "%d দিন",
            M: "এক মাস",
            MM: "%d মাস",
            y: "এক বছর",
            yy: "%d বছর"
          },
          preparse: function(string) {
            return string.replace(/[১২৩৪৫৬৭৮৯০]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          meridiemParse: /রাত|সকাল|দুপুর|বিকেল|রাত/,
          isPM: function(input) {
            return /^(দুপুর|বিকেল|রাত)$/.test(input);
          },
          //Bengali is a vast language its spoken
          //in different forms in various parts of the world.
          //I have just generalized with most common one used
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "রাত";
            } else if (hour < 10) {
              return "সকাল";
            } else if (hour < 17) {
              return "দুপুর";
            } else if (hour < 20) {
              return "বিকেল";
            } else {
              return "রাত";
            }
          },
          week: {
            dow: 0,
            // Sunday is the first day of the week.
            doy: 6
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return bn;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/bo.js
  var require_bo = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/bo.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : tibetan (bo)
      //! author : Thupten N. Chakrishar : https://github.com/vajradog
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "༡",
          "2": "༢",
          "3": "༣",
          "4": "༤",
          "5": "༥",
          "6": "༦",
          "7": "༧",
          "8": "༨",
          "9": "༩",
          "0": "༠"
        }, numberMap = {
          "༡": "1",
          "༢": "2",
          "༣": "3",
          "༤": "4",
          "༥": "5",
          "༦": "6",
          "༧": "7",
          "༨": "8",
          "༩": "9",
          "༠": "0"
        };
        var bo = moment.defineLocale("bo", {
          months: "ཟླ་བ་དང་པོ_ཟླ་བ་གཉིས་པ_ཟླ་བ་གསུམ་པ_ཟླ་བ་བཞི་པ_ཟླ་བ་ལྔ་པ_ཟླ་བ་དྲུག་པ_ཟླ་བ་བདུན་པ_ཟླ་བ་བརྒྱད་པ_ཟླ་བ་དགུ་པ_ཟླ་བ་བཅུ་པ_ཟླ་བ་བཅུ་གཅིག་པ_ཟླ་བ་བཅུ་གཉིས་པ".split("_"),
          monthsShort: "ཟླ་བ་དང་པོ_ཟླ་བ་གཉིས་པ_ཟླ་བ་གསུམ་པ_ཟླ་བ་བཞི་པ_ཟླ་བ་ལྔ་པ_ཟླ་བ་དྲུག་པ_ཟླ་བ་བདུན་པ_ཟླ་བ་བརྒྱད་པ_ཟླ་བ་དགུ་པ_ཟླ་བ་བཅུ་པ_ཟླ་བ་བཅུ་གཅིག་པ_ཟླ་བ་བཅུ་གཉིས་པ".split("_"),
          weekdays: "གཟའ་ཉི་མ་_གཟའ་ཟླ་བ་_གཟའ་མིག་དམར་_གཟའ་ལྷག་པ་_གཟའ་ཕུར་བུ_གཟའ་པ་སངས་_གཟའ་སྤེན་པ་".split("_"),
          weekdaysShort: "ཉི་མ་_ཟླ་བ་_མིག་དམར་_ལྷག་པ་_ཕུར་བུ_པ་སངས་_སྤེན་པ་".split("_"),
          weekdaysMin: "ཉི་མ་_ཟླ་བ་_མིག་དམར་_ལྷག་པ་_ཕུར་བུ_པ་སངས་_སྤེན་པ་".split("_"),
          longDateFormat: {
            LT: "A h:mm",
            LTS: "A h:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, A h:mm",
            LLLL: "dddd, D MMMM YYYY, A h:mm"
          },
          calendar: {
            sameDay: "[དི་རིང] LT",
            nextDay: "[སང་ཉིན] LT",
            nextWeek: "[བདུན་ཕྲག་རྗེས་མ], LT",
            lastDay: "[ཁ་སང] LT",
            lastWeek: "[བདུན་ཕྲག་མཐའ་མ] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s ལ་",
            past: "%s སྔན་ལ",
            s: "ལམ་སང",
            m: "སྐར་མ་གཅིག",
            mm: "%d སྐར་མ",
            h: "ཆུ་ཚོད་གཅིག",
            hh: "%d ཆུ་ཚོད",
            d: "ཉིན་གཅིག",
            dd: "%d ཉིན་",
            M: "ཟླ་བ་གཅིག",
            MM: "%d ཟླ་བ",
            y: "ལོ་གཅིག",
            yy: "%d ལོ"
          },
          preparse: function(string) {
            return string.replace(/[༡༢༣༤༥༦༧༨༩༠]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          meridiemParse: /མཚན་མོ|ཞོགས་ཀས|ཉིན་གུང|དགོང་དག|མཚན་མོ/,
          isPM: function(input) {
            return /^(ཉིན་གུང|དགོང་དག|མཚན་མོ)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "མཚན་མོ";
            } else if (hour < 10) {
              return "ཞོགས་ཀས";
            } else if (hour < 17) {
              return "ཉིན་གུང";
            } else if (hour < 20) {
              return "དགོང་དག";
            } else {
              return "མཚན་མོ";
            }
          },
          week: {
            dow: 0,
            // Sunday is the first day of the week.
            doy: 6
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return bo;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/br.js
  var require_br = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/br.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : breton (br)
      //! author : Jean-Baptiste Le Duigou : https://github.com/jbleduigou
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function relativeTimeWithMutation(number, withoutSuffix, key) {
          var format = {
            "mm": "munutenn",
            "MM": "miz",
            "dd": "devezh"
          };
          return number + " " + mutation(format[key], number);
        }
        function specialMutationForYears(number) {
          switch (lastNumber(number)) {
            case 1:
            case 3:
            case 4:
            case 5:
            case 9:
              return number + " bloaz";
            default:
              return number + " vloaz";
          }
        }
        function lastNumber(number) {
          if (number > 9) {
            return lastNumber(number % 10);
          }
          return number;
        }
        function mutation(text, number) {
          if (number === 2) {
            return softMutation(text);
          }
          return text;
        }
        function softMutation(text) {
          var mutationTable = {
            "m": "v",
            "b": "v",
            "d": "z"
          };
          if (mutationTable[text.charAt(0)] === void 0) {
            return text;
          }
          return mutationTable[text.charAt(0)] + text.substring(1);
        }
        var br = moment.defineLocale("br", {
          months: "Genver_C'hwevrer_Meurzh_Ebrel_Mae_Mezheven_Gouere_Eost_Gwengolo_Here_Du_Kerzu".split("_"),
          monthsShort: "Gen_C'hwe_Meu_Ebr_Mae_Eve_Gou_Eos_Gwe_Her_Du_Ker".split("_"),
          weekdays: "Sul_Lun_Meurzh_Merc'her_Yaou_Gwener_Sadorn".split("_"),
          weekdaysShort: "Sul_Lun_Meu_Mer_Yao_Gwe_Sad".split("_"),
          weekdaysMin: "Su_Lu_Me_Mer_Ya_Gw_Sa".split("_"),
          longDateFormat: {
            LT: "h[e]mm A",
            LTS: "h[e]mm:ss A",
            L: "DD/MM/YYYY",
            LL: "D [a viz] MMMM YYYY",
            LLL: "D [a viz] MMMM YYYY h[e]mm A",
            LLLL: "dddd, D [a viz] MMMM YYYY h[e]mm A"
          },
          calendar: {
            sameDay: "[Hiziv da] LT",
            nextDay: "[Warc'hoazh da] LT",
            nextWeek: "dddd [da] LT",
            lastDay: "[Dec'h da] LT",
            lastWeek: "dddd [paset da] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "a-benn %s",
            past: "%s 'zo",
            s: "un nebeud segondennoù",
            m: "ur vunutenn",
            mm: relativeTimeWithMutation,
            h: "un eur",
            hh: "%d eur",
            d: "un devezh",
            dd: relativeTimeWithMutation,
            M: "ur miz",
            MM: relativeTimeWithMutation,
            y: "ur bloaz",
            yy: specialMutationForYears
          },
          ordinalParse: /\d{1,2}(añ|vet)/,
          ordinal: function(number) {
            var output = number === 1 ? "añ" : "vet";
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return br;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/bs.js
  var require_bs = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/bs.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : bosnian (bs)
      //! author : Nedim Cholich : https://github.com/frontyard
      //! based on (hr) translation by Bojan Marković
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function translate(number, withoutSuffix, key) {
          var result = number + " ";
          switch (key) {
            case "m":
              return withoutSuffix ? "jedna minuta" : "jedne minute";
            case "mm":
              if (number === 1) {
                result += "minuta";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "minute";
              } else {
                result += "minuta";
              }
              return result;
            case "h":
              return withoutSuffix ? "jedan sat" : "jednog sata";
            case "hh":
              if (number === 1) {
                result += "sat";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "sata";
              } else {
                result += "sati";
              }
              return result;
            case "dd":
              if (number === 1) {
                result += "dan";
              } else {
                result += "dana";
              }
              return result;
            case "MM":
              if (number === 1) {
                result += "mjesec";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "mjeseca";
              } else {
                result += "mjeseci";
              }
              return result;
            case "yy":
              if (number === 1) {
                result += "godina";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "godine";
              } else {
                result += "godina";
              }
              return result;
          }
        }
        var bs = moment.defineLocale("bs", {
          months: "januar_februar_mart_april_maj_juni_juli_august_septembar_oktobar_novembar_decembar".split("_"),
          monthsShort: "jan._feb._mar._apr._maj._jun._jul._aug._sep._okt._nov._dec.".split("_"),
          weekdays: "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split("_"),
          weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
          weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[danas u] LT",
            nextDay: "[sutra u] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[u] [nedjelju] [u] LT";
                case 3:
                  return "[u] [srijedu] [u] LT";
                case 6:
                  return "[u] [subotu] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[u] dddd [u] LT";
              }
            },
            lastDay: "[jučer u] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                  return "[prošlu] dddd [u] LT";
                case 6:
                  return "[prošle] [subote] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[prošli] dddd [u] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "prije %s",
            s: "par sekundi",
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: "dan",
            dd: translate,
            M: "mjesec",
            MM: translate,
            y: "godinu",
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return bs;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ca.js
  var require_ca = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ca.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : catalan (ca)
      //! author : Juan G. Hurtado : https://github.com/juanghurtado
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ca = moment.defineLocale("ca", {
          months: "gener_febrer_març_abril_maig_juny_juliol_agost_setembre_octubre_novembre_desembre".split("_"),
          monthsShort: "gen._febr._mar._abr._mai._jun._jul._ag._set._oct._nov._des.".split("_"),
          weekdays: "diumenge_dilluns_dimarts_dimecres_dijous_divendres_dissabte".split("_"),
          weekdaysShort: "dg._dl._dt._dc._dj._dv._ds.".split("_"),
          weekdaysMin: "Dg_Dl_Dt_Dc_Dj_Dv_Ds".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "LT:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY H:mm",
            LLLL: "dddd D MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: function() {
              return "[avui a " + (this.hours() !== 1 ? "les" : "la") + "] LT";
            },
            nextDay: function() {
              return "[demà a " + (this.hours() !== 1 ? "les" : "la") + "] LT";
            },
            nextWeek: function() {
              return "dddd [a " + (this.hours() !== 1 ? "les" : "la") + "] LT";
            },
            lastDay: function() {
              return "[ahir a " + (this.hours() !== 1 ? "les" : "la") + "] LT";
            },
            lastWeek: function() {
              return "[el] dddd [passat a " + (this.hours() !== 1 ? "les" : "la") + "] LT";
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "en %s",
            past: "fa %s",
            s: "uns segons",
            m: "un minut",
            mm: "%d minuts",
            h: "una hora",
            hh: "%d hores",
            d: "un dia",
            dd: "%d dies",
            M: "un mes",
            MM: "%d mesos",
            y: "un any",
            yy: "%d anys"
          },
          ordinalParse: /\d{1,2}(r|n|t|è|a)/,
          ordinal: function(number, period) {
            var output = number === 1 ? "r" : number === 2 ? "n" : number === 3 ? "r" : number === 4 ? "t" : "è";
            if (period === "w" || period === "W") {
              output = "a";
            }
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return ca;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/cs.js
  var require_cs = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/cs.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : czech (cs)
      //! author : petrbela : https://github.com/petrbela
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var months = "leden_únor_březen_duben_květen_červen_červenec_srpen_září_říjen_listopad_prosinec".split("_"), monthsShort = "led_úno_bře_dub_kvě_čvn_čvc_srp_zář_říj_lis_pro".split("_");
        function plural(n) {
          return n > 1 && n < 5 && ~~(n / 10) !== 1;
        }
        function translate(number, withoutSuffix, key, isFuture) {
          var result = number + " ";
          switch (key) {
            case "s":
              return withoutSuffix || isFuture ? "pár sekund" : "pár sekundami";
            case "m":
              return withoutSuffix ? "minuta" : isFuture ? "minutu" : "minutou";
            case "mm":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "minuty" : "minut");
              } else {
                return result + "minutami";
              }
              break;
            case "h":
              return withoutSuffix ? "hodina" : isFuture ? "hodinu" : "hodinou";
            case "hh":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "hodiny" : "hodin");
              } else {
                return result + "hodinami";
              }
              break;
            case "d":
              return withoutSuffix || isFuture ? "den" : "dnem";
            case "dd":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "dny" : "dní");
              } else {
                return result + "dny";
              }
              break;
            case "M":
              return withoutSuffix || isFuture ? "měsíc" : "měsícem";
            case "MM":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "měsíce" : "měsíců");
              } else {
                return result + "měsíci";
              }
              break;
            case "y":
              return withoutSuffix || isFuture ? "rok" : "rokem";
            case "yy":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "roky" : "let");
              } else {
                return result + "lety";
              }
              break;
          }
        }
        var cs = moment.defineLocale("cs", {
          months,
          monthsShort,
          monthsParse: (function(months2, monthsShort2) {
            var i, _monthsParse = [];
            for (i = 0; i < 12; i++) {
              _monthsParse[i] = new RegExp("^" + months2[i] + "$|^" + monthsShort2[i] + "$", "i");
            }
            return _monthsParse;
          })(months, monthsShort),
          weekdays: "neděle_pondělí_úterý_středa_čtvrtek_pátek_sobota".split("_"),
          weekdaysShort: "ne_po_út_st_čt_pá_so".split("_"),
          weekdaysMin: "ne_po_út_st_čt_pá_so".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[dnes v] LT",
            nextDay: "[zítra v] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[v neděli v] LT";
                case 1:
                case 2:
                  return "[v] dddd [v] LT";
                case 3:
                  return "[ve středu v] LT";
                case 4:
                  return "[ve čtvrtek v] LT";
                case 5:
                  return "[v pátek v] LT";
                case 6:
                  return "[v sobotu v] LT";
              }
            },
            lastDay: "[včera v] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[minulou neděli v] LT";
                case 1:
                case 2:
                  return "[minulé] dddd [v] LT";
                case 3:
                  return "[minulou středu v] LT";
                case 4:
                case 5:
                  return "[minulý] dddd [v] LT";
                case 6:
                  return "[minulou sobotu v] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "před %s",
            s: translate,
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: translate,
            dd: translate,
            M: translate,
            MM: translate,
            y: translate,
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return cs;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/cv.js
  var require_cv = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/cv.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : chuvash (cv)
      //! author : Anatoly Mironov : https://github.com/mirontoli
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var cv = moment.defineLocale("cv", {
          months: "кӑрлач_нарӑс_пуш_ака_май_ҫӗртме_утӑ_ҫурла_авӑн_юпа_чӳк_раштав".split("_"),
          monthsShort: "кӑр_нар_пуш_ака_май_ҫӗр_утӑ_ҫур_авн_юпа_чӳк_раш".split("_"),
          weekdays: "вырсарникун_тунтикун_ытларикун_юнкун_кӗҫнерникун_эрнекун_шӑматкун".split("_"),
          weekdaysShort: "выр_тун_ытл_юн_кӗҫ_эрн_шӑм".split("_"),
          weekdaysMin: "вр_тн_ыт_юн_кҫ_эр_шм".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD-MM-YYYY",
            LL: "YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ]",
            LLL: "YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ], HH:mm",
            LLLL: "dddd, YYYY [ҫулхи] MMMM [уйӑхӗн] D[-мӗшӗ], HH:mm"
          },
          calendar: {
            sameDay: "[Паян] LT [сехетре]",
            nextDay: "[Ыран] LT [сехетре]",
            lastDay: "[Ӗнер] LT [сехетре]",
            nextWeek: "[Ҫитес] dddd LT [сехетре]",
            lastWeek: "[Иртнӗ] dddd LT [сехетре]",
            sameElse: "L"
          },
          relativeTime: {
            future: function(output) {
              var affix = /сехет$/i.exec(output) ? "рен" : /ҫул$/i.exec(output) ? "тан" : "ран";
              return output + affix;
            },
            past: "%s каялла",
            s: "пӗр-ик ҫеккунт",
            m: "пӗр минут",
            mm: "%d минут",
            h: "пӗр сехет",
            hh: "%d сехет",
            d: "пӗр кун",
            dd: "%d кун",
            M: "пӗр уйӑх",
            MM: "%d уйӑх",
            y: "пӗр ҫул",
            yy: "%d ҫул"
          },
          ordinalParse: /\d{1,2}-мӗш/,
          ordinal: "%d-мӗш",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return cv;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/cy.js
  var require_cy = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/cy.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Welsh (cy)
      //! author : Robert Allen
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var cy = moment.defineLocale("cy", {
          months: "Ionawr_Chwefror_Mawrth_Ebrill_Mai_Mehefin_Gorffennaf_Awst_Medi_Hydref_Tachwedd_Rhagfyr".split("_"),
          monthsShort: "Ion_Chwe_Maw_Ebr_Mai_Meh_Gor_Aws_Med_Hyd_Tach_Rhag".split("_"),
          weekdays: "Dydd Sul_Dydd Llun_Dydd Mawrth_Dydd Mercher_Dydd Iau_Dydd Gwener_Dydd Sadwrn".split("_"),
          weekdaysShort: "Sul_Llun_Maw_Mer_Iau_Gwe_Sad".split("_"),
          weekdaysMin: "Su_Ll_Ma_Me_Ia_Gw_Sa".split("_"),
          // time formats are the same as en-gb
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Heddiw am] LT",
            nextDay: "[Yfory am] LT",
            nextWeek: "dddd [am] LT",
            lastDay: "[Ddoe am] LT",
            lastWeek: "dddd [diwethaf am] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "mewn %s",
            past: "%s yn ôl",
            s: "ychydig eiliadau",
            m: "munud",
            mm: "%d munud",
            h: "awr",
            hh: "%d awr",
            d: "diwrnod",
            dd: "%d diwrnod",
            M: "mis",
            MM: "%d mis",
            y: "blwyddyn",
            yy: "%d flynedd"
          },
          ordinalParse: /\d{1,2}(fed|ain|af|il|ydd|ed|eg)/,
          // traditional ordinal numbers above 31 are not commonly used in colloquial Welsh
          ordinal: function(number) {
            var b = number, output = "", lookup = [
              "",
              "af",
              "il",
              "ydd",
              "ydd",
              "ed",
              "ed",
              "ed",
              "fed",
              "fed",
              "fed",
              // 1af to 10fed
              "eg",
              "fed",
              "eg",
              "eg",
              "fed",
              "eg",
              "eg",
              "fed",
              "eg",
              "fed"
              // 11eg to 20fed
            ];
            if (b > 20) {
              if (b === 40 || b === 50 || b === 60 || b === 80 || b === 100) {
                output = "fed";
              } else {
                output = "ain";
              }
            } else if (b > 0) {
              output = lookup[b];
            }
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return cy;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/da.js
  var require_da = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/da.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : danish (da)
      //! author : Ulrik Nielsen : https://github.com/mrbase
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var da = moment.defineLocale("da", {
          months: "januar_februar_marts_april_maj_juni_juli_august_september_oktober_november_december".split("_"),
          monthsShort: "jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"),
          weekdays: "søndag_mandag_tirsdag_onsdag_torsdag_fredag_lørdag".split("_"),
          weekdaysShort: "søn_man_tir_ons_tor_fre_lør".split("_"),
          weekdaysMin: "sø_ma_ti_on_to_fr_lø".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY HH:mm",
            LLLL: "dddd [d.] D. MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[I dag kl.] LT",
            nextDay: "[I morgen kl.] LT",
            nextWeek: "dddd [kl.] LT",
            lastDay: "[I går kl.] LT",
            lastWeek: "[sidste] dddd [kl] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "om %s",
            past: "%s siden",
            s: "få sekunder",
            m: "et minut",
            mm: "%d minutter",
            h: "en time",
            hh: "%d timer",
            d: "en dag",
            dd: "%d dage",
            M: "en måned",
            MM: "%d måneder",
            y: "et år",
            yy: "%d år"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return da;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/de-at.js
  var require_de_at = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/de-at.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : austrian german (de-at)
      //! author : lluchs : https://github.com/lluchs
      //! author: Menelion Elensúle: https://github.com/Oire
      //! author : Martin Groller : https://github.com/MadMG
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var format = {
            "m": ["eine Minute", "einer Minute"],
            "h": ["eine Stunde", "einer Stunde"],
            "d": ["ein Tag", "einem Tag"],
            "dd": [number + " Tage", number + " Tagen"],
            "M": ["ein Monat", "einem Monat"],
            "MM": [number + " Monate", number + " Monaten"],
            "y": ["ein Jahr", "einem Jahr"],
            "yy": [number + " Jahre", number + " Jahren"]
          };
          return withoutSuffix ? format[key][0] : format[key][1];
        }
        var de_at = moment.defineLocale("de-at", {
          months: "Jänner_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),
          monthsShort: "Jän._Febr._Mrz._Apr._Mai_Jun._Jul._Aug._Sept._Okt._Nov._Dez.".split("_"),
          weekdays: "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),
          weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),
          weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY HH:mm",
            LLLL: "dddd, D. MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Heute um] LT [Uhr]",
            sameElse: "L",
            nextDay: "[Morgen um] LT [Uhr]",
            nextWeek: "dddd [um] LT [Uhr]",
            lastDay: "[Gestern um] LT [Uhr]",
            lastWeek: "[letzten] dddd [um] LT [Uhr]"
          },
          relativeTime: {
            future: "in %s",
            past: "vor %s",
            s: "ein paar Sekunden",
            m: processRelativeTime,
            mm: "%d Minuten",
            h: processRelativeTime,
            hh: "%d Stunden",
            d: processRelativeTime,
            dd: processRelativeTime,
            M: processRelativeTime,
            MM: processRelativeTime,
            y: processRelativeTime,
            yy: processRelativeTime
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return de_at;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/de.js
  var require_de = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/de.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : german (de)
      //! author : lluchs : https://github.com/lluchs
      //! author: Menelion Elensúle: https://github.com/Oire
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var format = {
            "m": ["eine Minute", "einer Minute"],
            "h": ["eine Stunde", "einer Stunde"],
            "d": ["ein Tag", "einem Tag"],
            "dd": [number + " Tage", number + " Tagen"],
            "M": ["ein Monat", "einem Monat"],
            "MM": [number + " Monate", number + " Monaten"],
            "y": ["ein Jahr", "einem Jahr"],
            "yy": [number + " Jahre", number + " Jahren"]
          };
          return withoutSuffix ? format[key][0] : format[key][1];
        }
        var de = moment.defineLocale("de", {
          months: "Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),
          monthsShort: "Jan._Febr._Mrz._Apr._Mai_Jun._Jul._Aug._Sept._Okt._Nov._Dez.".split("_"),
          weekdays: "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),
          weekdaysShort: "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),
          weekdaysMin: "So_Mo_Di_Mi_Do_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY HH:mm",
            LLLL: "dddd, D. MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Heute um] LT [Uhr]",
            sameElse: "L",
            nextDay: "[Morgen um] LT [Uhr]",
            nextWeek: "dddd [um] LT [Uhr]",
            lastDay: "[Gestern um] LT [Uhr]",
            lastWeek: "[letzten] dddd [um] LT [Uhr]"
          },
          relativeTime: {
            future: "in %s",
            past: "vor %s",
            s: "ein paar Sekunden",
            m: processRelativeTime,
            mm: "%d Minuten",
            h: processRelativeTime,
            hh: "%d Stunden",
            d: processRelativeTime,
            dd: processRelativeTime,
            M: processRelativeTime,
            MM: processRelativeTime,
            y: processRelativeTime,
            yy: processRelativeTime
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return de;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/el.js
  var require_el = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/el.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : modern greek (el)
      //! author : Aggelos Karalias : https://github.com/mehiel
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var el = moment.defineLocale("el", {
          monthsNominativeEl: "Ιανουάριος_Φεβρουάριος_Μάρτιος_Απρίλιος_Μάιος_Ιούνιος_Ιούλιος_Αύγουστος_Σεπτέμβριος_Οκτώβριος_Νοέμβριος_Δεκέμβριος".split("_"),
          monthsGenitiveEl: "Ιανουαρίου_Φεβρουαρίου_Μαρτίου_Απριλίου_Μαΐου_Ιουνίου_Ιουλίου_Αυγούστου_Σεπτεμβρίου_Οκτωβρίου_Νοεμβρίου_Δεκεμβρίου".split("_"),
          months: function(momentToFormat, format) {
            if (/D/.test(format.substring(0, format.indexOf("MMMM")))) {
              return this._monthsGenitiveEl[momentToFormat.month()];
            } else {
              return this._monthsNominativeEl[momentToFormat.month()];
            }
          },
          monthsShort: "Ιαν_Φεβ_Μαρ_Απρ_Μαϊ_Ιουν_Ιουλ_Αυγ_Σεπ_Οκτ_Νοε_Δεκ".split("_"),
          weekdays: "Κυριακή_Δευτέρα_Τρίτη_Τετάρτη_Πέμπτη_Παρασκευή_Σάββατο".split("_"),
          weekdaysShort: "Κυρ_Δευ_Τρι_Τετ_Πεμ_Παρ_Σαβ".split("_"),
          weekdaysMin: "Κυ_Δε_Τρ_Τε_Πε_Πα_Σα".split("_"),
          meridiem: function(hours, minutes, isLower) {
            if (hours > 11) {
              return isLower ? "μμ" : "ΜΜ";
            } else {
              return isLower ? "πμ" : "ΠΜ";
            }
          },
          isPM: function(input) {
            return (input + "").toLowerCase()[0] === "μ";
          },
          meridiemParse: /[ΠΜ]\.?Μ?\.?/i,
          longDateFormat: {
            LT: "h:mm A",
            LTS: "h:mm:ss A",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY h:mm A",
            LLLL: "dddd, D MMMM YYYY h:mm A"
          },
          calendarEl: {
            sameDay: "[Σήμερα {}] LT",
            nextDay: "[Αύριο {}] LT",
            nextWeek: "dddd [{}] LT",
            lastDay: "[Χθες {}] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 6:
                  return "[το προηγούμενο] dddd [{}] LT";
                default:
                  return "[την προηγούμενη] dddd [{}] LT";
              }
            },
            sameElse: "L"
          },
          calendar: function(key, mom) {
            var output = this._calendarEl[key], hours = mom && mom.hours();
            if (typeof output === "function") {
              output = output.apply(mom);
            }
            return output.replace("{}", hours % 12 === 1 ? "στη" : "στις");
          },
          relativeTime: {
            future: "σε %s",
            past: "%s πριν",
            s: "λίγα δευτερόλεπτα",
            m: "ένα λεπτό",
            mm: "%d λεπτά",
            h: "μία ώρα",
            hh: "%d ώρες",
            d: "μία μέρα",
            dd: "%d μέρες",
            M: "ένας μήνας",
            MM: "%d μήνες",
            y: "ένας χρόνος",
            yy: "%d χρόνια"
          },
          ordinalParse: /\d{1,2}η/,
          ordinal: "%dη",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4st is the first week of the year.
          }
        });
        return el;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/en-au.js
  var require_en_au = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/en-au.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : australian english (en-au)
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var en_au = moment.defineLocale("en-au", {
          months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
          weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
          weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
          weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "h:mm A",
            LTS: "h:mm:ss A",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY h:mm A",
            LLLL: "dddd, D MMMM YYYY h:mm A"
          },
          calendar: {
            sameDay: "[Today at] LT",
            nextDay: "[Tomorrow at] LT",
            nextWeek: "dddd [at] LT",
            lastDay: "[Yesterday at] LT",
            lastWeek: "[Last] dddd [at] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "in %s",
            past: "%s ago",
            s: "a few seconds",
            m: "a minute",
            mm: "%d minutes",
            h: "an hour",
            hh: "%d hours",
            d: "a day",
            dd: "%d days",
            M: "a month",
            MM: "%d months",
            y: "a year",
            yy: "%d years"
          },
          ordinalParse: /\d{1,2}(st|nd|rd|th)/,
          ordinal: function(number) {
            var b = number % 10, output = ~~(number % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return en_au;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/en-ca.js
  var require_en_ca = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/en-ca.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : canadian english (en-ca)
      //! author : Jonathan Abourbih : https://github.com/jonbca
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var en_ca = moment.defineLocale("en-ca", {
          months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
          weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
          weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
          weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "h:mm A",
            LTS: "h:mm:ss A",
            L: "YYYY-MM-DD",
            LL: "D MMMM, YYYY",
            LLL: "D MMMM, YYYY h:mm A",
            LLLL: "dddd, D MMMM, YYYY h:mm A"
          },
          calendar: {
            sameDay: "[Today at] LT",
            nextDay: "[Tomorrow at] LT",
            nextWeek: "dddd [at] LT",
            lastDay: "[Yesterday at] LT",
            lastWeek: "[Last] dddd [at] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "in %s",
            past: "%s ago",
            s: "a few seconds",
            m: "a minute",
            mm: "%d minutes",
            h: "an hour",
            hh: "%d hours",
            d: "a day",
            dd: "%d days",
            M: "a month",
            MM: "%d months",
            y: "a year",
            yy: "%d years"
          },
          ordinalParse: /\d{1,2}(st|nd|rd|th)/,
          ordinal: function(number) {
            var b = number % 10, output = ~~(number % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
            return number + output;
          }
        });
        return en_ca;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/en-gb.js
  var require_en_gb = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/en-gb.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : great britain english (en-gb)
      //! author : Chris Gedrim : https://github.com/chrisgedrim
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var en_gb = moment.defineLocale("en-gb", {
          months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"),
          weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
          weekdaysShort: "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"),
          weekdaysMin: "Su_Mo_Tu_We_Th_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Today at] LT",
            nextDay: "[Tomorrow at] LT",
            nextWeek: "dddd [at] LT",
            lastDay: "[Yesterday at] LT",
            lastWeek: "[Last] dddd [at] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "in %s",
            past: "%s ago",
            s: "a few seconds",
            m: "a minute",
            mm: "%d minutes",
            h: "an hour",
            hh: "%d hours",
            d: "a day",
            dd: "%d days",
            M: "a month",
            MM: "%d months",
            y: "a year",
            yy: "%d years"
          },
          ordinalParse: /\d{1,2}(st|nd|rd|th)/,
          ordinal: function(number) {
            var b = number % 10, output = ~~(number % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return en_gb;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/eo.js
  var require_eo = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/eo.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : esperanto (eo)
      //! author : Colin Dean : https://github.com/colindean
      //! komento: Mi estas malcerta se mi korekte traktis akuzativojn en tiu traduko.
      //!          Se ne, bonvolu korekti kaj avizi min por ke mi povas lerni!
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var eo = moment.defineLocale("eo", {
          months: "januaro_februaro_marto_aprilo_majo_junio_julio_aŭgusto_septembro_oktobro_novembro_decembro".split("_"),
          monthsShort: "jan_feb_mar_apr_maj_jun_jul_aŭg_sep_okt_nov_dec".split("_"),
          weekdays: "Dimanĉo_Lundo_Mardo_Merkredo_Ĵaŭdo_Vendredo_Sabato".split("_"),
          weekdaysShort: "Dim_Lun_Mard_Merk_Ĵaŭ_Ven_Sab".split("_"),
          weekdaysMin: "Di_Lu_Ma_Me_Ĵa_Ve_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "YYYY-MM-DD",
            LL: "D[-an de] MMMM, YYYY",
            LLL: "D[-an de] MMMM, YYYY HH:mm",
            LLLL: "dddd, [la] D[-an de] MMMM, YYYY HH:mm"
          },
          meridiemParse: /[ap]\.t\.m/i,
          isPM: function(input) {
            return input.charAt(0).toLowerCase() === "p";
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours > 11) {
              return isLower ? "p.t.m." : "P.T.M.";
            } else {
              return isLower ? "a.t.m." : "A.T.M.";
            }
          },
          calendar: {
            sameDay: "[Hodiaŭ je] LT",
            nextDay: "[Morgaŭ je] LT",
            nextWeek: "dddd [je] LT",
            lastDay: "[Hieraŭ je] LT",
            lastWeek: "[pasinta] dddd [je] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "je %s",
            past: "antaŭ %s",
            s: "sekundoj",
            m: "minuto",
            mm: "%d minutoj",
            h: "horo",
            hh: "%d horoj",
            d: "tago",
            //ne 'diurno', ĉar estas uzita por proksimumo
            dd: "%d tagoj",
            M: "monato",
            MM: "%d monatoj",
            y: "jaro",
            yy: "%d jaroj"
          },
          ordinalParse: /\d{1,2}a/,
          ordinal: "%da",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return eo;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/es.js
  var require_es = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/es.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : spanish (es)
      //! author : Julio Napurí : https://github.com/julionc
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var monthsShortDot = "Ene._Feb._Mar._Abr._May._Jun._Jul._Ago._Sep._Oct._Nov._Dic.".split("_"), monthsShort = "Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic".split("_");
        var es = moment.defineLocale("es", {
          months: "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split("_"),
          monthsShort: function(m, format) {
            if (/-MMM-/.test(format)) {
              return monthsShort[m.month()];
            } else {
              return monthsShortDot[m.month()];
            }
          },
          weekdays: "Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado".split("_"),
          weekdaysShort: "Dom._Lun._Mar._Mié._Jue._Vie._Sáb.".split("_"),
          weekdaysMin: "Do_Lu_Ma_Mi_Ju_Vi_Sá".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D [de] MMMM [de] YYYY",
            LLL: "D [de] MMMM [de] YYYY H:mm",
            LLLL: "dddd, D [de] MMMM [de] YYYY H:mm"
          },
          calendar: {
            sameDay: function() {
              return "[hoy a la" + (this.hours() !== 1 ? "s" : "") + "] LT";
            },
            nextDay: function() {
              return "[mañana a la" + (this.hours() !== 1 ? "s" : "") + "] LT";
            },
            nextWeek: function() {
              return "dddd [a la" + (this.hours() !== 1 ? "s" : "") + "] LT";
            },
            lastDay: function() {
              return "[ayer a la" + (this.hours() !== 1 ? "s" : "") + "] LT";
            },
            lastWeek: function() {
              return "[el] dddd [pasado a la" + (this.hours() !== 1 ? "s" : "") + "] LT";
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "en %s",
            past: "hace %s",
            s: "unos segundos",
            m: "un minuto",
            mm: "%d minutos",
            h: "una hora",
            hh: "%d horas",
            d: "un día",
            dd: "%d días",
            M: "un mes",
            MM: "%d meses",
            y: "un año",
            yy: "%d años"
          },
          ordinalParse: /\d{1,2}º/,
          ordinal: "%dº",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return es;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/et.js
  var require_et = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/et.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : estonian (et)
      //! author : Henry Kehlmann : https://github.com/madhenry
      //! improvements : Illimar Tambek : https://github.com/ragulka
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var format = {
            "s": ["mõne sekundi", "mõni sekund", "paar sekundit"],
            "m": ["ühe minuti", "üks minut"],
            "mm": [number + " minuti", number + " minutit"],
            "h": ["ühe tunni", "tund aega", "üks tund"],
            "hh": [number + " tunni", number + " tundi"],
            "d": ["ühe päeva", "üks päev"],
            "M": ["kuu aja", "kuu aega", "üks kuu"],
            "MM": [number + " kuu", number + " kuud"],
            "y": ["ühe aasta", "aasta", "üks aasta"],
            "yy": [number + " aasta", number + " aastat"]
          };
          if (withoutSuffix) {
            return format[key][2] ? format[key][2] : format[key][1];
          }
          return isFuture ? format[key][0] : format[key][1];
        }
        var et = moment.defineLocale("et", {
          months: "jaanuar_veebruar_märts_aprill_mai_juuni_juuli_august_september_oktoober_november_detsember".split("_"),
          monthsShort: "jaan_veebr_märts_apr_mai_juuni_juuli_aug_sept_okt_nov_dets".split("_"),
          weekdays: "pühapäev_esmaspäev_teisipäev_kolmapäev_neljapäev_reede_laupäev".split("_"),
          weekdaysShort: "P_E_T_K_N_R_L".split("_"),
          weekdaysMin: "P_E_T_K_N_R_L".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[Täna,] LT",
            nextDay: "[Homme,] LT",
            nextWeek: "[Järgmine] dddd LT",
            lastDay: "[Eile,] LT",
            lastWeek: "[Eelmine] dddd LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s pärast",
            past: "%s tagasi",
            s: processRelativeTime,
            m: processRelativeTime,
            mm: processRelativeTime,
            h: processRelativeTime,
            hh: processRelativeTime,
            d: processRelativeTime,
            dd: "%d päeva",
            M: processRelativeTime,
            MM: processRelativeTime,
            y: processRelativeTime,
            yy: processRelativeTime
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return et;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/eu.js
  var require_eu = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/eu.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : euskara (eu)
      //! author : Eneko Illarramendi : https://github.com/eillarra
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var eu = moment.defineLocale("eu", {
          months: "urtarrila_otsaila_martxoa_apirila_maiatza_ekaina_uztaila_abuztua_iraila_urria_azaroa_abendua".split("_"),
          monthsShort: "urt._ots._mar._api._mai._eka._uzt._abu._ira._urr._aza._abe.".split("_"),
          weekdays: "igandea_astelehena_asteartea_asteazkena_osteguna_ostirala_larunbata".split("_"),
          weekdaysShort: "ig._al._ar._az._og._ol._lr.".split("_"),
          weekdaysMin: "ig_al_ar_az_og_ol_lr".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "YYYY-MM-DD",
            LL: "YYYY[ko] MMMM[ren] D[a]",
            LLL: "YYYY[ko] MMMM[ren] D[a] HH:mm",
            LLLL: "dddd, YYYY[ko] MMMM[ren] D[a] HH:mm",
            l: "YYYY-M-D",
            ll: "YYYY[ko] MMM D[a]",
            lll: "YYYY[ko] MMM D[a] HH:mm",
            llll: "ddd, YYYY[ko] MMM D[a] HH:mm"
          },
          calendar: {
            sameDay: "[gaur] LT[etan]",
            nextDay: "[bihar] LT[etan]",
            nextWeek: "dddd LT[etan]",
            lastDay: "[atzo] LT[etan]",
            lastWeek: "[aurreko] dddd LT[etan]",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s barru",
            past: "duela %s",
            s: "segundo batzuk",
            m: "minutu bat",
            mm: "%d minutu",
            h: "ordu bat",
            hh: "%d ordu",
            d: "egun bat",
            dd: "%d egun",
            M: "hilabete bat",
            MM: "%d hilabete",
            y: "urte bat",
            yy: "%d urte"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return eu;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fa.js
  var require_fa = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fa.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Persian (fa)
      //! author : Ebrahim Byagowi : https://github.com/ebraminio
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "۱",
          "2": "۲",
          "3": "۳",
          "4": "۴",
          "5": "۵",
          "6": "۶",
          "7": "۷",
          "8": "۸",
          "9": "۹",
          "0": "۰"
        }, numberMap = {
          "۱": "1",
          "۲": "2",
          "۳": "3",
          "۴": "4",
          "۵": "5",
          "۶": "6",
          "۷": "7",
          "۸": "8",
          "۹": "9",
          "۰": "0"
        };
        var fa = moment.defineLocale("fa", {
          months: "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split("_"),
          monthsShort: "ژانویه_فوریه_مارس_آوریل_مه_ژوئن_ژوئیه_اوت_سپتامبر_اکتبر_نوامبر_دسامبر".split("_"),
          weekdays: "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
          weekdaysShort: "یک‌شنبه_دوشنبه_سه‌شنبه_چهارشنبه_پنج‌شنبه_جمعه_شنبه".split("_"),
          weekdaysMin: "ی_د_س_چ_پ_ج_ش".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          meridiemParse: /قبل از ظهر|بعد از ظهر/,
          isPM: function(input) {
            return /بعد از ظهر/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 12) {
              return "قبل از ظهر";
            } else {
              return "بعد از ظهر";
            }
          },
          calendar: {
            sameDay: "[امروز ساعت] LT",
            nextDay: "[فردا ساعت] LT",
            nextWeek: "dddd [ساعت] LT",
            lastDay: "[دیروز ساعت] LT",
            lastWeek: "dddd [پیش] [ساعت] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "در %s",
            past: "%s پیش",
            s: "چندین ثانیه",
            m: "یک دقیقه",
            mm: "%d دقیقه",
            h: "یک ساعت",
            hh: "%d ساعت",
            d: "یک روز",
            dd: "%d روز",
            M: "یک ماه",
            MM: "%d ماه",
            y: "یک سال",
            yy: "%d سال"
          },
          preparse: function(string) {
            return string.replace(/[۰-۹]/g, function(match) {
              return numberMap[match];
            }).replace(/،/g, ",");
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            }).replace(/,/g, "،");
          },
          ordinalParse: /\d{1,2}م/,
          ordinal: "%dم",
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return fa;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fi.js
  var require_fi = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fi.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : finnish (fi)
      //! author : Tarmo Aidantausta : https://github.com/bleadof
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var numbersPast = "nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän".split(" "), numbersFuture = [
          "nolla",
          "yhden",
          "kahden",
          "kolmen",
          "neljän",
          "viiden",
          "kuuden",
          numbersPast[7],
          numbersPast[8],
          numbersPast[9]
        ];
        function translate(number, withoutSuffix, key, isFuture) {
          var result = "";
          switch (key) {
            case "s":
              return isFuture ? "muutaman sekunnin" : "muutama sekunti";
            case "m":
              return isFuture ? "minuutin" : "minuutti";
            case "mm":
              result = isFuture ? "minuutin" : "minuuttia";
              break;
            case "h":
              return isFuture ? "tunnin" : "tunti";
            case "hh":
              result = isFuture ? "tunnin" : "tuntia";
              break;
            case "d":
              return isFuture ? "päivän" : "päivä";
            case "dd":
              result = isFuture ? "päivän" : "päivää";
              break;
            case "M":
              return isFuture ? "kuukauden" : "kuukausi";
            case "MM":
              result = isFuture ? "kuukauden" : "kuukautta";
              break;
            case "y":
              return isFuture ? "vuoden" : "vuosi";
            case "yy":
              result = isFuture ? "vuoden" : "vuotta";
              break;
          }
          result = verbalNumber(number, isFuture) + " " + result;
          return result;
        }
        function verbalNumber(number, isFuture) {
          return number < 10 ? isFuture ? numbersFuture[number] : numbersPast[number] : number;
        }
        var fi = moment.defineLocale("fi", {
          months: "tammikuu_helmikuu_maaliskuu_huhtikuu_toukokuu_kesäkuu_heinäkuu_elokuu_syyskuu_lokakuu_marraskuu_joulukuu".split("_"),
          monthsShort: "tammi_helmi_maalis_huhti_touko_kesä_heinä_elo_syys_loka_marras_joulu".split("_"),
          weekdays: "sunnuntai_maanantai_tiistai_keskiviikko_torstai_perjantai_lauantai".split("_"),
          weekdaysShort: "su_ma_ti_ke_to_pe_la".split("_"),
          weekdaysMin: "su_ma_ti_ke_to_pe_la".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "HH.mm.ss",
            L: "DD.MM.YYYY",
            LL: "Do MMMM[ta] YYYY",
            LLL: "Do MMMM[ta] YYYY, [klo] HH.mm",
            LLLL: "dddd, Do MMMM[ta] YYYY, [klo] HH.mm",
            l: "D.M.YYYY",
            ll: "Do MMM YYYY",
            lll: "Do MMM YYYY, [klo] HH.mm",
            llll: "ddd, Do MMM YYYY, [klo] HH.mm"
          },
          calendar: {
            sameDay: "[tänään] [klo] LT",
            nextDay: "[huomenna] [klo] LT",
            nextWeek: "dddd [klo] LT",
            lastDay: "[eilen] [klo] LT",
            lastWeek: "[viime] dddd[na] [klo] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s päästä",
            past: "%s sitten",
            s: translate,
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: translate,
            dd: translate,
            M: translate,
            MM: translate,
            y: translate,
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return fi;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fo.js
  var require_fo = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fo.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : faroese (fo)
      //! author : Ragnar Johannesen : https://github.com/ragnar123
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var fo = moment.defineLocale("fo", {
          months: "januar_februar_mars_apríl_mai_juni_juli_august_september_oktober_november_desember".split("_"),
          monthsShort: "jan_feb_mar_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_"),
          weekdays: "sunnudagur_mánadagur_týsdagur_mikudagur_hósdagur_fríggjadagur_leygardagur".split("_"),
          weekdaysShort: "sun_mán_týs_mik_hós_frí_ley".split("_"),
          weekdaysMin: "su_má_tý_mi_hó_fr_le".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D. MMMM, YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Í dag kl.] LT",
            nextDay: "[Í morgin kl.] LT",
            nextWeek: "dddd [kl.] LT",
            lastDay: "[Í gjár kl.] LT",
            lastWeek: "[síðstu] dddd [kl] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "um %s",
            past: "%s síðani",
            s: "fá sekund",
            m: "ein minutt",
            mm: "%d minuttir",
            h: "ein tími",
            hh: "%d tímar",
            d: "ein dagur",
            dd: "%d dagar",
            M: "ein mánaði",
            MM: "%d mánaðir",
            y: "eitt ár",
            yy: "%d ár"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return fo;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fr-ca.js
  var require_fr_ca = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fr-ca.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : canadian french (fr-ca)
      //! author : Jonathan Abourbih : https://github.com/jonbca
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var fr_ca = moment.defineLocale("fr-ca", {
          months: "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split("_"),
          monthsShort: "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split("_"),
          weekdays: "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
          weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
          weekdaysMin: "Di_Lu_Ma_Me_Je_Ve_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "YYYY-MM-DD",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Aujourd'hui à] LT",
            nextDay: "[Demain à] LT",
            nextWeek: "dddd [à] LT",
            lastDay: "[Hier à] LT",
            lastWeek: "dddd [dernier à] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dans %s",
            past: "il y a %s",
            s: "quelques secondes",
            m: "une minute",
            mm: "%d minutes",
            h: "une heure",
            hh: "%d heures",
            d: "un jour",
            dd: "%d jours",
            M: "un mois",
            MM: "%d mois",
            y: "un an",
            yy: "%d ans"
          },
          ordinalParse: /\d{1,2}(er|e)/,
          ordinal: function(number) {
            return number + (number === 1 ? "er" : "e");
          }
        });
        return fr_ca;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fr.js
  var require_fr = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fr.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : french (fr)
      //! author : John Fischer : https://github.com/jfroffice
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var fr = moment.defineLocale("fr", {
          months: "janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split("_"),
          monthsShort: "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split("_"),
          weekdays: "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"),
          weekdaysShort: "dim._lun._mar._mer._jeu._ven._sam.".split("_"),
          weekdaysMin: "Di_Lu_Ma_Me_Je_Ve_Sa".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Aujourd'hui à] LT",
            nextDay: "[Demain à] LT",
            nextWeek: "dddd [à] LT",
            lastDay: "[Hier à] LT",
            lastWeek: "dddd [dernier à] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dans %s",
            past: "il y a %s",
            s: "quelques secondes",
            m: "une minute",
            mm: "%d minutes",
            h: "une heure",
            hh: "%d heures",
            d: "un jour",
            dd: "%d jours",
            M: "un mois",
            MM: "%d mois",
            y: "un an",
            yy: "%d ans"
          },
          ordinalParse: /\d{1,2}(er|)/,
          ordinal: function(number) {
            return number + (number === 1 ? "er" : "");
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return fr;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/fy.js
  var require_fy = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/fy.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : frisian (fy)
      //! author : Robin van der Vliet : https://github.com/robin0van0der0v
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var monthsShortWithDots = "jan._feb._mrt._apr._mai_jun._jul._aug._sep._okt._nov._des.".split("_"), monthsShortWithoutDots = "jan_feb_mrt_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_");
        var fy = moment.defineLocale("fy", {
          months: "jannewaris_febrewaris_maart_april_maaie_juny_july_augustus_septimber_oktober_novimber_desimber".split("_"),
          monthsShort: function(m, format) {
            if (/-MMM-/.test(format)) {
              return monthsShortWithoutDots[m.month()];
            } else {
              return monthsShortWithDots[m.month()];
            }
          },
          weekdays: "snein_moandei_tiisdei_woansdei_tongersdei_freed_sneon".split("_"),
          weekdaysShort: "si._mo._ti._wo._to._fr._so.".split("_"),
          weekdaysMin: "Si_Mo_Ti_Wo_To_Fr_So".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD-MM-YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[hjoed om] LT",
            nextDay: "[moarn om] LT",
            nextWeek: "dddd [om] LT",
            lastDay: "[juster om] LT",
            lastWeek: "[ôfrûne] dddd [om] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "oer %s",
            past: "%s lyn",
            s: "in pear sekonden",
            m: "ien minút",
            mm: "%d minuten",
            h: "ien oere",
            hh: "%d oeren",
            d: "ien dei",
            dd: "%d dagen",
            M: "ien moanne",
            MM: "%d moannen",
            y: "ien jier",
            yy: "%d jierren"
          },
          ordinalParse: /\d{1,2}(ste|de)/,
          ordinal: function(number) {
            return number + (number === 1 || number === 8 || number >= 20 ? "ste" : "de");
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return fy;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/gl.js
  var require_gl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/gl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : galician (gl)
      //! author : Juan G. Hurtado : https://github.com/juanghurtado
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var gl = moment.defineLocale("gl", {
          months: "Xaneiro_Febreiro_Marzo_Abril_Maio_Xuño_Xullo_Agosto_Setembro_Outubro_Novembro_Decembro".split("_"),
          monthsShort: "Xan._Feb._Mar._Abr._Mai._Xuñ._Xul._Ago._Set._Out._Nov._Dec.".split("_"),
          weekdays: "Domingo_Luns_Martes_Mércores_Xoves_Venres_Sábado".split("_"),
          weekdaysShort: "Dom._Lun._Mar._Mér._Xov._Ven._Sáb.".split("_"),
          weekdaysMin: "Do_Lu_Ma_Mé_Xo_Ve_Sá".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY H:mm",
            LLLL: "dddd D MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: function() {
              return "[hoxe " + (this.hours() !== 1 ? "ás" : "á") + "] LT";
            },
            nextDay: function() {
              return "[mañá " + (this.hours() !== 1 ? "ás" : "á") + "] LT";
            },
            nextWeek: function() {
              return "dddd [" + (this.hours() !== 1 ? "ás" : "a") + "] LT";
            },
            lastDay: function() {
              return "[onte " + (this.hours() !== 1 ? "á" : "a") + "] LT";
            },
            lastWeek: function() {
              return "[o] dddd [pasado " + (this.hours() !== 1 ? "ás" : "a") + "] LT";
            },
            sameElse: "L"
          },
          relativeTime: {
            future: function(str) {
              if (str === "uns segundos") {
                return "nuns segundos";
              }
              return "en " + str;
            },
            past: "hai %s",
            s: "uns segundos",
            m: "un minuto",
            mm: "%d minutos",
            h: "unha hora",
            hh: "%d horas",
            d: "un día",
            dd: "%d días",
            M: "un mes",
            MM: "%d meses",
            y: "un ano",
            yy: "%d anos"
          },
          ordinalParse: /\d{1,2}º/,
          ordinal: "%dº",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return gl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/he.js
  var require_he = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/he.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Hebrew (he)
      //! author : Tomer Cohen : https://github.com/tomer
      //! author : Moshe Simantov : https://github.com/DevelopmentIL
      //! author : Tal Ater : https://github.com/TalAter
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var he = moment.defineLocale("he", {
          months: "ינואר_פברואר_מרץ_אפריל_מאי_יוני_יולי_אוגוסט_ספטמבר_אוקטובר_נובמבר_דצמבר".split("_"),
          monthsShort: "ינו׳_פבר׳_מרץ_אפר׳_מאי_יוני_יולי_אוג׳_ספט׳_אוק׳_נוב׳_דצמ׳".split("_"),
          weekdays: "ראשון_שני_שלישי_רביעי_חמישי_שישי_שבת".split("_"),
          weekdaysShort: "א׳_ב׳_ג׳_ד׳_ה׳_ו׳_ש׳".split("_"),
          weekdaysMin: "א_ב_ג_ד_ה_ו_ש".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D [ב]MMMM YYYY",
            LLL: "D [ב]MMMM YYYY HH:mm",
            LLLL: "dddd, D [ב]MMMM YYYY HH:mm",
            l: "D/M/YYYY",
            ll: "D MMM YYYY",
            lll: "D MMM YYYY HH:mm",
            llll: "ddd, D MMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[היום ב־]LT",
            nextDay: "[מחר ב־]LT",
            nextWeek: "dddd [בשעה] LT",
            lastDay: "[אתמול ב־]LT",
            lastWeek: "[ביום] dddd [האחרון בשעה] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "בעוד %s",
            past: "לפני %s",
            s: "מספר שניות",
            m: "דקה",
            mm: "%d דקות",
            h: "שעה",
            hh: function(number) {
              if (number === 2) {
                return "שעתיים";
              }
              return number + " שעות";
            },
            d: "יום",
            dd: function(number) {
              if (number === 2) {
                return "יומיים";
              }
              return number + " ימים";
            },
            M: "חודש",
            MM: function(number) {
              if (number === 2) {
                return "חודשיים";
              }
              return number + " חודשים";
            },
            y: "שנה",
            yy: function(number) {
              if (number === 2) {
                return "שנתיים";
              } else if (number % 10 === 0 && number !== 10) {
                return number + " שנה";
              }
              return number + " שנים";
            }
          }
        });
        return he;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/hi.js
  var require_hi = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/hi.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : hindi (hi)
      //! author : Mayank Singhal : https://github.com/mayanksinghal
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "१",
          "2": "२",
          "3": "३",
          "4": "४",
          "5": "५",
          "6": "६",
          "7": "७",
          "8": "८",
          "9": "९",
          "0": "०"
        }, numberMap = {
          "१": "1",
          "२": "2",
          "३": "3",
          "४": "4",
          "५": "5",
          "६": "6",
          "७": "7",
          "८": "8",
          "९": "9",
          "०": "0"
        };
        var hi = moment.defineLocale("hi", {
          months: "जनवरी_फ़रवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितम्बर_अक्टूबर_नवम्बर_दिसम्बर".split("_"),
          monthsShort: "जन._फ़र._मार्च_अप्रै._मई_जून_जुल._अग._सित._अक्टू._नव._दिस.".split("_"),
          weekdays: "रविवार_सोमवार_मंगलवार_बुधवार_गुरूवार_शुक्रवार_शनिवार".split("_"),
          weekdaysShort: "रवि_सोम_मंगल_बुध_गुरू_शुक्र_शनि".split("_"),
          weekdaysMin: "र_सो_मं_बु_गु_शु_श".split("_"),
          longDateFormat: {
            LT: "A h:mm बजे",
            LTS: "A h:mm:ss बजे",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, A h:mm बजे",
            LLLL: "dddd, D MMMM YYYY, A h:mm बजे"
          },
          calendar: {
            sameDay: "[आज] LT",
            nextDay: "[कल] LT",
            nextWeek: "dddd, LT",
            lastDay: "[कल] LT",
            lastWeek: "[पिछले] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s में",
            past: "%s पहले",
            s: "कुछ ही क्षण",
            m: "एक मिनट",
            mm: "%d मिनट",
            h: "एक घंटा",
            hh: "%d घंटे",
            d: "एक दिन",
            dd: "%d दिन",
            M: "एक महीने",
            MM: "%d महीने",
            y: "एक वर्ष",
            yy: "%d वर्ष"
          },
          preparse: function(string) {
            return string.replace(/[१२३४५६७८९०]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          // Hindi notation for meridiems are quite fuzzy in practice. While there exists
          // a rigid notion of a 'Pahar' it is not used as rigidly in modern Hindi.
          meridiemParse: /रात|सुबह|दोपहर|शाम/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "रात") {
              return hour < 4 ? hour : hour + 12;
            } else if (meridiem === "सुबह") {
              return hour;
            } else if (meridiem === "दोपहर") {
              return hour >= 10 ? hour : hour + 12;
            } else if (meridiem === "शाम") {
              return hour + 12;
            }
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "रात";
            } else if (hour < 10) {
              return "सुबह";
            } else if (hour < 17) {
              return "दोपहर";
            } else if (hour < 20) {
              return "शाम";
            } else {
              return "रात";
            }
          },
          week: {
            dow: 0,
            // Sunday is the first day of the week.
            doy: 6
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return hi;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/hr.js
  var require_hr = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/hr.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : hrvatski (hr)
      //! author : Bojan Marković : https://github.com/bmarkovic
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function translate(number, withoutSuffix, key) {
          var result = number + " ";
          switch (key) {
            case "m":
              return withoutSuffix ? "jedna minuta" : "jedne minute";
            case "mm":
              if (number === 1) {
                result += "minuta";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "minute";
              } else {
                result += "minuta";
              }
              return result;
            case "h":
              return withoutSuffix ? "jedan sat" : "jednog sata";
            case "hh":
              if (number === 1) {
                result += "sat";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "sata";
              } else {
                result += "sati";
              }
              return result;
            case "dd":
              if (number === 1) {
                result += "dan";
              } else {
                result += "dana";
              }
              return result;
            case "MM":
              if (number === 1) {
                result += "mjesec";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "mjeseca";
              } else {
                result += "mjeseci";
              }
              return result;
            case "yy":
              if (number === 1) {
                result += "godina";
              } else if (number === 2 || number === 3 || number === 4) {
                result += "godine";
              } else {
                result += "godina";
              }
              return result;
          }
        }
        var hr = moment.defineLocale("hr", {
          months: "siječanj_veljača_ožujak_travanj_svibanj_lipanj_srpanj_kolovoz_rujan_listopad_studeni_prosinac".split("_"),
          monthsShort: "sij._velj._ožu._tra._svi._lip._srp._kol._ruj._lis._stu._pro.".split("_"),
          weekdays: "nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota".split("_"),
          weekdaysShort: "ned._pon._uto._sri._čet._pet._sub.".split("_"),
          weekdaysMin: "ne_po_ut_sr_če_pe_su".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[danas u] LT",
            nextDay: "[sutra u] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[u] [nedjelju] [u] LT";
                case 3:
                  return "[u] [srijedu] [u] LT";
                case 6:
                  return "[u] [subotu] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[u] dddd [u] LT";
              }
            },
            lastDay: "[jučer u] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                  return "[prošlu] dddd [u] LT";
                case 6:
                  return "[prošle] [subote] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[prošli] dddd [u] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "prije %s",
            s: "par sekundi",
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: "dan",
            dd: translate,
            M: "mjesec",
            MM: translate,
            y: "godinu",
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return hr;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/hu.js
  var require_hu = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/hu.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : hungarian (hu)
      //! author : Adam Brunner : https://github.com/adambrunner
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var weekEndings = "vasárnap hétfőn kedden szerdán csütörtökön pénteken szombaton".split(" ");
        function translate(number, withoutSuffix, key, isFuture) {
          var num = number, suffix;
          switch (key) {
            case "s":
              return isFuture || withoutSuffix ? "néhány másodperc" : "néhány másodperce";
            case "m":
              return "egy" + (isFuture || withoutSuffix ? " perc" : " perce");
            case "mm":
              return num + (isFuture || withoutSuffix ? " perc" : " perce");
            case "h":
              return "egy" + (isFuture || withoutSuffix ? " óra" : " órája");
            case "hh":
              return num + (isFuture || withoutSuffix ? " óra" : " órája");
            case "d":
              return "egy" + (isFuture || withoutSuffix ? " nap" : " napja");
            case "dd":
              return num + (isFuture || withoutSuffix ? " nap" : " napja");
            case "M":
              return "egy" + (isFuture || withoutSuffix ? " hónap" : " hónapja");
            case "MM":
              return num + (isFuture || withoutSuffix ? " hónap" : " hónapja");
            case "y":
              return "egy" + (isFuture || withoutSuffix ? " év" : " éve");
            case "yy":
              return num + (isFuture || withoutSuffix ? " év" : " éve");
          }
          return "";
        }
        function week(isFuture) {
          return (isFuture ? "" : "[múlt] ") + "[" + weekEndings[this.day()] + "] LT[-kor]";
        }
        var hu = moment.defineLocale("hu", {
          months: "január_február_március_április_május_június_július_augusztus_szeptember_október_november_december".split("_"),
          monthsShort: "jan_feb_márc_ápr_máj_jún_júl_aug_szept_okt_nov_dec".split("_"),
          weekdays: "vasárnap_hétfő_kedd_szerda_csütörtök_péntek_szombat".split("_"),
          weekdaysShort: "vas_hét_kedd_sze_csüt_pén_szo".split("_"),
          weekdaysMin: "v_h_k_sze_cs_p_szo".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "YYYY.MM.DD.",
            LL: "YYYY. MMMM D.",
            LLL: "YYYY. MMMM D. H:mm",
            LLLL: "YYYY. MMMM D., dddd H:mm"
          },
          meridiemParse: /de|du/i,
          isPM: function(input) {
            return input.charAt(1).toLowerCase() === "u";
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 12) {
              return isLower === true ? "de" : "DE";
            } else {
              return isLower === true ? "du" : "DU";
            }
          },
          calendar: {
            sameDay: "[ma] LT[-kor]",
            nextDay: "[holnap] LT[-kor]",
            nextWeek: function() {
              return week.call(this, true);
            },
            lastDay: "[tegnap] LT[-kor]",
            lastWeek: function() {
              return week.call(this, false);
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "%s múlva",
            past: "%s",
            s: translate,
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: translate,
            dd: translate,
            M: translate,
            MM: translate,
            y: translate,
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return hu;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/hy-am.js
  var require_hy_am = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/hy-am.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Armenian (hy-am)
      //! author : Armendarabyan : https://github.com/armendarabyan
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "հունվար_փետրվար_մարտ_ապրիլ_մայիս_հունիս_հուլիս_օգոստոս_սեպտեմբեր_հոկտեմբեր_նոյեմբեր_դեկտեմբեր".split("_"),
            "accusative": "հունվարի_փետրվարի_մարտի_ապրիլի_մայիսի_հունիսի_հուլիսի_օգոստոսի_սեպտեմբերի_հոկտեմբերի_նոյեմբերի_դեկտեմբերի".split("_")
          }, nounCase = /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function monthsShortCaseReplace(m, format) {
          var monthsShort = "հնվ_փտր_մրտ_ապր_մյս_հնս_հլս_օգս_սպտ_հկտ_նմբ_դկտ".split("_");
          return monthsShort[m.month()];
        }
        function weekdaysCaseReplace(m, format) {
          var weekdays = "կիրակի_երկուշաբթի_երեքշաբթի_չորեքշաբթի_հինգշաբթի_ուրբաթ_շաբաթ".split("_");
          return weekdays[m.day()];
        }
        var hy_am = moment.defineLocale("hy-am", {
          months: monthsCaseReplace,
          monthsShort: monthsShortCaseReplace,
          weekdays: weekdaysCaseReplace,
          weekdaysShort: "կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ".split("_"),
          weekdaysMin: "կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY թ.",
            LLL: "D MMMM YYYY թ., HH:mm",
            LLLL: "dddd, D MMMM YYYY թ., HH:mm"
          },
          calendar: {
            sameDay: "[այսօր] LT",
            nextDay: "[վաղը] LT",
            lastDay: "[երեկ] LT",
            nextWeek: function() {
              return "dddd [օրը ժամը] LT";
            },
            lastWeek: function() {
              return "[անցած] dddd [օրը ժամը] LT";
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "%s հետո",
            past: "%s առաջ",
            s: "մի քանի վայրկյան",
            m: "րոպե",
            mm: "%d րոպե",
            h: "ժամ",
            hh: "%d ժամ",
            d: "օր",
            dd: "%d օր",
            M: "ամիս",
            MM: "%d ամիս",
            y: "տարի",
            yy: "%d տարի"
          },
          meridiemParse: /գիշերվա|առավոտվա|ցերեկվա|երեկոյան/,
          isPM: function(input) {
            return /^(ցերեկվա|երեկոյան)$/.test(input);
          },
          meridiem: function(hour) {
            if (hour < 4) {
              return "գիշերվա";
            } else if (hour < 12) {
              return "առավոտվա";
            } else if (hour < 17) {
              return "ցերեկվա";
            } else {
              return "երեկոյան";
            }
          },
          ordinalParse: /\d{1,2}|\d{1,2}-(ին|րդ)/,
          ordinal: function(number, period) {
            switch (period) {
              case "DDD":
              case "w":
              case "W":
              case "DDDo":
                if (number === 1) {
                  return number + "-ին";
                }
                return number + "-րդ";
              default:
                return number;
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return hy_am;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/id.js
  var require_id = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/id.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Bahasa Indonesia (id)
      //! author : Mohammad Satrio Utomo : https://github.com/tyok
      //! reference: http://id.wikisource.org/wiki/Pedoman_Umum_Ejaan_Bahasa_Indonesia_yang_Disempurnakan
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var id = moment.defineLocale("id", {
          months: "Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Ags_Sep_Okt_Nov_Des".split("_"),
          weekdays: "Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu".split("_"),
          weekdaysShort: "Min_Sen_Sel_Rab_Kam_Jum_Sab".split("_"),
          weekdaysMin: "Mg_Sn_Sl_Rb_Km_Jm_Sb".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "HH.mm.ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY [pukul] HH.mm",
            LLLL: "dddd, D MMMM YYYY [pukul] HH.mm"
          },
          meridiemParse: /pagi|siang|sore|malam/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "pagi") {
              return hour;
            } else if (meridiem === "siang") {
              return hour >= 11 ? hour : hour + 12;
            } else if (meridiem === "sore" || meridiem === "malam") {
              return hour + 12;
            }
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 11) {
              return "pagi";
            } else if (hours < 15) {
              return "siang";
            } else if (hours < 19) {
              return "sore";
            } else {
              return "malam";
            }
          },
          calendar: {
            sameDay: "[Hari ini pukul] LT",
            nextDay: "[Besok pukul] LT",
            nextWeek: "dddd [pukul] LT",
            lastDay: "[Kemarin pukul] LT",
            lastWeek: "dddd [lalu pukul] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dalam %s",
            past: "%s yang lalu",
            s: "beberapa detik",
            m: "semenit",
            mm: "%d menit",
            h: "sejam",
            hh: "%d jam",
            d: "sehari",
            dd: "%d hari",
            M: "sebulan",
            MM: "%d bulan",
            y: "setahun",
            yy: "%d tahun"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return id;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/is.js
  var require_is = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/is.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : icelandic (is)
      //! author : Hinrik Örn Sigurðsson : https://github.com/hinrik
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function plural(n) {
          if (n % 100 === 11) {
            return true;
          } else if (n % 10 === 1) {
            return false;
          }
          return true;
        }
        function translate(number, withoutSuffix, key, isFuture) {
          var result = number + " ";
          switch (key) {
            case "s":
              return withoutSuffix || isFuture ? "nokkrar sekúndur" : "nokkrum sekúndum";
            case "m":
              return withoutSuffix ? "mínúta" : "mínútu";
            case "mm":
              if (plural(number)) {
                return result + (withoutSuffix || isFuture ? "mínútur" : "mínútum");
              } else if (withoutSuffix) {
                return result + "mínúta";
              }
              return result + "mínútu";
            case "hh":
              if (plural(number)) {
                return result + (withoutSuffix || isFuture ? "klukkustundir" : "klukkustundum");
              }
              return result + "klukkustund";
            case "d":
              if (withoutSuffix) {
                return "dagur";
              }
              return isFuture ? "dag" : "degi";
            case "dd":
              if (plural(number)) {
                if (withoutSuffix) {
                  return result + "dagar";
                }
                return result + (isFuture ? "daga" : "dögum");
              } else if (withoutSuffix) {
                return result + "dagur";
              }
              return result + (isFuture ? "dag" : "degi");
            case "M":
              if (withoutSuffix) {
                return "mánuður";
              }
              return isFuture ? "mánuð" : "mánuði";
            case "MM":
              if (plural(number)) {
                if (withoutSuffix) {
                  return result + "mánuðir";
                }
                return result + (isFuture ? "mánuði" : "mánuðum");
              } else if (withoutSuffix) {
                return result + "mánuður";
              }
              return result + (isFuture ? "mánuð" : "mánuði");
            case "y":
              return withoutSuffix || isFuture ? "ár" : "ári";
            case "yy":
              if (plural(number)) {
                return result + (withoutSuffix || isFuture ? "ár" : "árum");
              }
              return result + (withoutSuffix || isFuture ? "ár" : "ári");
          }
        }
        var is = moment.defineLocale("is", {
          months: "janúar_febrúar_mars_apríl_maí_júní_júlí_ágúst_september_október_nóvember_desember".split("_"),
          monthsShort: "jan_feb_mar_apr_maí_jún_júl_ágú_sep_okt_nóv_des".split("_"),
          weekdays: "sunnudagur_mánudagur_þriðjudagur_miðvikudagur_fimmtudagur_föstudagur_laugardagur".split("_"),
          weekdaysShort: "sun_mán_þri_mið_fim_fös_lau".split("_"),
          weekdaysMin: "Su_Má_Þr_Mi_Fi_Fö_La".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY [kl.] H:mm",
            LLLL: "dddd, D. MMMM YYYY [kl.] H:mm"
          },
          calendar: {
            sameDay: "[í dag kl.] LT",
            nextDay: "[á morgun kl.] LT",
            nextWeek: "dddd [kl.] LT",
            lastDay: "[í gær kl.] LT",
            lastWeek: "[síðasta] dddd [kl.] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "eftir %s",
            past: "fyrir %s síðan",
            s: translate,
            m: translate,
            mm: translate,
            h: "klukkustund",
            hh: translate,
            d: translate,
            dd: translate,
            M: translate,
            MM: translate,
            y: translate,
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return is;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/it.js
  var require_it = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/it.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : italian (it)
      //! author : Lorenzo : https://github.com/aliem
      //! author: Mattia Larentis: https://github.com/nostalgiaz
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var it = moment.defineLocale("it", {
          months: "gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre".split("_"),
          monthsShort: "gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic".split("_"),
          weekdays: "Domenica_Lunedì_Martedì_Mercoledì_Giovedì_Venerdì_Sabato".split("_"),
          weekdaysShort: "Dom_Lun_Mar_Mer_Gio_Ven_Sab".split("_"),
          weekdaysMin: "D_L_Ma_Me_G_V_S".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Oggi alle] LT",
            nextDay: "[Domani alle] LT",
            nextWeek: "dddd [alle] LT",
            lastDay: "[Ieri alle] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[la scorsa] dddd [alle] LT";
                default:
                  return "[lo scorso] dddd [alle] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: function(s) {
              return (/^[0-9].+$/.test(s) ? "tra" : "in") + " " + s;
            },
            past: "%s fa",
            s: "alcuni secondi",
            m: "un minuto",
            mm: "%d minuti",
            h: "un'ora",
            hh: "%d ore",
            d: "un giorno",
            dd: "%d giorni",
            M: "un mese",
            MM: "%d mesi",
            y: "un anno",
            yy: "%d anni"
          },
          ordinalParse: /\d{1,2}º/,
          ordinal: "%dº",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return it;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ja.js
  var require_ja = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ja.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : japanese (ja)
      //! author : LI Long : https://github.com/baryon
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ja = moment.defineLocale("ja", {
          months: "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
          monthsShort: "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
          weekdays: "日曜日_月曜日_火曜日_水曜日_木曜日_金曜日_土曜日".split("_"),
          weekdaysShort: "日_月_火_水_木_金_土".split("_"),
          weekdaysMin: "日_月_火_水_木_金_土".split("_"),
          longDateFormat: {
            LT: "Ah時m分",
            LTS: "Ah時m分s秒",
            L: "YYYY/MM/DD",
            LL: "YYYY年M月D日",
            LLL: "YYYY年M月D日Ah時m分",
            LLLL: "YYYY年M月D日Ah時m分 dddd"
          },
          meridiemParse: /午前|午後/i,
          isPM: function(input) {
            return input === "午後";
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 12) {
              return "午前";
            } else {
              return "午後";
            }
          },
          calendar: {
            sameDay: "[今日] LT",
            nextDay: "[明日] LT",
            nextWeek: "[来週]dddd LT",
            lastDay: "[昨日] LT",
            lastWeek: "[前週]dddd LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s後",
            past: "%s前",
            s: "数秒",
            m: "1分",
            mm: "%d分",
            h: "1時間",
            hh: "%d時間",
            d: "1日",
            dd: "%d日",
            M: "1ヶ月",
            MM: "%dヶ月",
            y: "1年",
            yy: "%d年"
          }
        });
        return ja;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/jv.js
  var require_jv = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/jv.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Boso Jowo (jv)
      //! author : Rony Lantip : https://github.com/lantip
      //! reference: http://jv.wikipedia.org/wiki/Basa_Jawa
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var jv = moment.defineLocale("jv", {
          months: "Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_Nopember_Desember".split("_"),
          monthsShort: "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Ags_Sep_Okt_Nop_Des".split("_"),
          weekdays: "Minggu_Senen_Seloso_Rebu_Kemis_Jemuwah_Septu".split("_"),
          weekdaysShort: "Min_Sen_Sel_Reb_Kem_Jem_Sep".split("_"),
          weekdaysMin: "Mg_Sn_Sl_Rb_Km_Jm_Sp".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "HH.mm.ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY [pukul] HH.mm",
            LLLL: "dddd, D MMMM YYYY [pukul] HH.mm"
          },
          meridiemParse: /enjing|siyang|sonten|ndalu/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "enjing") {
              return hour;
            } else if (meridiem === "siyang") {
              return hour >= 11 ? hour : hour + 12;
            } else if (meridiem === "sonten" || meridiem === "ndalu") {
              return hour + 12;
            }
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 11) {
              return "enjing";
            } else if (hours < 15) {
              return "siyang";
            } else if (hours < 19) {
              return "sonten";
            } else {
              return "ndalu";
            }
          },
          calendar: {
            sameDay: "[Dinten puniko pukul] LT",
            nextDay: "[Mbenjang pukul] LT",
            nextWeek: "dddd [pukul] LT",
            lastDay: "[Kala wingi pukul] LT",
            lastWeek: "dddd [kepengker pukul] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "wonten ing %s",
            past: "%s ingkang kepengker",
            s: "sawetawis detik",
            m: "setunggal menit",
            mm: "%d menit",
            h: "setunggal jam",
            hh: "%d jam",
            d: "sedinten",
            dd: "%d dinten",
            M: "sewulan",
            MM: "%d wulan",
            y: "setaun",
            yy: "%d taun"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return jv;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ka.js
  var require_ka = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ka.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Georgian (ka)
      //! author : Irakli Janiashvili : https://github.com/irakli-janiashvili
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "იანვარი_თებერვალი_მარტი_აპრილი_მაისი_ივნისი_ივლისი_აგვისტო_სექტემბერი_ოქტომბერი_ნოემბერი_დეკემბერი".split("_"),
            "accusative": "იანვარს_თებერვალს_მარტს_აპრილის_მაისს_ივნისს_ივლისს_აგვისტს_სექტემბერს_ოქტომბერს_ნოემბერს_დეკემბერს".split("_")
          }, nounCase = /D[oD] *MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function weekdaysCaseReplace(m, format) {
          var weekdays = {
            "nominative": "კვირა_ორშაბათი_სამშაბათი_ოთხშაბათი_ხუთშაბათი_პარასკევი_შაბათი".split("_"),
            "accusative": "კვირას_ორშაბათს_სამშაბათს_ოთხშაბათს_ხუთშაბათს_პარასკევს_შაბათს".split("_")
          }, nounCase = /(წინა|შემდეგ)/.test(format) ? "accusative" : "nominative";
          return weekdays[nounCase][m.day()];
        }
        var ka = moment.defineLocale("ka", {
          months: monthsCaseReplace,
          monthsShort: "იან_თებ_მარ_აპრ_მაი_ივნ_ივლ_აგვ_სექ_ოქტ_ნოე_დეკ".split("_"),
          weekdays: weekdaysCaseReplace,
          weekdaysShort: "კვი_ორშ_სამ_ოთხ_ხუთ_პარ_შაბ".split("_"),
          weekdaysMin: "კვ_ორ_სა_ოთ_ხუ_პა_შა".split("_"),
          longDateFormat: {
            LT: "h:mm A",
            LTS: "h:mm:ss A",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY h:mm A",
            LLLL: "dddd, D MMMM YYYY h:mm A"
          },
          calendar: {
            sameDay: "[დღეს] LT[-ზე]",
            nextDay: "[ხვალ] LT[-ზე]",
            lastDay: "[გუშინ] LT[-ზე]",
            nextWeek: "[შემდეგ] dddd LT[-ზე]",
            lastWeek: "[წინა] dddd LT-ზე",
            sameElse: "L"
          },
          relativeTime: {
            future: function(s) {
              return /(წამი|წუთი|საათი|წელი)/.test(s) ? s.replace(/ი$/, "ში") : s + "ში";
            },
            past: function(s) {
              if (/(წამი|წუთი|საათი|დღე|თვე)/.test(s)) {
                return s.replace(/(ი|ე)$/, "ის წინ");
              }
              if (/წელი/.test(s)) {
                return s.replace(/წელი$/, "წლის წინ");
              }
            },
            s: "რამდენიმე წამი",
            m: "წუთი",
            mm: "%d წუთი",
            h: "საათი",
            hh: "%d საათი",
            d: "დღე",
            dd: "%d დღე",
            M: "თვე",
            MM: "%d თვე",
            y: "წელი",
            yy: "%d წელი"
          },
          ordinalParse: /0|1-ლი|მე-\d{1,2}|\d{1,2}-ე/,
          ordinal: function(number) {
            if (number === 0) {
              return number;
            }
            if (number === 1) {
              return number + "-ლი";
            }
            if (number < 20 || number <= 100 && number % 20 === 0 || number % 100 === 0) {
              return "მე-" + number;
            }
            return number + "-ე";
          },
          week: {
            dow: 1,
            doy: 7
          }
        });
        return ka;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/km.js
  var require_km = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/km.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : khmer (km)
      //! author : Kruy Vanna : https://github.com/kruyvanna
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var km = moment.defineLocale("km", {
          months: "មករា_កុម្ភៈ_មិនា_មេសា_ឧសភា_មិថុនា_កក្កដា_សីហា_កញ្ញា_តុលា_វិច្ឆិកា_ធ្នូ".split("_"),
          monthsShort: "មករា_កុម្ភៈ_មិនា_មេសា_ឧសភា_មិថុនា_កក្កដា_សីហា_កញ្ញា_តុលា_វិច្ឆិកា_ធ្នូ".split("_"),
          weekdays: "អាទិត្យ_ច័ន្ទ_អង្គារ_ពុធ_ព្រហស្បតិ៍_សុក្រ_សៅរ៍".split("_"),
          weekdaysShort: "អាទិត្យ_ច័ន្ទ_អង្គារ_ពុធ_ព្រហស្បតិ៍_សុក្រ_សៅរ៍".split("_"),
          weekdaysMin: "អាទិត្យ_ច័ន្ទ_អង្គារ_ពុធ_ព្រហស្បតិ៍_សុក្រ_សៅរ៍".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[ថ្ងៃនៈ ម៉ោង] LT",
            nextDay: "[ស្អែក ម៉ោង] LT",
            nextWeek: "dddd [ម៉ោង] LT",
            lastDay: "[ម្សិលមិញ ម៉ោង] LT",
            lastWeek: "dddd [សប្តាហ៍មុន] [ម៉ោង] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%sទៀត",
            past: "%sមុន",
            s: "ប៉ុន្មានវិនាទី",
            m: "មួយនាទី",
            mm: "%d នាទី",
            h: "មួយម៉ោង",
            hh: "%d ម៉ោង",
            d: "មួយថ្ងៃ",
            dd: "%d ថ្ងៃ",
            M: "មួយខែ",
            MM: "%d ខែ",
            y: "មួយឆ្នាំ",
            yy: "%d ឆ្នាំ"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return km;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ko.js
  var require_ko = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ko.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : korean (ko)
      //!
      //! authors
      //!
      //! - Kyungwook, Park : https://github.com/kyungw00k
      //! - Jeeeyul Lee <jeeeyul@gmail.com>
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ko = moment.defineLocale("ko", {
          months: "1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split("_"),
          monthsShort: "1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split("_"),
          weekdays: "일요일_월요일_화요일_수요일_목요일_금요일_토요일".split("_"),
          weekdaysShort: "일_월_화_수_목_금_토".split("_"),
          weekdaysMin: "일_월_화_수_목_금_토".split("_"),
          longDateFormat: {
            LT: "A h시 m분",
            LTS: "A h시 m분 s초",
            L: "YYYY.MM.DD",
            LL: "YYYY년 MMMM D일",
            LLL: "YYYY년 MMMM D일 A h시 m분",
            LLLL: "YYYY년 MMMM D일 dddd A h시 m분"
          },
          calendar: {
            sameDay: "오늘 LT",
            nextDay: "내일 LT",
            nextWeek: "dddd LT",
            lastDay: "어제 LT",
            lastWeek: "지난주 dddd LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s 후",
            past: "%s 전",
            s: "몇초",
            ss: "%d초",
            m: "일분",
            mm: "%d분",
            h: "한시간",
            hh: "%d시간",
            d: "하루",
            dd: "%d일",
            M: "한달",
            MM: "%d달",
            y: "일년",
            yy: "%d년"
          },
          ordinalParse: /\d{1,2}일/,
          ordinal: "%d일",
          meridiemParse: /오전|오후/,
          isPM: function(token) {
            return token === "오후";
          },
          meridiem: function(hour, minute, isUpper) {
            return hour < 12 ? "오전" : "오후";
          }
        });
        return ko;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/lb.js
  var require_lb = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/lb.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Luxembourgish (lb)
      //! author : mweimerskirch : https://github.com/mweimerskirch, David Raison : https://github.com/kwisatz
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var format = {
            "m": ["eng Minutt", "enger Minutt"],
            "h": ["eng Stonn", "enger Stonn"],
            "d": ["een Dag", "engem Dag"],
            "M": ["ee Mount", "engem Mount"],
            "y": ["ee Joer", "engem Joer"]
          };
          return withoutSuffix ? format[key][0] : format[key][1];
        }
        function processFutureTime(string) {
          var number = string.substr(0, string.indexOf(" "));
          if (eifelerRegelAppliesToNumber(number)) {
            return "a " + string;
          }
          return "an " + string;
        }
        function processPastTime(string) {
          var number = string.substr(0, string.indexOf(" "));
          if (eifelerRegelAppliesToNumber(number)) {
            return "viru " + string;
          }
          return "virun " + string;
        }
        function eifelerRegelAppliesToNumber(number) {
          number = parseInt(number, 10);
          if (isNaN(number)) {
            return false;
          }
          if (number < 0) {
            return true;
          } else if (number < 10) {
            if (4 <= number && number <= 7) {
              return true;
            }
            return false;
          } else if (number < 100) {
            var lastDigit = number % 10, firstDigit = number / 10;
            if (lastDigit === 0) {
              return eifelerRegelAppliesToNumber(firstDigit);
            }
            return eifelerRegelAppliesToNumber(lastDigit);
          } else if (number < 1e4) {
            while (number >= 10) {
              number = number / 10;
            }
            return eifelerRegelAppliesToNumber(number);
          } else {
            number = number / 1e3;
            return eifelerRegelAppliesToNumber(number);
          }
        }
        var lb = moment.defineLocale("lb", {
          months: "Januar_Februar_Mäerz_Abrëll_Mee_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),
          monthsShort: "Jan._Febr._Mrz._Abr._Mee_Jun._Jul._Aug._Sept._Okt._Nov._Dez.".split("_"),
          weekdays: "Sonndeg_Méindeg_Dënschdeg_Mëttwoch_Donneschdeg_Freideg_Samschdeg".split("_"),
          weekdaysShort: "So._Mé._Dë._Më._Do._Fr._Sa.".split("_"),
          weekdaysMin: "So_Mé_Dë_Më_Do_Fr_Sa".split("_"),
          longDateFormat: {
            LT: "H:mm [Auer]",
            LTS: "H:mm:ss [Auer]",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm [Auer]",
            LLLL: "dddd, D. MMMM YYYY H:mm [Auer]"
          },
          calendar: {
            sameDay: "[Haut um] LT",
            sameElse: "L",
            nextDay: "[Muer um] LT",
            nextWeek: "dddd [um] LT",
            lastDay: "[Gëschter um] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 2:
                case 4:
                  return "[Leschten] dddd [um] LT";
                default:
                  return "[Leschte] dddd [um] LT";
              }
            }
          },
          relativeTime: {
            future: processFutureTime,
            past: processPastTime,
            s: "e puer Sekonnen",
            m: processRelativeTime,
            mm: "%d Minutten",
            h: processRelativeTime,
            hh: "%d Stonnen",
            d: processRelativeTime,
            dd: "%d Deeg",
            M: processRelativeTime,
            MM: "%d Méint",
            y: processRelativeTime,
            yy: "%d Joer"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return lb;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/lt.js
  var require_lt = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/lt.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Lithuanian (lt)
      //! author : Mindaugas Mozūras : https://github.com/mmozuras
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var units = {
          "m": "minutė_minutės_minutę",
          "mm": "minutės_minučių_minutes",
          "h": "valanda_valandos_valandą",
          "hh": "valandos_valandų_valandas",
          "d": "diena_dienos_dieną",
          "dd": "dienos_dienų_dienas",
          "M": "mėnuo_mėnesio_mėnesį",
          "MM": "mėnesiai_mėnesių_mėnesius",
          "y": "metai_metų_metus",
          "yy": "metai_metų_metus"
        }, weekDays = "sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis".split("_");
        function translateSeconds(number, withoutSuffix, key, isFuture) {
          if (withoutSuffix) {
            return "kelios sekundės";
          } else {
            return isFuture ? "kelių sekundžių" : "kelias sekundes";
          }
        }
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis".split("_"),
            "accusative": "sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio".split("_")
          }, nounCase = /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function translateSingular(number, withoutSuffix, key, isFuture) {
          return withoutSuffix ? forms(key)[0] : isFuture ? forms(key)[1] : forms(key)[2];
        }
        function special(number) {
          return number % 10 === 0 || number > 10 && number < 20;
        }
        function forms(key) {
          return units[key].split("_");
        }
        function translate(number, withoutSuffix, key, isFuture) {
          var result = number + " ";
          if (number === 1) {
            return result + translateSingular(number, withoutSuffix, key[0], isFuture);
          } else if (withoutSuffix) {
            return result + (special(number) ? forms(key)[1] : forms(key)[0]);
          } else {
            if (isFuture) {
              return result + forms(key)[1];
            } else {
              return result + (special(number) ? forms(key)[1] : forms(key)[2]);
            }
          }
        }
        function relativeWeekDay(moment2, format) {
          var nominative = format.indexOf("dddd HH:mm") === -1, weekDay = weekDays[moment2.day()];
          return nominative ? weekDay : weekDay.substring(0, weekDay.length - 2) + "į";
        }
        var lt = moment.defineLocale("lt", {
          months: monthsCaseReplace,
          monthsShort: "sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd".split("_"),
          weekdays: relativeWeekDay,
          weekdaysShort: "Sek_Pir_Ant_Tre_Ket_Pen_Šeš".split("_"),
          weekdaysMin: "S_P_A_T_K_Pn_Š".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "YYYY-MM-DD",
            LL: "YYYY [m.] MMMM D [d.]",
            LLL: "YYYY [m.] MMMM D [d.], HH:mm [val.]",
            LLLL: "YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]",
            l: "YYYY-MM-DD",
            ll: "YYYY [m.] MMMM D [d.]",
            lll: "YYYY [m.] MMMM D [d.], HH:mm [val.]",
            llll: "YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]"
          },
          calendar: {
            sameDay: "[Šiandien] LT",
            nextDay: "[Rytoj] LT",
            nextWeek: "dddd LT",
            lastDay: "[Vakar] LT",
            lastWeek: "[Praėjusį] dddd LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "po %s",
            past: "prieš %s",
            s: translateSeconds,
            m: translateSingular,
            mm: translate,
            h: translateSingular,
            hh: translate,
            d: translateSingular,
            dd: translate,
            M: translateSingular,
            MM: translate,
            y: translateSingular,
            yy: translate
          },
          ordinalParse: /\d{1,2}-oji/,
          ordinal: function(number) {
            return number + "-oji";
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return lt;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/lv.js
  var require_lv = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/lv.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : latvian (lv)
      //! author : Kristaps Karlsons : https://github.com/skakri
      //! author : Jānis Elmeris : https://github.com/JanisE
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var units = {
          "m": "minūtes_minūtēm_minūte_minūtes".split("_"),
          "mm": "minūtes_minūtēm_minūte_minūtes".split("_"),
          "h": "stundas_stundām_stunda_stundas".split("_"),
          "hh": "stundas_stundām_stunda_stundas".split("_"),
          "d": "dienas_dienām_diena_dienas".split("_"),
          "dd": "dienas_dienām_diena_dienas".split("_"),
          "M": "mēneša_mēnešiem_mēnesis_mēneši".split("_"),
          "MM": "mēneša_mēnešiem_mēnesis_mēneši".split("_"),
          "y": "gada_gadiem_gads_gadi".split("_"),
          "yy": "gada_gadiem_gads_gadi".split("_")
        };
        function format(forms, number, withoutSuffix) {
          if (withoutSuffix) {
            return number % 10 === 1 && number !== 11 ? forms[2] : forms[3];
          } else {
            return number % 10 === 1 && number !== 11 ? forms[0] : forms[1];
          }
        }
        function relativeTimeWithPlural(number, withoutSuffix, key) {
          return number + " " + format(units[key], number, withoutSuffix);
        }
        function relativeTimeWithSingular(number, withoutSuffix, key) {
          return format(units[key], number, withoutSuffix);
        }
        function relativeSeconds(number, withoutSuffix) {
          return withoutSuffix ? "dažas sekundes" : "dažām sekundēm";
        }
        var lv = moment.defineLocale("lv", {
          months: "janvāris_februāris_marts_aprīlis_maijs_jūnijs_jūlijs_augusts_septembris_oktobris_novembris_decembris".split("_"),
          monthsShort: "jan_feb_mar_apr_mai_jūn_jūl_aug_sep_okt_nov_dec".split("_"),
          weekdays: "svētdiena_pirmdiena_otrdiena_trešdiena_ceturtdiena_piektdiena_sestdiena".split("_"),
          weekdaysShort: "Sv_P_O_T_C_Pk_S".split("_"),
          weekdaysMin: "Sv_P_O_T_C_Pk_S".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY.",
            LL: "YYYY. [gada] D. MMMM",
            LLL: "YYYY. [gada] D. MMMM, HH:mm",
            LLLL: "YYYY. [gada] D. MMMM, dddd, HH:mm"
          },
          calendar: {
            sameDay: "[Šodien pulksten] LT",
            nextDay: "[Rīt pulksten] LT",
            nextWeek: "dddd [pulksten] LT",
            lastDay: "[Vakar pulksten] LT",
            lastWeek: "[Pagājušā] dddd [pulksten] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "pēc %s",
            past: "pirms %s",
            s: relativeSeconds,
            m: relativeTimeWithSingular,
            mm: relativeTimeWithPlural,
            h: relativeTimeWithSingular,
            hh: relativeTimeWithPlural,
            d: relativeTimeWithSingular,
            dd: relativeTimeWithPlural,
            M: relativeTimeWithSingular,
            MM: relativeTimeWithPlural,
            y: relativeTimeWithSingular,
            yy: relativeTimeWithPlural
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return lv;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/me.js
  var require_me = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/me.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Montenegrin (me)
      //! author : Miodrag Nikač <miodrag@restartit.me> : https://github.com/miodragnikac
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var translator = {
          words: {
            //Different grammatical cases
            m: ["jedan minut", "jednog minuta"],
            mm: ["minut", "minuta", "minuta"],
            h: ["jedan sat", "jednog sata"],
            hh: ["sat", "sata", "sati"],
            dd: ["dan", "dana", "dana"],
            MM: ["mjesec", "mjeseca", "mjeseci"],
            yy: ["godina", "godine", "godina"]
          },
          correctGrammaticalCase: function(number, wordKey) {
            return number === 1 ? wordKey[0] : number >= 2 && number <= 4 ? wordKey[1] : wordKey[2];
          },
          translate: function(number, withoutSuffix, key) {
            var wordKey = translator.words[key];
            if (key.length === 1) {
              return withoutSuffix ? wordKey[0] : wordKey[1];
            } else {
              return number + " " + translator.correctGrammaticalCase(number, wordKey);
            }
          }
        };
        var me = moment.defineLocale("me", {
          months: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
          monthsShort: ["jan.", "feb.", "mar.", "apr.", "maj", "jun", "jul", "avg.", "sep.", "okt.", "nov.", "dec."],
          weekdays: ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"],
          weekdaysShort: ["ned.", "pon.", "uto.", "sri.", "čet.", "pet.", "sub."],
          weekdaysMin: ["ne", "po", "ut", "sr", "če", "pe", "su"],
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[danas u] LT",
            nextDay: "[sjutra u] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[u] [nedjelju] [u] LT";
                case 3:
                  return "[u] [srijedu] [u] LT";
                case 6:
                  return "[u] [subotu] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[u] dddd [u] LT";
              }
            },
            lastDay: "[juče u] LT",
            lastWeek: function() {
              var lastWeekDays = [
                "[prošle] [nedjelje] [u] LT",
                "[prošlog] [ponedjeljka] [u] LT",
                "[prošlog] [utorka] [u] LT",
                "[prošle] [srijede] [u] LT",
                "[prošlog] [četvrtka] [u] LT",
                "[prošlog] [petka] [u] LT",
                "[prošle] [subote] [u] LT"
              ];
              return lastWeekDays[this.day()];
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "prije %s",
            s: "nekoliko sekundi",
            m: translator.translate,
            mm: translator.translate,
            h: translator.translate,
            hh: translator.translate,
            d: "dan",
            dd: translator.translate,
            M: "mjesec",
            MM: translator.translate,
            y: "godinu",
            yy: translator.translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return me;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/mk.js
  var require_mk = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/mk.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : macedonian (mk)
      //! author : Borislav Mickov : https://github.com/B0k0
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var mk = moment.defineLocale("mk", {
          months: "јануари_февруари_март_април_мај_јуни_јули_август_септември_октомври_ноември_декември".split("_"),
          monthsShort: "јан_фев_мар_апр_мај_јун_јул_авг_сеп_окт_ное_дек".split("_"),
          weekdays: "недела_понеделник_вторник_среда_четврток_петок_сабота".split("_"),
          weekdaysShort: "нед_пон_вто_сре_чет_пет_саб".split("_"),
          weekdaysMin: "нe_пo_вт_ср_че_пе_сa".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "D.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY H:mm",
            LLLL: "dddd, D MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[Денес во] LT",
            nextDay: "[Утре во] LT",
            nextWeek: "dddd [во] LT",
            lastDay: "[Вчера во] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                case 6:
                  return "[Во изминатата] dddd [во] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[Во изминатиот] dddd [во] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "после %s",
            past: "пред %s",
            s: "неколку секунди",
            m: "минута",
            mm: "%d минути",
            h: "час",
            hh: "%d часа",
            d: "ден",
            dd: "%d дена",
            M: "месец",
            MM: "%d месеци",
            y: "година",
            yy: "%d години"
          },
          ordinalParse: /\d{1,2}-(ев|ен|ти|ви|ри|ми)/,
          ordinal: function(number) {
            var lastDigit = number % 10, last2Digits = number % 100;
            if (number === 0) {
              return number + "-ев";
            } else if (last2Digits === 0) {
              return number + "-ен";
            } else if (last2Digits > 10 && last2Digits < 20) {
              return number + "-ти";
            } else if (lastDigit === 1) {
              return number + "-ви";
            } else if (lastDigit === 2) {
              return number + "-ри";
            } else if (lastDigit === 7 || lastDigit === 8) {
              return number + "-ми";
            } else {
              return number + "-ти";
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return mk;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ml.js
  var require_ml = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ml.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : malayalam (ml)
      //! author : Floyd Pink : https://github.com/floydpink
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ml = moment.defineLocale("ml", {
          months: "ജനുവരി_ഫെബ്രുവരി_മാർച്ച്_ഏപ്രിൽ_മേയ്_ജൂൺ_ജൂലൈ_ഓഗസ്റ്റ്_സെപ്റ്റംബർ_ഒക്ടോബർ_നവംബർ_ഡിസംബർ".split("_"),
          monthsShort: "ജനു._ഫെബ്രു._മാർ._ഏപ്രി._മേയ്_ജൂൺ_ജൂലൈ._ഓഗ._സെപ്റ്റ._ഒക്ടോ._നവം._ഡിസം.".split("_"),
          weekdays: "ഞായറാഴ്ച_തിങ്കളാഴ്ച_ചൊവ്വാഴ്ച_ബുധനാഴ്ച_വ്യാഴാഴ്ച_വെള്ളിയാഴ്ച_ശനിയാഴ്ച".split("_"),
          weekdaysShort: "ഞായർ_തിങ്കൾ_ചൊവ്വ_ബുധൻ_വ്യാഴം_വെള്ളി_ശനി".split("_"),
          weekdaysMin: "ഞാ_തി_ചൊ_ബു_വ്യാ_വെ_ശ".split("_"),
          longDateFormat: {
            LT: "A h:mm -നു",
            LTS: "A h:mm:ss -നു",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, A h:mm -നു",
            LLLL: "dddd, D MMMM YYYY, A h:mm -നു"
          },
          calendar: {
            sameDay: "[ഇന്ന്] LT",
            nextDay: "[നാളെ] LT",
            nextWeek: "dddd, LT",
            lastDay: "[ഇന്നലെ] LT",
            lastWeek: "[കഴിഞ്ഞ] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s കഴിഞ്ഞ്",
            past: "%s മുൻപ്",
            s: "അൽപ നിമിഷങ്ങൾ",
            m: "ഒരു മിനിറ്റ്",
            mm: "%d മിനിറ്റ്",
            h: "ഒരു മണിക്കൂർ",
            hh: "%d മണിക്കൂർ",
            d: "ഒരു ദിവസം",
            dd: "%d ദിവസം",
            M: "ഒരു മാസം",
            MM: "%d മാസം",
            y: "ഒരു വർഷം",
            yy: "%d വർഷം"
          },
          meridiemParse: /രാത്രി|രാവിലെ|ഉച്ച കഴിഞ്ഞ്|വൈകുന്നേരം|രാത്രി/i,
          isPM: function(input) {
            return /^(ഉച്ച കഴിഞ്ഞ്|വൈകുന്നേരം|രാത്രി)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "രാത്രി";
            } else if (hour < 12) {
              return "രാവിലെ";
            } else if (hour < 17) {
              return "ഉച്ച കഴിഞ്ഞ്";
            } else if (hour < 20) {
              return "വൈകുന്നേരം";
            } else {
              return "രാത്രി";
            }
          }
        });
        return ml;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/mr.js
  var require_mr = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/mr.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Marathi (mr)
      //! author : Harshad Kale : https://github.com/kalehv
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "१",
          "2": "२",
          "3": "३",
          "4": "४",
          "5": "५",
          "6": "६",
          "7": "७",
          "8": "८",
          "9": "९",
          "0": "०"
        }, numberMap = {
          "१": "1",
          "२": "2",
          "३": "3",
          "४": "4",
          "५": "5",
          "६": "6",
          "७": "7",
          "८": "8",
          "९": "9",
          "०": "0"
        };
        var mr = moment.defineLocale("mr", {
          months: "जानेवारी_फेब्रुवारी_मार्च_एप्रिल_मे_जून_जुलै_ऑगस्ट_सप्टेंबर_ऑक्टोबर_नोव्हेंबर_डिसेंबर".split("_"),
          monthsShort: "जाने._फेब्रु._मार्च._एप्रि._मे._जून._जुलै._ऑग._सप्टें._ऑक्टो._नोव्हें._डिसें.".split("_"),
          weekdays: "रविवार_सोमवार_मंगळवार_बुधवार_गुरूवार_शुक्रवार_शनिवार".split("_"),
          weekdaysShort: "रवि_सोम_मंगळ_बुध_गुरू_शुक्र_शनि".split("_"),
          weekdaysMin: "र_सो_मं_बु_गु_शु_श".split("_"),
          longDateFormat: {
            LT: "A h:mm वाजता",
            LTS: "A h:mm:ss वाजता",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, A h:mm वाजता",
            LLLL: "dddd, D MMMM YYYY, A h:mm वाजता"
          },
          calendar: {
            sameDay: "[आज] LT",
            nextDay: "[उद्या] LT",
            nextWeek: "dddd, LT",
            lastDay: "[काल] LT",
            lastWeek: "[मागील] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s नंतर",
            past: "%s पूर्वी",
            s: "सेकंद",
            m: "एक मिनिट",
            mm: "%d मिनिटे",
            h: "एक तास",
            hh: "%d तास",
            d: "एक दिवस",
            dd: "%d दिवस",
            M: "एक महिना",
            MM: "%d महिने",
            y: "एक वर्ष",
            yy: "%d वर्षे"
          },
          preparse: function(string) {
            return string.replace(/[१२३४५६७८९०]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          meridiemParse: /रात्री|सकाळी|दुपारी|सायंकाळी/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "रात्री") {
              return hour < 4 ? hour : hour + 12;
            } else if (meridiem === "सकाळी") {
              return hour;
            } else if (meridiem === "दुपारी") {
              return hour >= 10 ? hour : hour + 12;
            } else if (meridiem === "सायंकाळी") {
              return hour + 12;
            }
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "रात्री";
            } else if (hour < 10) {
              return "सकाळी";
            } else if (hour < 17) {
              return "दुपारी";
            } else if (hour < 20) {
              return "सायंकाळी";
            } else {
              return "रात्री";
            }
          },
          week: {
            dow: 0,
            // Sunday is the first day of the week.
            doy: 6
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return mr;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ms-my.js
  var require_ms_my = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ms-my.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Bahasa Malaysia (ms-MY)
      //! author : Weldan Jamili : https://github.com/weldan
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ms_my = moment.defineLocale("ms-my", {
          months: "Januari_Februari_Mac_April_Mei_Jun_Julai_Ogos_September_Oktober_November_Disember".split("_"),
          monthsShort: "Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ogs_Sep_Okt_Nov_Dis".split("_"),
          weekdays: "Ahad_Isnin_Selasa_Rabu_Khamis_Jumaat_Sabtu".split("_"),
          weekdaysShort: "Ahd_Isn_Sel_Rab_Kha_Jum_Sab".split("_"),
          weekdaysMin: "Ah_Is_Sl_Rb_Km_Jm_Sb".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "HH.mm.ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY [pukul] HH.mm",
            LLLL: "dddd, D MMMM YYYY [pukul] HH.mm"
          },
          meridiemParse: /pagi|tengahari|petang|malam/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "pagi") {
              return hour;
            } else if (meridiem === "tengahari") {
              return hour >= 11 ? hour : hour + 12;
            } else if (meridiem === "petang" || meridiem === "malam") {
              return hour + 12;
            }
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 11) {
              return "pagi";
            } else if (hours < 15) {
              return "tengahari";
            } else if (hours < 19) {
              return "petang";
            } else {
              return "malam";
            }
          },
          calendar: {
            sameDay: "[Hari ini pukul] LT",
            nextDay: "[Esok pukul] LT",
            nextWeek: "dddd [pukul] LT",
            lastDay: "[Kelmarin pukul] LT",
            lastWeek: "dddd [lepas pukul] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dalam %s",
            past: "%s yang lepas",
            s: "beberapa saat",
            m: "seminit",
            mm: "%d minit",
            h: "sejam",
            hh: "%d jam",
            d: "sehari",
            dd: "%d hari",
            M: "sebulan",
            MM: "%d bulan",
            y: "setahun",
            yy: "%d tahun"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ms_my;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ms.js
  var require_ms = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ms.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Bahasa Malaysia (ms-MY)
      //! author : Weldan Jamili : https://github.com/weldan
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ms = moment.defineLocale("ms", {
          months: "Januari_Februari_Mac_April_Mei_Jun_Julai_Ogos_September_Oktober_November_Disember".split("_"),
          monthsShort: "Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ogs_Sep_Okt_Nov_Dis".split("_"),
          weekdays: "Ahad_Isnin_Selasa_Rabu_Khamis_Jumaat_Sabtu".split("_"),
          weekdaysShort: "Ahd_Isn_Sel_Rab_Kha_Jum_Sab".split("_"),
          weekdaysMin: "Ah_Is_Sl_Rb_Km_Jm_Sb".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "HH.mm.ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY [pukul] HH.mm",
            LLLL: "dddd, D MMMM YYYY [pukul] HH.mm"
          },
          meridiemParse: /pagi|tengahari|petang|malam/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "pagi") {
              return hour;
            } else if (meridiem === "tengahari") {
              return hour >= 11 ? hour : hour + 12;
            } else if (meridiem === "petang" || meridiem === "malam") {
              return hour + 12;
            }
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours < 11) {
              return "pagi";
            } else if (hours < 15) {
              return "tengahari";
            } else if (hours < 19) {
              return "petang";
            } else {
              return "malam";
            }
          },
          calendar: {
            sameDay: "[Hari ini pukul] LT",
            nextDay: "[Esok pukul] LT",
            nextWeek: "dddd [pukul] LT",
            lastDay: "[Kelmarin pukul] LT",
            lastWeek: "dddd [lepas pukul] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dalam %s",
            past: "%s yang lepas",
            s: "beberapa saat",
            m: "seminit",
            mm: "%d minit",
            h: "sejam",
            hh: "%d jam",
            d: "sehari",
            dd: "%d hari",
            M: "sebulan",
            MM: "%d bulan",
            y: "setahun",
            yy: "%d tahun"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ms;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/my.js
  var require_my = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/my.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Burmese (my)
      //! author : Squar team, mysquar.com
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "၁",
          "2": "၂",
          "3": "၃",
          "4": "၄",
          "5": "၅",
          "6": "၆",
          "7": "၇",
          "8": "၈",
          "9": "၉",
          "0": "၀"
        }, numberMap = {
          "၁": "1",
          "၂": "2",
          "၃": "3",
          "၄": "4",
          "၅": "5",
          "၆": "6",
          "၇": "7",
          "၈": "8",
          "၉": "9",
          "၀": "0"
        };
        var my = moment.defineLocale("my", {
          months: "ဇန်နဝါရီ_ဖေဖော်ဝါရီ_မတ်_ဧပြီ_မေ_ဇွန်_ဇူလိုင်_သြဂုတ်_စက်တင်ဘာ_အောက်တိုဘာ_နိုဝင်ဘာ_ဒီဇင်ဘာ".split("_"),
          monthsShort: "ဇန်_ဖေ_မတ်_ပြီ_မေ_ဇွန်_လိုင်_သြ_စက်_အောက်_နို_ဒီ".split("_"),
          weekdays: "တနင်္ဂနွေ_တနင်္လာ_အင်္ဂါ_ဗုဒ္ဓဟူး_ကြာသပတေး_သောကြာ_စနေ".split("_"),
          weekdaysShort: "နွေ_လာ_ဂါ_ဟူး_ကြာ_သော_နေ".split("_"),
          weekdaysMin: "နွေ_လာ_ဂါ_ဟူး_ကြာ_သော_နေ".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[ယနေ.] LT [မှာ]",
            nextDay: "[မနက်ဖြန်] LT [မှာ]",
            nextWeek: "dddd LT [မှာ]",
            lastDay: "[မနေ.က] LT [မှာ]",
            lastWeek: "[ပြီးခဲ့သော] dddd LT [မှာ]",
            sameElse: "L"
          },
          relativeTime: {
            future: "လာမည့် %s မှာ",
            past: "လွန်ခဲ့သော %s က",
            s: "စက္ကန်.အနည်းငယ်",
            m: "တစ်မိနစ်",
            mm: "%d မိနစ်",
            h: "တစ်နာရီ",
            hh: "%d နာရီ",
            d: "တစ်ရက်",
            dd: "%d ရက်",
            M: "တစ်လ",
            MM: "%d လ",
            y: "တစ်နှစ်",
            yy: "%d နှစ်"
          },
          preparse: function(string) {
            return string.replace(/[၁၂၃၄၅၆၇၈၉၀]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return my;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/nb.js
  var require_nb = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/nb.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : norwegian bokmål (nb)
      //! authors : Espen Hovlandsdal : https://github.com/rexxars
      //!           Sigurd Gartmann : https://github.com/sigurdga
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var nb = moment.defineLocale("nb", {
          months: "januar_februar_mars_april_mai_juni_juli_august_september_oktober_november_desember".split("_"),
          monthsShort: "jan_feb_mar_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_"),
          weekdays: "søndag_mandag_tirsdag_onsdag_torsdag_fredag_lørdag".split("_"),
          weekdaysShort: "søn_man_tirs_ons_tors_fre_lør".split("_"),
          weekdaysMin: "sø_ma_ti_on_to_fr_lø".split("_"),
          longDateFormat: {
            LT: "H.mm",
            LTS: "H.mm.ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY [kl.] H.mm",
            LLLL: "dddd D. MMMM YYYY [kl.] H.mm"
          },
          calendar: {
            sameDay: "[i dag kl.] LT",
            nextDay: "[i morgen kl.] LT",
            nextWeek: "dddd [kl.] LT",
            lastDay: "[i går kl.] LT",
            lastWeek: "[forrige] dddd [kl.] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "om %s",
            past: "for %s siden",
            s: "noen sekunder",
            m: "ett minutt",
            mm: "%d minutter",
            h: "en time",
            hh: "%d timer",
            d: "en dag",
            dd: "%d dager",
            M: "en måned",
            MM: "%d måneder",
            y: "ett år",
            yy: "%d år"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return nb;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ne.js
  var require_ne = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ne.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : nepali/nepalese
      //! author : suvash : https://github.com/suvash
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var symbolMap = {
          "1": "१",
          "2": "२",
          "3": "३",
          "4": "४",
          "5": "५",
          "6": "६",
          "7": "७",
          "8": "८",
          "9": "९",
          "0": "०"
        }, numberMap = {
          "१": "1",
          "२": "2",
          "३": "3",
          "४": "4",
          "५": "5",
          "६": "6",
          "७": "7",
          "८": "8",
          "९": "9",
          "०": "0"
        };
        var ne = moment.defineLocale("ne", {
          months: "जनवरी_फेब्रुवरी_मार्च_अप्रिल_मई_जुन_जुलाई_अगष्ट_सेप्टेम्बर_अक्टोबर_नोभेम्बर_डिसेम्बर".split("_"),
          monthsShort: "जन._फेब्रु._मार्च_अप्रि._मई_जुन_जुलाई._अग._सेप्ट._अक्टो._नोभे._डिसे.".split("_"),
          weekdays: "आइतबार_सोमबार_मङ्गलबार_बुधबार_बिहिबार_शुक्रबार_शनिबार".split("_"),
          weekdaysShort: "आइत._सोम._मङ्गल._बुध._बिहि._शुक्र._शनि.".split("_"),
          weekdaysMin: "आइ._सो._मङ्_बु._बि._शु._श.".split("_"),
          longDateFormat: {
            LT: "Aको h:mm बजे",
            LTS: "Aको h:mm:ss बजे",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, Aको h:mm बजे",
            LLLL: "dddd, D MMMM YYYY, Aको h:mm बजे"
          },
          preparse: function(string) {
            return string.replace(/[१२३४५६७८९०]/g, function(match) {
              return numberMap[match];
            });
          },
          postformat: function(string) {
            return string.replace(/\d/g, function(match) {
              return symbolMap[match];
            });
          },
          meridiemParse: /राती|बिहान|दिउँसो|बेलुका|साँझ|राती/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "राती") {
              return hour < 3 ? hour : hour + 12;
            } else if (meridiem === "बिहान") {
              return hour;
            } else if (meridiem === "दिउँसो") {
              return hour >= 10 ? hour : hour + 12;
            } else if (meridiem === "बेलुका" || meridiem === "साँझ") {
              return hour + 12;
            }
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 3) {
              return "राती";
            } else if (hour < 10) {
              return "बिहान";
            } else if (hour < 15) {
              return "दिउँसो";
            } else if (hour < 18) {
              return "बेलुका";
            } else if (hour < 20) {
              return "साँझ";
            } else {
              return "राती";
            }
          },
          calendar: {
            sameDay: "[आज] LT",
            nextDay: "[भोली] LT",
            nextWeek: "[आउँदो] dddd[,] LT",
            lastDay: "[हिजो] LT",
            lastWeek: "[गएको] dddd[,] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%sमा",
            past: "%s अगाडी",
            s: "केही समय",
            m: "एक मिनेट",
            mm: "%d मिनेट",
            h: "एक घण्टा",
            hh: "%d घण्टा",
            d: "एक दिन",
            dd: "%d दिन",
            M: "एक महिना",
            MM: "%d महिना",
            y: "एक बर्ष",
            yy: "%d बर्ष"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ne;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/nl.js
  var require_nl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/nl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : dutch (nl)
      //! author : Joris Röling : https://github.com/jjupiter
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var monthsShortWithDots = "jan._feb._mrt._apr._mei_jun._jul._aug._sep._okt._nov._dec.".split("_"), monthsShortWithoutDots = "jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_");
        var nl = moment.defineLocale("nl", {
          months: "januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split("_"),
          monthsShort: function(m, format) {
            if (/-MMM-/.test(format)) {
              return monthsShortWithoutDots[m.month()];
            } else {
              return monthsShortWithDots[m.month()];
            }
          },
          weekdays: "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split("_"),
          weekdaysShort: "zo._ma._di._wo._do._vr._za.".split("_"),
          weekdaysMin: "Zo_Ma_Di_Wo_Do_Vr_Za".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD-MM-YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[vandaag om] LT",
            nextDay: "[morgen om] LT",
            nextWeek: "dddd [om] LT",
            lastDay: "[gisteren om] LT",
            lastWeek: "[afgelopen] dddd [om] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "over %s",
            past: "%s geleden",
            s: "een paar seconden",
            m: "één minuut",
            mm: "%d minuten",
            h: "één uur",
            hh: "%d uur",
            d: "één dag",
            dd: "%d dagen",
            M: "één maand",
            MM: "%d maanden",
            y: "één jaar",
            yy: "%d jaar"
          },
          ordinalParse: /\d{1,2}(ste|de)/,
          ordinal: function(number) {
            return number + (number === 1 || number === 8 || number >= 20 ? "ste" : "de");
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return nl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/nn.js
  var require_nn = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/nn.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : norwegian nynorsk (nn)
      //! author : https://github.com/mechuwind
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var nn = moment.defineLocale("nn", {
          months: "januar_februar_mars_april_mai_juni_juli_august_september_oktober_november_desember".split("_"),
          monthsShort: "jan_feb_mar_apr_mai_jun_jul_aug_sep_okt_nov_des".split("_"),
          weekdays: "sundag_måndag_tysdag_onsdag_torsdag_fredag_laurdag".split("_"),
          weekdaysShort: "sun_mån_tys_ons_tor_fre_lau".split("_"),
          weekdaysMin: "su_må_ty_on_to_fr_lø".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[I dag klokka] LT",
            nextDay: "[I morgon klokka] LT",
            nextWeek: "dddd [klokka] LT",
            lastDay: "[I går klokka] LT",
            lastWeek: "[Føregåande] dddd [klokka] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "om %s",
            past: "for %s sidan",
            s: "nokre sekund",
            m: "eit minutt",
            mm: "%d minutt",
            h: "ein time",
            hh: "%d timar",
            d: "ein dag",
            dd: "%d dagar",
            M: "ein månad",
            MM: "%d månader",
            y: "eit år",
            yy: "%d år"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return nn;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/pl.js
  var require_pl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/pl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : polish (pl)
      //! author : Rafal Hirsz : https://github.com/evoL
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var monthsNominative = "styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split("_"), monthsSubjective = "stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split("_");
        function plural(n) {
          return n % 10 < 5 && n % 10 > 1 && ~~(n / 10) % 10 !== 1;
        }
        function translate(number, withoutSuffix, key) {
          var result = number + " ";
          switch (key) {
            case "m":
              return withoutSuffix ? "minuta" : "minutę";
            case "mm":
              return result + (plural(number) ? "minuty" : "minut");
            case "h":
              return withoutSuffix ? "godzina" : "godzinę";
            case "hh":
              return result + (plural(number) ? "godziny" : "godzin");
            case "MM":
              return result + (plural(number) ? "miesiące" : "miesięcy");
            case "yy":
              return result + (plural(number) ? "lata" : "lat");
          }
        }
        var pl = moment.defineLocale("pl", {
          months: function(momentToFormat, format) {
            if (format === "") {
              return "(" + monthsSubjective[momentToFormat.month()] + "|" + monthsNominative[momentToFormat.month()] + ")";
            } else if (/D MMMM/.test(format)) {
              return monthsSubjective[momentToFormat.month()];
            } else {
              return monthsNominative[momentToFormat.month()];
            }
          },
          monthsShort: "sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"),
          weekdays: "niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split("_"),
          weekdaysShort: "nie_pon_wt_śr_czw_pt_sb".split("_"),
          weekdaysMin: "N_Pn_Wt_Śr_Cz_Pt_So".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Dziś o] LT",
            nextDay: "[Jutro o] LT",
            nextWeek: "[W] dddd [o] LT",
            lastDay: "[Wczoraj o] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[W zeszłą niedzielę o] LT";
                case 3:
                  return "[W zeszłą środę o] LT";
                case 6:
                  return "[W zeszłą sobotę o] LT";
                default:
                  return "[W zeszły] dddd [o] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "%s temu",
            s: "kilka sekund",
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: "1 dzień",
            dd: "%d dni",
            M: "miesiąc",
            MM: translate,
            y: "rok",
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return pl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/pt-br.js
  var require_pt_br = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/pt-br.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : brazilian portuguese (pt-br)
      //! author : Caio Ribeiro Pereira : https://github.com/caio-ribeiro-pereira
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var pt_br = moment.defineLocale("pt-br", {
          months: "Janeiro_Fevereiro_Março_Abril_Maio_Junho_Julho_Agosto_Setembro_Outubro_Novembro_Dezembro".split("_"),
          monthsShort: "Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez".split("_"),
          weekdays: "Domingo_Segunda-Feira_Terça-Feira_Quarta-Feira_Quinta-Feira_Sexta-Feira_Sábado".split("_"),
          weekdaysShort: "Dom_Seg_Ter_Qua_Qui_Sex_Sáb".split("_"),
          weekdaysMin: "Dom_2ª_3ª_4ª_5ª_6ª_Sáb".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D [de] MMMM [de] YYYY",
            LLL: "D [de] MMMM [de] YYYY [às] HH:mm",
            LLLL: "dddd, D [de] MMMM [de] YYYY [às] HH:mm"
          },
          calendar: {
            sameDay: "[Hoje às] LT",
            nextDay: "[Amanhã às] LT",
            nextWeek: "dddd [às] LT",
            lastDay: "[Ontem às] LT",
            lastWeek: function() {
              return this.day() === 0 || this.day() === 6 ? "[Último] dddd [às] LT" : (
                // Saturday + Sunday
                "[Última] dddd [às] LT"
              );
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "em %s",
            past: "%s atrás",
            s: "poucos segundos",
            m: "um minuto",
            mm: "%d minutos",
            h: "uma hora",
            hh: "%d horas",
            d: "um dia",
            dd: "%d dias",
            M: "um mês",
            MM: "%d meses",
            y: "um ano",
            yy: "%d anos"
          },
          ordinalParse: /\d{1,2}º/,
          ordinal: "%dº"
        });
        return pt_br;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/pt.js
  var require_pt = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/pt.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : portuguese (pt)
      //! author : Jefferson : https://github.com/jalex79
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var pt = moment.defineLocale("pt", {
          months: "Janeiro_Fevereiro_Março_Abril_Maio_Junho_Julho_Agosto_Setembro_Outubro_Novembro_Dezembro".split("_"),
          monthsShort: "Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez".split("_"),
          weekdays: "Domingo_Segunda-Feira_Terça-Feira_Quarta-Feira_Quinta-Feira_Sexta-Feira_Sábado".split("_"),
          weekdaysShort: "Dom_Seg_Ter_Qua_Qui_Sex_Sáb".split("_"),
          weekdaysMin: "Dom_2ª_3ª_4ª_5ª_6ª_Sáb".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D [de] MMMM [de] YYYY",
            LLL: "D [de] MMMM [de] YYYY HH:mm",
            LLLL: "dddd, D [de] MMMM [de] YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Hoje às] LT",
            nextDay: "[Amanhã às] LT",
            nextWeek: "dddd [às] LT",
            lastDay: "[Ontem às] LT",
            lastWeek: function() {
              return this.day() === 0 || this.day() === 6 ? "[Último] dddd [às] LT" : (
                // Saturday + Sunday
                "[Última] dddd [às] LT"
              );
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "em %s",
            past: "há %s",
            s: "segundos",
            m: "um minuto",
            mm: "%d minutos",
            h: "uma hora",
            hh: "%d horas",
            d: "um dia",
            dd: "%d dias",
            M: "um mês",
            MM: "%d meses",
            y: "um ano",
            yy: "%d anos"
          },
          ordinalParse: /\d{1,2}º/,
          ordinal: "%dº",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return pt;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ro.js
  var require_ro = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ro.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : romanian (ro)
      //! author : Vlad Gurdiga : https://github.com/gurdiga
      //! author : Valentin Agachi : https://github.com/avaly
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function relativeTimeWithPlural(number, withoutSuffix, key) {
          var format = {
            "mm": "minute",
            "hh": "ore",
            "dd": "zile",
            "MM": "luni",
            "yy": "ani"
          }, separator = " ";
          if (number % 100 >= 20 || number >= 100 && number % 100 === 0) {
            separator = " de ";
          }
          return number + separator + format[key];
        }
        var ro = moment.defineLocale("ro", {
          months: "ianuarie_februarie_martie_aprilie_mai_iunie_iulie_august_septembrie_octombrie_noiembrie_decembrie".split("_"),
          monthsShort: "ian._febr._mart._apr._mai_iun._iul._aug._sept._oct._nov._dec.".split("_"),
          weekdays: "duminică_luni_marți_miercuri_joi_vineri_sâmbătă".split("_"),
          weekdaysShort: "Dum_Lun_Mar_Mie_Joi_Vin_Sâm".split("_"),
          weekdaysMin: "Du_Lu_Ma_Mi_Jo_Vi_Sâ".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY H:mm",
            LLLL: "dddd, D MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[azi la] LT",
            nextDay: "[mâine la] LT",
            nextWeek: "dddd [la] LT",
            lastDay: "[ieri la] LT",
            lastWeek: "[fosta] dddd [la] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "peste %s",
            past: "%s în urmă",
            s: "câteva secunde",
            m: "un minut",
            mm: relativeTimeWithPlural,
            h: "o oră",
            hh: relativeTimeWithPlural,
            d: "o zi",
            dd: relativeTimeWithPlural,
            M: "o lună",
            MM: relativeTimeWithPlural,
            y: "un an",
            yy: relativeTimeWithPlural
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ro;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ru.js
  var require_ru = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ru.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : russian (ru)
      //! author : Viktorminator : https://github.com/Viktorminator
      //! Author : Menelion Elensúle : https://github.com/Oire
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function plural(word, num) {
          var forms = word.split("_");
          return num % 10 === 1 && num % 100 !== 11 ? forms[0] : num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20) ? forms[1] : forms[2];
        }
        function relativeTimeWithPlural(number, withoutSuffix, key) {
          var format = {
            "mm": withoutSuffix ? "минута_минуты_минут" : "минуту_минуты_минут",
            "hh": "час_часа_часов",
            "dd": "день_дня_дней",
            "MM": "месяц_месяца_месяцев",
            "yy": "год_года_лет"
          };
          if (key === "m") {
            return withoutSuffix ? "минута" : "минуту";
          } else {
            return number + " " + plural(format[key], +number);
          }
        }
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь".split("_"),
            "accusative": "января_февраля_марта_апреля_мая_июня_июля_августа_сентября_октября_ноября_декабря".split("_")
          }, nounCase = /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function monthsShortCaseReplace(m, format) {
          var monthsShort = {
            "nominative": "янв_фев_март_апр_май_июнь_июль_авг_сен_окт_ноя_дек".split("_"),
            "accusative": "янв_фев_мар_апр_мая_июня_июля_авг_сен_окт_ноя_дек".split("_")
          }, nounCase = /D[oD]?(\[[^\[\]]*\]|\s+)+MMMM?/.test(format) ? "accusative" : "nominative";
          return monthsShort[nounCase][m.month()];
        }
        function weekdaysCaseReplace(m, format) {
          var weekdays = {
            "nominative": "воскресенье_понедельник_вторник_среда_четверг_пятница_суббота".split("_"),
            "accusative": "воскресенье_понедельник_вторник_среду_четверг_пятницу_субботу".split("_")
          }, nounCase = /\[ ?[Вв] ?(?:прошлую|следующую|эту)? ?\] ?dddd/.test(format) ? "accusative" : "nominative";
          return weekdays[nounCase][m.day()];
        }
        var ru = moment.defineLocale("ru", {
          months: monthsCaseReplace,
          monthsShort: monthsShortCaseReplace,
          weekdays: weekdaysCaseReplace,
          weekdaysShort: "вс_пн_вт_ср_чт_пт_сб".split("_"),
          weekdaysMin: "вс_пн_вт_ср_чт_пт_сб".split("_"),
          monthsParse: [/^янв/i, /^фев/i, /^мар/i, /^апр/i, /^ма[й|я]/i, /^июн/i, /^июл/i, /^авг/i, /^сен/i, /^окт/i, /^ноя/i, /^дек/i],
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY г.",
            LLL: "D MMMM YYYY г., HH:mm",
            LLLL: "dddd, D MMMM YYYY г., HH:mm"
          },
          calendar: {
            sameDay: "[Сегодня в] LT",
            nextDay: "[Завтра в] LT",
            lastDay: "[Вчера в] LT",
            nextWeek: function() {
              return this.day() === 2 ? "[Во] dddd [в] LT" : "[В] dddd [в] LT";
            },
            lastWeek: function(now) {
              if (now.week() !== this.week()) {
                switch (this.day()) {
                  case 0:
                    return "[В прошлое] dddd [в] LT";
                  case 1:
                  case 2:
                  case 4:
                    return "[В прошлый] dddd [в] LT";
                  case 3:
                  case 5:
                  case 6:
                    return "[В прошлую] dddd [в] LT";
                }
              } else {
                if (this.day() === 2) {
                  return "[Во] dddd [в] LT";
                } else {
                  return "[В] dddd [в] LT";
                }
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "через %s",
            past: "%s назад",
            s: "несколько секунд",
            m: relativeTimeWithPlural,
            mm: relativeTimeWithPlural,
            h: "час",
            hh: relativeTimeWithPlural,
            d: "день",
            dd: relativeTimeWithPlural,
            M: "месяц",
            MM: relativeTimeWithPlural,
            y: "год",
            yy: relativeTimeWithPlural
          },
          meridiemParse: /ночи|утра|дня|вечера/i,
          isPM: function(input) {
            return /^(дня|вечера)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "ночи";
            } else if (hour < 12) {
              return "утра";
            } else if (hour < 17) {
              return "дня";
            } else {
              return "вечера";
            }
          },
          ordinalParse: /\d{1,2}-(й|го|я)/,
          ordinal: function(number, period) {
            switch (period) {
              case "M":
              case "d":
              case "DDD":
                return number + "-й";
              case "D":
                return number + "-го";
              case "w":
              case "W":
                return number + "-я";
              default:
                return number;
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ru;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/si.js
  var require_si = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/si.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Sinhalese (si)
      //! author : Sampath Sitinamaluwa : https://github.com/sampathsris
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var si = moment.defineLocale("si", {
          months: "ජනවාරි_පෙබරවාරි_මාර්තු_අප්‍රේල්_මැයි_ජූනි_ජූලි_අගෝස්තු_සැප්තැම්බර්_ඔක්තෝබර්_නොවැම්බර්_දෙසැම්බර්".split("_"),
          monthsShort: "ජන_පෙබ_මාර්_අප්_මැයි_ජූනි_ජූලි_අගෝ_සැප්_ඔක්_නොවැ_දෙසැ".split("_"),
          weekdays: "ඉරිදා_සඳුදා_අඟහරුවාදා_බදාදා_බ්‍රහස්පතින්දා_සිකුරාදා_සෙනසුරාදා".split("_"),
          weekdaysShort: "ඉරි_සඳු_අඟ_බදා_බ්‍රහ_සිකු_සෙන".split("_"),
          weekdaysMin: "ඉ_ස_අ_බ_බ්‍ර_සි_සෙ".split("_"),
          longDateFormat: {
            LT: "a h:mm",
            LTS: "a h:mm:ss",
            L: "YYYY/MM/DD",
            LL: "YYYY MMMM D",
            LLL: "YYYY MMMM D, a h:mm",
            LLLL: "YYYY MMMM D [වැනි] dddd, a h:mm:ss"
          },
          calendar: {
            sameDay: "[අද] LT[ට]",
            nextDay: "[හෙට] LT[ට]",
            nextWeek: "dddd LT[ට]",
            lastDay: "[ඊයේ] LT[ට]",
            lastWeek: "[පසුගිය] dddd LT[ට]",
            sameElse: "L"
          },
          relativeTime: {
            future: "%sකින්",
            past: "%sකට පෙර",
            s: "තත්පර කිහිපය",
            m: "මිනිත්තුව",
            mm: "මිනිත්තු %d",
            h: "පැය",
            hh: "පැය %d",
            d: "දිනය",
            dd: "දින %d",
            M: "මාසය",
            MM: "මාස %d",
            y: "වසර",
            yy: "වසර %d"
          },
          ordinalParse: /\d{1,2} වැනි/,
          ordinal: function(number) {
            return number + " වැනි";
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours > 11) {
              return isLower ? "ප.ව." : "පස් වරු";
            } else {
              return isLower ? "පෙ.ව." : "පෙර වරු";
            }
          }
        });
        return si;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sk.js
  var require_sk = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sk.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : slovak (sk)
      //! author : Martin Minka : https://github.com/k2s
      //! based on work of petrbela : https://github.com/petrbela
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var months = "január_február_marec_apríl_máj_jún_júl_august_september_október_november_december".split("_"), monthsShort = "jan_feb_mar_apr_máj_jún_júl_aug_sep_okt_nov_dec".split("_");
        function plural(n) {
          return n > 1 && n < 5;
        }
        function translate(number, withoutSuffix, key, isFuture) {
          var result = number + " ";
          switch (key) {
            case "s":
              return withoutSuffix || isFuture ? "pár sekúnd" : "pár sekundami";
            case "m":
              return withoutSuffix ? "minúta" : isFuture ? "minútu" : "minútou";
            case "mm":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "minúty" : "minút");
              } else {
                return result + "minútami";
              }
              break;
            case "h":
              return withoutSuffix ? "hodina" : isFuture ? "hodinu" : "hodinou";
            case "hh":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "hodiny" : "hodín");
              } else {
                return result + "hodinami";
              }
              break;
            case "d":
              return withoutSuffix || isFuture ? "deň" : "dňom";
            case "dd":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "dni" : "dní");
              } else {
                return result + "dňami";
              }
              break;
            case "M":
              return withoutSuffix || isFuture ? "mesiac" : "mesiacom";
            case "MM":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "mesiace" : "mesiacov");
              } else {
                return result + "mesiacmi";
              }
              break;
            case "y":
              return withoutSuffix || isFuture ? "rok" : "rokom";
            case "yy":
              if (withoutSuffix || isFuture) {
                return result + (plural(number) ? "roky" : "rokov");
              } else {
                return result + "rokmi";
              }
              break;
          }
        }
        var sk = moment.defineLocale("sk", {
          months,
          monthsShort,
          monthsParse: (function(months2, monthsShort2) {
            var i, _monthsParse = [];
            for (i = 0; i < 12; i++) {
              _monthsParse[i] = new RegExp("^" + months2[i] + "$|^" + monthsShort2[i] + "$", "i");
            }
            return _monthsParse;
          })(months, monthsShort),
          weekdays: "nedeľa_pondelok_utorok_streda_štvrtok_piatok_sobota".split("_"),
          weekdaysShort: "ne_po_ut_st_št_pi_so".split("_"),
          weekdaysMin: "ne_po_ut_st_št_pi_so".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[dnes o] LT",
            nextDay: "[zajtra o] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[v nedeľu o] LT";
                case 1:
                case 2:
                  return "[v] dddd [o] LT";
                case 3:
                  return "[v stredu o] LT";
                case 4:
                  return "[vo štvrtok o] LT";
                case 5:
                  return "[v piatok o] LT";
                case 6:
                  return "[v sobotu o] LT";
              }
            },
            lastDay: "[včera o] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[minulú nedeľu o] LT";
                case 1:
                case 2:
                  return "[minulý] dddd [o] LT";
                case 3:
                  return "[minulú stredu o] LT";
                case 4:
                case 5:
                  return "[minulý] dddd [o] LT";
                case 6:
                  return "[minulú sobotu o] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "pred %s",
            s: translate,
            m: translate,
            mm: translate,
            h: translate,
            hh: translate,
            d: translate,
            dd: translate,
            M: translate,
            MM: translate,
            y: translate,
            yy: translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return sk;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sl.js
  var require_sl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : slovenian (sl)
      //! author : Robert Sedovšek : https://github.com/sedovsek
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var result = number + " ";
          switch (key) {
            case "s":
              return withoutSuffix || isFuture ? "nekaj sekund" : "nekaj sekundami";
            case "m":
              return withoutSuffix ? "ena minuta" : "eno minuto";
            case "mm":
              if (number === 1) {
                result += withoutSuffix ? "minuta" : "minuto";
              } else if (number === 2) {
                result += withoutSuffix || isFuture ? "minuti" : "minutama";
              } else if (number < 5) {
                result += withoutSuffix || isFuture ? "minute" : "minutami";
              } else {
                result += withoutSuffix || isFuture ? "minut" : "minutami";
              }
              return result;
            case "h":
              return withoutSuffix ? "ena ura" : "eno uro";
            case "hh":
              if (number === 1) {
                result += withoutSuffix ? "ura" : "uro";
              } else if (number === 2) {
                result += withoutSuffix || isFuture ? "uri" : "urama";
              } else if (number < 5) {
                result += withoutSuffix || isFuture ? "ure" : "urami";
              } else {
                result += withoutSuffix || isFuture ? "ur" : "urami";
              }
              return result;
            case "d":
              return withoutSuffix || isFuture ? "en dan" : "enim dnem";
            case "dd":
              if (number === 1) {
                result += withoutSuffix || isFuture ? "dan" : "dnem";
              } else if (number === 2) {
                result += withoutSuffix || isFuture ? "dni" : "dnevoma";
              } else {
                result += withoutSuffix || isFuture ? "dni" : "dnevi";
              }
              return result;
            case "M":
              return withoutSuffix || isFuture ? "en mesec" : "enim mesecem";
            case "MM":
              if (number === 1) {
                result += withoutSuffix || isFuture ? "mesec" : "mesecem";
              } else if (number === 2) {
                result += withoutSuffix || isFuture ? "meseca" : "mesecema";
              } else if (number < 5) {
                result += withoutSuffix || isFuture ? "mesece" : "meseci";
              } else {
                result += withoutSuffix || isFuture ? "mesecev" : "meseci";
              }
              return result;
            case "y":
              return withoutSuffix || isFuture ? "eno leto" : "enim letom";
            case "yy":
              if (number === 1) {
                result += withoutSuffix || isFuture ? "leto" : "letom";
              } else if (number === 2) {
                result += withoutSuffix || isFuture ? "leti" : "letoma";
              } else if (number < 5) {
                result += withoutSuffix || isFuture ? "leta" : "leti";
              } else {
                result += withoutSuffix || isFuture ? "let" : "leti";
              }
              return result;
          }
        }
        var sl = moment.defineLocale("sl", {
          months: "januar_februar_marec_april_maj_junij_julij_avgust_september_oktober_november_december".split("_"),
          monthsShort: "jan._feb._mar._apr._maj._jun._jul._avg._sep._okt._nov._dec.".split("_"),
          weekdays: "nedelja_ponedeljek_torek_sreda_četrtek_petek_sobota".split("_"),
          weekdaysShort: "ned._pon._tor._sre._čet._pet._sob.".split("_"),
          weekdaysMin: "ne_po_to_sr_če_pe_so".split("_"),
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[danes ob] LT",
            nextDay: "[jutri ob] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[v] [nedeljo] [ob] LT";
                case 3:
                  return "[v] [sredo] [ob] LT";
                case 6:
                  return "[v] [soboto] [ob] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[v] dddd [ob] LT";
              }
            },
            lastDay: "[včeraj ob] LT",
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[prejšnjo] [nedeljo] [ob] LT";
                case 3:
                  return "[prejšnjo] [sredo] [ob] LT";
                case 6:
                  return "[prejšnjo] [soboto] [ob] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[prejšnji] dddd [ob] LT";
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "čez %s",
            past: "pred %s",
            s: processRelativeTime,
            m: processRelativeTime,
            mm: processRelativeTime,
            h: processRelativeTime,
            hh: processRelativeTime,
            d: processRelativeTime,
            dd: processRelativeTime,
            M: processRelativeTime,
            MM: processRelativeTime,
            y: processRelativeTime,
            yy: processRelativeTime
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return sl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sq.js
  var require_sq = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sq.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Albanian (sq)
      //! author : Flakërim Ismani : https://github.com/flakerimi
      //! author: Menelion Elensúle: https://github.com/Oire (tests)
      //! author : Oerd Cukalla : https://github.com/oerd (fixes)
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var sq = moment.defineLocale("sq", {
          months: "Janar_Shkurt_Mars_Prill_Maj_Qershor_Korrik_Gusht_Shtator_Tetor_Nëntor_Dhjetor".split("_"),
          monthsShort: "Jan_Shk_Mar_Pri_Maj_Qer_Kor_Gus_Sht_Tet_Nën_Dhj".split("_"),
          weekdays: "E Diel_E Hënë_E Martë_E Mërkurë_E Enjte_E Premte_E Shtunë".split("_"),
          weekdaysShort: "Die_Hën_Mar_Mër_Enj_Pre_Sht".split("_"),
          weekdaysMin: "D_H_Ma_Më_E_P_Sh".split("_"),
          meridiemParse: /PD|MD/,
          isPM: function(input) {
            return input.charAt(0) === "M";
          },
          meridiem: function(hours, minutes, isLower) {
            return hours < 12 ? "PD" : "MD";
          },
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Sot në] LT",
            nextDay: "[Nesër në] LT",
            nextWeek: "dddd [në] LT",
            lastDay: "[Dje në] LT",
            lastWeek: "dddd [e kaluar në] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "në %s",
            past: "%s më parë",
            s: "disa sekonda",
            m: "një minutë",
            mm: "%d minuta",
            h: "një orë",
            hh: "%d orë",
            d: "një ditë",
            dd: "%d ditë",
            M: "një muaj",
            MM: "%d muaj",
            y: "një vit",
            yy: "%d vite"
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return sq;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sr-cyrl.js
  var require_sr_cyrl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sr-cyrl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Serbian-cyrillic (sr-cyrl)
      //! author : Milan Janačković<milanjanackovic@gmail.com> : https://github.com/milan-j
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var translator = {
          words: {
            //Different grammatical cases
            m: ["један минут", "једне минуте"],
            mm: ["минут", "минуте", "минута"],
            h: ["један сат", "једног сата"],
            hh: ["сат", "сата", "сати"],
            dd: ["дан", "дана", "дана"],
            MM: ["месец", "месеца", "месеци"],
            yy: ["година", "године", "година"]
          },
          correctGrammaticalCase: function(number, wordKey) {
            return number === 1 ? wordKey[0] : number >= 2 && number <= 4 ? wordKey[1] : wordKey[2];
          },
          translate: function(number, withoutSuffix, key) {
            var wordKey = translator.words[key];
            if (key.length === 1) {
              return withoutSuffix ? wordKey[0] : wordKey[1];
            } else {
              return number + " " + translator.correctGrammaticalCase(number, wordKey);
            }
          }
        };
        var sr_cyrl = moment.defineLocale("sr-cyrl", {
          months: ["јануар", "фебруар", "март", "април", "мај", "јун", "јул", "август", "септембар", "октобар", "новембар", "децембар"],
          monthsShort: ["јан.", "феб.", "мар.", "апр.", "мај", "јун", "јул", "авг.", "сеп.", "окт.", "нов.", "дец."],
          weekdays: ["недеља", "понедељак", "уторак", "среда", "четвртак", "петак", "субота"],
          weekdaysShort: ["нед.", "пон.", "уто.", "сре.", "чет.", "пет.", "суб."],
          weekdaysMin: ["не", "по", "ут", "ср", "че", "пе", "су"],
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[данас у] LT",
            nextDay: "[сутра у] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[у] [недељу] [у] LT";
                case 3:
                  return "[у] [среду] [у] LT";
                case 6:
                  return "[у] [суботу] [у] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[у] dddd [у] LT";
              }
            },
            lastDay: "[јуче у] LT",
            lastWeek: function() {
              var lastWeekDays = [
                "[прошле] [недеље] [у] LT",
                "[прошлог] [понедељка] [у] LT",
                "[прошлог] [уторка] [у] LT",
                "[прошле] [среде] [у] LT",
                "[прошлог] [четвртка] [у] LT",
                "[прошлог] [петка] [у] LT",
                "[прошле] [суботе] [у] LT"
              ];
              return lastWeekDays[this.day()];
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "за %s",
            past: "пре %s",
            s: "неколико секунди",
            m: translator.translate,
            mm: translator.translate,
            h: translator.translate,
            hh: translator.translate,
            d: "дан",
            dd: translator.translate,
            M: "месец",
            MM: translator.translate,
            y: "годину",
            yy: translator.translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return sr_cyrl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sr.js
  var require_sr = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sr.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Serbian-latin (sr)
      //! author : Milan Janačković<milanjanackovic@gmail.com> : https://github.com/milan-j
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var translator = {
          words: {
            //Different grammatical cases
            m: ["jedan minut", "jedne minute"],
            mm: ["minut", "minute", "minuta"],
            h: ["jedan sat", "jednog sata"],
            hh: ["sat", "sata", "sati"],
            dd: ["dan", "dana", "dana"],
            MM: ["mesec", "meseca", "meseci"],
            yy: ["godina", "godine", "godina"]
          },
          correctGrammaticalCase: function(number, wordKey) {
            return number === 1 ? wordKey[0] : number >= 2 && number <= 4 ? wordKey[1] : wordKey[2];
          },
          translate: function(number, withoutSuffix, key) {
            var wordKey = translator.words[key];
            if (key.length === 1) {
              return withoutSuffix ? wordKey[0] : wordKey[1];
            } else {
              return number + " " + translator.correctGrammaticalCase(number, wordKey);
            }
          }
        };
        var sr = moment.defineLocale("sr", {
          months: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
          monthsShort: ["jan.", "feb.", "mar.", "apr.", "maj", "jun", "jul", "avg.", "sep.", "okt.", "nov.", "dec."],
          weekdays: ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"],
          weekdaysShort: ["ned.", "pon.", "uto.", "sre.", "čet.", "pet.", "sub."],
          weekdaysMin: ["ne", "po", "ut", "sr", "če", "pe", "su"],
          longDateFormat: {
            LT: "H:mm",
            LTS: "H:mm:ss",
            L: "DD. MM. YYYY",
            LL: "D. MMMM YYYY",
            LLL: "D. MMMM YYYY H:mm",
            LLLL: "dddd, D. MMMM YYYY H:mm"
          },
          calendar: {
            sameDay: "[danas u] LT",
            nextDay: "[sutra u] LT",
            nextWeek: function() {
              switch (this.day()) {
                case 0:
                  return "[u] [nedelju] [u] LT";
                case 3:
                  return "[u] [sredu] [u] LT";
                case 6:
                  return "[u] [subotu] [u] LT";
                case 1:
                case 2:
                case 4:
                case 5:
                  return "[u] dddd [u] LT";
              }
            },
            lastDay: "[juče u] LT",
            lastWeek: function() {
              var lastWeekDays = [
                "[prošle] [nedelje] [u] LT",
                "[prošlog] [ponedeljka] [u] LT",
                "[prošlog] [utorka] [u] LT",
                "[prošle] [srede] [u] LT",
                "[prošlog] [četvrtka] [u] LT",
                "[prošlog] [petka] [u] LT",
                "[prošle] [subote] [u] LT"
              ];
              return lastWeekDays[this.day()];
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "za %s",
            past: "pre %s",
            s: "nekoliko sekundi",
            m: translator.translate,
            mm: translator.translate,
            h: translator.translate,
            hh: translator.translate,
            d: "dan",
            dd: translator.translate,
            M: "mesec",
            MM: translator.translate,
            y: "godinu",
            yy: translator.translate
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return sr;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/sv.js
  var require_sv = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/sv.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : swedish (sv)
      //! author : Jens Alm : https://github.com/ulmus
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var sv = moment.defineLocale("sv", {
          months: "januari_februari_mars_april_maj_juni_juli_augusti_september_oktober_november_december".split("_"),
          monthsShort: "jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"),
          weekdays: "söndag_måndag_tisdag_onsdag_torsdag_fredag_lördag".split("_"),
          weekdaysShort: "sön_mån_tis_ons_tor_fre_lör".split("_"),
          weekdaysMin: "sö_må_ti_on_to_fr_lö".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "YYYY-MM-DD",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Idag] LT",
            nextDay: "[Imorgon] LT",
            lastDay: "[Igår] LT",
            nextWeek: "[På] dddd LT",
            lastWeek: "[I] dddd[s] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "om %s",
            past: "för %s sedan",
            s: "några sekunder",
            m: "en minut",
            mm: "%d minuter",
            h: "en timme",
            hh: "%d timmar",
            d: "en dag",
            dd: "%d dagar",
            M: "en månad",
            MM: "%d månader",
            y: "ett år",
            yy: "%d år"
          },
          ordinalParse: /\d{1,2}(e|a)/,
          ordinal: function(number) {
            var b = number % 10, output = ~~(number % 100 / 10) === 1 ? "e" : b === 1 ? "a" : b === 2 ? "a" : b === 3 ? "e" : "e";
            return number + output;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return sv;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/ta.js
  var require_ta = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/ta.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : tamil (ta)
      //! author : Arjunkumar Krishnamoorthy : https://github.com/tk120404
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var ta = moment.defineLocale("ta", {
          months: "ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்".split("_"),
          monthsShort: "ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்".split("_"),
          weekdays: "ஞாயிற்றுக்கிழமை_திங்கட்கிழமை_செவ்வாய்கிழமை_புதன்கிழமை_வியாழக்கிழமை_வெள்ளிக்கிழமை_சனிக்கிழமை".split("_"),
          weekdaysShort: "ஞாயிறு_திங்கள்_செவ்வாய்_புதன்_வியாழன்_வெள்ளி_சனி".split("_"),
          weekdaysMin: "ஞா_தி_செ_பு_வி_வெ_ச".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY, HH:mm",
            LLLL: "dddd, D MMMM YYYY, HH:mm"
          },
          calendar: {
            sameDay: "[இன்று] LT",
            nextDay: "[நாளை] LT",
            nextWeek: "dddd, LT",
            lastDay: "[நேற்று] LT",
            lastWeek: "[கடந்த வாரம்] dddd, LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s இல்",
            past: "%s முன்",
            s: "ஒரு சில விநாடிகள்",
            m: "ஒரு நிமிடம்",
            mm: "%d நிமிடங்கள்",
            h: "ஒரு மணி நேரம்",
            hh: "%d மணி நேரம்",
            d: "ஒரு நாள்",
            dd: "%d நாட்கள்",
            M: "ஒரு மாதம்",
            MM: "%d மாதங்கள்",
            y: "ஒரு வருடம்",
            yy: "%d ஆண்டுகள்"
          },
          ordinalParse: /\d{1,2}வது/,
          ordinal: function(number) {
            return number + "வது";
          },
          // refer http://ta.wikipedia.org/s/1er1
          meridiemParse: /யாமம்|வைகறை|காலை|நண்பகல்|எற்பாடு|மாலை/,
          meridiem: function(hour, minute, isLower) {
            if (hour < 2) {
              return " யாமம்";
            } else if (hour < 6) {
              return " வைகறை";
            } else if (hour < 10) {
              return " காலை";
            } else if (hour < 14) {
              return " நண்பகல்";
            } else if (hour < 18) {
              return " எற்பாடு";
            } else if (hour < 22) {
              return " மாலை";
            } else {
              return " யாமம்";
            }
          },
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "யாமம்") {
              return hour < 2 ? hour : hour + 12;
            } else if (meridiem === "வைகறை" || meridiem === "காலை") {
              return hour;
            } else if (meridiem === "நண்பகல்") {
              return hour >= 10 ? hour : hour + 12;
            } else {
              return hour + 12;
            }
          },
          week: {
            dow: 0,
            // Sunday is the first day of the week.
            doy: 6
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return ta;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/th.js
  var require_th = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/th.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : thai (th)
      //! author : Kridsada Thanabulpong : https://github.com/sirn
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var th = moment.defineLocale("th", {
          months: "มกราคม_กุมภาพันธ์_มีนาคม_เมษายน_พฤษภาคม_มิถุนายน_กรกฎาคม_สิงหาคม_กันยายน_ตุลาคม_พฤศจิกายน_ธันวาคม".split("_"),
          monthsShort: "มกรา_กุมภา_มีนา_เมษา_พฤษภา_มิถุนา_กรกฎา_สิงหา_กันยา_ตุลา_พฤศจิกา_ธันวา".split("_"),
          weekdays: "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัสบดี_ศุกร์_เสาร์".split("_"),
          weekdaysShort: "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัส_ศุกร์_เสาร์".split("_"),
          // yes, three characters difference
          weekdaysMin: "อา._จ._อ._พ._พฤ._ศ._ส.".split("_"),
          longDateFormat: {
            LT: "H นาฬิกา m นาที",
            LTS: "H นาฬิกา m นาที s วินาที",
            L: "YYYY/MM/DD",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY เวลา H นาฬิกา m นาที",
            LLLL: "วันddddที่ D MMMM YYYY เวลา H นาฬิกา m นาที"
          },
          meridiemParse: /ก่อนเที่ยง|หลังเที่ยง/,
          isPM: function(input) {
            return input === "หลังเที่ยง";
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 12) {
              return "ก่อนเที่ยง";
            } else {
              return "หลังเที่ยง";
            }
          },
          calendar: {
            sameDay: "[วันนี้ เวลา] LT",
            nextDay: "[พรุ่งนี้ เวลา] LT",
            nextWeek: "dddd[หน้า เวลา] LT",
            lastDay: "[เมื่อวานนี้ เวลา] LT",
            lastWeek: "[วัน]dddd[ที่แล้ว เวลา] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "อีก %s",
            past: "%sที่แล้ว",
            s: "ไม่กี่วินาที",
            m: "1 นาที",
            mm: "%d นาที",
            h: "1 ชั่วโมง",
            hh: "%d ชั่วโมง",
            d: "1 วัน",
            dd: "%d วัน",
            M: "1 เดือน",
            MM: "%d เดือน",
            y: "1 ปี",
            yy: "%d ปี"
          }
        });
        return th;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/tl-ph.js
  var require_tl_ph = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/tl-ph.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Tagalog/Filipino (tl-ph)
      //! author : Dan Hagman
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var tl_ph = moment.defineLocale("tl-ph", {
          months: "Enero_Pebrero_Marso_Abril_Mayo_Hunyo_Hulyo_Agosto_Setyembre_Oktubre_Nobyembre_Disyembre".split("_"),
          monthsShort: "Ene_Peb_Mar_Abr_May_Hun_Hul_Ago_Set_Okt_Nob_Dis".split("_"),
          weekdays: "Linggo_Lunes_Martes_Miyerkules_Huwebes_Biyernes_Sabado".split("_"),
          weekdaysShort: "Lin_Lun_Mar_Miy_Huw_Biy_Sab".split("_"),
          weekdaysMin: "Li_Lu_Ma_Mi_Hu_Bi_Sab".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "MM/D/YYYY",
            LL: "MMMM D, YYYY",
            LLL: "MMMM D, YYYY HH:mm",
            LLLL: "dddd, MMMM DD, YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Ngayon sa] LT",
            nextDay: "[Bukas sa] LT",
            nextWeek: "dddd [sa] LT",
            lastDay: "[Kahapon sa] LT",
            lastWeek: "dddd [huling linggo] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "sa loob ng %s",
            past: "%s ang nakalipas",
            s: "ilang segundo",
            m: "isang minuto",
            mm: "%d minuto",
            h: "isang oras",
            hh: "%d oras",
            d: "isang araw",
            dd: "%d araw",
            M: "isang buwan",
            MM: "%d buwan",
            y: "isang taon",
            yy: "%d taon"
          },
          ordinalParse: /\d{1,2}/,
          ordinal: function(number) {
            return number;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return tl_ph;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/tr.js
  var require_tr = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/tr.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : turkish (tr)
      //! authors : Erhan Gundogan : https://github.com/erhangundogan,
      //!           Burak Yiğit Kaya: https://github.com/BYK
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var suffixes = {
          1: "'inci",
          5: "'inci",
          8: "'inci",
          70: "'inci",
          80: "'inci",
          2: "'nci",
          7: "'nci",
          20: "'nci",
          50: "'nci",
          3: "'üncü",
          4: "'üncü",
          100: "'üncü",
          6: "'ncı",
          9: "'uncu",
          10: "'uncu",
          30: "'uncu",
          60: "'ıncı",
          90: "'ıncı"
        };
        var tr = moment.defineLocale("tr", {
          months: "Ocak_Şubat_Mart_Nisan_Mayıs_Haziran_Temmuz_Ağustos_Eylül_Ekim_Kasım_Aralık".split("_"),
          monthsShort: "Oca_Şub_Mar_Nis_May_Haz_Tem_Ağu_Eyl_Eki_Kas_Ara".split("_"),
          weekdays: "Pazar_Pazartesi_Salı_Çarşamba_Perşembe_Cuma_Cumartesi".split("_"),
          weekdaysShort: "Paz_Pts_Sal_Çar_Per_Cum_Cts".split("_"),
          weekdaysMin: "Pz_Pt_Sa_Ça_Pe_Cu_Ct".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd, D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[bugün saat] LT",
            nextDay: "[yarın saat] LT",
            nextWeek: "[haftaya] dddd [saat] LT",
            lastDay: "[dün] LT",
            lastWeek: "[geçen hafta] dddd [saat] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s sonra",
            past: "%s önce",
            s: "birkaç saniye",
            m: "bir dakika",
            mm: "%d dakika",
            h: "bir saat",
            hh: "%d saat",
            d: "bir gün",
            dd: "%d gün",
            M: "bir ay",
            MM: "%d ay",
            y: "bir yıl",
            yy: "%d yıl"
          },
          ordinalParse: /\d{1,2}'(inci|nci|üncü|ncı|uncu|ıncı)/,
          ordinal: function(number) {
            if (number === 0) {
              return number + "'ıncı";
            }
            var a = number % 10, b = number % 100 - a, c = number >= 100 ? 100 : null;
            return number + (suffixes[a] || suffixes[b] || suffixes[c]);
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return tr;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/tzl.js
  var require_tzl = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/tzl.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : talossan (tzl)
      //! author : Robin van der Vliet : https://github.com/robin0van0der0v with the help of Iustì Canun
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var tzl = moment.defineLocale("tzl", {
          months: "Januar_Fevraglh_Març_Avrïu_Mai_Gün_Julia_Guscht_Setemvar_Listopäts_Noemvar_Zecemvar".split("_"),
          monthsShort: "Jan_Fev_Mar_Avr_Mai_Gün_Jul_Gus_Set_Lis_Noe_Zec".split("_"),
          weekdays: "Súladi_Lúneçi_Maitzi_Márcuri_Xhúadi_Viénerçi_Sáturi".split("_"),
          weekdaysShort: "Súl_Lún_Mai_Már_Xhú_Vié_Sát".split("_"),
          weekdaysMin: "Sú_Lú_Ma_Má_Xh_Vi_Sá".split("_"),
          longDateFormat: {
            LT: "HH.mm",
            LTS: "LT.ss",
            L: "DD.MM.YYYY",
            LL: "D. MMMM [dallas] YYYY",
            LLL: "D. MMMM [dallas] YYYY LT",
            LLLL: "dddd, [li] D. MMMM [dallas] YYYY LT"
          },
          meridiem: function(hours, minutes, isLower) {
            if (hours > 11) {
              return isLower ? "d'o" : "D'O";
            } else {
              return isLower ? "d'a" : "D'A";
            }
          },
          calendar: {
            sameDay: "[oxhi à] LT",
            nextDay: "[demà à] LT",
            nextWeek: "dddd [à] LT",
            lastDay: "[ieiri à] LT",
            lastWeek: "[sür el] dddd [lasteu à] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "osprei %s",
            past: "ja%s",
            s: processRelativeTime,
            m: processRelativeTime,
            mm: processRelativeTime,
            h: processRelativeTime,
            hh: processRelativeTime,
            d: processRelativeTime,
            dd: processRelativeTime,
            M: processRelativeTime,
            MM: processRelativeTime,
            y: processRelativeTime,
            yy: processRelativeTime
          },
          ordinalParse: /\d{1,2}\./,
          ordinal: "%d.",
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        function processRelativeTime(number, withoutSuffix, key, isFuture) {
          var format = {
            "s": ["viensas secunds", "'iensas secunds"],
            "m": ["'n míut", "'iens míut"],
            "mm": [number + " míuts", " " + number + " míuts"],
            "h": ["'n þora", "'iensa þora"],
            "hh": [number + " þoras", " " + number + " þoras"],
            "d": ["'n ziua", "'iensa ziua"],
            "dd": [number + " ziuas", " " + number + " ziuas"],
            "M": ["'n mes", "'iens mes"],
            "MM": [number + " mesen", " " + number + " mesen"],
            "y": ["'n ar", "'iens ar"],
            "yy": [number + " ars", " " + number + " ars"]
          };
          return isFuture ? format[key][0] : withoutSuffix ? format[key][0] : format[key][1].trim();
        }
        return tzl;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/tzm-latn.js
  var require_tzm_latn = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/tzm-latn.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Morocco Central Atlas Tamaziɣt in Latin (tzm-latn)
      //! author : Abdel Said : https://github.com/abdelsaid
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var tzm_latn = moment.defineLocale("tzm-latn", {
          months: "innayr_brˤayrˤ_marˤsˤ_ibrir_mayyw_ywnyw_ywlywz_ɣwšt_šwtanbir_ktˤwbrˤ_nwwanbir_dwjnbir".split("_"),
          monthsShort: "innayr_brˤayrˤ_marˤsˤ_ibrir_mayyw_ywnyw_ywlywz_ɣwšt_šwtanbir_ktˤwbrˤ_nwwanbir_dwjnbir".split("_"),
          weekdays: "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split("_"),
          weekdaysShort: "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split("_"),
          weekdaysMin: "asamas_aynas_asinas_akras_akwas_asimwas_asiḍyas".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[asdkh g] LT",
            nextDay: "[aska g] LT",
            nextWeek: "dddd [g] LT",
            lastDay: "[assant g] LT",
            lastWeek: "dddd [g] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "dadkh s yan %s",
            past: "yan %s",
            s: "imik",
            m: "minuḍ",
            mm: "%d minuḍ",
            h: "saɛa",
            hh: "%d tassaɛin",
            d: "ass",
            dd: "%d ossan",
            M: "ayowr",
            MM: "%d iyyirn",
            y: "asgas",
            yy: "%d isgasn"
          },
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return tzm_latn;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/tzm.js
  var require_tzm = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/tzm.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : Morocco Central Atlas Tamaziɣt (tzm)
      //! author : Abdel Said : https://github.com/abdelsaid
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var tzm = moment.defineLocale("tzm", {
          months: "ⵉⵏⵏⴰⵢⵔ_ⴱⵕⴰⵢⵕ_ⵎⴰⵕⵚ_ⵉⴱⵔⵉⵔ_ⵎⴰⵢⵢⵓ_ⵢⵓⵏⵢⵓ_ⵢⵓⵍⵢⵓⵣ_ⵖⵓⵛⵜ_ⵛⵓⵜⴰⵏⴱⵉⵔ_ⴽⵟⵓⴱⵕ_ⵏⵓⵡⴰⵏⴱⵉⵔ_ⴷⵓⵊⵏⴱⵉⵔ".split("_"),
          monthsShort: "ⵉⵏⵏⴰⵢⵔ_ⴱⵕⴰⵢⵕ_ⵎⴰⵕⵚ_ⵉⴱⵔⵉⵔ_ⵎⴰⵢⵢⵓ_ⵢⵓⵏⵢⵓ_ⵢⵓⵍⵢⵓⵣ_ⵖⵓⵛⵜ_ⵛⵓⵜⴰⵏⴱⵉⵔ_ⴽⵟⵓⴱⵕ_ⵏⵓⵡⴰⵏⴱⵉⵔ_ⴷⵓⵊⵏⴱⵉⵔ".split("_"),
          weekdays: "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split("_"),
          weekdaysShort: "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split("_"),
          weekdaysMin: "ⴰⵙⴰⵎⴰⵙ_ⴰⵢⵏⴰⵙ_ⴰⵙⵉⵏⴰⵙ_ⴰⴽⵔⴰⵙ_ⴰⴽⵡⴰⵙ_ⴰⵙⵉⵎⵡⴰⵙ_ⴰⵙⵉⴹⵢⴰⵙ".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "dddd D MMMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[ⴰⵙⴷⵅ ⴴ] LT",
            nextDay: "[ⴰⵙⴽⴰ ⴴ] LT",
            nextWeek: "dddd [ⴴ] LT",
            lastDay: "[ⴰⵚⴰⵏⵜ ⴴ] LT",
            lastWeek: "dddd [ⴴ] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "ⴷⴰⴷⵅ ⵙ ⵢⴰⵏ %s",
            past: "ⵢⴰⵏ %s",
            s: "ⵉⵎⵉⴽ",
            m: "ⵎⵉⵏⵓⴺ",
            mm: "%d ⵎⵉⵏⵓⴺ",
            h: "ⵙⴰⵄⴰ",
            hh: "%d ⵜⴰⵙⵙⴰⵄⵉⵏ",
            d: "ⴰⵙⵙ",
            dd: "%d oⵙⵙⴰⵏ",
            M: "ⴰⵢoⵓⵔ",
            MM: "%d ⵉⵢⵢⵉⵔⵏ",
            y: "ⴰⵙⴳⴰⵙ",
            yy: "%d ⵉⵙⴳⴰⵙⵏ"
          },
          week: {
            dow: 6,
            // Saturday is the first day of the week.
            doy: 12
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return tzm;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/uk.js
  var require_uk = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/uk.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : ukrainian (uk)
      //! author : zemlanin : https://github.com/zemlanin
      //! Author : Menelion Elensúle : https://github.com/Oire
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        function plural(word, num) {
          var forms = word.split("_");
          return num % 10 === 1 && num % 100 !== 11 ? forms[0] : num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20) ? forms[1] : forms[2];
        }
        function relativeTimeWithPlural(number, withoutSuffix, key) {
          var format = {
            "mm": "хвилина_хвилини_хвилин",
            "hh": "година_години_годин",
            "dd": "день_дні_днів",
            "MM": "місяць_місяці_місяців",
            "yy": "рік_роки_років"
          };
          if (key === "m") {
            return withoutSuffix ? "хвилина" : "хвилину";
          } else if (key === "h") {
            return withoutSuffix ? "година" : "годину";
          } else {
            return number + " " + plural(format[key], +number);
          }
        }
        function monthsCaseReplace(m, format) {
          var months = {
            "nominative": "січень_лютий_березень_квітень_травень_червень_липень_серпень_вересень_жовтень_листопад_грудень".split("_"),
            "accusative": "січня_лютого_березня_квітня_травня_червня_липня_серпня_вересня_жовтня_листопада_грудня".split("_")
          }, nounCase = /D[oD]? *MMMM?/.test(format) ? "accusative" : "nominative";
          return months[nounCase][m.month()];
        }
        function weekdaysCaseReplace(m, format) {
          var weekdays = {
            "nominative": "неділя_понеділок_вівторок_середа_четвер_п’ятниця_субота".split("_"),
            "accusative": "неділю_понеділок_вівторок_середу_четвер_п’ятницю_суботу".split("_"),
            "genitive": "неділі_понеділка_вівторка_середи_четверга_п’ятниці_суботи".split("_")
          }, nounCase = /(\[[ВвУу]\]) ?dddd/.test(format) ? "accusative" : /\[?(?:минулої|наступної)? ?\] ?dddd/.test(format) ? "genitive" : "nominative";
          return weekdays[nounCase][m.day()];
        }
        function processHoursFunction(str) {
          return function() {
            return str + "о" + (this.hours() === 11 ? "б" : "") + "] LT";
          };
        }
        var uk = moment.defineLocale("uk", {
          months: monthsCaseReplace,
          monthsShort: "січ_лют_бер_квіт_трав_черв_лип_серп_вер_жовт_лист_груд".split("_"),
          weekdays: weekdaysCaseReplace,
          weekdaysShort: "нд_пн_вт_ср_чт_пт_сб".split("_"),
          weekdaysMin: "нд_пн_вт_ср_чт_пт_сб".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD.MM.YYYY",
            LL: "D MMMM YYYY р.",
            LLL: "D MMMM YYYY р., HH:mm",
            LLLL: "dddd, D MMMM YYYY р., HH:mm"
          },
          calendar: {
            sameDay: processHoursFunction("[Сьогодні "),
            nextDay: processHoursFunction("[Завтра "),
            lastDay: processHoursFunction("[Вчора "),
            nextWeek: processHoursFunction("[У] dddd ["),
            lastWeek: function() {
              switch (this.day()) {
                case 0:
                case 3:
                case 5:
                case 6:
                  return processHoursFunction("[Минулої] dddd [").call(this);
                case 1:
                case 2:
                case 4:
                  return processHoursFunction("[Минулого] dddd [").call(this);
              }
            },
            sameElse: "L"
          },
          relativeTime: {
            future: "за %s",
            past: "%s тому",
            s: "декілька секунд",
            m: relativeTimeWithPlural,
            mm: relativeTimeWithPlural,
            h: "годину",
            hh: relativeTimeWithPlural,
            d: "день",
            dd: relativeTimeWithPlural,
            M: "місяць",
            MM: relativeTimeWithPlural,
            y: "рік",
            yy: relativeTimeWithPlural
          },
          // M. E.: those two are virtually unused but a user might want to implement them for his/her website for some reason
          meridiemParse: /ночі|ранку|дня|вечора/,
          isPM: function(input) {
            return /^(дня|вечора)$/.test(input);
          },
          meridiem: function(hour, minute, isLower) {
            if (hour < 4) {
              return "ночі";
            } else if (hour < 12) {
              return "ранку";
            } else if (hour < 17) {
              return "дня";
            } else {
              return "вечора";
            }
          },
          ordinalParse: /\d{1,2}-(й|го)/,
          ordinal: function(number, period) {
            switch (period) {
              case "M":
              case "d":
              case "DDD":
              case "w":
              case "W":
                return number + "-й";
              case "D":
                return number + "-го";
              default:
                return number;
            }
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 1st is the first week of the year.
          }
        });
        return uk;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/uz.js
  var require_uz = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/uz.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : uzbek (uz)
      //! author : Sardor Muminov : https://github.com/muminoff
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var uz = moment.defineLocale("uz", {
          months: "январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь".split("_"),
          monthsShort: "янв_фев_мар_апр_май_июн_июл_авг_сен_окт_ноя_дек".split("_"),
          weekdays: "Якшанба_Душанба_Сешанба_Чоршанба_Пайшанба_Жума_Шанба".split("_"),
          weekdaysShort: "Якш_Душ_Сеш_Чор_Пай_Жум_Шан".split("_"),
          weekdaysMin: "Як_Ду_Се_Чо_Па_Жу_Ша".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM YYYY",
            LLL: "D MMMM YYYY HH:mm",
            LLLL: "D MMMM YYYY, dddd HH:mm"
          },
          calendar: {
            sameDay: "[Бугун соат] LT [да]",
            nextDay: "[Эртага] LT [да]",
            nextWeek: "dddd [куни соат] LT [да]",
            lastDay: "[Кеча соат] LT [да]",
            lastWeek: "[Утган] dddd [куни соат] LT [да]",
            sameElse: "L"
          },
          relativeTime: {
            future: "Якин %s ичида",
            past: "Бир неча %s олдин",
            s: "фурсат",
            m: "бир дакика",
            mm: "%d дакика",
            h: "бир соат",
            hh: "%d соат",
            d: "бир кун",
            dd: "%d кун",
            M: "бир ой",
            MM: "%d ой",
            y: "бир йил",
            yy: "%d йил"
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 7
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return uz;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/vi.js
  var require_vi = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/vi.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : vietnamese (vi)
      //! author : Bang Nguyen : https://github.com/bangnk
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var vi = moment.defineLocale("vi", {
          months: "tháng 1_tháng 2_tháng 3_tháng 4_tháng 5_tháng 6_tháng 7_tháng 8_tháng 9_tháng 10_tháng 11_tháng 12".split("_"),
          monthsShort: "Th01_Th02_Th03_Th04_Th05_Th06_Th07_Th08_Th09_Th10_Th11_Th12".split("_"),
          weekdays: "chủ nhật_thứ hai_thứ ba_thứ tư_thứ năm_thứ sáu_thứ bảy".split("_"),
          weekdaysShort: "CN_T2_T3_T4_T5_T6_T7".split("_"),
          weekdaysMin: "CN_T2_T3_T4_T5_T6_T7".split("_"),
          longDateFormat: {
            LT: "HH:mm",
            LTS: "HH:mm:ss",
            L: "DD/MM/YYYY",
            LL: "D MMMM [năm] YYYY",
            LLL: "D MMMM [năm] YYYY HH:mm",
            LLLL: "dddd, D MMMM [năm] YYYY HH:mm",
            l: "DD/M/YYYY",
            ll: "D MMM YYYY",
            lll: "D MMM YYYY HH:mm",
            llll: "ddd, D MMM YYYY HH:mm"
          },
          calendar: {
            sameDay: "[Hôm nay lúc] LT",
            nextDay: "[Ngày mai lúc] LT",
            nextWeek: "dddd [tuần tới lúc] LT",
            lastDay: "[Hôm qua lúc] LT",
            lastWeek: "dddd [tuần rồi lúc] LT",
            sameElse: "L"
          },
          relativeTime: {
            future: "%s tới",
            past: "%s trước",
            s: "vài giây",
            m: "một phút",
            mm: "%d phút",
            h: "một giờ",
            hh: "%d giờ",
            d: "một ngày",
            dd: "%d ngày",
            M: "một tháng",
            MM: "%d tháng",
            y: "một năm",
            yy: "%d năm"
          },
          ordinalParse: /\d{1,2}/,
          ordinal: function(number) {
            return number;
          },
          week: {
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return vi;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/zh-cn.js
  var require_zh_cn = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/zh-cn.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : chinese (zh-cn)
      //! author : suupic : https://github.com/suupic
      //! author : Zeno Zeng : https://github.com/zenozeng
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var zh_cn = moment.defineLocale("zh-cn", {
          months: "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split("_"),
          monthsShort: "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
          weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split("_"),
          weekdaysShort: "周日_周一_周二_周三_周四_周五_周六".split("_"),
          weekdaysMin: "日_一_二_三_四_五_六".split("_"),
          longDateFormat: {
            LT: "Ah点mm分",
            LTS: "Ah点m分s秒",
            L: "YYYY-MM-DD",
            LL: "YYYY年MMMD日",
            LLL: "YYYY年MMMD日Ah点mm分",
            LLLL: "YYYY年MMMD日ddddAh点mm分",
            l: "YYYY-MM-DD",
            ll: "YYYY年MMMD日",
            lll: "YYYY年MMMD日Ah点mm分",
            llll: "YYYY年MMMD日ddddAh点mm分"
          },
          meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "凌晨" || meridiem === "早上" || meridiem === "上午") {
              return hour;
            } else if (meridiem === "下午" || meridiem === "晚上") {
              return hour + 12;
            } else {
              return hour >= 11 ? hour : hour + 12;
            }
          },
          meridiem: function(hour, minute, isLower) {
            var hm = hour * 100 + minute;
            if (hm < 600) {
              return "凌晨";
            } else if (hm < 900) {
              return "早上";
            } else if (hm < 1130) {
              return "上午";
            } else if (hm < 1230) {
              return "中午";
            } else if (hm < 1800) {
              return "下午";
            } else {
              return "晚上";
            }
          },
          calendar: {
            sameDay: function() {
              return this.minutes() === 0 ? "[今天]Ah[点整]" : "[今天]LT";
            },
            nextDay: function() {
              return this.minutes() === 0 ? "[明天]Ah[点整]" : "[明天]LT";
            },
            lastDay: function() {
              return this.minutes() === 0 ? "[昨天]Ah[点整]" : "[昨天]LT";
            },
            nextWeek: function() {
              var startOfWeek, prefix;
              startOfWeek = moment().startOf("week");
              prefix = this.unix() - startOfWeek.unix() >= 7 * 24 * 3600 ? "[下]" : "[本]";
              return this.minutes() === 0 ? prefix + "dddAh点整" : prefix + "dddAh点mm";
            },
            lastWeek: function() {
              var startOfWeek, prefix;
              startOfWeek = moment().startOf("week");
              prefix = this.unix() < startOfWeek.unix() ? "[上]" : "[本]";
              return this.minutes() === 0 ? prefix + "dddAh点整" : prefix + "dddAh点mm";
            },
            sameElse: "LL"
          },
          ordinalParse: /\d{1,2}(日|月|周)/,
          ordinal: function(number, period) {
            switch (period) {
              case "d":
              case "D":
              case "DDD":
                return number + "日";
              case "M":
                return number + "月";
              case "w":
              case "W":
                return number + "周";
              default:
                return number;
            }
          },
          relativeTime: {
            future: "%s内",
            past: "%s前",
            s: "几秒",
            m: "1 分钟",
            mm: "%d 分钟",
            h: "1 小时",
            hh: "%d 小时",
            d: "1 天",
            dd: "%d 天",
            M: "1 个月",
            MM: "%d 个月",
            y: "1 年",
            yy: "%d 年"
          },
          week: {
            // GB/T 7408-1994《数据元和交换格式·信息交换·日期和时间表示法》与ISO 8601:1988等效
            dow: 1,
            // Monday is the first day of the week.
            doy: 4
            // The week that contains Jan 4th is the first week of the year.
          }
        });
        return zh_cn;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/locale/zh-tw.js
  var require_zh_tw = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/locale/zh-tw.js"(exports, module) {
      //! moment.js locale configuration
      //! locale : traditional chinese (zh-tw)
      //! author : Ben : https://github.com/ben-lin
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? factory(require_moment()) : typeof define === "function" && define.amd ? define(["moment"], factory) : factory(global.moment);
      })(exports, function(moment) {
        "use strict";
        var zh_tw = moment.defineLocale("zh-tw", {
          months: "一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split("_"),
          monthsShort: "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),
          weekdays: "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split("_"),
          weekdaysShort: "週日_週一_週二_週三_週四_週五_週六".split("_"),
          weekdaysMin: "日_一_二_三_四_五_六".split("_"),
          longDateFormat: {
            LT: "Ah點mm分",
            LTS: "Ah點m分s秒",
            L: "YYYY年MMMD日",
            LL: "YYYY年MMMD日",
            LLL: "YYYY年MMMD日Ah點mm分",
            LLLL: "YYYY年MMMD日ddddAh點mm分",
            l: "YYYY年MMMD日",
            ll: "YYYY年MMMD日",
            lll: "YYYY年MMMD日Ah點mm分",
            llll: "YYYY年MMMD日ddddAh點mm分"
          },
          meridiemParse: /早上|上午|中午|下午|晚上/,
          meridiemHour: function(hour, meridiem) {
            if (hour === 12) {
              hour = 0;
            }
            if (meridiem === "早上" || meridiem === "上午") {
              return hour;
            } else if (meridiem === "中午") {
              return hour >= 11 ? hour : hour + 12;
            } else if (meridiem === "下午" || meridiem === "晚上") {
              return hour + 12;
            }
          },
          meridiem: function(hour, minute, isLower) {
            var hm = hour * 100 + minute;
            if (hm < 900) {
              return "早上";
            } else if (hm < 1130) {
              return "上午";
            } else if (hm < 1230) {
              return "中午";
            } else if (hm < 1800) {
              return "下午";
            } else {
              return "晚上";
            }
          },
          calendar: {
            sameDay: "[今天]LT",
            nextDay: "[明天]LT",
            nextWeek: "[下]ddddLT",
            lastDay: "[昨天]LT",
            lastWeek: "[上]ddddLT",
            sameElse: "L"
          },
          ordinalParse: /\d{1,2}(日|月|週)/,
          ordinal: function(number, period) {
            switch (period) {
              case "d":
              case "D":
              case "DDD":
                return number + "日";
              case "M":
                return number + "月";
              case "w":
              case "W":
                return number + "週";
              default:
                return number;
            }
          },
          relativeTime: {
            future: "%s內",
            past: "%s前",
            s: "幾秒",
            m: "一分鐘",
            mm: "%d分鐘",
            h: "一小時",
            hh: "%d小時",
            d: "一天",
            dd: "%d天",
            M: "一個月",
            MM: "%d個月",
            y: "一年",
            yy: "%d年"
          }
        });
        return zh_tw;
      });
    }
  });

  // require("./locale/**/*.js") in src/assets/admin_assets/js/app/src/deps/moment.js
  var globRequire_locale_js;
  var init_ = __esm({
    'require("./locale/**/*.js") in src/assets/admin_assets/js/app/src/deps/moment.js'() {
      globRequire_locale_js = __glob({
        "./locale/af.js": () => require_af(),
        "./locale/ar-ma.js": () => require_ar_ma(),
        "./locale/ar-sa.js": () => require_ar_sa(),
        "./locale/ar-tn.js": () => require_ar_tn(),
        "./locale/ar.js": () => require_ar(),
        "./locale/az.js": () => require_az(),
        "./locale/be.js": () => require_be(),
        "./locale/bg.js": () => require_bg(),
        "./locale/bn.js": () => require_bn(),
        "./locale/bo.js": () => require_bo(),
        "./locale/br.js": () => require_br(),
        "./locale/bs.js": () => require_bs(),
        "./locale/ca.js": () => require_ca(),
        "./locale/cs.js": () => require_cs(),
        "./locale/cv.js": () => require_cv(),
        "./locale/cy.js": () => require_cy(),
        "./locale/da.js": () => require_da(),
        "./locale/de-at.js": () => require_de_at(),
        "./locale/de.js": () => require_de(),
        "./locale/el.js": () => require_el(),
        "./locale/en-au.js": () => require_en_au(),
        "./locale/en-ca.js": () => require_en_ca(),
        "./locale/en-gb.js": () => require_en_gb(),
        "./locale/eo.js": () => require_eo(),
        "./locale/es.js": () => require_es(),
        "./locale/et.js": () => require_et(),
        "./locale/eu.js": () => require_eu(),
        "./locale/fa.js": () => require_fa(),
        "./locale/fi.js": () => require_fi(),
        "./locale/fo.js": () => require_fo(),
        "./locale/fr-ca.js": () => require_fr_ca(),
        "./locale/fr.js": () => require_fr(),
        "./locale/fy.js": () => require_fy(),
        "./locale/gl.js": () => require_gl(),
        "./locale/he.js": () => require_he(),
        "./locale/hi.js": () => require_hi(),
        "./locale/hr.js": () => require_hr(),
        "./locale/hu.js": () => require_hu(),
        "./locale/hy-am.js": () => require_hy_am(),
        "./locale/id.js": () => require_id(),
        "./locale/is.js": () => require_is(),
        "./locale/it.js": () => require_it(),
        "./locale/ja.js": () => require_ja(),
        "./locale/jv.js": () => require_jv(),
        "./locale/ka.js": () => require_ka(),
        "./locale/km.js": () => require_km(),
        "./locale/ko.js": () => require_ko(),
        "./locale/lb.js": () => require_lb(),
        "./locale/lt.js": () => require_lt(),
        "./locale/lv.js": () => require_lv(),
        "./locale/me.js": () => require_me(),
        "./locale/mk.js": () => require_mk(),
        "./locale/ml.js": () => require_ml(),
        "./locale/mr.js": () => require_mr(),
        "./locale/ms-my.js": () => require_ms_my(),
        "./locale/ms.js": () => require_ms(),
        "./locale/my.js": () => require_my(),
        "./locale/nb.js": () => require_nb(),
        "./locale/ne.js": () => require_ne(),
        "./locale/nl.js": () => require_nl(),
        "./locale/nn.js": () => require_nn(),
        "./locale/pl.js": () => require_pl(),
        "./locale/pt-br.js": () => require_pt_br(),
        "./locale/pt.js": () => require_pt(),
        "./locale/ro.js": () => require_ro(),
        "./locale/ru.js": () => require_ru(),
        "./locale/si.js": () => require_si(),
        "./locale/sk.js": () => require_sk(),
        "./locale/sl.js": () => require_sl(),
        "./locale/sq.js": () => require_sq(),
        "./locale/sr-cyrl.js": () => require_sr_cyrl(),
        "./locale/sr.js": () => require_sr(),
        "./locale/sv.js": () => require_sv(),
        "./locale/ta.js": () => require_ta(),
        "./locale/th.js": () => require_th(),
        "./locale/tl-ph.js": () => require_tl_ph(),
        "./locale/tr.js": () => require_tr(),
        "./locale/tzl.js": () => require_tzl(),
        "./locale/tzm-latn.js": () => require_tzm_latn(),
        "./locale/tzm.js": () => require_tzm(),
        "./locale/uk.js": () => require_uk(),
        "./locale/uz.js": () => require_uz(),
        "./locale/vi.js": () => require_vi(),
        "./locale/zh-cn.js": () => require_zh_cn(),
        "./locale/zh-tw.js": () => require_zh_tw()
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/moment.js
  var require_moment = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/moment.js"(exports, module) {
      init_();
      //! moment.js
      //! version : 2.10.6
      //! authors : Tim Wood, Iskren Chernev, Moment.js contributors
      //! license : MIT
      //! momentjs.com
      !(function(a, b) {
        "object" == typeof exports && "undefined" != typeof module ? module.exports = b() : "function" == typeof define && define.amd ? define(b) : a.moment = b();
      })(exports, function() {
        "use strict";
        function a() {
          return Hc.apply(null, arguments);
        }
        function b(a2) {
          Hc = a2;
        }
        function c(a2) {
          return "[object Array]" === Object.prototype.toString.call(a2);
        }
        function d(a2) {
          return a2 instanceof Date || "[object Date]" === Object.prototype.toString.call(a2);
        }
        function e(a2, b2) {
          var c2, d2 = [];
          for (c2 = 0; c2 < a2.length; ++c2) d2.push(b2(a2[c2], c2));
          return d2;
        }
        function f(a2, b2) {
          return Object.prototype.hasOwnProperty.call(a2, b2);
        }
        function g(a2, b2) {
          for (var c2 in b2) f(b2, c2) && (a2[c2] = b2[c2]);
          return f(b2, "toString") && (a2.toString = b2.toString), f(b2, "valueOf") && (a2.valueOf = b2.valueOf), a2;
        }
        function h(a2, b2, c2, d2) {
          return Ca(a2, b2, c2, d2, true).utc();
        }
        function i() {
          return { empty: false, unusedTokens: [], unusedInput: [], overflow: -2, charsLeftOver: 0, nullInput: false, invalidMonth: null, invalidFormat: false, userInvalidated: false, iso: false };
        }
        function j(a2) {
          return null == a2._pf && (a2._pf = i()), a2._pf;
        }
        function k(a2) {
          if (null == a2._isValid) {
            var b2 = j(a2);
            a2._isValid = !(isNaN(a2._d.getTime()) || !(b2.overflow < 0) || b2.empty || b2.invalidMonth || b2.invalidWeekday || b2.nullInput || b2.invalidFormat || b2.userInvalidated), a2._strict && (a2._isValid = a2._isValid && 0 === b2.charsLeftOver && 0 === b2.unusedTokens.length && void 0 === b2.bigHour);
          }
          return a2._isValid;
        }
        function l(a2) {
          var b2 = h(NaN);
          return null != a2 ? g(j(b2), a2) : j(b2).userInvalidated = true, b2;
        }
        function m(a2, b2) {
          var c2, d2, e2;
          if ("undefined" != typeof b2._isAMomentObject && (a2._isAMomentObject = b2._isAMomentObject), "undefined" != typeof b2._i && (a2._i = b2._i), "undefined" != typeof b2._f && (a2._f = b2._f), "undefined" != typeof b2._l && (a2._l = b2._l), "undefined" != typeof b2._strict && (a2._strict = b2._strict), "undefined" != typeof b2._tzm && (a2._tzm = b2._tzm), "undefined" != typeof b2._isUTC && (a2._isUTC = b2._isUTC), "undefined" != typeof b2._offset && (a2._offset = b2._offset), "undefined" != typeof b2._pf && (a2._pf = j(b2)), "undefined" != typeof b2._locale && (a2._locale = b2._locale), Jc.length > 0) for (c2 in Jc) d2 = Jc[c2], e2 = b2[d2], "undefined" != typeof e2 && (a2[d2] = e2);
          return a2;
        }
        function n(b2) {
          m(this, b2), this._d = new Date(null != b2._d ? b2._d.getTime() : NaN), Kc === false && (Kc = true, a.updateOffset(this), Kc = false);
        }
        function o(a2) {
          return a2 instanceof n || null != a2 && null != a2._isAMomentObject;
        }
        function p(a2) {
          return 0 > a2 ? Math.ceil(a2) : Math.floor(a2);
        }
        function q(a2) {
          var b2 = +a2, c2 = 0;
          return 0 !== b2 && isFinite(b2) && (c2 = p(b2)), c2;
        }
        function r(a2, b2, c2) {
          var d2, e2 = Math.min(a2.length, b2.length), f2 = Math.abs(a2.length - b2.length), g2 = 0;
          for (d2 = 0; e2 > d2; d2++) (c2 && a2[d2] !== b2[d2] || !c2 && q(a2[d2]) !== q(b2[d2])) && g2++;
          return g2 + f2;
        }
        function s() {
        }
        function t(a2) {
          return a2 ? a2.toLowerCase().replace("_", "-") : a2;
        }
        function u(a2) {
          for (var b2, c2, d2, e2, f2 = 0; f2 < a2.length; ) {
            for (e2 = t(a2[f2]).split("-"), b2 = e2.length, c2 = t(a2[f2 + 1]), c2 = c2 ? c2.split("-") : null; b2 > 0; ) {
              if (d2 = v(e2.slice(0, b2).join("-"))) return d2;
              if (c2 && c2.length >= b2 && r(e2, c2, true) >= b2 - 1) break;
              b2--;
            }
            f2++;
          }
          return null;
        }
        function v(a2) {
          var b2 = null;
          if (!Lc[a2] && "undefined" != typeof module && module && module.exports) try {
            b2 = Ic._abbr, globRequire_locale_js("./locale/" + a2 + ".js"), w(b2);
          } catch (c2) {
          }
          return Lc[a2];
        }
        function w(a2, b2) {
          var c2;
          return a2 && (c2 = "undefined" == typeof b2 ? y(a2) : x(a2, b2), c2 && (Ic = c2)), Ic._abbr;
        }
        function x(a2, b2) {
          return null !== b2 ? (b2.abbr = a2, Lc[a2] = Lc[a2] || new s(), Lc[a2].set(b2), w(a2), Lc[a2]) : (delete Lc[a2], null);
        }
        function y(a2) {
          var b2;
          if (a2 && a2._locale && a2._locale._abbr && (a2 = a2._locale._abbr), !a2) return Ic;
          if (!c(a2)) {
            if (b2 = v(a2)) return b2;
            a2 = [a2];
          }
          return u(a2);
        }
        function z(a2, b2) {
          var c2 = a2.toLowerCase();
          Mc[c2] = Mc[c2 + "s"] = Mc[b2] = a2;
        }
        function A(a2) {
          return "string" == typeof a2 ? Mc[a2] || Mc[a2.toLowerCase()] : void 0;
        }
        function B(a2) {
          var b2, c2, d2 = {};
          for (c2 in a2) f(a2, c2) && (b2 = A(c2), b2 && (d2[b2] = a2[c2]));
          return d2;
        }
        function C(b2, c2) {
          return function(d2) {
            return null != d2 ? (E(this, b2, d2), a.updateOffset(this, c2), this) : D(this, b2);
          };
        }
        function D(a2, b2) {
          return a2._d["get" + (a2._isUTC ? "UTC" : "") + b2]();
        }
        function E(a2, b2, c2) {
          return a2._d["set" + (a2._isUTC ? "UTC" : "") + b2](c2);
        }
        function F(a2, b2) {
          var c2;
          if ("object" == typeof a2) for (c2 in a2) this.set(c2, a2[c2]);
          else if (a2 = A(a2), "function" == typeof this[a2]) return this[a2](b2);
          return this;
        }
        function G(a2, b2, c2) {
          var d2 = "" + Math.abs(a2), e2 = b2 - d2.length, f2 = a2 >= 0;
          return (f2 ? c2 ? "+" : "" : "-") + Math.pow(10, Math.max(0, e2)).toString().substr(1) + d2;
        }
        function H(a2, b2, c2, d2) {
          var e2 = d2;
          "string" == typeof d2 && (e2 = function() {
            return this[d2]();
          }), a2 && (Qc[a2] = e2), b2 && (Qc[b2[0]] = function() {
            return G(e2.apply(this, arguments), b2[1], b2[2]);
          }), c2 && (Qc[c2] = function() {
            return this.localeData().ordinal(e2.apply(this, arguments), a2);
          });
        }
        function I(a2) {
          return a2.match(/\[[\s\S]/) ? a2.replace(/^\[|\]$/g, "") : a2.replace(/\\/g, "");
        }
        function J(a2) {
          var b2, c2, d2 = a2.match(Nc);
          for (b2 = 0, c2 = d2.length; c2 > b2; b2++) Qc[d2[b2]] ? d2[b2] = Qc[d2[b2]] : d2[b2] = I(d2[b2]);
          return function(e2) {
            var f2 = "";
            for (b2 = 0; c2 > b2; b2++) f2 += d2[b2] instanceof Function ? d2[b2].call(e2, a2) : d2[b2];
            return f2;
          };
        }
        function K(a2, b2) {
          return a2.isValid() ? (b2 = L(b2, a2.localeData()), Pc[b2] = Pc[b2] || J(b2), Pc[b2](a2)) : a2.localeData().invalidDate();
        }
        function L(a2, b2) {
          function c2(a3) {
            return b2.longDateFormat(a3) || a3;
          }
          var d2 = 5;
          for (Oc.lastIndex = 0; d2 >= 0 && Oc.test(a2); ) a2 = a2.replace(Oc, c2), Oc.lastIndex = 0, d2 -= 1;
          return a2;
        }
        function M(a2) {
          return "function" == typeof a2 && "[object Function]" === Object.prototype.toString.call(a2);
        }
        function N(a2, b2, c2) {
          dd[a2] = M(b2) ? b2 : function(a3) {
            return a3 && c2 ? c2 : b2;
          };
        }
        function O(a2, b2) {
          return f(dd, a2) ? dd[a2](b2._strict, b2._locale) : new RegExp(P(a2));
        }
        function P(a2) {
          return a2.replace("\\", "").replace(/\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g, function(a3, b2, c2, d2, e2) {
            return b2 || c2 || d2 || e2;
          }).replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
        }
        function Q(a2, b2) {
          var c2, d2 = b2;
          for ("string" == typeof a2 && (a2 = [a2]), "number" == typeof b2 && (d2 = function(a3, c3) {
            c3[b2] = q(a3);
          }), c2 = 0; c2 < a2.length; c2++) ed[a2[c2]] = d2;
        }
        function R(a2, b2) {
          Q(a2, function(a3, c2, d2, e2) {
            d2._w = d2._w || {}, b2(a3, d2._w, d2, e2);
          });
        }
        function S(a2, b2, c2) {
          null != b2 && f(ed, a2) && ed[a2](b2, c2._a, c2, a2);
        }
        function T(a2, b2) {
          return new Date(Date.UTC(a2, b2 + 1, 0)).getUTCDate();
        }
        function U(a2) {
          return this._months[a2.month()];
        }
        function V(a2) {
          return this._monthsShort[a2.month()];
        }
        function W(a2, b2, c2) {
          var d2, e2, f2;
          for (this._monthsParse || (this._monthsParse = [], this._longMonthsParse = [], this._shortMonthsParse = []), d2 = 0; 12 > d2; d2++) {
            if (e2 = h([2e3, d2]), c2 && !this._longMonthsParse[d2] && (this._longMonthsParse[d2] = new RegExp("^" + this.months(e2, "").replace(".", "") + "$", "i"), this._shortMonthsParse[d2] = new RegExp("^" + this.monthsShort(e2, "").replace(".", "") + "$", "i")), c2 || this._monthsParse[d2] || (f2 = "^" + this.months(e2, "") + "|^" + this.monthsShort(e2, ""), this._monthsParse[d2] = new RegExp(f2.replace(".", ""), "i")), c2 && "MMMM" === b2 && this._longMonthsParse[d2].test(a2)) return d2;
            if (c2 && "MMM" === b2 && this._shortMonthsParse[d2].test(a2)) return d2;
            if (!c2 && this._monthsParse[d2].test(a2)) return d2;
          }
        }
        function X(a2, b2) {
          var c2;
          return "string" == typeof b2 && (b2 = a2.localeData().monthsParse(b2), "number" != typeof b2) ? a2 : (c2 = Math.min(a2.date(), T(a2.year(), b2)), a2._d["set" + (a2._isUTC ? "UTC" : "") + "Month"](b2, c2), a2);
        }
        function Y(b2) {
          return null != b2 ? (X(this, b2), a.updateOffset(this, true), this) : D(this, "Month");
        }
        function Z() {
          return T(this.year(), this.month());
        }
        function $2(a2) {
          var b2, c2 = a2._a;
          return c2 && -2 === j(a2).overflow && (b2 = c2[gd] < 0 || c2[gd] > 11 ? gd : c2[hd] < 1 || c2[hd] > T(c2[fd], c2[gd]) ? hd : c2[id] < 0 || c2[id] > 24 || 24 === c2[id] && (0 !== c2[jd] || 0 !== c2[kd] || 0 !== c2[ld]) ? id : c2[jd] < 0 || c2[jd] > 59 ? jd : c2[kd] < 0 || c2[kd] > 59 ? kd : c2[ld] < 0 || c2[ld] > 999 ? ld : -1, j(a2)._overflowDayOfYear && (fd > b2 || b2 > hd) && (b2 = hd), j(a2).overflow = b2), a2;
        }
        function _(b2) {
          a.suppressDeprecationWarnings === false && "undefined" != typeof console && console.warn && console.warn("Deprecation warning: " + b2);
        }
        function aa(a2, b2) {
          var c2 = true;
          return g(function() {
            return c2 && (_(a2 + "\n" + new Error().stack), c2 = false), b2.apply(this, arguments);
          }, b2);
        }
        function ba(a2, b2) {
          od[a2] || (_(b2), od[a2] = true);
        }
        function ca(a2) {
          var b2, c2, d2 = a2._i, e2 = pd.exec(d2);
          if (e2) {
            for (j(a2).iso = true, b2 = 0, c2 = qd.length; c2 > b2; b2++) if (qd[b2][1].exec(d2)) {
              a2._f = qd[b2][0];
              break;
            }
            for (b2 = 0, c2 = rd.length; c2 > b2; b2++) if (rd[b2][1].exec(d2)) {
              a2._f += (e2[6] || " ") + rd[b2][0];
              break;
            }
            d2.match(ad) && (a2._f += "Z"), va(a2);
          } else a2._isValid = false;
        }
        function da(b2) {
          var c2 = sd.exec(b2._i);
          return null !== c2 ? void (b2._d = /* @__PURE__ */ new Date(+c2[1])) : (ca(b2), void (b2._isValid === false && (delete b2._isValid, a.createFromInputFallback(b2))));
        }
        function ea(a2, b2, c2, d2, e2, f2, g2) {
          var h2 = new Date(a2, b2, c2, d2, e2, f2, g2);
          return 1970 > a2 && h2.setFullYear(a2), h2;
        }
        function fa(a2) {
          var b2 = new Date(Date.UTC.apply(null, arguments));
          return 1970 > a2 && b2.setUTCFullYear(a2), b2;
        }
        function ga(a2) {
          return ha(a2) ? 366 : 365;
        }
        function ha(a2) {
          return a2 % 4 === 0 && a2 % 100 !== 0 || a2 % 400 === 0;
        }
        function ia() {
          return ha(this.year());
        }
        function ja(a2, b2, c2) {
          var d2, e2 = c2 - b2, f2 = c2 - a2.day();
          return f2 > e2 && (f2 -= 7), e2 - 7 > f2 && (f2 += 7), d2 = Da(a2).add(f2, "d"), { week: Math.ceil(d2.dayOfYear() / 7), year: d2.year() };
        }
        function ka(a2) {
          return ja(a2, this._week.dow, this._week.doy).week;
        }
        function la() {
          return this._week.dow;
        }
        function ma() {
          return this._week.doy;
        }
        function na(a2) {
          var b2 = this.localeData().week(this);
          return null == a2 ? b2 : this.add(7 * (a2 - b2), "d");
        }
        function oa(a2) {
          var b2 = ja(this, 1, 4).week;
          return null == a2 ? b2 : this.add(7 * (a2 - b2), "d");
        }
        function pa(a2, b2, c2, d2, e2) {
          var f2, g2 = 6 + e2 - d2, h2 = fa(a2, 0, 1 + g2), i2 = h2.getUTCDay();
          return e2 > i2 && (i2 += 7), c2 = null != c2 ? 1 * c2 : e2, f2 = 1 + g2 + 7 * (b2 - 1) - i2 + c2, { year: f2 > 0 ? a2 : a2 - 1, dayOfYear: f2 > 0 ? f2 : ga(a2 - 1) + f2 };
        }
        function qa(a2) {
          var b2 = Math.round((this.clone().startOf("day") - this.clone().startOf("year")) / 864e5) + 1;
          return null == a2 ? b2 : this.add(a2 - b2, "d");
        }
        function ra(a2, b2, c2) {
          return null != a2 ? a2 : null != b2 ? b2 : c2;
        }
        function sa(a2) {
          var b2 = /* @__PURE__ */ new Date();
          return a2._useUTC ? [b2.getUTCFullYear(), b2.getUTCMonth(), b2.getUTCDate()] : [b2.getFullYear(), b2.getMonth(), b2.getDate()];
        }
        function ta(a2) {
          var b2, c2, d2, e2, f2 = [];
          if (!a2._d) {
            for (d2 = sa(a2), a2._w && null == a2._a[hd] && null == a2._a[gd] && ua(a2), a2._dayOfYear && (e2 = ra(a2._a[fd], d2[fd]), a2._dayOfYear > ga(e2) && (j(a2)._overflowDayOfYear = true), c2 = fa(e2, 0, a2._dayOfYear), a2._a[gd] = c2.getUTCMonth(), a2._a[hd] = c2.getUTCDate()), b2 = 0; 3 > b2 && null == a2._a[b2]; ++b2) a2._a[b2] = f2[b2] = d2[b2];
            for (; 7 > b2; b2++) a2._a[b2] = f2[b2] = null == a2._a[b2] ? 2 === b2 ? 1 : 0 : a2._a[b2];
            24 === a2._a[id] && 0 === a2._a[jd] && 0 === a2._a[kd] && 0 === a2._a[ld] && (a2._nextDay = true, a2._a[id] = 0), a2._d = (a2._useUTC ? fa : ea).apply(null, f2), null != a2._tzm && a2._d.setUTCMinutes(a2._d.getUTCMinutes() - a2._tzm), a2._nextDay && (a2._a[id] = 24);
          }
        }
        function ua(a2) {
          var b2, c2, d2, e2, f2, g2, h2;
          b2 = a2._w, null != b2.GG || null != b2.W || null != b2.E ? (f2 = 1, g2 = 4, c2 = ra(b2.GG, a2._a[fd], ja(Da(), 1, 4).year), d2 = ra(b2.W, 1), e2 = ra(b2.E, 1)) : (f2 = a2._locale._week.dow, g2 = a2._locale._week.doy, c2 = ra(b2.gg, a2._a[fd], ja(Da(), f2, g2).year), d2 = ra(b2.w, 1), null != b2.d ? (e2 = b2.d, f2 > e2 && ++d2) : e2 = null != b2.e ? b2.e + f2 : f2), h2 = pa(c2, d2, e2, g2, f2), a2._a[fd] = h2.year, a2._dayOfYear = h2.dayOfYear;
        }
        function va(b2) {
          if (b2._f === a.ISO_8601) return void ca(b2);
          b2._a = [], j(b2).empty = true;
          var c2, d2, e2, f2, g2, h2 = "" + b2._i, i2 = h2.length, k2 = 0;
          for (e2 = L(b2._f, b2._locale).match(Nc) || [], c2 = 0; c2 < e2.length; c2++) f2 = e2[c2], d2 = (h2.match(O(f2, b2)) || [])[0], d2 && (g2 = h2.substr(0, h2.indexOf(d2)), g2.length > 0 && j(b2).unusedInput.push(g2), h2 = h2.slice(h2.indexOf(d2) + d2.length), k2 += d2.length), Qc[f2] ? (d2 ? j(b2).empty = false : j(b2).unusedTokens.push(f2), S(f2, d2, b2)) : b2._strict && !d2 && j(b2).unusedTokens.push(f2);
          j(b2).charsLeftOver = i2 - k2, h2.length > 0 && j(b2).unusedInput.push(h2), j(b2).bigHour === true && b2._a[id] <= 12 && b2._a[id] > 0 && (j(b2).bigHour = void 0), b2._a[id] = wa(b2._locale, b2._a[id], b2._meridiem), ta(b2), $2(b2);
        }
        function wa(a2, b2, c2) {
          var d2;
          return null == c2 ? b2 : null != a2.meridiemHour ? a2.meridiemHour(b2, c2) : null != a2.isPM ? (d2 = a2.isPM(c2), d2 && 12 > b2 && (b2 += 12), d2 || 12 !== b2 || (b2 = 0), b2) : b2;
        }
        function xa(a2) {
          var b2, c2, d2, e2, f2;
          if (0 === a2._f.length) return j(a2).invalidFormat = true, void (a2._d = /* @__PURE__ */ new Date(NaN));
          for (e2 = 0; e2 < a2._f.length; e2++) f2 = 0, b2 = m({}, a2), null != a2._useUTC && (b2._useUTC = a2._useUTC), b2._f = a2._f[e2], va(b2), k(b2) && (f2 += j(b2).charsLeftOver, f2 += 10 * j(b2).unusedTokens.length, j(b2).score = f2, (null == d2 || d2 > f2) && (d2 = f2, c2 = b2));
          g(a2, c2 || b2);
        }
        function ya(a2) {
          if (!a2._d) {
            var b2 = B(a2._i);
            a2._a = [b2.year, b2.month, b2.day || b2.date, b2.hour, b2.minute, b2.second, b2.millisecond], ta(a2);
          }
        }
        function za(a2) {
          var b2 = new n($2(Aa(a2)));
          return b2._nextDay && (b2.add(1, "d"), b2._nextDay = void 0), b2;
        }
        function Aa(a2) {
          var b2 = a2._i, e2 = a2._f;
          return a2._locale = a2._locale || y(a2._l), null === b2 || void 0 === e2 && "" === b2 ? l({ nullInput: true }) : ("string" == typeof b2 && (a2._i = b2 = a2._locale.preparse(b2)), o(b2) ? new n($2(b2)) : (c(e2) ? xa(a2) : e2 ? va(a2) : d(b2) ? a2._d = b2 : Ba(a2), a2));
        }
        function Ba(b2) {
          var f2 = b2._i;
          void 0 === f2 ? b2._d = /* @__PURE__ */ new Date() : d(f2) ? b2._d = /* @__PURE__ */ new Date(+f2) : "string" == typeof f2 ? da(b2) : c(f2) ? (b2._a = e(f2.slice(0), function(a2) {
            return parseInt(a2, 10);
          }), ta(b2)) : "object" == typeof f2 ? ya(b2) : "number" == typeof f2 ? b2._d = new Date(f2) : a.createFromInputFallback(b2);
        }
        function Ca(a2, b2, c2, d2, e2) {
          var f2 = {};
          return "boolean" == typeof c2 && (d2 = c2, c2 = void 0), f2._isAMomentObject = true, f2._useUTC = f2._isUTC = e2, f2._l = c2, f2._i = a2, f2._f = b2, f2._strict = d2, za(f2);
        }
        function Da(a2, b2, c2, d2) {
          return Ca(a2, b2, c2, d2, false);
        }
        function Ea(a2, b2) {
          var d2, e2;
          if (1 === b2.length && c(b2[0]) && (b2 = b2[0]), !b2.length) return Da();
          for (d2 = b2[0], e2 = 1; e2 < b2.length; ++e2) (!b2[e2].isValid() || b2[e2][a2](d2)) && (d2 = b2[e2]);
          return d2;
        }
        function Fa() {
          var a2 = [].slice.call(arguments, 0);
          return Ea("isBefore", a2);
        }
        function Ga() {
          var a2 = [].slice.call(arguments, 0);
          return Ea("isAfter", a2);
        }
        function Ha(a2) {
          var b2 = B(a2), c2 = b2.year || 0, d2 = b2.quarter || 0, e2 = b2.month || 0, f2 = b2.week || 0, g2 = b2.day || 0, h2 = b2.hour || 0, i2 = b2.minute || 0, j2 = b2.second || 0, k2 = b2.millisecond || 0;
          this._milliseconds = +k2 + 1e3 * j2 + 6e4 * i2 + 36e5 * h2, this._days = +g2 + 7 * f2, this._months = +e2 + 3 * d2 + 12 * c2, this._data = {}, this._locale = y(), this._bubble();
        }
        function Ia(a2) {
          return a2 instanceof Ha;
        }
        function Ja(a2, b2) {
          H(a2, 0, 0, function() {
            var a3 = this.utcOffset(), c2 = "+";
            return 0 > a3 && (a3 = -a3, c2 = "-"), c2 + G(~~(a3 / 60), 2) + b2 + G(~~a3 % 60, 2);
          });
        }
        function Ka(a2) {
          var b2 = (a2 || "").match(ad) || [], c2 = b2[b2.length - 1] || [], d2 = (c2 + "").match(xd) || ["-", 0, 0], e2 = +(60 * d2[1]) + q(d2[2]);
          return "+" === d2[0] ? e2 : -e2;
        }
        function La(b2, c2) {
          var e2, f2;
          return c2._isUTC ? (e2 = c2.clone(), f2 = (o(b2) || d(b2) ? +b2 : +Da(b2)) - +e2, e2._d.setTime(+e2._d + f2), a.updateOffset(e2, false), e2) : Da(b2).local();
        }
        function Ma(a2) {
          return 15 * -Math.round(a2._d.getTimezoneOffset() / 15);
        }
        function Na(b2, c2) {
          var d2, e2 = this._offset || 0;
          return null != b2 ? ("string" == typeof b2 && (b2 = Ka(b2)), Math.abs(b2) < 16 && (b2 = 60 * b2), !this._isUTC && c2 && (d2 = Ma(this)), this._offset = b2, this._isUTC = true, null != d2 && this.add(d2, "m"), e2 !== b2 && (!c2 || this._changeInProgress ? bb(this, Ya(b2 - e2, "m"), 1, false) : this._changeInProgress || (this._changeInProgress = true, a.updateOffset(this, true), this._changeInProgress = null)), this) : this._isUTC ? e2 : Ma(this);
        }
        function Oa(a2, b2) {
          return null != a2 ? ("string" != typeof a2 && (a2 = -a2), this.utcOffset(a2, b2), this) : -this.utcOffset();
        }
        function Pa(a2) {
          return this.utcOffset(0, a2);
        }
        function Qa(a2) {
          return this._isUTC && (this.utcOffset(0, a2), this._isUTC = false, a2 && this.subtract(Ma(this), "m")), this;
        }
        function Ra() {
          return this._tzm ? this.utcOffset(this._tzm) : "string" == typeof this._i && this.utcOffset(Ka(this._i)), this;
        }
        function Sa(a2) {
          return a2 = a2 ? Da(a2).utcOffset() : 0, (this.utcOffset() - a2) % 60 === 0;
        }
        function Ta() {
          return this.utcOffset() > this.clone().month(0).utcOffset() || this.utcOffset() > this.clone().month(5).utcOffset();
        }
        function Ua() {
          if ("undefined" != typeof this._isDSTShifted) return this._isDSTShifted;
          var a2 = {};
          if (m(a2, this), a2 = Aa(a2), a2._a) {
            var b2 = a2._isUTC ? h(a2._a) : Da(a2._a);
            this._isDSTShifted = this.isValid() && r(a2._a, b2.toArray()) > 0;
          } else this._isDSTShifted = false;
          return this._isDSTShifted;
        }
        function Va() {
          return !this._isUTC;
        }
        function Wa() {
          return this._isUTC;
        }
        function Xa() {
          return this._isUTC && 0 === this._offset;
        }
        function Ya(a2, b2) {
          var c2, d2, e2, g2 = a2, h2 = null;
          return Ia(a2) ? g2 = { ms: a2._milliseconds, d: a2._days, M: a2._months } : "number" == typeof a2 ? (g2 = {}, b2 ? g2[b2] = a2 : g2.milliseconds = a2) : (h2 = yd.exec(a2)) ? (c2 = "-" === h2[1] ? -1 : 1, g2 = { y: 0, d: q(h2[hd]) * c2, h: q(h2[id]) * c2, m: q(h2[jd]) * c2, s: q(h2[kd]) * c2, ms: q(h2[ld]) * c2 }) : (h2 = zd.exec(a2)) ? (c2 = "-" === h2[1] ? -1 : 1, g2 = { y: Za(h2[2], c2), M: Za(h2[3], c2), d: Za(h2[4], c2), h: Za(h2[5], c2), m: Za(h2[6], c2), s: Za(h2[7], c2), w: Za(h2[8], c2) }) : null == g2 ? g2 = {} : "object" == typeof g2 && ("from" in g2 || "to" in g2) && (e2 = _a(Da(g2.from), Da(g2.to)), g2 = {}, g2.ms = e2.milliseconds, g2.M = e2.months), d2 = new Ha(g2), Ia(a2) && f(a2, "_locale") && (d2._locale = a2._locale), d2;
        }
        function Za(a2, b2) {
          var c2 = a2 && parseFloat(a2.replace(",", "."));
          return (isNaN(c2) ? 0 : c2) * b2;
        }
        function $a(a2, b2) {
          var c2 = { milliseconds: 0, months: 0 };
          return c2.months = b2.month() - a2.month() + 12 * (b2.year() - a2.year()), a2.clone().add(c2.months, "M").isAfter(b2) && --c2.months, c2.milliseconds = +b2 - +a2.clone().add(c2.months, "M"), c2;
        }
        function _a(a2, b2) {
          var c2;
          return b2 = La(b2, a2), a2.isBefore(b2) ? c2 = $a(a2, b2) : (c2 = $a(b2, a2), c2.milliseconds = -c2.milliseconds, c2.months = -c2.months), c2;
        }
        function ab(a2, b2) {
          return function(c2, d2) {
            var e2, f2;
            return null === d2 || isNaN(+d2) || (ba(b2, "moment()." + b2 + "(period, number) is deprecated. Please use moment()." + b2 + "(number, period)."), f2 = c2, c2 = d2, d2 = f2), c2 = "string" == typeof c2 ? +c2 : c2, e2 = Ya(c2, d2), bb(this, e2, a2), this;
          };
        }
        function bb(b2, c2, d2, e2) {
          var f2 = c2._milliseconds, g2 = c2._days, h2 = c2._months;
          e2 = null == e2 ? true : e2, f2 && b2._d.setTime(+b2._d + f2 * d2), g2 && E(b2, "Date", D(b2, "Date") + g2 * d2), h2 && X(b2, D(b2, "Month") + h2 * d2), e2 && a.updateOffset(b2, g2 || h2);
        }
        function cb(a2, b2) {
          var c2 = a2 || Da(), d2 = La(c2, this).startOf("day"), e2 = this.diff(d2, "days", true), f2 = -6 > e2 ? "sameElse" : -1 > e2 ? "lastWeek" : 0 > e2 ? "lastDay" : 1 > e2 ? "sameDay" : 2 > e2 ? "nextDay" : 7 > e2 ? "nextWeek" : "sameElse";
          return this.format(b2 && b2[f2] || this.localeData().calendar(f2, this, Da(c2)));
        }
        function db() {
          return new n(this);
        }
        function eb(a2, b2) {
          var c2;
          return b2 = A("undefined" != typeof b2 ? b2 : "millisecond"), "millisecond" === b2 ? (a2 = o(a2) ? a2 : Da(a2), +this > +a2) : (c2 = o(a2) ? +a2 : +Da(a2), c2 < +this.clone().startOf(b2));
        }
        function fb(a2, b2) {
          var c2;
          return b2 = A("undefined" != typeof b2 ? b2 : "millisecond"), "millisecond" === b2 ? (a2 = o(a2) ? a2 : Da(a2), +a2 > +this) : (c2 = o(a2) ? +a2 : +Da(a2), +this.clone().endOf(b2) < c2);
        }
        function gb(a2, b2, c2) {
          return this.isAfter(a2, c2) && this.isBefore(b2, c2);
        }
        function hb(a2, b2) {
          var c2;
          return b2 = A(b2 || "millisecond"), "millisecond" === b2 ? (a2 = o(a2) ? a2 : Da(a2), +this === +a2) : (c2 = +Da(a2), +this.clone().startOf(b2) <= c2 && c2 <= +this.clone().endOf(b2));
        }
        function ib(a2, b2, c2) {
          var d2, e2, f2 = La(a2, this), g2 = 6e4 * (f2.utcOffset() - this.utcOffset());
          return b2 = A(b2), "year" === b2 || "month" === b2 || "quarter" === b2 ? (e2 = jb(this, f2), "quarter" === b2 ? e2 /= 3 : "year" === b2 && (e2 /= 12)) : (d2 = this - f2, e2 = "second" === b2 ? d2 / 1e3 : "minute" === b2 ? d2 / 6e4 : "hour" === b2 ? d2 / 36e5 : "day" === b2 ? (d2 - g2) / 864e5 : "week" === b2 ? (d2 - g2) / 6048e5 : d2), c2 ? e2 : p(e2);
        }
        function jb(a2, b2) {
          var c2, d2, e2 = 12 * (b2.year() - a2.year()) + (b2.month() - a2.month()), f2 = a2.clone().add(e2, "months");
          return 0 > b2 - f2 ? (c2 = a2.clone().add(e2 - 1, "months"), d2 = (b2 - f2) / (f2 - c2)) : (c2 = a2.clone().add(e2 + 1, "months"), d2 = (b2 - f2) / (c2 - f2)), -(e2 + d2);
        }
        function kb() {
          return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ");
        }
        function lb() {
          var a2 = this.clone().utc();
          return 0 < a2.year() && a2.year() <= 9999 ? "function" == typeof Date.prototype.toISOString ? this.toDate().toISOString() : K(a2, "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]") : K(a2, "YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]");
        }
        function mb(b2) {
          var c2 = K(this, b2 || a.defaultFormat);
          return this.localeData().postformat(c2);
        }
        function nb(a2, b2) {
          return this.isValid() ? Ya({ to: this, from: a2 }).locale(this.locale()).humanize(!b2) : this.localeData().invalidDate();
        }
        function ob(a2) {
          return this.from(Da(), a2);
        }
        function pb(a2, b2) {
          return this.isValid() ? Ya({ from: this, to: a2 }).locale(this.locale()).humanize(!b2) : this.localeData().invalidDate();
        }
        function qb(a2) {
          return this.to(Da(), a2);
        }
        function rb(a2) {
          var b2;
          return void 0 === a2 ? this._locale._abbr : (b2 = y(a2), null != b2 && (this._locale = b2), this);
        }
        function sb() {
          return this._locale;
        }
        function tb(a2) {
          switch (a2 = A(a2)) {
            case "year":
              this.month(0);
            case "quarter":
            case "month":
              this.date(1);
            case "week":
            case "isoWeek":
            case "day":
              this.hours(0);
            case "hour":
              this.minutes(0);
            case "minute":
              this.seconds(0);
            case "second":
              this.milliseconds(0);
          }
          return "week" === a2 && this.weekday(0), "isoWeek" === a2 && this.isoWeekday(1), "quarter" === a2 && this.month(3 * Math.floor(this.month() / 3)), this;
        }
        function ub(a2) {
          return a2 = A(a2), void 0 === a2 || "millisecond" === a2 ? this : this.startOf(a2).add(1, "isoWeek" === a2 ? "week" : a2).subtract(1, "ms");
        }
        function vb() {
          return +this._d - 6e4 * (this._offset || 0);
        }
        function wb() {
          return Math.floor(+this / 1e3);
        }
        function xb() {
          return this._offset ? /* @__PURE__ */ new Date(+this) : this._d;
        }
        function yb() {
          var a2 = this;
          return [a2.year(), a2.month(), a2.date(), a2.hour(), a2.minute(), a2.second(), a2.millisecond()];
        }
        function zb() {
          var a2 = this;
          return { years: a2.year(), months: a2.month(), date: a2.date(), hours: a2.hours(), minutes: a2.minutes(), seconds: a2.seconds(), milliseconds: a2.milliseconds() };
        }
        function Ab() {
          return k(this);
        }
        function Bb() {
          return g({}, j(this));
        }
        function Cb() {
          return j(this).overflow;
        }
        function Db(a2, b2) {
          H(0, [a2, a2.length], 0, b2);
        }
        function Eb(a2, b2, c2) {
          return ja(Da([a2, 11, 31 + b2 - c2]), b2, c2).week;
        }
        function Fb(a2) {
          var b2 = ja(this, this.localeData()._week.dow, this.localeData()._week.doy).year;
          return null == a2 ? b2 : this.add(a2 - b2, "y");
        }
        function Gb(a2) {
          var b2 = ja(this, 1, 4).year;
          return null == a2 ? b2 : this.add(a2 - b2, "y");
        }
        function Hb() {
          return Eb(this.year(), 1, 4);
        }
        function Ib() {
          var a2 = this.localeData()._week;
          return Eb(this.year(), a2.dow, a2.doy);
        }
        function Jb(a2) {
          return null == a2 ? Math.ceil((this.month() + 1) / 3) : this.month(3 * (a2 - 1) + this.month() % 3);
        }
        function Kb(a2, b2) {
          return "string" != typeof a2 ? a2 : isNaN(a2) ? (a2 = b2.weekdaysParse(a2), "number" == typeof a2 ? a2 : null) : parseInt(a2, 10);
        }
        function Lb(a2) {
          return this._weekdays[a2.day()];
        }
        function Mb(a2) {
          return this._weekdaysShort[a2.day()];
        }
        function Nb(a2) {
          return this._weekdaysMin[a2.day()];
        }
        function Ob(a2) {
          var b2, c2, d2;
          for (this._weekdaysParse = this._weekdaysParse || [], b2 = 0; 7 > b2; b2++) if (this._weekdaysParse[b2] || (c2 = Da([2e3, 1]).day(b2), d2 = "^" + this.weekdays(c2, "") + "|^" + this.weekdaysShort(c2, "") + "|^" + this.weekdaysMin(c2, ""), this._weekdaysParse[b2] = new RegExp(d2.replace(".", ""), "i")), this._weekdaysParse[b2].test(a2)) return b2;
        }
        function Pb(a2) {
          var b2 = this._isUTC ? this._d.getUTCDay() : this._d.getDay();
          return null != a2 ? (a2 = Kb(a2, this.localeData()), this.add(a2 - b2, "d")) : b2;
        }
        function Qb(a2) {
          var b2 = (this.day() + 7 - this.localeData()._week.dow) % 7;
          return null == a2 ? b2 : this.add(a2 - b2, "d");
        }
        function Rb(a2) {
          return null == a2 ? this.day() || 7 : this.day(this.day() % 7 ? a2 : a2 - 7);
        }
        function Sb(a2, b2) {
          H(a2, 0, 0, function() {
            return this.localeData().meridiem(this.hours(), this.minutes(), b2);
          });
        }
        function Tb(a2, b2) {
          return b2._meridiemParse;
        }
        function Ub(a2) {
          return "p" === (a2 + "").toLowerCase().charAt(0);
        }
        function Vb(a2, b2, c2) {
          return a2 > 11 ? c2 ? "pm" : "PM" : c2 ? "am" : "AM";
        }
        function Wb(a2, b2) {
          b2[ld] = q(1e3 * ("0." + a2));
        }
        function Xb() {
          return this._isUTC ? "UTC" : "";
        }
        function Yb() {
          return this._isUTC ? "Coordinated Universal Time" : "";
        }
        function Zb(a2) {
          return Da(1e3 * a2);
        }
        function $b() {
          return Da.apply(null, arguments).parseZone();
        }
        function _b(a2, b2, c2) {
          var d2 = this._calendar[a2];
          return "function" == typeof d2 ? d2.call(b2, c2) : d2;
        }
        function ac(a2) {
          var b2 = this._longDateFormat[a2], c2 = this._longDateFormat[a2.toUpperCase()];
          return b2 || !c2 ? b2 : (this._longDateFormat[a2] = c2.replace(/MMMM|MM|DD|dddd/g, function(a3) {
            return a3.slice(1);
          }), this._longDateFormat[a2]);
        }
        function bc() {
          return this._invalidDate;
        }
        function cc(a2) {
          return this._ordinal.replace("%d", a2);
        }
        function dc(a2) {
          return a2;
        }
        function ec(a2, b2, c2, d2) {
          var e2 = this._relativeTime[c2];
          return "function" == typeof e2 ? e2(a2, b2, c2, d2) : e2.replace(/%d/i, a2);
        }
        function fc(a2, b2) {
          var c2 = this._relativeTime[a2 > 0 ? "future" : "past"];
          return "function" == typeof c2 ? c2(b2) : c2.replace(/%s/i, b2);
        }
        function gc(a2) {
          var b2, c2;
          for (c2 in a2) b2 = a2[c2], "function" == typeof b2 ? this[c2] = b2 : this["_" + c2] = b2;
          this._ordinalParseLenient = new RegExp(this._ordinalParse.source + "|" + /\d{1,2}/.source);
        }
        function hc(a2, b2, c2, d2) {
          var e2 = y(), f2 = h().set(d2, b2);
          return e2[c2](f2, a2);
        }
        function ic(a2, b2, c2, d2, e2) {
          if ("number" == typeof a2 && (b2 = a2, a2 = void 0), a2 = a2 || "", null != b2) return hc(a2, b2, c2, e2);
          var f2, g2 = [];
          for (f2 = 0; d2 > f2; f2++) g2[f2] = hc(a2, f2, c2, e2);
          return g2;
        }
        function jc(a2, b2) {
          return ic(a2, b2, "months", 12, "month");
        }
        function kc(a2, b2) {
          return ic(a2, b2, "monthsShort", 12, "month");
        }
        function lc(a2, b2) {
          return ic(a2, b2, "weekdays", 7, "day");
        }
        function mc(a2, b2) {
          return ic(a2, b2, "weekdaysShort", 7, "day");
        }
        function nc(a2, b2) {
          return ic(a2, b2, "weekdaysMin", 7, "day");
        }
        function oc() {
          var a2 = this._data;
          return this._milliseconds = Wd(this._milliseconds), this._days = Wd(this._days), this._months = Wd(this._months), a2.milliseconds = Wd(a2.milliseconds), a2.seconds = Wd(a2.seconds), a2.minutes = Wd(a2.minutes), a2.hours = Wd(a2.hours), a2.months = Wd(a2.months), a2.years = Wd(a2.years), this;
        }
        function pc(a2, b2, c2, d2) {
          var e2 = Ya(b2, c2);
          return a2._milliseconds += d2 * e2._milliseconds, a2._days += d2 * e2._days, a2._months += d2 * e2._months, a2._bubble();
        }
        function qc(a2, b2) {
          return pc(this, a2, b2, 1);
        }
        function rc(a2, b2) {
          return pc(this, a2, b2, -1);
        }
        function sc(a2) {
          return 0 > a2 ? Math.floor(a2) : Math.ceil(a2);
        }
        function tc() {
          var a2, b2, c2, d2, e2, f2 = this._milliseconds, g2 = this._days, h2 = this._months, i2 = this._data;
          return f2 >= 0 && g2 >= 0 && h2 >= 0 || 0 >= f2 && 0 >= g2 && 0 >= h2 || (f2 += 864e5 * sc(vc(h2) + g2), g2 = 0, h2 = 0), i2.milliseconds = f2 % 1e3, a2 = p(f2 / 1e3), i2.seconds = a2 % 60, b2 = p(a2 / 60), i2.minutes = b2 % 60, c2 = p(b2 / 60), i2.hours = c2 % 24, g2 += p(c2 / 24), e2 = p(uc(g2)), h2 += e2, g2 -= sc(vc(e2)), d2 = p(h2 / 12), h2 %= 12, i2.days = g2, i2.months = h2, i2.years = d2, this;
        }
        function uc(a2) {
          return 4800 * a2 / 146097;
        }
        function vc(a2) {
          return 146097 * a2 / 4800;
        }
        function wc(a2) {
          var b2, c2, d2 = this._milliseconds;
          if (a2 = A(a2), "month" === a2 || "year" === a2) return b2 = this._days + d2 / 864e5, c2 = this._months + uc(b2), "month" === a2 ? c2 : c2 / 12;
          switch (b2 = this._days + Math.round(vc(this._months)), a2) {
            case "week":
              return b2 / 7 + d2 / 6048e5;
            case "day":
              return b2 + d2 / 864e5;
            case "hour":
              return 24 * b2 + d2 / 36e5;
            case "minute":
              return 1440 * b2 + d2 / 6e4;
            case "second":
              return 86400 * b2 + d2 / 1e3;
            case "millisecond":
              return Math.floor(864e5 * b2) + d2;
            default:
              throw new Error("Unknown unit " + a2);
          }
        }
        function xc() {
          return this._milliseconds + 864e5 * this._days + this._months % 12 * 2592e6 + 31536e6 * q(this._months / 12);
        }
        function yc(a2) {
          return function() {
            return this.as(a2);
          };
        }
        function zc(a2) {
          return a2 = A(a2), this[a2 + "s"]();
        }
        function Ac(a2) {
          return function() {
            return this._data[a2];
          };
        }
        function Bc() {
          return p(this.days() / 7);
        }
        function Cc(a2, b2, c2, d2, e2) {
          return e2.relativeTime(b2 || 1, !!c2, a2, d2);
        }
        function Dc(a2, b2, c2) {
          var d2 = Ya(a2).abs(), e2 = ke(d2.as("s")), f2 = ke(d2.as("m")), g2 = ke(d2.as("h")), h2 = ke(d2.as("d")), i2 = ke(d2.as("M")), j2 = ke(d2.as("y")), k2 = e2 < le.s && ["s", e2] || 1 === f2 && ["m"] || f2 < le.m && ["mm", f2] || 1 === g2 && ["h"] || g2 < le.h && ["hh", g2] || 1 === h2 && ["d"] || h2 < le.d && ["dd", h2] || 1 === i2 && ["M"] || i2 < le.M && ["MM", i2] || 1 === j2 && ["y"] || ["yy", j2];
          return k2[2] = b2, k2[3] = +a2 > 0, k2[4] = c2, Cc.apply(null, k2);
        }
        function Ec(a2, b2) {
          return void 0 === le[a2] ? false : void 0 === b2 ? le[a2] : (le[a2] = b2, true);
        }
        function Fc(a2) {
          var b2 = this.localeData(), c2 = Dc(this, !a2, b2);
          return a2 && (c2 = b2.pastFuture(+this, c2)), b2.postformat(c2);
        }
        function Gc() {
          var a2, b2, c2, d2 = me(this._milliseconds) / 1e3, e2 = me(this._days), f2 = me(this._months);
          a2 = p(d2 / 60), b2 = p(a2 / 60), d2 %= 60, a2 %= 60, c2 = p(f2 / 12), f2 %= 12;
          var g2 = c2, h2 = f2, i2 = e2, j2 = b2, k2 = a2, l2 = d2, m2 = this.asSeconds();
          return m2 ? (0 > m2 ? "-" : "") + "P" + (g2 ? g2 + "Y" : "") + (h2 ? h2 + "M" : "") + (i2 ? i2 + "D" : "") + (j2 || k2 || l2 ? "T" : "") + (j2 ? j2 + "H" : "") + (k2 ? k2 + "M" : "") + (l2 ? l2 + "S" : "") : "P0D";
        }
        var Hc, Ic, Jc = a.momentProperties = [], Kc = false, Lc = {}, Mc = {}, Nc = /(\[[^\[]*\])|(\\)?(Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Q|YYYYYY|YYYYY|YYYY|YY|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g, Oc = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g, Pc = {}, Qc = {}, Rc = /\d/, Sc = /\d\d/, Tc = /\d{3}/, Uc = /\d{4}/, Vc = /[+-]?\d{6}/, Wc = /\d\d?/, Xc = /\d{1,3}/, Yc = /\d{1,4}/, Zc = /[+-]?\d{1,6}/, $c = /\d+/, _c = /[+-]?\d+/, ad = /Z|[+-]\d\d:?\d\d/gi, bd = /[+-]?\d+(\.\d{1,3})?/, cd = /[0-9]*['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+|[\u0600-\u06FF\/]+(\s*?[\u0600-\u06FF]+){1,2}/i, dd = {}, ed = {}, fd = 0, gd = 1, hd = 2, id = 3, jd = 4, kd = 5, ld = 6;
        H("M", ["MM", 2], "Mo", function() {
          return this.month() + 1;
        }), H("MMM", 0, 0, function(a2) {
          return this.localeData().monthsShort(this, a2);
        }), H("MMMM", 0, 0, function(a2) {
          return this.localeData().months(this, a2);
        }), z("month", "M"), N("M", Wc), N("MM", Wc, Sc), N("MMM", cd), N("MMMM", cd), Q(["M", "MM"], function(a2, b2) {
          b2[gd] = q(a2) - 1;
        }), Q(["MMM", "MMMM"], function(a2, b2, c2, d2) {
          var e2 = c2._locale.monthsParse(a2, d2, c2._strict);
          null != e2 ? b2[gd] = e2 : j(c2).invalidMonth = a2;
        });
        var md = "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), nd = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"), od = {};
        a.suppressDeprecationWarnings = false;
        var pd = /^\s*(?:[+-]\d{6}|\d{4})-(?:(\d\d-\d\d)|(W\d\d$)|(W\d\d-\d)|(\d\d\d))((T| )(\d\d(:\d\d(:\d\d(\.\d+)?)?)?)?([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/, qd = [["YYYYYY-MM-DD", /[+-]\d{6}-\d{2}-\d{2}/], ["YYYY-MM-DD", /\d{4}-\d{2}-\d{2}/], ["GGGG-[W]WW-E", /\d{4}-W\d{2}-\d/], ["GGGG-[W]WW", /\d{4}-W\d{2}/], ["YYYY-DDD", /\d{4}-\d{3}/]], rd = [["HH:mm:ss.SSSS", /(T| )\d\d:\d\d:\d\d\.\d+/], ["HH:mm:ss", /(T| )\d\d:\d\d:\d\d/], ["HH:mm", /(T| )\d\d:\d\d/], ["HH", /(T| )\d\d/]], sd = /^\/?Date\((\-?\d+)/i;
        a.createFromInputFallback = aa("moment construction falls back to js Date. This is discouraged and will be removed in upcoming major release. Please refer to https://github.com/moment/moment/issues/1407 for more info.", function(a2) {
          a2._d = /* @__PURE__ */ new Date(a2._i + (a2._useUTC ? " UTC" : ""));
        }), H(0, ["YY", 2], 0, function() {
          return this.year() % 100;
        }), H(0, ["YYYY", 4], 0, "year"), H(0, ["YYYYY", 5], 0, "year"), H(0, ["YYYYYY", 6, true], 0, "year"), z("year", "y"), N("Y", _c), N("YY", Wc, Sc), N("YYYY", Yc, Uc), N("YYYYY", Zc, Vc), N("YYYYYY", Zc, Vc), Q(["YYYYY", "YYYYYY"], fd), Q("YYYY", function(b2, c2) {
          c2[fd] = 2 === b2.length ? a.parseTwoDigitYear(b2) : q(b2);
        }), Q("YY", function(b2, c2) {
          c2[fd] = a.parseTwoDigitYear(b2);
        }), a.parseTwoDigitYear = function(a2) {
          return q(a2) + (q(a2) > 68 ? 1900 : 2e3);
        };
        var td = C("FullYear", false);
        H("w", ["ww", 2], "wo", "week"), H("W", ["WW", 2], "Wo", "isoWeek"), z("week", "w"), z("isoWeek", "W"), N("w", Wc), N("ww", Wc, Sc), N("W", Wc), N("WW", Wc, Sc), R(["w", "ww", "W", "WW"], function(a2, b2, c2, d2) {
          b2[d2.substr(0, 1)] = q(a2);
        });
        var ud = { dow: 0, doy: 6 };
        H("DDD", ["DDDD", 3], "DDDo", "dayOfYear"), z("dayOfYear", "DDD"), N("DDD", Xc), N("DDDD", Tc), Q(["DDD", "DDDD"], function(a2, b2, c2) {
          c2._dayOfYear = q(a2);
        }), a.ISO_8601 = function() {
        };
        var vd = aa("moment().min is deprecated, use moment.min instead. https://github.com/moment/moment/issues/1548", function() {
          var a2 = Da.apply(null, arguments);
          return this > a2 ? this : a2;
        }), wd = aa("moment().max is deprecated, use moment.max instead. https://github.com/moment/moment/issues/1548", function() {
          var a2 = Da.apply(null, arguments);
          return a2 > this ? this : a2;
        });
        Ja("Z", ":"), Ja("ZZ", ""), N("Z", ad), N("ZZ", ad), Q(["Z", "ZZ"], function(a2, b2, c2) {
          c2._useUTC = true, c2._tzm = Ka(a2);
        });
        var xd = /([\+\-]|\d\d)/gi;
        a.updateOffset = function() {
        };
        var yd = /(\-)?(?:(\d*)\.)?(\d+)\:(\d+)(?:\:(\d+)\.?(\d{3})?)?/, zd = /^(-)?P(?:(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?|([0-9,.]*)W)$/;
        Ya.fn = Ha.prototype;
        var Ad = ab(1, "add"), Bd = ab(-1, "subtract");
        a.defaultFormat = "YYYY-MM-DDTHH:mm:ssZ";
        var Cd = aa("moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.", function(a2) {
          return void 0 === a2 ? this.localeData() : this.locale(a2);
        });
        H(0, ["gg", 2], 0, function() {
          return this.weekYear() % 100;
        }), H(0, ["GG", 2], 0, function() {
          return this.isoWeekYear() % 100;
        }), Db("gggg", "weekYear"), Db("ggggg", "weekYear"), Db("GGGG", "isoWeekYear"), Db("GGGGG", "isoWeekYear"), z("weekYear", "gg"), z("isoWeekYear", "GG"), N("G", _c), N("g", _c), N("GG", Wc, Sc), N("gg", Wc, Sc), N("GGGG", Yc, Uc), N("gggg", Yc, Uc), N("GGGGG", Zc, Vc), N("ggggg", Zc, Vc), R(["gggg", "ggggg", "GGGG", "GGGGG"], function(a2, b2, c2, d2) {
          b2[d2.substr(0, 2)] = q(a2);
        }), R(["gg", "GG"], function(b2, c2, d2, e2) {
          c2[e2] = a.parseTwoDigitYear(b2);
        }), H("Q", 0, 0, "quarter"), z("quarter", "Q"), N("Q", Rc), Q("Q", function(a2, b2) {
          b2[gd] = 3 * (q(a2) - 1);
        }), H("D", ["DD", 2], "Do", "date"), z("date", "D"), N("D", Wc), N("DD", Wc, Sc), N("Do", function(a2, b2) {
          return a2 ? b2._ordinalParse : b2._ordinalParseLenient;
        }), Q(["D", "DD"], hd), Q("Do", function(a2, b2) {
          b2[hd] = q(a2.match(Wc)[0], 10);
        });
        var Dd = C("Date", true);
        H("d", 0, "do", "day"), H("dd", 0, 0, function(a2) {
          return this.localeData().weekdaysMin(this, a2);
        }), H("ddd", 0, 0, function(a2) {
          return this.localeData().weekdaysShort(this, a2);
        }), H("dddd", 0, 0, function(a2) {
          return this.localeData().weekdays(this, a2);
        }), H("e", 0, 0, "weekday"), H("E", 0, 0, "isoWeekday"), z("day", "d"), z("weekday", "e"), z("isoWeekday", "E"), N("d", Wc), N("e", Wc), N("E", Wc), N("dd", cd), N("ddd", cd), N("dddd", cd), R(["dd", "ddd", "dddd"], function(a2, b2, c2) {
          var d2 = c2._locale.weekdaysParse(a2);
          null != d2 ? b2.d = d2 : j(c2).invalidWeekday = a2;
        }), R(["d", "e", "E"], function(a2, b2, c2, d2) {
          b2[d2] = q(a2);
        });
        var Ed = "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), Fd = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"), Gd = "Su_Mo_Tu_We_Th_Fr_Sa".split("_");
        H("H", ["HH", 2], 0, "hour"), H("h", ["hh", 2], 0, function() {
          return this.hours() % 12 || 12;
        }), Sb("a", true), Sb("A", false), z("hour", "h"), N("a", Tb), N("A", Tb), N("H", Wc), N("h", Wc), N("HH", Wc, Sc), N("hh", Wc, Sc), Q(["H", "HH"], id), Q(["a", "A"], function(a2, b2, c2) {
          c2._isPm = c2._locale.isPM(a2), c2._meridiem = a2;
        }), Q(["h", "hh"], function(a2, b2, c2) {
          b2[id] = q(a2), j(c2).bigHour = true;
        });
        var Hd = /[ap]\.?m?\.?/i, Id = C("Hours", true);
        H("m", ["mm", 2], 0, "minute"), z("minute", "m"), N("m", Wc), N("mm", Wc, Sc), Q(["m", "mm"], jd);
        var Jd = C("Minutes", false);
        H("s", ["ss", 2], 0, "second"), z("second", "s"), N("s", Wc), N("ss", Wc, Sc), Q(["s", "ss"], kd);
        var Kd = C("Seconds", false);
        H("S", 0, 0, function() {
          return ~~(this.millisecond() / 100);
        }), H(0, ["SS", 2], 0, function() {
          return ~~(this.millisecond() / 10);
        }), H(0, ["SSS", 3], 0, "millisecond"), H(0, ["SSSS", 4], 0, function() {
          return 10 * this.millisecond();
        }), H(0, ["SSSSS", 5], 0, function() {
          return 100 * this.millisecond();
        }), H(0, ["SSSSSS", 6], 0, function() {
          return 1e3 * this.millisecond();
        }), H(0, ["SSSSSSS", 7], 0, function() {
          return 1e4 * this.millisecond();
        }), H(0, ["SSSSSSSS", 8], 0, function() {
          return 1e5 * this.millisecond();
        }), H(0, ["SSSSSSSSS", 9], 0, function() {
          return 1e6 * this.millisecond();
        }), z("millisecond", "ms"), N("S", Xc, Rc), N("SS", Xc, Sc), N("SSS", Xc, Tc);
        var Ld;
        for (Ld = "SSSS"; Ld.length <= 9; Ld += "S") N(Ld, $c);
        for (Ld = "S"; Ld.length <= 9; Ld += "S") Q(Ld, Wb);
        var Md = C("Milliseconds", false);
        H("z", 0, 0, "zoneAbbr"), H("zz", 0, 0, "zoneName");
        var Nd = n.prototype;
        Nd.add = Ad, Nd.calendar = cb, Nd.clone = db, Nd.diff = ib, Nd.endOf = ub, Nd.format = mb, Nd.from = nb, Nd.fromNow = ob, Nd.to = pb, Nd.toNow = qb, Nd.get = F, Nd.invalidAt = Cb, Nd.isAfter = eb, Nd.isBefore = fb, Nd.isBetween = gb, Nd.isSame = hb, Nd.isValid = Ab, Nd.lang = Cd, Nd.locale = rb, Nd.localeData = sb, Nd.max = wd, Nd.min = vd, Nd.parsingFlags = Bb, Nd.set = F, Nd.startOf = tb, Nd.subtract = Bd, Nd.toArray = yb, Nd.toObject = zb, Nd.toDate = xb, Nd.toISOString = lb, Nd.toJSON = lb, Nd.toString = kb, Nd.unix = wb, Nd.valueOf = vb, Nd.year = td, Nd.isLeapYear = ia, Nd.weekYear = Fb, Nd.isoWeekYear = Gb, Nd.quarter = Nd.quarters = Jb, Nd.month = Y, Nd.daysInMonth = Z, Nd.week = Nd.weeks = na, Nd.isoWeek = Nd.isoWeeks = oa, Nd.weeksInYear = Ib, Nd.isoWeeksInYear = Hb, Nd.date = Dd, Nd.day = Nd.days = Pb, Nd.weekday = Qb, Nd.isoWeekday = Rb, Nd.dayOfYear = qa, Nd.hour = Nd.hours = Id, Nd.minute = Nd.minutes = Jd, Nd.second = Nd.seconds = Kd, Nd.millisecond = Nd.milliseconds = Md, Nd.utcOffset = Na, Nd.utc = Pa, Nd.local = Qa, Nd.parseZone = Ra, Nd.hasAlignedHourOffset = Sa, Nd.isDST = Ta, Nd.isDSTShifted = Ua, Nd.isLocal = Va, Nd.isUtcOffset = Wa, Nd.isUtc = Xa, Nd.isUTC = Xa, Nd.zoneAbbr = Xb, Nd.zoneName = Yb, Nd.dates = aa("dates accessor is deprecated. Use date instead.", Dd), Nd.months = aa("months accessor is deprecated. Use month instead", Y), Nd.years = aa("years accessor is deprecated. Use year instead", td), Nd.zone = aa("moment().zone is deprecated, use moment().utcOffset instead. https://github.com/moment/moment/issues/1779", Oa);
        var Od = Nd, Pd = { sameDay: "[Today at] LT", nextDay: "[Tomorrow at] LT", nextWeek: "dddd [at] LT", lastDay: "[Yesterday at] LT", lastWeek: "[Last] dddd [at] LT", sameElse: "L" }, Qd = { LTS: "h:mm:ss A", LT: "h:mm A", L: "MM/DD/YYYY", LL: "MMMM D, YYYY", LLL: "MMMM D, YYYY h:mm A", LLLL: "dddd, MMMM D, YYYY h:mm A" }, Rd = "Invalid date", Sd = "%d", Td = /\d{1,2}/, Ud = { future: "in %s", past: "%s ago", s: "a few seconds", m: "a minute", mm: "%d minutes", h: "an hour", hh: "%d hours", d: "a day", dd: "%d days", M: "a month", MM: "%d months", y: "a year", yy: "%d years" }, Vd = s.prototype;
        Vd._calendar = Pd, Vd.calendar = _b, Vd._longDateFormat = Qd, Vd.longDateFormat = ac, Vd._invalidDate = Rd, Vd.invalidDate = bc, Vd._ordinal = Sd, Vd.ordinal = cc, Vd._ordinalParse = Td, Vd.preparse = dc, Vd.postformat = dc, Vd._relativeTime = Ud, Vd.relativeTime = ec, Vd.pastFuture = fc, Vd.set = gc, Vd.months = U, Vd._months = md, Vd.monthsShort = V, Vd._monthsShort = nd, Vd.monthsParse = W, Vd.week = ka, Vd._week = ud, Vd.firstDayOfYear = ma, Vd.firstDayOfWeek = la, Vd.weekdays = Lb, Vd._weekdays = Ed, Vd.weekdaysMin = Nb, Vd._weekdaysMin = Gd, Vd.weekdaysShort = Mb, Vd._weekdaysShort = Fd, Vd.weekdaysParse = Ob, Vd.isPM = Ub, Vd._meridiemParse = Hd, Vd.meridiem = Vb, w("en", { ordinalParse: /\d{1,2}(th|st|nd|rd)/, ordinal: function(a2) {
          var b2 = a2 % 10, c2 = 1 === q(a2 % 100 / 10) ? "th" : 1 === b2 ? "st" : 2 === b2 ? "nd" : 3 === b2 ? "rd" : "th";
          return a2 + c2;
        } }), a.lang = aa("moment.lang is deprecated. Use moment.locale instead.", w), a.langData = aa("moment.langData is deprecated. Use moment.localeData instead.", y);
        var Wd = Math.abs, Xd = yc("ms"), Yd = yc("s"), Zd = yc("m"), $d = yc("h"), _d = yc("d"), ae = yc("w"), be = yc("M"), ce = yc("y"), de = Ac("milliseconds"), ee = Ac("seconds"), fe = Ac("minutes"), ge = Ac("hours"), he = Ac("days"), ie = Ac("months"), je = Ac("years"), ke = Math.round, le = { s: 45, m: 45, h: 22, d: 26, M: 11 }, me = Math.abs, ne = Ha.prototype;
        ne.abs = oc, ne.add = qc, ne.subtract = rc, ne.as = wc, ne.asMilliseconds = Xd, ne.asSeconds = Yd, ne.asMinutes = Zd, ne.asHours = $d, ne.asDays = _d, ne.asWeeks = ae, ne.asMonths = be, ne.asYears = ce, ne.valueOf = xc, ne._bubble = tc, ne.get = zc, ne.milliseconds = de, ne.seconds = ee, ne.minutes = fe, ne.hours = ge, ne.days = he, ne.weeks = Bc, ne.months = ie, ne.years = je, ne.humanize = Fc, ne.toISOString = Gc, ne.toString = Gc, ne.toJSON = Gc, ne.locale = rb, ne.localeData = sb, ne.toIsoString = aa("toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)", Gc), ne.lang = Cd, H("X", 0, 0, "unix"), H("x", 0, 0, "valueOf"), N("x", _c), N("X", bd), Q("X", function(a2, b2, c2) {
          c2._d = new Date(1e3 * parseFloat(a2, 10));
        }), Q("x", function(a2, b2, c2) {
          c2._d = new Date(q(a2));
        }), a.version = "2.10.6", b(Da), a.fn = Od, a.min = Fa, a.max = Ga, a.utc = h, a.unix = Zb, a.months = jc, a.isDate = d, a.locale = w, a.invalid = l, a.duration = Ya, a.isMoment = o, a.weekdays = lc, a.parseZone = $b, a.localeData = y, a.isDuration = Ia, a.monthsShort = kc, a.weekdaysMin = nc, a.defineLocale = x, a.weekdaysShort = mc, a.normalizeUnits = A, a.relativeTimeThreshold = Ec;
        var oe = a;
        return oe;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/deps/pikaday/pikaday.js
  var require_pikaday = __commonJS({
    "src/assets/admin_assets/js/app/src/deps/pikaday/pikaday.js"(exports, module) {
      /*!
       * Pikaday
       *
       * Copyright © 2014 David Bushell | BSD & MIT license | https://github.com/dbushell/Pikaday
       */
      (function(root, factory) {
        "use strict";
        var moment;
        if (typeof exports === "object") {
          try {
            moment = require_moment();
          } catch (e) {
          }
          module.exports = factory(moment);
        } else if (typeof define === "function" && define.amd) {
          define(function(req) {
            var id = "moment";
            try {
              moment = req(id);
            } catch (e) {
            }
            return factory(moment);
          });
        } else {
          root.Pikaday = factory(root.moment);
        }
      })(exports, function(moment) {
        "use strict";
        var hasMoment = typeof moment === "function", hasEventListeners = !!window.addEventListener, document2 = window.document, sto = window.setTimeout, addEvent = function(el, e, callback, capture) {
          if (hasEventListeners) {
            el.addEventListener(e, callback, !!capture);
          } else {
            el.attachEvent("on" + e, callback);
          }
        }, removeEvent = function(el, e, callback, capture) {
          if (hasEventListeners) {
            el.removeEventListener(e, callback, !!capture);
          } else {
            el.detachEvent("on" + e, callback);
          }
        }, fireEvent = function(el, eventName, data) {
          var ev;
          if (document2.createEvent) {
            ev = document2.createEvent("HTMLEvents");
            ev.initEvent(eventName, true, false);
            ev = extend(ev, data);
            el.dispatchEvent(ev);
          } else if (document2.createEventObject) {
            ev = document2.createEventObject();
            ev = extend(ev, data);
            el.fireEvent("on" + eventName, ev);
          }
        }, trim = function(str) {
          return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g, "");
        }, hasClass = function(el, cn) {
          return (" " + el.className + " ").indexOf(" " + cn + " ") !== -1;
        }, addClass = function(el, cn) {
          if (!hasClass(el, cn)) {
            el.className = el.className === "" ? cn : el.className + " " + cn;
          }
        }, removeClass = function(el, cn) {
          el.className = trim((" " + el.className + " ").replace(" " + cn + " ", " "));
        }, isArray = function(obj) {
          return /Array/.test(Object.prototype.toString.call(obj));
        }, isDate = function(obj) {
          return /Date/.test(Object.prototype.toString.call(obj)) && !isNaN(obj.getTime());
        }, isWeekend = function(date) {
          var day = date.getDay();
          return day === 0 || day === 6;
        }, isLeapYear = function(year) {
          return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
        }, getDaysInMonth = function(year, month) {
          return [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month];
        }, setToStartOfDay = function(date) {
          if (isDate(date)) date.setHours(0, 0, 0, 0);
        }, compareDates = function(a, b) {
          return a.getTime() === b.getTime();
        }, extend = function(to, from, overwrite) {
          var prop, hasProp;
          for (prop in from) {
            hasProp = to[prop] !== void 0;
            if (hasProp && typeof from[prop] === "object" && from[prop] !== null && from[prop].nodeName === void 0) {
              if (isDate(from[prop])) {
                if (overwrite) {
                  to[prop] = new Date(from[prop].getTime());
                }
              } else if (isArray(from[prop])) {
                if (overwrite) {
                  to[prop] = from[prop].slice(0);
                }
              } else {
                to[prop] = extend({}, from[prop], overwrite);
              }
            } else if (overwrite || !hasProp) {
              to[prop] = from[prop];
            }
          }
          return to;
        }, adjustCalendar = function(calendar) {
          if (calendar.month < 0) {
            calendar.year -= Math.ceil(Math.abs(calendar.month) / 12);
            calendar.month += 12;
          }
          if (calendar.month > 11) {
            calendar.year += Math.floor(Math.abs(calendar.month) / 12);
            calendar.month -= 12;
          }
          return calendar;
        }, defaults = {
          // bind the picker to a form field
          field: null,
          // automatically show/hide the picker on `field` focus (default `true` if `field` is set)
          bound: void 0,
          // position of the datepicker, relative to the field (default to bottom & left)
          // ('bottom' & 'left' keywords are not used, 'top' & 'right' are modifier on the bottom/left position)
          position: "bottom left",
          // automatically fit in the viewport even if it means repositioning from the position option
          reposition: true,
          // the default output format for `.toString()` and `field` value
          format: "YYYY-MM-DD",
          // the initial date to view when first opened
          defaultDate: null,
          // make the `defaultDate` the initial selected value
          setDefaultDate: false,
          // first day of week (0: Sunday, 1: Monday etc)
          firstDay: 0,
          // the minimum/earliest date that can be selected
          minDate: null,
          // the maximum/latest date that can be selected
          maxDate: null,
          // number of years either side, or array of upper/lower range
          yearRange: 10,
          // show week numbers at head of row
          showWeekNumber: false,
          // used internally (don't config outside)
          minYear: 0,
          maxYear: 9999,
          minMonth: void 0,
          maxMonth: void 0,
          startRange: null,
          endRange: null,
          isRTL: false,
          // Additional text to append to the year in the calendar title
          yearSuffix: "",
          // Render the month after year in the calendar title
          showMonthAfterYear: false,
          // how many months are visible
          numberOfMonths: 1,
          // when numberOfMonths is used, this will help you to choose where the main calendar will be (default `left`, can be set to `right`)
          // only used for the first display or when a selected date is not visible
          mainCalendar: "left",
          // Specify a DOM element to render the calendar in
          container: void 0,
          // internationalization
          i18n: {
            previousMonth: "Previous Month",
            nextMonth: "Next Month",
            months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
            weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
          },
          // Theme Classname
          theme: null,
          // callback function
          onSelect: null,
          onOpen: null,
          onClose: null,
          onDraw: null
        }, renderDayName = function(opts, day, abbr) {
          day += opts.firstDay;
          while (day >= 7) {
            day -= 7;
          }
          return abbr ? opts.i18n.weekdaysShort[day] : opts.i18n.weekdays[day];
        }, renderDay = function(opts) {
          if (opts.isEmpty) {
            return '<td class="is-empty"></td>';
          }
          var arr = [];
          if (opts.isDisabled) {
            arr.push("is-disabled");
          }
          if (opts.isToday) {
            arr.push("is-today");
          }
          if (opts.isSelected) {
            arr.push("is-selected");
          }
          if (opts.isInRange) {
            arr.push("is-inrange");
          }
          if (opts.isStartRange) {
            arr.push("is-startrange");
          }
          if (opts.isEndRange) {
            arr.push("is-endrange");
          }
          return '<td data-day="' + opts.day + '" class="' + arr.join(" ") + '"><button class="pika-button pika-day" type="button" data-pika-year="' + opts.year + '" data-pika-month="' + opts.month + '" data-pika-day="' + opts.day + '">' + opts.day + "</button></td>";
        }, renderWeek = function(d, m, y) {
          var onejan = new Date(y, 0, 1), weekNum = Math.ceil(((new Date(y, m, d) - onejan) / 864e5 + onejan.getDay() + 1) / 7);
          return '<td class="pika-week">' + weekNum + "</td>";
        }, renderRow = function(days, isRTL) {
          return "<tr>" + (isRTL ? days.reverse() : days).join("") + "</tr>";
        }, renderBody = function(rows) {
          return "<tbody>" + rows.join("") + "</tbody>";
        }, renderHead = function(opts) {
          var i, arr = [];
          if (opts.showWeekNumber) {
            arr.push("<th></th>");
          }
          for (i = 0; i < 7; i++) {
            arr.push('<th scope="col"><abbr title="' + renderDayName(opts, i) + '">' + renderDayName(opts, i, true) + "</abbr></th>");
          }
          return "<thead>" + (opts.isRTL ? arr.reverse() : arr).join("") + "</thead>";
        }, renderTitle = function(instance, c, year, month, refYear) {
          var i, j, arr, opts = instance._o, isMinYear = year === opts.minYear, isMaxYear = year === opts.maxYear, html = '<div class="pika-title">', monthHtml, yearHtml, prev = true, next = true;
          for (arr = [], i = 0; i < 12; i++) {
            arr.push('<option value="' + (year === refYear ? i - c : 12 + i - c) + '"' + (i === month ? " selected" : "") + (isMinYear && i < opts.minMonth || isMaxYear && i > opts.maxMonth ? "disabled" : "") + ">" + opts.i18n.months[i] + "</option>");
          }
          monthHtml = '<div class="pika-label">' + opts.i18n.months[month] + '<select class="pika-select pika-select-month" tabindex="-1">' + arr.join("") + "</select></div>";
          if (isArray(opts.yearRange)) {
            i = opts.yearRange[0];
            j = opts.yearRange[1] + 1;
          } else {
            i = year - opts.yearRange;
            j = 1 + year + opts.yearRange;
          }
          for (arr = []; i < j && i <= opts.maxYear; i++) {
            if (i >= opts.minYear) {
              arr.push('<option value="' + i + '"' + (i === year ? " selected" : "") + ">" + i + "</option>");
            }
          }
          yearHtml = '<div class="pika-label">' + year + opts.yearSuffix + '<select class="pika-select pika-select-year" tabindex="-1">' + arr.join("") + "</select></div>";
          if (opts.showMonthAfterYear) {
            html += yearHtml + monthHtml;
          } else {
            html += monthHtml + yearHtml;
          }
          if (isMinYear && (month === 0 || opts.minMonth >= month)) {
            prev = false;
          }
          if (isMaxYear && (month === 11 || opts.maxMonth <= month)) {
            next = false;
          }
          if (c === 0) {
            html += '<button class="pika-prev' + (prev ? "" : " is-disabled") + '" type="button">' + opts.i18n.previousMonth + "</button>";
          }
          if (c === instance._o.numberOfMonths - 1) {
            html += '<button class="pika-next' + (next ? "" : " is-disabled") + '" type="button">' + opts.i18n.nextMonth + "</button>";
          }
          return html += "</div>";
        }, renderTable = function(opts, data) {
          return '<table cellpadding="0" cellspacing="0" class="pika-table">' + renderHead(opts) + renderBody(data) + "</table>";
        }, Pikaday = function(options) {
          var self = this, opts = self.config(options);
          self._onMouseDown = function(e) {
            if (!self._v) {
              return;
            }
            e = e || window.event;
            var target = e.target || e.srcElement;
            if (!target) {
              return;
            }
            if (!hasClass(target.parentNode, "is-disabled")) {
              if (hasClass(target, "pika-button") && !hasClass(target, "is-empty")) {
                self.setDate(new Date(target.getAttribute("data-pika-year"), target.getAttribute("data-pika-month"), target.getAttribute("data-pika-day")));
                if (opts.bound) {
                  sto(function() {
                    self.hide();
                    if (opts.field) {
                      opts.field.blur();
                    }
                  }, 100);
                }
                return;
              } else if (hasClass(target, "pika-prev")) {
                self.prevMonth();
              } else if (hasClass(target, "pika-next")) {
                self.nextMonth();
              }
            }
            if (!hasClass(target, "pika-select")) {
              if (e.preventDefault) {
                e.preventDefault();
              } else {
                e.returnValue = false;
                return false;
              }
            } else {
              self._c = true;
            }
          };
          self._onChange = function(e) {
            e = e || window.event;
            var target = e.target || e.srcElement;
            if (!target) {
              return;
            }
            if (hasClass(target, "pika-select-month")) {
              self.gotoMonth(target.value);
            } else if (hasClass(target, "pika-select-year")) {
              self.gotoYear(target.value);
            }
          };
          self._onInputChange = function(e) {
            var date;
            if (e.firedBy === self) {
              return;
            }
            if (hasMoment) {
              date = moment(opts.field.value, opts.format);
              date = date && date.isValid() ? date.toDate() : null;
            } else {
              date = new Date(Date.parse(opts.field.value));
            }
            if (isDate(date)) {
              self.setDate(date);
            }
            if (!self._v) {
              self.show();
            }
          };
          self._onInputFocus = function() {
            self.show();
          };
          self._onInputClick = function() {
            self.show();
          };
          self._onInputBlur = function() {
            var pEl = document2.activeElement;
            do {
              if (hasClass(pEl, "pika-single")) {
                return;
              }
            } while (pEl = pEl.parentNode);
            if (!self._c) {
              self._b = sto(function() {
                self.hide();
              }, 50);
            }
            self._c = false;
          };
          self._onClick = function(e) {
            e = e || window.event;
            var target = e.target || e.srcElement, pEl = target;
            if (!target) {
              return;
            }
            if (!hasEventListeners && hasClass(target, "pika-select")) {
              if (!target.onchange) {
                target.setAttribute("onchange", "return;");
                addEvent(target, "change", self._onChange);
              }
            }
            do {
              if (hasClass(pEl, "pika-single") || pEl === opts.trigger) {
                return;
              }
            } while (pEl = pEl.parentNode);
            if (self._v && target !== opts.trigger && pEl !== opts.trigger) {
              self.hide();
            }
          };
          self.el = document2.createElement("div");
          self.el.className = "pika-single" + (opts.isRTL ? " is-rtl" : "") + (opts.theme ? " " + opts.theme : "");
          addEvent(self.el, "ontouchend" in document2 ? "touchend" : "mousedown", self._onMouseDown, true);
          addEvent(self.el, "change", self._onChange);
          if (opts.field) {
            if (opts.container) {
              opts.container.appendChild(self.el);
            } else if (opts.bound) {
              document2.body.appendChild(self.el);
            } else {
              opts.field.parentNode.insertBefore(self.el, opts.field.nextSibling);
            }
            addEvent(opts.field, "change", self._onInputChange);
            if (!opts.defaultDate) {
              if (hasMoment && opts.field.value) {
                opts.defaultDate = moment(opts.field.value, opts.format).toDate();
              } else {
                opts.defaultDate = new Date(Date.parse(opts.field.value));
              }
              opts.setDefaultDate = true;
            }
          }
          var defDate = opts.defaultDate;
          if (isDate(defDate)) {
            if (opts.setDefaultDate) {
              self.setDate(defDate, true);
            } else {
              self.gotoDate(defDate);
            }
          } else {
            self.gotoDate(/* @__PURE__ */ new Date());
          }
          if (opts.bound) {
            this.hide();
            self.el.className += " is-bound";
            addEvent(opts.trigger, "click", self._onInputClick);
            addEvent(opts.trigger, "focus", self._onInputFocus);
            addEvent(opts.trigger, "blur", self._onInputBlur);
          } else {
            this.show();
          }
        };
        Pikaday.prototype = {
          /**
           * configure functionality
           */
          config: function(options) {
            if (!this._o) {
              this._o = extend({}, defaults, true);
            }
            var opts = extend(this._o, options, true);
            opts.isRTL = !!opts.isRTL;
            opts.field = opts.field && opts.field.nodeName ? opts.field : null;
            opts.theme = typeof opts.theme === "string" && opts.theme ? opts.theme : null;
            opts.bound = !!(opts.bound !== void 0 ? opts.field && opts.bound : opts.field);
            opts.trigger = opts.trigger && opts.trigger.nodeName ? opts.trigger : opts.field;
            opts.disableWeekends = !!opts.disableWeekends;
            opts.disableDayFn = typeof opts.disableDayFn === "function" ? opts.disableDayFn : null;
            var nom = parseInt(opts.numberOfMonths, 10) || 1;
            opts.numberOfMonths = nom > 4 ? 4 : nom;
            if (!isDate(opts.minDate)) {
              opts.minDate = false;
            }
            if (!isDate(opts.maxDate)) {
              opts.maxDate = false;
            }
            if (opts.minDate && opts.maxDate && opts.maxDate < opts.minDate) {
              opts.maxDate = opts.minDate = false;
            }
            if (opts.minDate) {
              this.setMinDate(opts.minDate);
            }
            if (opts.maxDate) {
              setToStartOfDay(opts.maxDate);
              opts.maxYear = opts.maxDate.getFullYear();
              opts.maxMonth = opts.maxDate.getMonth();
            }
            if (isArray(opts.yearRange)) {
              var fallback = (/* @__PURE__ */ new Date()).getFullYear() - 10;
              opts.yearRange[0] = parseInt(opts.yearRange[0], 10) || fallback;
              opts.yearRange[1] = parseInt(opts.yearRange[1], 10) || fallback;
            } else {
              opts.yearRange = Math.abs(parseInt(opts.yearRange, 10)) || defaults.yearRange;
              if (opts.yearRange > 100) {
                opts.yearRange = 100;
              }
            }
            return opts;
          },
          /**
           * return a formatted string of the current selection (using Moment.js if available)
           */
          toString: function(format) {
            return !isDate(this._d) ? "" : hasMoment ? moment(this._d).format(format || this._o.format) : this._d.toDateString();
          },
          /**
           * return a Moment.js object of the current selection (if available)
           */
          getMoment: function() {
            return hasMoment ? moment(this._d) : null;
          },
          /**
           * set the current selection from a Moment.js object (if available)
           */
          setMoment: function(date, preventOnSelect) {
            if (hasMoment && moment.isMoment(date)) {
              this.setDate(date.toDate(), preventOnSelect);
            }
          },
          /**
           * return a Date object of the current selection
           */
          getDate: function() {
            return isDate(this._d) ? new Date(this._d.getTime()) : null;
          },
          /**
           * set the current selection
           */
          setDate: function(date, preventOnSelect) {
            if (!date) {
              this._d = null;
              if (this._o.field) {
                this._o.field.value = "";
                fireEvent(this._o.field, "change", { firedBy: this });
              }
              return this.draw();
            }
            if (typeof date === "string") {
              date = new Date(Date.parse(date));
            }
            if (!isDate(date)) {
              return;
            }
            var min = this._o.minDate, max = this._o.maxDate;
            if (isDate(min) && date < min) {
              date = min;
            } else if (isDate(max) && date > max) {
              date = max;
            }
            this._d = new Date(date.getTime());
            setToStartOfDay(this._d);
            this.gotoDate(this._d);
            if (this._o.field) {
              this._o.field.value = this.toString();
              fireEvent(this._o.field, "change", { firedBy: this });
            }
            if (!preventOnSelect && typeof this._o.onSelect === "function") {
              this._o.onSelect.call(this, this.getDate());
            }
          },
          /**
           * change view to a specific date
           */
          gotoDate: function(date) {
            var newCalendar = true;
            if (!isDate(date)) {
              return;
            }
            if (this.calendars) {
              var firstVisibleDate = new Date(this.calendars[0].year, this.calendars[0].month, 1), lastVisibleDate = new Date(this.calendars[this.calendars.length - 1].year, this.calendars[this.calendars.length - 1].month, 1), visibleDate = date.getTime();
              lastVisibleDate.setMonth(lastVisibleDate.getMonth() + 1);
              lastVisibleDate.setDate(lastVisibleDate.getDate() - 1);
              newCalendar = visibleDate < firstVisibleDate.getTime() || lastVisibleDate.getTime() < visibleDate;
            }
            if (newCalendar) {
              this.calendars = [{
                month: date.getMonth(),
                year: date.getFullYear()
              }];
              if (this._o.mainCalendar === "right") {
                this.calendars[0].month += 1 - this._o.numberOfMonths;
              }
            }
            this.adjustCalendars();
          },
          adjustCalendars: function() {
            this.calendars[0] = adjustCalendar(this.calendars[0]);
            for (var c = 1; c < this._o.numberOfMonths; c++) {
              this.calendars[c] = adjustCalendar({
                month: this.calendars[0].month + c,
                year: this.calendars[0].year
              });
            }
            this.draw();
          },
          gotoToday: function() {
            this.gotoDate(/* @__PURE__ */ new Date());
          },
          /**
           * change view to a specific month (zero-index, e.g. 0: January)
           */
          gotoMonth: function(month) {
            if (!isNaN(month)) {
              this.calendars[0].month = parseInt(month, 10);
              this.adjustCalendars();
            }
          },
          nextMonth: function() {
            this.calendars[0].month++;
            this.adjustCalendars();
          },
          prevMonth: function() {
            this.calendars[0].month--;
            this.adjustCalendars();
          },
          /**
           * change view to a specific full year (e.g. "2012")
           */
          gotoYear: function(year) {
            if (!isNaN(year)) {
              this.calendars[0].year = parseInt(year, 10);
              this.adjustCalendars();
            }
          },
          /**
           * change the minDate
           */
          setMinDate: function(value) {
            setToStartOfDay(value);
            this._o.minDate = value;
            this._o.minYear = value.getFullYear();
            this._o.minMonth = value.getMonth();
          },
          /**
           * change the maxDate
           */
          setMaxDate: function(value) {
            this._o.maxDate = value;
          },
          setStartRange: function(value) {
            this._o.startRange = value;
          },
          setEndRange: function(value) {
            this._o.endRange = value;
          },
          /**
           * refresh the HTML
           */
          draw: function(force) {
            if (!this._v && !force) {
              return;
            }
            var opts = this._o, minYear = opts.minYear, maxYear = opts.maxYear, minMonth = opts.minMonth, maxMonth = opts.maxMonth, html = "";
            if (this._y <= minYear) {
              this._y = minYear;
              if (!isNaN(minMonth) && this._m < minMonth) {
                this._m = minMonth;
              }
            }
            if (this._y >= maxYear) {
              this._y = maxYear;
              if (!isNaN(maxMonth) && this._m > maxMonth) {
                this._m = maxMonth;
              }
            }
            for (var c = 0; c < opts.numberOfMonths; c++) {
              html += '<div class="pika-lendar">' + renderTitle(this, c, this.calendars[c].year, this.calendars[c].month, this.calendars[0].year) + this.render(this.calendars[c].year, this.calendars[c].month) + "</div>";
            }
            this.el.innerHTML = html;
            if (opts.bound) {
              if (opts.field.type !== "hidden") {
                sto(function() {
                  opts.trigger.focus();
                }, 1);
              }
            }
            if (typeof this._o.onDraw === "function") {
              var self = this;
              sto(function() {
                self._o.onDraw.call(self);
              }, 0);
            }
          },
          adjustPosition: function() {
            var field, pEl, width, height, viewportWidth, viewportHeight, scrollTop, left, top, clientRect;
            if (this._o.container) return;
            this.el.style.position = "absolute";
            field = this._o.trigger;
            pEl = field;
            width = this.el.offsetWidth;
            height = this.el.offsetHeight;
            viewportWidth = window.innerWidth || document2.documentElement.clientWidth;
            viewportHeight = window.innerHeight || document2.documentElement.clientHeight;
            scrollTop = window.pageYOffset || document2.body.scrollTop || document2.documentElement.scrollTop;
            if (typeof field.getBoundingClientRect === "function") {
              clientRect = field.getBoundingClientRect();
              left = clientRect.left + window.pageXOffset;
              top = clientRect.bottom + window.pageYOffset;
            } else {
              left = pEl.offsetLeft;
              top = pEl.offsetTop + pEl.offsetHeight;
              while (pEl = pEl.offsetParent) {
                left += pEl.offsetLeft;
                top += pEl.offsetTop;
              }
            }
            if (this._o.reposition && left + width > viewportWidth || this._o.position.indexOf("right") > -1 && left - width + field.offsetWidth > 0) {
              left = left - width + field.offsetWidth;
            }
            if (this._o.reposition && top + height > viewportHeight + scrollTop || this._o.position.indexOf("top") > -1 && top - height - field.offsetHeight > 0) {
              top = top - height - field.offsetHeight;
            }
            this.el.style.left = left + "px";
            this.el.style.top = top + "px";
          },
          /**
           * render HTML for a particular month
           */
          render: function(year, month) {
            var opts = this._o, now = /* @__PURE__ */ new Date(), days = getDaysInMonth(year, month), before = new Date(year, month, 1).getDay(), data = [], row = [];
            setToStartOfDay(now);
            if (opts.firstDay > 0) {
              before -= opts.firstDay;
              if (before < 0) {
                before += 7;
              }
            }
            var cells = days + before, after = cells;
            while (after > 7) {
              after -= 7;
            }
            cells += 7 - after;
            for (var i = 0, r = 0; i < cells; i++) {
              var day = new Date(year, month, 1 + (i - before)), isSelected = isDate(this._d) ? compareDates(day, this._d) : false, isToday = compareDates(day, now), isEmpty = i < before || i >= days + before, isStartRange = opts.startRange && compareDates(opts.startRange, day), isEndRange = opts.endRange && compareDates(opts.endRange, day), isInRange = opts.startRange && opts.endRange && opts.startRange < day && day < opts.endRange, isDisabled = opts.minDate && day < opts.minDate || opts.maxDate && day > opts.maxDate || opts.disableWeekends && isWeekend(day) || opts.disableDayFn && opts.disableDayFn(day), dayConfig = {
                day: 1 + (i - before),
                month,
                year,
                isSelected,
                isToday,
                isDisabled,
                isEmpty,
                isStartRange,
                isEndRange,
                isInRange
              };
              row.push(renderDay(dayConfig));
              if (++r === 7) {
                if (opts.showWeekNumber) {
                  row.unshift(renderWeek(i - before, month, year));
                }
                data.push(renderRow(row, opts.isRTL));
                row = [];
                r = 0;
              }
            }
            return renderTable(opts, data);
          },
          isVisible: function() {
            return this._v;
          },
          show: function() {
            if (!this._v) {
              removeClass(this.el, "is-hidden");
              this._v = true;
              this.draw();
              if (this._o.bound) {
                addEvent(document2, "click", this._onClick);
                this.adjustPosition();
              }
              if (typeof this._o.onOpen === "function") {
                this._o.onOpen.call(this);
              }
            }
          },
          hide: function() {
            var v = this._v;
            if (v !== false) {
              if (this._o.bound) {
                removeEvent(document2, "click", this._onClick);
              }
              this.el.style.position = "static";
              this.el.style.left = "auto";
              this.el.style.top = "auto";
              addClass(this.el, "is-hidden");
              this._v = false;
              if (v !== void 0 && typeof this._o.onClose === "function") {
                this._o.onClose.call(this);
              }
            }
          },
          /**
           * GAME OVER
           */
          destroy: function() {
            this.hide();
            removeEvent(this.el, "mousedown", this._onMouseDown, true);
            removeEvent(this.el, "change", this._onChange);
            if (this._o.field) {
              removeEvent(this._o.field, "change", this._onInputChange);
              if (this._o.bound) {
                removeEvent(this._o.trigger, "click", this._onInputClick);
                removeEvent(this._o.trigger, "focus", this._onInputFocus);
                removeEvent(this._o.trigger, "blur", this._onInputBlur);
              }
            }
            if (this.el.parentNode) {
              this.el.parentNode.removeChild(this.el);
            }
          }
        };
        return Pikaday;
      });
    }
  });

  // src/assets/admin_assets/js/app/src/modules/add.js
  var require_add = __commonJS({
    "src/assets/admin_assets/js/app/src/modules/add.js"(exports, module) {
      var global = require_global();
      var speakingurl = require_speakingurl_min();
      var moment = require_moment();
      var pikaday = require_pikaday();
      module.exports = {};
      var app_data = {};
      var current_ajax_requests = {};
      function initSlugs() {
        $('[data-type="slug"]').each(function(idx, item) {
          var generate_from = $('[data-name="' + item.dataset.slugGenerateFrom + '"]', $(item).closest(".tab"));
          generate_from = generate_from.length == 0 ? null : $(generate_from.get(0));
          if (generate_from.length == 0) return;
          $(item).change(function() {
            this.dataset.slugIsEmpty = this.value.length == 0 ? "true" : "false";
            if (generate_from == null) return;
            if (this.dataset.slugIsEmpty == "true") {
              updateSlug($(item), $(generate_from));
            }
            checkSlug($(item));
          });
          if (generate_from != null) {
            generate_from.keyup(function() {
              updateSlug($(item), generate_from);
              checkSlug($(item));
            });
            updateSlug($(item), generate_from);
          }
        });
        getDateInputs().change(function() {
          $('[data-type="slug"]').each(function(idx, item) {
            if (item.value.length > 0) checkSlug($(item));
          });
        });
      }
      function getDateInputs() {
        return $('input[type="hidden"][name^="field[-1]"]').filter(function() {
          return $('[data-type="date"][data-date-rel="' + this.name + '"]').length > 0;
        });
      }
      function getDates() {
        var dates = {};
        getDateInputs().each(function(idx, item) {
          dates[item.name.replace(/^field\[-1\]\[(.+)\]$/, "$1")] = item.value;
        });
        return dates;
      }
      function updateSlug(slug_field, generate_from_field) {
        if (slug_field.get(0).dataset.slugIsEmpty == "false") return;
        slug_field.val(speakingurl(generate_from_field.val()));
      }
      function checkSlug(slug_field) {
        var value = slug_field.val();
        var name = slug_field.attr("name");
        var field_name = slug_field.data("name");
        if (current_ajax_requests[name] != void 0) {
          current_ajax_requests[name].abort();
          current_ajax_requests[name] = void 0;
        }
        var field = $('.field[data-name="' + slug_field.attr("name") + '"]');
        var error_label = $(".error-label", field);
        if (value.length == 0) {
          error_label.html(app_data.trans.errors.slug_empty);
          markSlugField(slug_field, true);
        } else {
          var icon_div = $('.field[data-name="' + name + '"] .ui.icon.input');
          icon_div.addClass("loading");
          field.addClass("loading");
          var post_data = {
            value,
            id_language: slug_field.data("id-language"),
            id_item: app_data.config.id_item,
            name: field_name,
            dates: getDates()
          };
          current_ajax_requests[name] = $.post(
            app_data.config.check_slug_route,
            post_data,
            function(data) {
              current_ajax_requests[name] = void 0;
              error_label.html(app_data.trans.errors.slug_already_exists);
              markSlugField(slug_field, !data.valid);
            },
            "json"
          );
        }
      }
      function markSlugField(slug_field, is_error) {
        var field = $('.field[data-name="' + slug_field.attr("name") + '"]');
        var icon_div = $('.field[data-name="' + slug_field.attr("name") + '"] .ui.icon.input');
        var icon = $('.field[data-name="' + slug_field.attr("name") + '"] .ui.icon.input .icon');
        icon_div.removeClass("loading");
        field.removeClass("loading");
        if (is_error) {
          field.addClass("error");
          icon.removeClass("checkmark").addClass("remove");
        } else {
          field.removeClass("error");
          icon.removeClass("remove").addClass("checkmark");
        }
      }
      var validation_selector = ".validation-required, .validation-int, .validation-image-required, .validation-file-type";
      function initValidation() {
        $(validation_selector).change(function() {
          validateItem($(this));
        }).keyup(function() {
          validateItem($(this));
        });
      }
      function validateItems() {
        $(validation_selector).each(function(idx, item) {
          validateItem($(item));
        });
      }
      function validateItem(item) {
        var name = item.attr("name");
        var field = $('.field[data-name="' + name + '"]');
        var error_label = $(".error-label", field);
        var error = "";
        if (item.hasClass("validation-required")) {
          var value = item.val();
          if (value.length == 0) {
            error = app_data.trans.errors.validation_required;
          }
        }
        if (item.hasClass("validation-int") || item.hasClass("validation-float")) {
          var value = item.val();
          if (value.length > 0 && isNaN(value)) {
            error = app_data.trans.errors.validation_number;
          }
        }
        if (item.hasClass("validation-image-required")) {
          if (item.val().length == 0) {
            var field_name = item.data("name");
            var image_remove_checkbox = $('.current-image-remove[data-name="' + field_name + '"]');
            if (image_remove_checkbox.length == 0) {
              error = app_data.trans.errors.validation_required;
            } else {
              if (image_remove_checkbox.get(0).checked) {
                error = app_data.trans.errors.validation_required;
              }
            }
          }
        }
        if (item.hasClass("validation-file-type") && item.val().length > 0) {
          var extensions = item.attr("accept").split(",");
          var filename = item.val().toLowerCase();
          if (!extensions.some(function(extension) {
            return filename.endsWith(extension);
          })) {
            error = app_data.trans.errors.validation_file_type.replace(":extensions", extensions.join(", ").replaceAll(".", ""));
          }
        }
        if (error == "") {
          field.removeClass("error");
        } else {
          field.addClass("error");
          error_label.html(error);
        }
      }
      function initSaveButton() {
        $("form.add").submit(function(e) {
          if ($(".field.loading").length > 0) {
            e.preventDefault();
            return;
          }
          validateItems();
          if ($(".field.error").length > 0) {
            e.preventDefault();
            $(".errors-modal").modal({
              blurring: true
            }).modal("show");
            return;
          }
          if ($(".preview-button").hasClass("loading")) {
            $(".preview-button").removeClass("loading");
          } else {
            $(".save-button").addClass("loading").attr("disabled", "disabled");
            $(".draft-button").addClass("disabled");
          }
        });
        $(".preview-button").click(function() {
          $(".preview-button").addClass("loading");
        });
      }
      function initMessageClose() {
        $(".message .close").on("click", function() {
          $(this).parent().transition("fade down");
        });
      }
      function initRichEditors() {
        var is_mobile = $(window).width() < 768;
        var remove_buttons = is_mobile ? "Print,Preview,Save,Templates,NewPage,Find,Replace,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,Button,ImageButton,HiddenField,Language,BidiRtl,BidiLtr,About,Source,Cut,Copy,Paste,PasteText,PasteFromWord,Outdent,Indent,Blockquote,CreateDiv,Flash,SpecialChar,Smiley,PageBreak,Iframe,ShowBlocks" : "Print,Preview,Save,Templates,Find,Replace,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,Button,ImageButton,HiddenField,Language,BidiRtl,BidiLtr,About,Flash,NewPage";
        var file_manager_base_href = app_data.config.base_url + "/admin/file-manager/";
        $('textarea[data-type="rich_text"]').each(function(idx, el) {
          var config = {
            entities: false,
            baseHref: app_data.config.base_url,
            toolbarGroups: [
              { name: "document", groups: ["mode", "document", "doctools"] },
              { name: "clipboard", groups: ["clipboard", "undo"] },
              { name: "editing", groups: ["find", "selection", "spellchecker", "editing"] },
              { name: "forms", groups: ["forms"] },
              { name: "basicstyles", groups: ["basicstyles", "cleanup"] },
              { name: "paragraph", groups: ["list", "indent", "blocks", "align", "bidi", "paragraph"] },
              "/",
              { name: "links", groups: ["links"] },
              { name: "insert", groups: ["insert"] },
              { name: "styles", groups: ["styles"] },
              { name: "colors", groups: ["colors"] },
              { name: "tools", groups: ["tools"] },
              { name: "others", groups: ["others"] },
              { name: "about", groups: ["about"] }
            ],
            removeButtons: remove_buttons,
            filebrowserBrowseUrl: file_manager_base_href + "files/browse?editor=ckeditor",
            filebrowserImageBrowseUrl: file_manager_base_href + "images/browse?editor=ckeditor",
            filebrowserUploadUrl: file_manager_base_href + "files/upload",
            filebrowserImageUploadUrl: file_manager_base_href + "images/upload",
            height: el.dataset.height ?? 550
          };
          if (el.dataset.extraPlugins !== void 0 && el.dataset.extraPlugins != "") {
            var extra_plugins = JSON.parse(el.dataset.extraPlugins);
            var plugin_names = extra_plugins.map(function(plugin) {
              return plugin.plugin;
            });
            config.extraPlugins = plugin_names.join(",");
            for (var i = 0; i < extra_plugins.length; i++) {
              if (extra_plugins[i].config !== void 0) {
                config[extra_plugins[i].plugin] = extra_plugins[i].config;
              }
            }
          }
          CKEDITOR.replace(el, config);
        });
      }
      function initCheckboxes() {
        $(".ui.checkbox").checkbox({
          onChange: function() {
            $('[name="' + this.dataset.name + '"]').val(this.checked ? "1" : "0");
          }
        });
      }
      function initTabs() {
        $(".menu .item").tab();
      }
      function initDatePicker() {
        moment.locale(window.navigator.language);
        $('[data-type="date"]').each(function(index, item) {
          var picker = new pikaday({
            field: item,
            firstDay: 1,
            format: app_data.config.formatter_date_pattern,
            onSelect: function(date) {
              $('[name="' + item.dataset.dateRel + '"]').val(moment(date).format("YYYY-MM-DD")).trigger("change");
            }
          });
        });
      }
      function initMessages() {
        app_data.config.messages.forEach(function(message) {
          global.showToast("success", message);
        });
      }
      function initErrorMessages() {
        app_data.config.errors.forEach(function(message) {
          global.showToast("error", message);
        });
      }
      function initDropdowns() {
        $(".ui.dropdown").dropdown({
          placeholder: false
        });
      }
      function initMetaDescriptions() {
        var character_count_handler = function() {
          var character_count = 160 - this.value.length;
          var character_count_label = $(".character-count", $(this).closest(".field"));
          character_count_label.html(character_count);
          if (character_count >= 0) {
            character_count_label.removeClass("warning");
          } else {
            character_count_label.addClass("warning");
          }
        };
        var meta_description_input = $(".field-meta-description .field input");
        meta_description_input.on("change", character_count_handler);
        meta_description_input.on("keyup", character_count_handler);
        meta_description_input.change();
      }
      module.exports.init = function(trans, config) {
        app_data.trans = trans;
        app_data.config = config;
        $(document).ready(function() {
          initSlugs();
          initValidation();
          initSaveButton();
          initMessageClose();
          initRichEditors();
          initCheckboxes();
          initTabs();
          initDatePicker();
          initMessages();
          initErrorMessages();
          initDropdowns();
          initMetaDescriptions();
        });
      };
    }
  });
  return require_add();
})();
