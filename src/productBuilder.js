const fs = require("fs-extra");
const path = require("path");

function build(productions) {

    const products = {};

    function ensureProduct(fillType) {

        if (!products[fillType]) {

            products[fillType] = {

                fillType,

                producedBy: [],

                usedBy: []

            };

        }

        return products[fillType];

    }

    for (const production of productions) {

        for (const recipe of production.recipes) {

            // Eingänge
            for (const input of recipe.inputs) {

                ensureProduct(input.fillType).usedBy.push({

                    production: production.name,

                    recipe: recipe.id,

                    amount: input.amount

                });

            }

            // Ausgänge
            for (const output of recipe.outputs) {

                ensureProduct(output.fillType).producedBy.push({

                    production: production.name,

                    recipe: recipe.id,

                    amount: output.amount

                });

            }

        }

    }

const backendPath = path.join(__dirname, "..", "data", "products.json");
const webPath = path.join(__dirname, "..", "web", "assets", "data", "products.json");

fs.writeJsonSync(backendPath, products, {
    spaces: 2
});

fs.writeJsonSync(webPath, products, {
    spaces: 2
});

}

module.exports = {
    build
};