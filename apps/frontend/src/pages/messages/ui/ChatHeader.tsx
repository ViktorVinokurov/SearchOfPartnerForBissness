import { getInitials } from '@/shared/lib/utils';
import css from './messagesList.module.css';

type ChatHeaderProps = {
  name: string;
  isContractStatus: boolean;
  isUpdatingContract: boolean;
  onCreateContract: () => void;
};

export const ChatHeader = ({
  name,
  isContractStatus,
  isUpdatingContract,
  onCreateContract,
}: ChatHeaderProps) => {
  return (
    <header className={css.chatHeader}>
      <div className={css.chatHeaderAvatarPlaceholder}>
        {getInitials(name)}
      </div>
      <div className={css.chatHeaderName}>
        <div>{name}</div>
        <div className={css.chatHeaderStatus}>был(а) недавно</div>
      </div>
      <button
        type="button"
        className={css.contractBtn}
        onClick={onCreateContract}
        disabled={isContractStatus || isUpdatingContract}
      >
        {isUpdatingContract
          ? 'Сохраняем...'
          : isContractStatus
            ? 'Контракт заключен'
            : 'Заключить контракт'}
      </button>
    </header>
  );
};
