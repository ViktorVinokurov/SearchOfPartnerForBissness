export const PROPOSALS_ENDPOINTS = {
    proposals: '/proposals',
    proposal: '/proposals/:id',
    proposalStatus: '/proposals/:id/status',
    proposalsByUserId: '/proposals?idUser=:idUser',
    proposalsByCategoryId: '/proposals?categoryId=:categoryId',
} as const;