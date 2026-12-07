import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import {DRIZZLE, type Database} from '../database/database.module';
import { eq } from 'drizzle-orm';
import {category} from '../database/schema'
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

export const publicCategoriesColumns = {
    id: category.id,
    value: category.value,
    label: category.label,
    tone: category.tone,
}


@Injectable()
export class CategoryService {
    constructor(@Inject(DRIZZLE) private readonly db : Database) {}

    getCategories() {
        return this.db.select(publicCategoriesColumns).from(category);
    }

    async getCategory(id : number) {
        const [found] = await this.db.select(publicCategoriesColumns).from(category).where(eq(category.id, id));
        if (!found) throw new NotFoundException('Category not found');
        return found;
    }

    getHomeCategories() {
        return this.db.select(publicCategoriesColumns).from(category).limit(4);
    }

    async createCategory(dto : CreateCategoryDto) {
        try {
            const categoryId = await this.db.transaction(async (tx) => {
                const [result] = await tx.insert(category).values({
                    ...dto,
                })
                return result.insertId;
            })
            return this.getCategory(categoryId);
        } catch (e) {
            this.rethrowDuplicate(e);
        }
    }

    async updateCategory(id: number, dto : UpdateCategoryDto) {
        await this.getCategory(id);
        const values = {...dto};
        if (Object.keys(values).length > 1) {
            try {
                await this.db.update(category).set(values).where(eq(category.id,id));
            } catch(e) {
                this.rethrowDuplicate(e);
            }
        }

        return this.getCategory(id);
    } 


    async deleteCategory(id : number) {
        await this.getCategory(id);
        await this.db.delete(category).where(eq(category.id, id));
    }

    private rethrowDuplicate(e: unknown): never {
        if ((e as { code?: string })?.code === 'ER_DUP_ENTRY' ||
            (e as { cause?: { code?: string } })?.cause?.code === 'ER_DUP_ENTRY') {
            throw new ConflictException('Category already in use');
        }
        throw e;
    }
}
