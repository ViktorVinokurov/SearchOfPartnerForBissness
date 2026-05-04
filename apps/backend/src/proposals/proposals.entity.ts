import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from 'src/users/users.entity';
import { Status } from 'src/statuses/statuses.entity';
import { Category } from 'src/category/category.entity';

@Entity('proposals')
export class Proposal {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Column({ type: 'int' })
  categoryId: number;

  @ManyToOne(() => Category, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'numeric' })
  investmentAmount: number;

  @Column({ length: 255 })
  city: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 500 })
  financialModel: string;

  @Column({ type: 'varchar', length: 500 })
  businessPlan: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  projectPresentation?: string;

  @Column({ type: 'int' })
  idUser: number;

  @ManyToOne(() => User, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'idUser' })
  user: User;

  @Column({ type: 'int' })
  statusId: number;

  @ManyToOne(() => Status, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'statusId' })
  status: Status;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
