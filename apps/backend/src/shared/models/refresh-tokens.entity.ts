import { User } from 'src/users/users.entity';
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';

@Entity('refresh_tokens')
export class RefreshTokentsEntity extends BaseEntity {
  @PrimaryColumn()
  token: string;
  @Column()
  expires: Date;
  @ManyToOne(() => User, (user: User) => user.refreshToken)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
