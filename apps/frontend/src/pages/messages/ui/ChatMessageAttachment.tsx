import { useState } from 'react';
import {
  getDisplayFileName,
  getFileExtensionLabel,
  isImageAttachment,
  resolvePublicFileUrl,
} from '../lib/chatAttachmentUtils';
import { ChatFileAttachmentCard } from './ChatFileAttachmentCard';
import css from './messagesList.module.css';

type Props = {
  attachmentUrl: string;
  attachmentOriginalName?: string | null;
  attachmentMimeType?: string | null;
};

export function ChatMessageAttachment({
  attachmentUrl,
  attachmentOriginalName,
  attachmentMimeType,
}: Props) {
  const [imageBroken, setImageBroken] = useState(false);
  const href = resolvePublicFileUrl(attachmentUrl);
  const displayName = getDisplayFileName(attachmentOriginalName, href);
  const extLabel = getFileExtensionLabel(displayName);
  const showImage =
    isImageAttachment(attachmentMimeType, displayName) && !imageBroken;

  if (showImage) {
    return (
      <div className={css.attachBlock}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={css.attachImageLink}
          title={displayName}
        >
          <img
            src={href}
            alt={displayName}
            className={css.attachImage}
            loading="lazy"
            onError={() => setImageBroken(true)}
          />
        </a>
      </div>
    );
  }

  return (
    <div className={css.attachBlock}>
      <ChatFileAttachmentCard href={href} fileName={displayName} extensionLabel={extLabel} />
    </div>
  );
}
