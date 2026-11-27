function bellman_ford(graph, start) {
    const vertices = new Set(Object.keys(graph));
    for (const u of Object.keys(graph)) {
        for (const v of Object.keys(graph[u])) {
            vertices.add(v);
        }
    }

    const distances = {};
    const predecessors = {};
    for (const v of vertices) {
        distances[v] = Infinity;
        predecessors[v] = null;
    }
    distances[start] = 0;

    const edges = [];
    for (const u of Object.keys(graph)) {
        for (const [v, weight] of Object.entries(graph[u])) {
            edges.push({ u, v, weight });
        }
    }

    const V = vertices.size;
    for (let i = 0; i < V - 1; i++) {
        let updated = false;

        for (const { u, v, weight } of edges) {
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
                predecessors[v] = u;
                updated = true;
            }
        }

        if (!updated) break;
    }

    let hasNegativeCycle = false;
    for (const { u, v, weight } of edges) {
        if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
            hasNegativeCycle = true;
            break;
        }
    }

    return {
        distances,
        predecessors,
        hasNegativeCycle
    };
}

const graph = {
    A: { B: 4, C: 5 },
    B: { C: -2, D: 6 },
    C: { D: 3, E: 4 },
    D: { E: 2 },
    E: {}
};

console.log("1 Базовый граф (старт из A)");
const result1 = bellman_ford(graph, 'A');
console.log("Расстояния:", result1.distances);
console.log("Предки:", result1.predecessors);
console.log("Отрицательный цикл:", result1.hasNegativeCycle);

graph.E.B = -7;

console.log("\n2 Граф с ребром E -> B = -7");
const result2 = bellman_ford(graph, 'A');
console.log("Отрицательный цикл обнаружен:", result2.hasNegativeCycle);
