import { deleteProposal, Proposal } from '@/entities/proposals';
import { resolveCategoryId } from './lib/resolveCategoryId';
import { useConfirm } from '@/widgets/Confirm';

type UseAnalyticsOfferCardParams = {
  offer: Proposal;
  onOpenDetails: (offerId: number, categoryId: number) => void;
};

export const useAnalyticsOfferCard = ({
  offer,
  onOpenDetails,
}: UseAnalyticsOfferCardParams) => {
  const categoryId = resolveCategoryId(offer);
  const canOpenDetails = Boolean(categoryId);
  const confirm = useConfirm();
  const handleOpen = () => {
    if (!categoryId) {
      return;
    }

    onOpenDetails(offer.id, categoryId);
  };

  const handleDelete = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (
      await confirm({
        title: 'Вы уверены, что хотите удалить это предложение?',
        message: 'Это действие нельзя отменить.',
      })
    ) {
      await deleteProposal(offer.id);
    }
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!canOpenDetails) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  return {
    canOpenDetails,
    handleOpen,
    handleKeyDown,
    handleDelete,
  };
};
