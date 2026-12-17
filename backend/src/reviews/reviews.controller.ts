import { Controller, Param, Body, Get, Post, Put, Delete, ParseIntPipe, HttpCode } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { FilterReviewsDto } from './dto/filter-reviews.dto';

@Controller('reviews')
export class ReviewsController {
    constructor(private readonly reviewsService : ReviewsService) {}

    @Get()
    getReviews() {
        return this.reviewsService.getReviews();
    }

    @Get('product/:productId')
    getProductReviews(@Param('productId', ParseIntPipe) productId : number) {
        return this.reviewsService.getProductReviews(productId);
    }

    @Get(':id')
    async getReview(@Param('id', ParseIntPipe) id : number) {
        return await this.reviewsService.getReview(id);
    }

    @Post('filtered')
    @HttpCode(200)
    async getFilteredReviews(@Body() dto : FilterReviewsDto) {
        return await this.reviewsService.getFilteredReviews(dto);
    }

    @Post()
    async createReview(@Body() dto : CreateReviewDto) {
        return await this.reviewsService.createReview(dto);
    }

    @Put(':id')
    async updateReview(@Param('id', ParseIntPipe) id : number, @Body() dto : UpdateReviewDto) {
        return await this.reviewsService.updateReview(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    async deleteReview(@Param('id', ParseIntPipe) id : number) {
        return await this.reviewsService.deleteReview(id);
    }
}
