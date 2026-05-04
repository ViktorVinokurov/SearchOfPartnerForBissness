import { Proposal } from "@/entities/proposals/types"
import { User } from "@/entities/users/types"

export type Threads = {
    clientUser: User,
    proposal: Proposal,
    id: number,
    proposalId: number,
    clientUserId: number,
    createdAt: string,
    updatedAt: string,
}
