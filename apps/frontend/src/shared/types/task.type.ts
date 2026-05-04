import { UserShared } from "./user.type"

export type Task = {
    id:number,
    title: string,
    description: string,
    userCreated: UserShared,
    created_at: string,
    files: File[],
    city: string,
    status: number,
    idPartner: number,
}

export type TaskList = Omit<Task, 'files'|'idPartner'>