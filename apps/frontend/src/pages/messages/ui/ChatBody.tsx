import type { Message } from '../types';
import css from './messagesList.module.css';
import { formatTimeRu } from '@/shared/lib/utils';
import CheckIcon from '@mui/icons-material/Check';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { ChatMessageAttachment } from './ChatMessageAttachment';
export const ChatBody = ({
  messages,
  messagesEndRef,
}: {
  messages: Message[];
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className={css.messages}>
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`${css.messageRow} ${
            !msg.isOutgoing ? css.messageRowIncoming : ''
          }`}
        >
          <div
            className={`${css.bubble} ${
              msg.isOutgoing ? css.bubbleOutgoing : css.bubbleIncoming
            }`}
          >
            {msg.attachmentUrl ? (
              <ChatMessageAttachment
                attachmentUrl={msg.attachmentUrl}
                attachmentOriginalName={msg.attachmentOriginalName}
                attachmentMimeType={msg.attachmentMimeType}
              />
            ) : null}
            {msg.body ? <div>{msg.body}</div> : null}
            <div
              className={`${css.messageTime} ${
                !msg.isOutgoing ? css.messageTimeIncoming : ''
              } ${msg.isRead ? css.messageRead : ''}`}
            >
              {formatTimeRu(new Date(msg.createdAt))}
              {msg.isOutgoing && (
                <span title={msg.isRead ? 'Прочитано' : 'Доставлено'}>
                  {msg.isRead ? <DoneAllIcon /> : <CheckIcon />}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};
