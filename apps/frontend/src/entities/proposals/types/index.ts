import { Category } from "@/entities/category";
import { Status } from "@/entities/statuses";
import { User } from "@/entities/users";

export type Proposal = {
    id: number;
    categoryId: Category;
    category: Category;
    title: string;
    investmentAmount: number;
    city: string;
    description: string;
    idUser: number;
    user: User;
    statusId: number;
    status: Status;
    createdAt: string;
    updatedAt: string;
    financialModel: string;
    businessPlan: string;
    projectPresentation?: string;
}
export type CreateProposalPayload = {
    categoryId: number;
    title: string;
    investmentAmount: number;
    city: string;
    description: string;
    financialModel: File;
    businessPlan: File;
    projectPresentation?: File;
  };