import { Controller, Param, Body, Get, Post, Put, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoryController {
    constructor(private readonly categoryService : CategoryService) {}

    @Get()
    getCategories() {
        return this.categoryService.getCategories();
    }

    @Get('home')
    getHomeCategories() {
        return this.categoryService.getHomeCategories();
    }

    @Get(':id') 
    async getCategory(@Param('id') id : number) {
        return await this.categoryService.getCategory(id);
    }

    @Post()
    async createCategory(@Body() dto : CreateCategoryDto) {
        return await this.categoryService.createCategory(dto);
    }

    @Put(':id') 
    async updateCategory(@Param('id', ParseIntPipe) id : number, @Body() dto : UpdateCategoryDto) {
        return await this.categoryService.updateCategory(id, dto);
    }


    @Delete(':id')
    @HttpCode(204)
    async deleteCategory(@Param('id', ParseIntPipe) id : number) {
        return await this.categoryService.deleteCategory(id);
    }
}
