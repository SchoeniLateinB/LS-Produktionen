/**
 * =====================================================
 * GraphBuilder
 * =====================================================
 *
 * Erstellt aus einem Startprodukt einen vollständigen
 * Produktionsgraphen.
 *
 * Ausgabe:
 *
 * {
 *     nodes: [],
 *     edges: []
 * }
 *
 * =====================================================
 */

class GraphBuilder {

    constructor(products, productions) {

        this.products = products;
        this.productions = productions;

        this.nodes = [];
        this.edges = [];

        this.nodeMap = new Map();
        this.edgeMap = new Set();

        this.visitedPaths = new Set();
        this.visitedRecipes = new Set();

    }

    build(startFillType) {

        this.nodes = [];
        this.edges = [];

        this.nodeMap.clear();
        this.edgeMap.clear();

        this.visitedPaths.clear();
        this.visitedRecipes.clear();

        this.walkProduct(startFillType, 0);

        return {

            nodes: this.nodes,

            edges: this.edges

        };

    }

    addNode(id, type, label, level) {

        if (this.nodeMap.has(id))
            return;

        const node = {

            id,

            label,

            type,

            level

        };

        this.nodeMap.set(id, node);

        this.nodes.push(node);

    }

    addEdge(from, to, data = {}) {

        const key = from + "->" + to;

        if (this.edgeMap.has(key))
            return;

        this.edgeMap.add(key);

        this.edges.push({

            from,

            to,

            ...data

        });

    }

    walkProduct(fillType, level, parentProduction = null) {

    const visitKey =
        parentProduction === null
            ? fillType
            : parentProduction + "->" + fillType;

    if (this.visitedPaths.has(visitKey))
        return;

    this.visitedPaths.add(visitKey);

    const product = this.products[fillType];

    if (!product)
        return;

    this.addNode(

        fillType,

        "product",

        fillType,

        level

    );

    if (!product.usedBy)
        return;

    for (const usage of product.usedBy) {

        const production = this.productions.find(

            p => p.name === usage.production

        );

        if (!production)
            continue;

        this.addNode(

            production.name,

            "production",

            production.displayName || production.name,

            level + 1

        );

        this.addEdge(

            fillType,

            production.name,

            {

                type: "input",

                recipe: usage.recipe,

                amount: usage.amount

            }

        );

        const recipe = production.recipes.find(

            r => r.id === usage.recipe

        );

        if (!recipe)
            continue;

        this.walkProduction(

            production,

            recipe,

            level + 2

        );

    }

}

    walkProduction(production, recipe, level) {

    const key =
        production.name + "_" + recipe.id;

    if (this.visitedRecipes.has(key))
        return;

    this.visitedRecipes.add(key);

    if (!recipe.outputs)
        return;

    for (const output of recipe.outputs) {

        this.addNode(

            output.fillType,

            "product",

            output.fillType,

            level

        );

        this.addEdge(

            production.name,

            output.fillType,

            {

                type: "output",

                amount: output.amount,

                recipe: recipe.id

            }

        );

       this.walkProduct(

    output.fillType,

    level + 1,

    production.name

);

    }

}

}
function buildProductGraph(fillType) {

    const builder = new GraphBuilder(

        app.products,

        app.productions

    );

    return builder.build(fillType);

}function buildProductGraph(fillType) {

    const builder = new GraphBuilder(

        app.products,

        app.productions

    );

    return builder.build(fillType);

}