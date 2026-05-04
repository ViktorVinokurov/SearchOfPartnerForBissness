import css from './messagesList.module.css';
import { useMessages } from '../model/useMessages';
import { ChatMenu } from './ChatMenu';
import { ChatHeader } from './ChatHeader';
import { ChatBody } from './ChatBody';
import { ChatAction } from './ChatAction';
import { Threads } from '@/features/chat/types/threads.type';
export const MessagesList = () => {
  const {
    handleSelectChat,
    selectedChat,
    messagesEndRef,
    inputValue,
    setInputValue,
    handleKeyDown,
    handleSend,
    handleInputFocus,
    handlePickAttachment,
    pendingAttachmentName,
    threads,
    nameRecipient,
    messages,
    threadUnreadCounts,
    isContractStatus,
    isUpdatingContract,
    handleCreateContract,
  } = useMessages();

  return (
    <div className={css.root}>
      <aside className={css.sidebar}>
        <header className={css.sidebarHeader}>Сообщения</header>
        <div className={css.chatList}>
          {threads.map((chat) => (
            <ChatMenu
              key={chat.id}
              chat={chat}
              selectedChatId={selectedChat?.id || 0}
              unreadCount={threadUnreadCounts[Number(chat.id)] ?? 0}
              onClick={() => handleSelectChat(chat as Threads)}
            ></ChatMenu>
          ))}
        </div>
      </aside>

      <main className={`${css.main} ${!selectedChat ? css.mainEmpty : ''}`}>
        {selectedChat ? (
          <>
            <ChatHeader
              name={nameRecipient}
              isContractStatus={isContractStatus}
              isUpdatingContract={isUpdatingContract}
              onCreateContract={() => {
                void handleCreateContract();
              }}
            />
            <ChatBody
              messages={messages}
              messagesEndRef={messagesEndRef}
            ></ChatBody>
            <ChatAction
              inputValue={inputValue}
              onChange={setInputValue}
              onClick={handleSend}
              onKeyDown={handleKeyDown}
              onFocus={handleInputFocus}
              onPickAttachment={handlePickAttachment}
              pendingAttachmentName={pendingAttachmentName}
            ></ChatAction>
          </>
        ) : (
          <div>Выберите чат для начала переписки</div>
        )}
      </main>
    </div>
  );
};
