import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { Repository } from 'typeorm';
import { CategoryDTO } from './dto/category.dto';
@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  getCategories(id?: number) {
    return this.categoryRepository.find({ where: { id } });
  }

  getCategoriesInactive(isActive: boolean) {
    return this.categoryRepository.find({ where: { isActive: isActive } });
  }

  setCategory(category: CategoryDTO) {
    const createCategory = this.categoryRepository.create({
      title: category.title,
      icon: category.icon,
      isActive: true,
      create_date: new Date(),
    });
    return this.categoryRepository.save(createCategory);
  }

  updateCategory(id: number, data: CategoryDTO) {
    return this.categoryRepository.update({ id }, data);
  }

  deleteCategory(id: number) {
    return this.categoryRepository.update({ id }, { isActive: false });
  }
}
