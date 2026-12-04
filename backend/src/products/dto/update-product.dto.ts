import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// Every field of CreateProductDto becomes optional, and keeps its validation rules
export class UpdateProductDto extends PartialType(CreateProductDto) {}
