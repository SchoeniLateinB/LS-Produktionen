/*
==========================================================
LS Produktionsdatenbank
Tree Renderer
==========================================================
*/

function renderGraph(graph) {

    const container = document.getElementById("graphContainer");

    container.innerHTML = "";

    if (!graph || !graph.nodes || graph.nodes.length === 0) {

        container.innerHTML =
            "<h2>Keine Produktionskette gefunden.</h2>";

        return;

    }

    //------------------------------------------
    // Lookup erzeugen
    //------------------------------------------

    const nodeMap = new Map();

    graph.nodes.forEach(node => {

        node.children = [];
        node.parents = [];

        nodeMap.set(node.id, node);

    });

    //------------------------------------------
    // Kanten verbinden
    //------------------------------------------

    graph.edges.forEach(edge => {

        const from = nodeMap.get(edge.from);
        const to = nodeMap.get(edge.to);

        if (!from || !to)
            return;

        from.children.push({

            node: to,

            edge: edge

        });

        to.parents.push({

            node: from,

            edge: edge

        });

    });

    //------------------------------------------
    // Root Nodes suchen
    //------------------------------------------

    const roots = graph.nodes.filter(node =>

        node.parents.length === 0

    );

    roots.forEach(root => {

        container.appendChild(

            renderNode(root, 0, new Set())

        );

    });

}

function renderNode(node, depth, visited) {

    if (visited.has(node.id))
        return document.createElement("div");

    visited.add(node.id);

    //------------------------------------------

    const wrapper = document.createElement("div");

    wrapper.className = "treeWrapper";

    //------------------------------------------

    const row = document.createElement("div");

    row.className = "treeRow";

    row.style.marginLeft = (depth * 40) + "px";

    //------------------------------------------

    const card = document.createElement("div");

    if (node.type === "product") {

        card.className = "productNode";

        card.innerHTML =
            "📦 " + node.label;

    }
    else {

        card.className = "productionNode";

        card.innerHTML =
            "🏭 " + node.label;

    }

    row.appendChild(card);

    wrapper.appendChild(row);

    //------------------------------------------

    if (node.children.length === 0)
        return wrapper;

    const childrenBox = document.createElement("div");

    childrenBox.className = "childrenBox";

    wrapper.appendChild(childrenBox);

    node.children.forEach(child => {

        childrenBox.appendChild(

            renderConnection(
                child,
                depth + 1,
                visited
            )

        );

    });

    return wrapper;

}
function renderConnection(child, depth, visited) {

    const wrapper = document.createElement("div");

    wrapper.className = "connectionWrapper";

    //------------------------------------------
    // Zeile
    //------------------------------------------

    const row = document.createElement("div");

    row.className = "connectionRow";

    row.style.marginLeft = (depth * 40) + "px";

    //------------------------------------------
    // Pfeil
    //------------------------------------------

    const arrow = document.createElement("div");

    arrow.className = "connectionArrow";

    arrow.innerHTML = "&#8594;";

    row.appendChild(arrow);

    //------------------------------------------
    // Mengenbox
    //------------------------------------------

    const amount = document.createElement("div");

    amount.className = "connectionAmount";

    if (child.edge.type === "input") {

        amount.innerHTML =
            "-" + child.edge.amount;

    }
    else {

        amount.innerHTML =
            "+" + child.edge.amount;

    }

    row.appendChild(amount);

    //------------------------------------------
    // Zielnode
    //------------------------------------------

    const next = renderNode(

        child.node,

        0,

        new Set(visited)

    );

    row.appendChild(next);

    wrapper.appendChild(row);

    return wrapper;

}

function clearGraph() {

    const container =
        document.getElementById("graphContainer");

    if (container)
        container.innerHTML = "";

}

function focusProduct(fillType) {

    const graph =
        buildProductGraph(fillType);

    renderGraph(graph);

}
//----------------------------------------------------
// Klicks registrieren
//----------------------------------------------------

document.addEventListener("click", function (event) {

    const card = event.target.closest(".productNode");

    if (!card)
        return;

    const fillType = card.dataset.id;

    if (!fillType)
        return;

    showProduct(fillType);

});

//----------------------------------------------------
// Karten erzeugen
//----------------------------------------------------

function createProductCard(node) {

    const div = document.createElement("div");

    div.className = "productNode";

    div.dataset.id = node.id;

    div.innerHTML =
        "📦 " + node.label;

    return div;

}

function createProductionCard(node) {

    const div = document.createElement("div");

    div.className = "productionNode";

    div.dataset.id = node.id;

    div.innerHTML =
        "🏭 " + node.label;

    return div;

}

//----------------------------------------------------
// Hilfsfunktion
//----------------------------------------------------

function createCard(node) {

    if (node.type === "product")
        return createProductCard(node);

    return createProductionCard(node);

}

//----------------------------------------------------
// Expand / Collapse
//----------------------------------------------------

function toggleBranch(wrapper) {

    const children =
        wrapper.querySelector(".childrenBox");

    if (!children)
        return;

    if (children.style.display === "none") {

        children.style.display = "block";

    }
    else {

        children.style.display = "none";

    }

}

//----------------------------------------------------
// Hover
//----------------------------------------------------

document.addEventListener("mouseover", function (e) {

    const node = e.target.closest(".productNode,.productionNode");

    if (!node)
        return;

    node.style.transform = "scale(1.03)";

});

document.addEventListener("mouseout", function (e) {

    const node = e.target.closest(".productNode,.productionNode");

    if (!node)
        return;

    node.style.transform = "";

});