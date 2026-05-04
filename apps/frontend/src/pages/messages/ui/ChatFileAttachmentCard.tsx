import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DescriptionIcon from '@mui/icons-material/Description';
import TableChartIcon from '@mui/icons-material/TableChart';
import ArchiveIcon from '@mui/icons-material/Archive';
import css from './messagesList.module.css';

function extensionFromName(fileName: string): string {
  const base = fileName.split('?')[0].split('#')[0];
  return (base.split('.').pop() || '').toLowerCase();
}

function FileTypeIcon({ fileName }: { fileName: string }) {
  const ext = extensionFromName(fileName);
  const iconSx = { fontSize: 28 };
  if (ext === 'pdf') {
    return <PictureAsPdfIcon sx={{ ...iconSx, color: '#d32f2f' }} />;
  }
  if (['doc', 'docx', 'txt', 'rtf', 'odt'].includes(ext)) {
    return <DescriptionIcon sx={{ ...iconSx, color: '#1565c0' }} />;
  }
  if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) {
    return <TableChartIcon sx={{ ...iconSx, color: '#2e7d32' }} />;
  }
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
    return <ArchiveIcon sx={{ ...iconSx, color: '#6a1b9a' }} />;
  }
  return <InsertDriveFileIcon sx={{ ...iconSx, color: '#616161' }} />;
}

type Props = {
  href: string;
  fileName: string;
  extensionLabel: string;
};

/**
 * Не‑картинка: иконка по типу + имя + бейдж расширения.
 */
export function ChatFileAttachmentCard({ href, fileName, extensionLabel }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download={fileName}
      className={css.attachFileCard}
    >
      <div className={css.attachFileIconBox}>
        <FileTypeIcon fileName={fileName} />
      </div>
      <div className={css.attachFileMeta}>
        <div className={css.attachFileName} title={fileName}>
          {fileName}
        </div>
        <span className={css.attachFileExt}>{extensionLabel}</span>
      </div>
    </a>
  );
}
