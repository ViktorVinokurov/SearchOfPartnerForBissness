import { IsOptional, IsString, MaxLength } from 'class-validator';

/** Поля multipart (кроме `file`) для сообщения с вложением. */
export class ChatAttachmentBodyDto {
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  caption?: string;
}
