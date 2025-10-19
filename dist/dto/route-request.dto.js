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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouteRequestDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
class EdgeDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'A' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EdgeDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'B' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EdgeDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], EdgeDto.prototype, "cost", void 0);
class ConstraintsDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['C', 'D'] }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ConstraintsDto.prototype, "blockedNodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['E', 'F'] }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], ConstraintsDto.prototype, "requiredStops", void 0);
class RouteRequestDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'A' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RouteRequestDto.prototype, "start", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'L' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RouteRequestDto.prototype, "end", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['A', 'B', 'C', 'D'] }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], RouteRequestDto.prototype, "nodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [EdgeDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EdgeDto),
    __metadata("design:type", Array)
], RouteRequestDto.prototype, "edges", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ConstraintsDto }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ConstraintsDto),
    __metadata("design:type", ConstraintsDto)
], RouteRequestDto.prototype, "constraints", void 0);
exports.RouteRequestDto = RouteRequestDto;
