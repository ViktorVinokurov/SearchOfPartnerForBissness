import css from './messagesList.module.css';
import { useRef } from 'react';

export const ChatAction = ({
  inputValue,
  onChange,
  onKeyDown,
  onFocus,
  onClick,
  onPickAttachment,
  pendingAttachmentName,
}: {
  inputValue: string;
  onChange: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onFocus: () => void;
  onClick: () => void;
  onPickAttachment: (file: File | null) => void;
  pendingAttachmentName: string | null;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canSend = Boolean(inputValue.trim() || pendingAttachmentName);

  return (
    <div className={css.inputWrap}>
      <div className={css.inputRow}>
        <input
          ref={fileInputRef}
          type="file"
          className={css.visuallyHidden}
          aria-hidden
          tabIndex={-1}
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            onPickAttachment(f);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          className={css.attachBtn}
          aria-label="Прикрепить файл"
          onClick={() => fileInputRef.current?.click()}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z" />
          </svg>
        </button>
        <textarea
          className={css.input}
          placeholder="Сообщение"
          value={inputValue}
          onChange={e => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          rows={1}
        />
        <button
          type="button"
          className={css.sendBtn}
          onClick={onClick}
          disabled={!canSend}
          aria-label="Отправить"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
      {pendingAttachmentName ? (
        <div className={css.pendingAttach}>📎 {pendingAttachmentName}</div>
      ) : null}
    </div>
  );
};
