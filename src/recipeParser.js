const fs = require("fs");
const path = require("path");
const { XMLParser } = require("fast-xml-parser");

const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    allowBooleanAttributes: true,
    isArray: (name) => {
        return [
            "production",
            "input",
            "output"
        ].includes(name);
    }
});

function parse(file) {

    const xmlString = fs.readFileSync(file, "utf8");
    const xml = parser.parse(xmlString);

    if (!xml.placeable)
        return null;

    if (!xml.placeable.productionPoint)
        return null;

    const productionPoint = xml.placeable.productionPoint;
    const storeData = xml.placeable.storeData || {};

const storage = [];

    if (!productionPoint.productions)
        return null;

    const recipes = [];

    const productions = productionPoint.productions.production || [];
    if (
    productionPoint.storage &&
    productionPoint.storage.capacity
) {

    const capacities = Array.isArray(productionPoint.storage.capacity)
        ? productionPoint.storage.capacity
        : [productionPoint.storage.capacity];

    for (const capacity of capacities) {

        storage.push({

            fillType: capacity["@_fillType"],

            capacity: Number(
                capacity["@_capacity"] || 0
            )

        });

    }

}

    for (const production of productions) {

        const recipe = {

            id: production["@_id"] || "",

            name: production["@_name"] || "",

            cyclesPerHour: Number(
                production["@_cyclesPerHour"] || 0
            ),

            costsPerActiveHour: Number(
                production["@_costsPerActiveHour"] || 0
            ),

            inputs: [],

            outputs: []

        };

        // Inputs
        if (production.inputs && production.inputs.input) {

            for (const input of production.inputs.input) {

                recipe.inputs.push({

                    fillType: input["@_fillType"],

                    amount: Number(input["@_amount"])

                });

            }

        }

        // Outputs
        if (production.outputs && production.outputs.output) {

            for (const output of production.outputs.output) {

                recipe.outputs.push({

                    fillType: output["@_fillType"],

                    amount: Number(output["@_amount"])

                });

            }

        }

        recipes.push(recipe);

    }

    return {

    name: path.basename(file, ".xml"),

    displayName: storeData.name || "",

    category: storeData.category || "",

    price: Number(
        storeData.price || 0
    ),

    file,

    storage,

    recipes

};

}

module.exports = {
    parse
};