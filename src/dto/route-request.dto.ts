import { IsString, IsArray, ValidateNested, IsNumber, IsObject } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class EdgeDto {
  @ApiProperty({ example: 'A' })
  @IsString()
  from!: string;

  @ApiProperty({ example: 'B' })
  @IsString()
  to!: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  cost!: number;
}

class ConstraintsDto {
  @ApiProperty({ example: ['C', 'D'] })
  @IsArray()
  blockedNodes!: string[];

  @ApiProperty({ example: ['E', 'F'] })
  @IsArray()
  requiredStops!: string[];
}

export class RouteRequestDto {
  @ApiProperty({ example: 'A' })
  @IsString()
  start!: string;

  @ApiProperty({ example: 'L' })
  @IsString()
  end!: string;

  @ApiProperty({ example: ['A', 'B', 'C', 'D'] })
  @IsArray()
  nodes!: string[];

  @ApiProperty({ type: [EdgeDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EdgeDto)
  edges!: EdgeDto[];

  @ApiProperty({ type: ConstraintsDto })
  @IsObject()
  @ValidateNested()
  @Type(() => ConstraintsDto)
  constraints!: ConstraintsDto;
}
