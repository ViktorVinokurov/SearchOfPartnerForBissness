import { apiService } from '@/shared/api';
import { CreateProposalPayload, Proposal } from '../types';
import { PROPOSALS_ENDPOINTS } from './endpoint';
import { ApiResponse } from '@/shared/types';

export * from './endpoint';

export type ProposalFilters = {
  idUser?: number;
  categoryId?: number;
  statusId?: number;
  city?: string;
};

export const getProposalsByFilters = (filters: ProposalFilters) => {
  return apiService.getWithParams<Proposal[]>(
    PROPOSALS_ENDPOINTS.proposals,
    filters
  );
};

export const getProposalsByUserId = (idUser: number) => {
  return getProposalsByFilters({ idUser });
};
export const getProposalsByCategoryId = (categoryId: number) => {
  return getProposalsByFilters({ categoryId });
};
export const getProposalById = (id: number) => {
  return apiService.get<Proposal>(
    `${PROPOSALS_ENDPOINTS.proposal.replace(':id', id.toString())}`
  );
};
export const createProposal = (proposal: CreateProposalPayload) => {
  return apiService.post<Proposal>(
    `${PROPOSALS_ENDPOINTS.proposals}`,
    proposal,
    true
  );
};
export const updateProposal = (id: number, proposal: CreateProposalPayload) => {
  return apiService.put<Proposal>(
    `${PROPOSALS_ENDPOINTS.proposal.replace(':id', id.toString())}`,
    proposal,
    true
  );
};
export const deleteProposal = (id: number) => {
  return apiService.delete<Proposal>(
    `${PROPOSALS_ENDPOINTS.proposal.replace(':id', id.toString())}`
  );
};
export const getProposals = () => {
  return apiService.get<Proposal[]>(`${PROPOSALS_ENDPOINTS.proposals}`);
};
export const updateProposalStatus = (
  proposalId: number,
  statusId: number,
): Promise<ApiResponse<Proposal>> => {
  return apiService.put<Proposal>(`${PROPOSALS_ENDPOINTS.proposalStatus.replace(':id', proposalId.toString())}`, { statusId });
};