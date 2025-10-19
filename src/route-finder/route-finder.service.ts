import { Injectable } from '@nestjs/common';
import { RouteRequestDto } from '../dto/route-request.dto';

@Injectable()
export class RouteService {
    
    /**
     * Calcula la ruta óptima entre dos nodos en un grafo dirigido.
     * Respeta restricciones dinámicas como nodos bloqueados y paradas obligatorias.
     * Utiliza Dijkstra para encontrar el camino más corto entre segmentos.
     * Devuelve el camino completo y el costo total, o -1 si no hay solución.
     */
    
    findRoute(dto: RouteRequestDto): { path: string[]; totalCost: number } {
    const { start, end, nodes, edges, constraints } = dto;
    const { blockedNodes, requiredStops } = constraints;

    if (blockedNodes.includes(start) || blockedNodes.includes(end)) {
      return { path: [], totalCost: -1 };
    }

    const graph = this.buildGraph(nodes, edges, blockedNodes);
    const stops = [start, ...requiredStops, end];

    return this.resolvePathWithStops(graph, stops);
  }

  /**
     * Construye el grafo excluyendo nodos bloqueados.
     * Cada nodo se conecta a sus vecinos según los edges definidos.
     */
  private buildGraph(
    nodes: string[],
    edges: { from: string; to: string; cost: number }[],
    blocked: string[]
  ): Record<string, { node: string; cost: number }[]> {
    const graph: Record<string, { node: string; cost: number }[]> = {};
    for (const node of nodes) graph[node] = [];

    for (const edge of edges) {
      if (!blocked.includes(edge.from) && !blocked.includes(edge.to)) {
        graph[edge.from].push({ node: edge.to, cost: edge.cost });
        graph[edge.to].push({ node: edge.from, cost: edge.cost });
      }
    }

    return graph;
  }

    /**
     * Divide el recorrido en segmentos entre paradas obligatorias.
     * Ejecuta Dijkstra para cada tramo y concatena los resultados.
     */
    
  private resolvePathWithStops(
    graph: Record<string, { node: string; cost: number }[]>,
    stops: string[]
  ): { path: string[]; totalCost: number } {
    const fullPath: string[] = [];
    let totalCost = 0;

    for (let i = 0; i < stops.length - 1; i++) {
      const segment = this.runDijkstra(graph, stops[i], stops[i + 1]);
      if (segment.path.length === 0) return { path: [], totalCost: -1 };

      if (i > 0) segment.path.shift(); // evitar duplicados
      fullPath.push(...segment.path);
      totalCost += segment.totalCost;
    }

    return { path: fullPath, totalCost };
  }

/**
 * Aplica el algoritmo de Dijkstra para encontrar el camino más corto
 * entre dos nodos en el grafo. Retorna el camino y su costo.
 */
   
  private runDijkstra(
    graph: Record<string, { node: string; cost: number }[]>,
    start: string,
    end: string
  ): { path: string[]; totalCost: number } {
    const distances: Record<string, number> = {};
    const previous: Record<string, string | null> = {};
    const visited = new Set<string>();
    const queue: [string, number][] = [];

    for (const node in graph) {
      distances[node] = Infinity;
      previous[node] = null;
    }

    distances[start] = 0;
    queue.push([start, 0]);

    while (queue.length > 0) {
      queue.sort((a, b) => a[1] - b[1]);
      const [current] = queue.shift()!;
      if (visited.has(current)) continue;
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

    const path: string[] = [];
    let current = end;
    if (distances[end] === Infinity) return { path: [], totalCost: -1 };

    while (current) {
      path.unshift(current);
      current = previous[current]!;
    }

    return { path, totalCost: distances[end] };
  }
}
