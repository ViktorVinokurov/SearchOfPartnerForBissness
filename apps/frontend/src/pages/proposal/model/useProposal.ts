import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProposalById, Proposal } from '@/entities/proposals';
import { useAppSelector } from '@/shared/store';
import { selectCurrentUser, selectIsAuth } from '@/entities/users';
import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/shared/config';
import { useConfirm } from '@/widgets/Confirm/model/confirmProvider';
import { setThread } from '@/pages/messages/api';

export const useProposal = () => {
  const confirmApp = useConfirm();
  const { idProposal } = useParams<{ idProposal: string }>();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const user = useAppSelector(selectCurrentUser);
  const isAuth = useAppSelector(selectIsAuth);
  const isContractStatus = Number(proposal?.statusId) === 3;
  const isMyCard = user?.id === proposal?.idUser;
  const navigate = useNavigate();
  async function getProposal() {
    const response = await getProposalById(+idProposal!);
    if (response.success) {
      setProposal(response.data);
    }
  }

  async function contactToPartner() {
    if (await confirmApp('Вы уверены, что хотите связаться с партнёром?')) {
      await setThread(+idProposal! as number);
      navigate(
        generatePath(ROUTES.MESSAGES_TO_PROPOSAL, {
          idProposal: String(idProposal),
        })
      );
    }
  }

  useEffect(() => {
    getProposal();
  }, []);

  return {
    proposal,
    idProposal,
    isMyCard,
    contactToPartner,
    isAuth,
    isContractStatus,
  };
};
