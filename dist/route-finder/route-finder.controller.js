"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouteFindertestController = exports.RouteFinderController = void 0;
const common_1 = require("@nestjs/common");
const route_finder_service_1 = require("./route-finder.service");
const route_request_dto_1 = require("../dto/route-request.dto");
const swagger_1 = require("@nestjs/swagger");
let RouteFinderController = class RouteFinderController {
    constructor(routeService) {
        this.routeService = routeService;
    }
    findRoute(dto) {
        return this.routeService.findRoute(dto);
    }
};
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ whitelist: true })),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [route_request_dto_1.RouteRequestDto]),
    __metadata("design:returntype", void 0)
], RouteFinderController.prototype, "findRoute", null);
RouteFinderController = __decorate([
    (0, common_1.Controller)('route-finder'),
    __metadata("design:paramtypes", [route_finder_service_1.RouteService])
], RouteFinderController);
exports.RouteFinderController = RouteFinderController;
let RouteFindertestController = class RouteFindertestController {
    constructor(routeService) {
        this.routeService = routeService;
    }
    findRoute(dto) {
        return this.routeService.findRoute(dto);
    }
};
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Calcula la ruta óptima entre dos nodos en un grafo' }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Solicitud inválida. Verifica que los campos estén completos y bien formateados.'
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'No se encontró una ruta válida entre los nodos especificados.'
    }),
    (0, swagger_1.ApiBody)({ type: route_request_dto_1.RouteRequestDto }),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ whitelist: true })),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [route_request_dto_1.RouteRequestDto]),
    __metadata("design:returntype", void 0)
], RouteFindertestController.prototype, "findRoute", null);
RouteFindertestController = __decorate([
    (0, swagger_1.ApiTags)('Route Finder'),
    (0, common_1.Controller)('route-finder'),
    __metadata("design:paramtypes", [route_finder_service_1.RouteService])
], RouteFindertestController);
exports.RouteFindertestController = RouteFindertestController;
