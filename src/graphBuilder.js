const fs = require("fs-extra");
const path = require("path");

function build(productions) {

    const nodes = [];
    const edges = [];

    const nodeSet = new Set();

    function addNode(id, label, type) {

        if (nodeSet.has(id))
            return;

        nodeSet.add(id);

        nodes.push({
            id,
            label,
            type
        });

    }

    for (const production of productions) {

        addNode(
            production.name,
            production.displayName || production.name,
            "production"
        );

        for (const recipe of production.recipes) {

            // Eingänge
            for (const input of recipe.inputs) {

                addNode(
                    input.fillType,
                    input.fillType,
                    "product"
                );

                edges.push({

                    from: input.fillType,

                    to: production.name,

                    recipe: recipe.id,

                    amount: input.amount,

                    direction: "input"

                });

            }

            // Ausgänge
            for (const output of recipe.outputs) {

                addNode(
                    output.fillType,
                    output.fillType,
                    "product"
                );

                edges.push({

                    from: production.name,

                    to: output.fillType,

                    recipe: recipe.id,

                    amount: output.amount,

                    direction: "output"

                });

            }

        }

    }

    const backendPath = path.join(__dirname, "..", "data", "graph.json");
const webPath = path.join(__dirname, "..", "web", "assets", "data", "graph.json");

const graph = {
    nodes,
    edges
};

fs.writeJsonSync(backendPath, graph, {
    spaces: 2
});

fs.writeJsonSync(webPath, graph, {
    spaces: 2
});

}

module.exports = {
    build
};