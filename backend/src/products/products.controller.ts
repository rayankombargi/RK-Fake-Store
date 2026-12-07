import { Controller, Body, Param, Get, Post, Delete, Put, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { FilterProductsDto } from './dto/filter-products.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService : ProductsService) {}

    @Get()
    getProducts() {
        return this.productsService.getProducts();
    }

    @Get(':productId')
    async getProduct(@Param('productId', ParseIntPipe) productId : number) {
        return await this.productsService.getProduct(productId);
    }

    @Post('filtered')
    async getFilteredProducts(@Body() dto : FilterProductsDto) {
        return await this.productsService.getFilteredProducts(dto);
    }
 
    @Get('search/:searchQuery')
    async getFilteredProductSearchResults(@Param('searchQuery') searchQuery : string) {
        return await this.productsService.getFilteredProductSearchResults(searchQuery);
    }

    @Get('quantity/:id')
    async getCartProductQuantityCount(@Param('id', ParseIntPipe) id : number) {
        return await this.productsService.getCartProductQuantityCount(id);
    }

    @Post()
    async createProduct(@Body() dto : CreateProductDto) {
        return await this.productsService.createProduct(dto);
    }

    @Put(':id')
    async updateProduct(@Param('id', ParseIntPipe) id : number, @Body() dto : UpdateProductDto) {
        return await this.productsService.updateProduct(id, dto);
    }

    @Delete(':id')
    async deleteProduct(@Param('id', ParseIntPipe) id : number) {
        return await this.productsService.deleteProduct(id);
    }
}
