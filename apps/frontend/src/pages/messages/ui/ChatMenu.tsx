import css from './messagesList.module.css';
import { Threads } from '@/features/chat/types/threads.type';
import { useAppSelector } from '@/shared/store';
import { selectCurrentUser } from '@/entities/users/model/userSlice';

export const ChatMenu = ({
  chat,
  onClick,
  selectedChatId,
  unreadCount = 0,
}: {
  chat: Threads;
  onClick: () => void;
  selectedChatId: number;
  unreadCount?: number;
}) => {
  const user = useAppSelector(selectCurrentUser);
  const isMyChat = user?.id === chat.proposal.idUser;
  const userChat = isMyChat ? chat.clientUser : chat.proposal.user;
  const name = `${userChat.firstName} ${userChat.lastName}`;
  return (
    <button
      type="button"
      className={`${css.chatItem} ${selectedChatId === chat.id ? css.chatItemActive : ''}`}
      onClick={onClick}
    >
      <img src={userChat.photo as string} alt={name} className={css.chatAvatar} />
       <div className={css.chatInfo}>
        <div className={css.chatName}>{name}</div>
        {/* {chat.lastMessage && (
          <div className={css.chatPreview}>{chat.lastMessage}</div>
        )} */}
      </div>
      <div className={css.chatMeta}>
        {unreadCount > 0 && (
          <span className={css.chatUnread}>{unreadCount}</span>
        )}
      </div>
    </button>
  );
};
