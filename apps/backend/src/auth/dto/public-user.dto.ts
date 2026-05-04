import { User } from 'src/users/users.entity';

export class PublicUserDto {
  id: number;
  photo: string;
  firstName: string;
  lastName: string;
  patronimic: string;
  email: string;
  login: string;
  phone: string;
  role: number[];
  isActive: boolean;
  isDeleted: boolean;
  isBlocked: boolean;
  created_at: Date;

  constructor(user: User) {
    this.id = user.id;
    this.photo = user.photo;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
    this.patronimic = user.patronimic;
    this.email = user.email;
    this.login = user.login;
    this.phone = user.phone;
    this.role = user.role;
    this.isActive = user.isActive;
    this.isDeleted = user.isDeleted;
    this.isBlocked = user.isBlocked;
    this.created_at = user.created_at;
  }
}
