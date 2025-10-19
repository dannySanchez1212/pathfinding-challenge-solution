import { RouteService } from '../src/route-finder/route-finder.service';
import * as fs from 'fs';
import * as path from 'path';

describe('RouteService with sample input', () => {
  let service: RouteService;

  beforeEach(() => {
    service = new RouteService();
  });

  it('should calculate a valid path from sample-input.json', () => {
    const input = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'resources/sample-input.json'), 'utf8')
    );

    const result = service.findRoute(input);

    expect(result.path.length).toBeGreaterThan(0);
    expect(result.totalCost).toBeGreaterThan(0);
    expect(result.path[0]).toBe(input.start);
    expect(result.path[result.path.length - 1]).toBe(input.end);
  });
});
