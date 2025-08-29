// gulpfile.mjs (Node ESM + Gulp v4)

import gulp from "gulp";
import * as dartSass from "sass";
import gulpSass from "gulp-sass";
import concat from "gulp-concat";
import sourcemaps from "gulp-sourcemaps";
import cleanCSS from "gulp-clean-css";
import uglify from "gulp-uglify";
import rename from "gulp-rename";
import through from "through2";
import fs from "fs";
import path from "path";
import { deleteAsync } from "del";

const sass = gulpSass(dartSass);

// === Paths ===
const destBase = "light-modules/vassnolia/webresources";
const paths = {
  stylesEntry: "frontend/main.scss",
  stylesWatch: ["frontend/styles/**/*.scss", "frontend/main.scss"],
  jsEntry: "frontend/main.js",
  jsWatch: ["frontend/js/**/*.js", "frontend/main.js"],
  fontsSrc: "frontend/fonts/**/*",
  cssDest: `${destBase}/css`,
  jsDest: `${destBase}/js`,
  fontsDest: `${destBase}/fonts`,
};

// === Clean ===
export async function clean() {
  return deleteAsync(
    [`${paths.cssDest}/**/*`, `${paths.jsDest}/**/*`],
    { force: true }
  );
}

// === Styles ===
export function stylesDev() {
  return gulp
    .src(paths.stylesEntry, { allowEmpty: true })
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(concat("main.css"))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest(paths.cssDest));
}

export function stylesProd() {
  return gulp
    .src(paths.stylesEntry, { allowEmpty: true })
    .pipe(sass().on("error", sass.logError))
    .pipe(concat("main.css"))
    .pipe(gulp.dest(paths.cssDest))
    .pipe(rename("main.min.css"))
    .pipe(cleanCSS({ level: 2 }))
    .pipe(gulp.dest(paths.cssDest));
}

// === Scripts (inliner simple de imports locales ./js/...) ===
function inlineImports() {
  const visited = new Set();

  function resolveImports(filePath) {
    if (visited.has(filePath)) return "";
    visited.add(filePath);

    let code = fs.readFileSync(filePath, "utf8");
    const dir = path.dirname(filePath);

    const importRe = /import\s+[^'"]+['"](.+?)['"];?/g;
    let match;
    let inlined = "";

    while ((match = importRe.exec(code)) !== null) {
      const spec = match[1];
      if (spec.startsWith("./")) {
        const dep = path.resolve(dir, spec);
        inlined += resolveImports(dep);
        code = code.replace(match[0], "");
      }
    }

    return `\n// ---- ${path.relative(process.cwd(), filePath)} ----\n` + code + "\n";
  }

  return through.obj(function (file, enc, cb) {
    try {
      const entry = path.resolve(file.path);
      const merged = resolveImports(entry);
      file.contents = Buffer.from(merged);
      this.push(file);
      cb();
    } catch (e) {
      cb(e);
    }
  });
}

export function scriptsDev() {
  return gulp
    .src(paths.jsEntry, { allowEmpty: true })
    .pipe(sourcemaps.init())
    .pipe(inlineImports())
    .pipe(concat("main.js"))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest(paths.jsDest));
}

export function scriptsProd() {
  return gulp
    .src(paths.jsEntry, { allowEmpty: true })
    .pipe(inlineImports())
    .pipe(concat("main.js"))
    .pipe(gulp.dest(paths.jsDest))
    .pipe(rename("main.min.js"))
    .pipe(uglify())
    .pipe(gulp.dest(paths.jsDest));
}

// === Fonts ===
export function copyFonts() {
  return gulp.src(paths.fontsSrc, { allowEmpty: true }).pipe(gulp.dest(paths.fontsDest));
}

// === Composite tasks ===
export const build = gulp.series(clean, gulp.parallel(stylesDev, scriptsDev, copyFonts));
export const buildMin = gulp.series(
  async function setProdEnv(cb) {
    process.env.NODE_ENV = "production";
    cb();
  },
  clean,
  gulp.parallel(stylesProd, scriptsProd, copyFonts)
);

// === Watchers ===
export function watchDev() {
  gulp.watch(paths.stylesWatch, stylesDev);
  gulp.watch(paths.jsWatch, scriptsDev);
  gulp.watch(paths.fontsSrc, copyFonts);
}

export function watchProd() {
  gulp.watch(paths.stylesWatch, stylesProd);
  gulp.watch(paths.jsWatch, scriptsProd);
  gulp.watch(paths.fontsSrc, copyFonts);
}

// === Default tasks ===
export default build;
