import { BoxAnimation } from '@/widgets/BoxAnimation';
import { TitleCard } from '@/widgets/titleCard';
import { CONTENT_MARGIN_X_SX } from '@/shared/config';
import { DescriptionOutlined, FolderZipOutlined, PlaceOutlined } from '@mui/icons-material';
import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import {
  ContractDescriptionField,
  ContractFilesSection,
  ContractFormActions,
  ContractMainFields,
  ContractSection,
} from './components';
import { useCreateContract } from '../model';

export const CreateContract = () => {
  const {
    control,
    errors,
    cityOptions,
    isCitiesLoading,
    isSubmitting,
    handleSubmit,
    reset,
    handleFileChange,
  } = useCreateContract();

  return (
    <>
      <BoxAnimation>
        <TitleCard title="Новое предложение о сотрудничестве" />
      </BoxAnimation>
      <Box sx={{ ...CONTENT_MARGIN_X_SX }}>
        <Paper
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: 5,
            border: '1px solid #eceff3',
            background: 'linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)',
            boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
          }}
        >
          <Stack
            component="form"
            onSubmit={handleSubmit}
            noValidate
            spacing={3}
          >
            <Stack spacing={1.5}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Заполните данные предложения
              </Typography>
              <Typography variant="body2" color="text.secondary">
                После публикации предложение будет доступно потенциальным
                партнерам. Обязательные поля отмечены символом *.
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                <Chip
                  icon={<PlaceOutlined fontSize="small" />}
                  label="Категория и город"
                  variant="outlined"
                  size="small"
                />
                <Chip
                  icon={<DescriptionOutlined fontSize="small" />}
                  label="Описание сотрудничества"
                  variant="outlined"
                  size="small"
                />
                <Chip
                  icon={<FolderZipOutlined fontSize="small" />}
                  label="Документы PDF / DOC / XLS"
                  variant="outlined"
                  size="small"
                />
              </Stack>
            </Stack>

            <ContractSection
              title="Основные параметры"
              description="Выберите категорию, название предложения и город."
            >
              <ContractMainFields
                control={control}
                errors={errors}
                cityOptions={cityOptions}
                isCitiesLoading={isCitiesLoading}
              />
            </ContractSection>

            <ContractSection
              title="Описание предложения"
              description="Кратко объясните ценность предложения и формат сотрудничества."
            >
              <ContractDescriptionField control={control} errors={errors} />
            </ContractSection>

            <ContractSection
              title="Файлы предложения"
              description="Добавьте обязательные документы и, при необходимости, презентацию проекта."
            >
              <ContractFilesSection
                control={control}
                errors={errors}
                handleFileChange={handleFileChange}
              />
            </ContractSection>

            <ContractFormActions
              isSubmitting={isSubmitting}
              onReset={() => reset()}
            />
          </Stack>
        </Paper>
      </Box>
    </>
  );
};