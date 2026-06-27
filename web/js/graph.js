let network = null;

function initGraph() {

    console.log("initGraph gestartet");
    console.log("Container:", document.getElementById("graphContainer"));
    console.log("Nodes:", app.graph.nodes?.length);
    console.log("Edges:", app.graph.edges?.length);

    const container = document.getElementById("graphContainer");

    // Rest wie bisher...

    const nodes = new vis.DataSet(

    app.graph.nodes.slice(0,20).map(node => ({

        id: node.id,

        label: node.label,

        shape: node.type === "production"
            ? "box"
            : "dot",

        color: node.type === "production"
            ? "#4FC3F7"
            : "#81C784"

    }))

);

    const edges = new vis.DataSet(

    app.graph.edges.slice(0,20).map(edge => ({

        from: edge.from,

        to: edge.to,

        arrows: "to"

    }))

);

    const data = {

        nodes,

        edges

    };

    const options = {

        autoResize: true,

        physics: {

            enabled: true,

            stabilization: true

        },

        layout: {

            improvedLayout: true

        },

        interaction: {

            hover: true,

            navigationButtons: true,

            zoomView: true,

            dragView: true

        },

        nodes: {

            shape: "dot",

            size: 18,

            font: {

                color: "#ffffff"

            }

        },

        edges: {

            color: "#888",

            font: {

                color: "#ffffff",

                size: 10

            },

            smooth: true

        }

    };

    network = new vis.Network(container, data, options);

}