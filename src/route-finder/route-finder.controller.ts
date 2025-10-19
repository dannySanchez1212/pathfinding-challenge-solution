import { Controller, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { RouteService } from './route-finder.service';
import { RouteRequestDto } from '../dto/route-request.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody
} from '@nestjs/swagger';

@Controller('route-finder')
export class RouteFinderController {
  constructor(private readonly routeService: RouteService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  findRoute(@Body() dto: RouteRequestDto) {
    return this.routeService.findRoute(dto);
  }
}


@ApiTags('Route Finder')
@Controller('route-finder')
export class RouteFindertestController {
  constructor(private readonly routeService: RouteService) {}

  @Post()
  @ApiOperation({ summary: 'Calcula la ruta óptima entre dos nodos en un grafo' })

  @ApiResponse({
    status: 201,
    description: 'Ruta calculada exitosamente. Devuelve el camino óptimo y su costo total.',
    content: {
      'application/json': {
        example: {
          path: ['A', 'C', 'D'],
          totalCost: 4
        }
      }
    },
    links: {
      retry: {
        operationId: 'findRoute',
        description: 'Reintenta esta misma consulta',
        parameters: {
          start: '$request.body#/start',
          end: '$request.body#/end'
        }
      }
    }
  })

  @ApiResponse({
    status: 400,
    description: 'Solicitud inválida. Verifica que los campos estén completos y bien formateados.'
  })

  @ApiResponse({
    status: 404,
    description: 'No se encontró una ruta válida entre los nodos especificados.'
  })

  @ApiBody({ type: RouteRequestDto })
  @UsePipes(new ValidationPipe({ whitelist: true }))
  findRoute(@Body() dto: RouteRequestDto) {
    return this.routeService.findRoute(dto);
  }
}


