"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const route_finder_service_1 = require("./route-finder.service");
describe('RouteService', () => {
    let service;
    beforeEach(() => {
        service = new route_finder_service_1.RouteService();
    });
    it('debe calcular una ruta válida sin restricciones', () => {
        const dto = {
            start: 'A',
            end: 'C',
            nodes: ['A', 'B', 'C'],
            edges: [
                { from: 'A', to: 'B', cost: 1 },
                { from: 'B', to: 'C', cost: 1 }
            ],
            constraints: {
                blockedNodes: [],
                requiredStops: []
            }
        };
        const result = service.findRoute(dto);
        expect(result).toEqual({ path: ['A', 'B', 'C'], totalCost: 2 });
    });
    it('debe devolver ruta vacía si el nodo final está bloqueado', () => {
        const dto = {
            start: 'A',
            end: 'C',
            nodes: ['A', 'B', 'C'],
            edges: [
                { from: 'A', to: 'B', cost: 1 },
                { from: 'B', to: 'C', cost: 1 }
            ],
            constraints: {
                blockedNodes: ['C'],
                requiredStops: []
            }
        };
        const result = service.findRoute(dto);
        expect(result).toEqual({ path: [], totalCost: -1 });
    });
});
