import { RefreshTokentsEntity } from 'src/shared/models/refresh-tokens.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Column()
  photo: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  patronimic: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  login: string;

  @Column()
  password: string;

  @Column()
  phone: string;

  @Column({ type: 'simple-array', default: 'user' })
  role: number[];

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ default: false })
  isBlocked: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @OneToMany(() => RefreshTokentsEntity, (item) => item.user)
  refreshToken: RefreshTokentsEntity[];
}
