const fs = require("fs-extra");
const glob = require("glob");
const path = require("path");

const recipeParser = require("./recipeParser");
const productBuilder = require("./productBuilder");
const graphBuilder = require("./graphBuilder");

const PLACEABLE_PATH = path.join(__dirname, "..", "placeables");
const DATA_PATH = path.join(__dirname, "..", "data");
const WEB_DATA_PATH = path.join(__dirname, "..", "web", "assets", "data");

console.clear();

console.log("======================================");
console.log(" LS Produktionsdatenbank - Parser");
console.log("======================================\n");

const xmlFiles = glob.sync("**/*.xml", {
    cwd: PLACEABLE_PATH,
    absolute: true
});

console.log(`XML-Dateien gefunden: ${xmlFiles.length}\n`);

const productions = [];

for (const file of xmlFiles) {

    try {

        const production = recipeParser.parse(file);

        if (production) {

            productions.push(production);

            console.log(`✓ ${production.name}`);

        }

    } catch (err) {

        console.log(`✖ Fehler in ${path.basename(file)}`);
        console.log(err.message);
        console.log("");

    }

}

fs.ensureDirSync(DATA_PATH);
fs.ensureDirSync(WEB_DATA_PATH);

const productionFile = path.join(DATA_PATH, "productionData.json");
const productionFileWeb = path.join(WEB_DATA_PATH, "productionData.json");

fs.writeJsonSync(productionFile, productions, {
    spaces: 2
});

fs.writeJsonSync(productionFileWeb, productions, {
    spaces: 2
});

console.log("\n--------------------------------------");
console.log(`Produktionen gefunden: ${productions.length}`);
console.log("--------------------------------------\n");

console.log("Erzeuge Produktdatenbank...");

productBuilder.build(productions);

console.log("✔ products.json erstellt\n");

console.log("Erzeuge Produktionsgraph...");

graphBuilder.build(productions);

console.log("✔ graph.json erstellt\n");

console.log("======================================");
console.log(" Parser erfolgreich abgeschlossen");
console.log("======================================");