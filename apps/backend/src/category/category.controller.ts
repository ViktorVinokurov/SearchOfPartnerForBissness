import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Param,
  ParseIntPipe,
  Delete,
  Query,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryDTO } from './dto/category.dto';
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  getCategories() {
    return this.categoryService.getCategories();
  }
  @Get(':id')
  getCategoryById(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.getCategories(id);
  }
  @Get()
  getCategoriesInactive(@Query('isActive') isActive: boolean) {
    return this.categoryService.getCategoriesInactive(isActive);
  }
  @Post()
  setCategory(@Body() category: CategoryDTO) {
    return this.categoryService.setCategory(category);
  }
  @Put(':id')
  updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() category: CategoryDTO,
  ) {
    return this.categoryService.updateCategory(id, category);
  }
  @Delete(':id')
  deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.categoryService.deleteCategory(id);
  }
}
