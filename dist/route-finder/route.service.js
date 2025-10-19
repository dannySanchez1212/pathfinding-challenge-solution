"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouteService = void 0;
const common_1 = require("@nestjs/common");
let RouteService = class RouteService {
    findRoute(dto) {
        const { start, end, nodes, edges, constraints } = dto;
        const { blockedNodes, requiredStops } = constraints;
        // 🔒 Validación inicial
        if (blockedNodes.includes(start) || blockedNodes.includes(end)) {
            return { path: [], totalCost: -1 };
        }
        // 🗺️ Construir grafo
        const graph = {};
        for (const node of nodes) {
            graph[node] = [];
        }
        for (const edge of edges) {
            if (!blockedNodes.includes(edge.from) && !blockedNodes.includes(edge.to)) {
                graph[edge.from].push({ node: edge.to, cost: edge.cost });
                graph[edge.to].push({ node: edge.from, cost: edge.cost }); // bidireccional
            }
        }
        // 🧭 Dijkstra con paradas obligatorias
        const fullPath = [];
        let totalCost = 0;
        const stops = [start, ...requiredStops, end];
        for (let i = 0; i < stops.length - 1; i++) {
            const segment = this.dijkstra(graph, stops[i], stops[i + 1]);
            if (segment.path.length === 0)
                return { path: [], totalCost: -1 };
            // Evitar duplicar nodos intermedios
            if (i > 0)
                segment.path.shift();
            fullPath.push(...segment.path);
            totalCost += segment.totalCost;
        }
        return { path: fullPath, totalCost };
    }
    dijkstra(graph, start, end) {
        const distances = {};
        const previous = {};
        const visited = new Set();
        const queue = [];
        for (const node in graph) {
            distances[node] = Infinity;
            previous[node] = null;
        }
        distances[start] = 0;
        queue.push([start, 0]);
        while (queue.length > 0) {
            queue.sort((a, b) => a[1] - b[1]);
            const [current] = queue.shift();
            if (visited.has(current))
                continue;
            visited.add(current);
            for (const neighbor of graph[current]) {
                const alt = distances[current] + neighbor.cost;
                if (alt < distances[neighbor.node]) {
                    distances[neighbor.node] = alt;
                    previous[neighbor.node] = current;
                    queue.push([neighbor.node, alt]);
                }
            }
        }
        // 🧵 Reconstruir camino
        const path = [];
        let current = end;
        if (distances[end] === Infinity)
            return { path: [], totalCost: -1 };
        while (current) {
            path.unshift(current);
            current = previous[current];
        }
        return { path, totalCost: distances[end] };
    }
};
RouteService = __decorate([
    (0, common_1.Injectable)()
], RouteService);
exports.RouteService = RouteService;
