import nunjucks from "nunjucks";
import fs from "fs";
import path from "path";

const templatesDir = "src/templates";
const distDir = "dist";

// ensure dist folder exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

// configure nunjucks
const env = nunjucks.configure(templatesDir, { autoescape: true });

// render template
const html = env.render("index.njk");

// write to dist/index.html
fs.writeFileSync(path.join(distDir, "index.html"), html);

console.log("✔ index.html generated in dist/");
