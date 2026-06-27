const app = {

    products: {},
    productions: [],
    graph: {},

    async init() {

        await this.loadData();

        buildProductList();

        updateStatus();

        initGraph();

    },

    async loadData() {

        const productsResponse = await fetch("assets/data/products.json");
        this.products = await productsResponse.json();

        const graphResponse = await fetch("assets/data/graph.json");
        this.graph = await graphResponse.json();

        const productionsResponse = await fetch("assets/data/productionData.json");
        this.productions = await productionsResponse.json();

    }

};

window.addEventListener("load", () => {

    app.init();

});

function buildProductList() {

    const list = document.getElementById("productList");

    list.innerHTML = "";

    const names = Object.keys(app.products).sort();

    for (const name of names) {

        const div = document.createElement("div");

        div.className = "productItem";

        div.textContent = name;

        div.onclick = () => {

            showProduct(name);

        };

        list.appendChild(div);

    }

}

function updateStatus() {

    document.getElementById("status").innerText =
        `${Object.keys(app.products).length} Produkte | ${app.productions.length} Produktionen`;

}