import { RouteService } from './route-finder.service';
import { RouteRequestDto } from '../dto/route-request.dto';

describe('RouteService', () => {
  let service: RouteService;

  beforeEach(() => {
    service = new RouteService();
  });

  it('debe calcular una ruta válida sin restricciones', () => {
    const dto: RouteRequestDto = {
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
    const dto: RouteRequestDto = {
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



