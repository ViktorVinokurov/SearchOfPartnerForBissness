export type User = {
    id: number,
    photo: File | string,
    firstName: string,
    lastName: string,
    patronimic: string,
    email: string,
    phone: string,
    role: string,
    isActive: boolean,
    isDeleted: boolean,
    isBlocked: boolean,
    created_at: boolean,
}

export type UserShared = Omit<User, 'role'|'isActive'|'isDeleted'|'isBlocked'|'created_at'|'email' | 'phone'>