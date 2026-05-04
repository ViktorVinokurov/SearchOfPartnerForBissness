import { Column, PrimaryGeneratedColumn, Entity } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;
  @Column()
  title: string;
  @Column()
  icon: string;
  @Column()
  isActive: boolean;
  @Column()
  create_date: Date;
}
