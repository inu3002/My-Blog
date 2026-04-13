const { src, dest, watch, series } = require("gulp");
const cssnano = require("gulp-cssnano");
const uglify = require("gulp-uglify");
const imagemin = require("gulp-imagemin");
const htmlmin = require("gulp-htmlmin");
const browserSync = require("browser-sync").create();

// Minify CSS
function cssTask() {
  return src("style.css")
    .pipe(cssnano())
    .pipe(dest("dist"))
    .pipe(browserSync.stream());
}

// Minify JS
function jsTask() {
  return src("script.js")
    .pipe(uglify())
    .pipe(dest("dist"))
    .pipe(browserSync.stream());
}

// Minify HTML
function htmlTask() {
  return src("*.html")
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(dest("dist"));
}

// Optimize Images
function imageTask() {
  return src("*.webp")
    .pipe(imagemin())
    .pipe(dest("dist"));
}

// Live Server
function serve() {
  browserSync.init({
    server: {
      baseDir: "./"
    }
  });

  watch("*.html").on("change", browserSync.reload);
  watch("style.css", cssTask);
  watch("script.js", jsTask);
}

// Default task
exports.default = series(cssTask, jsTask, htmlTask, imageTask, serve);