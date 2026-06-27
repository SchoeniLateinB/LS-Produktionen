function showProduct(fillType) {

    const product = app.products[fillType];
    const graph = buildProductGraph(fillType);

renderGraph(graph);

    const details = document.getElementById("detailsContent");

    let html = "";

    html += `<h2>${fillType}</h2>`;

    html += `<hr><br>`;

    html += `<b>Hergestellt von</b><br><br>`;

    product.producedBy.forEach(item => {

        html += `
            <div>
                🏭 ${item.production}<br>
                Rezept: ${item.recipe}<br>
                Menge: ${item.amount}<br><br>
            </div>
        `;

    });

    html += "<hr><br>";

    html += "<b>Verwendet in</b><br><br>";

    product.usedBy.forEach(item => {

        html += `
            <div>
                🏭 ${item.production}<br>
                Rezept: ${item.recipe}<br>
                Menge: ${item.amount}<br><br>
            </div>
        `;

    });

    details.innerHTML = html;

}