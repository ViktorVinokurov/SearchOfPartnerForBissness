import { Controller, Control, FieldErrors } from 'react-hook-form';
import { Grid, Paper, Stack, Typography } from '@mui/material';
import { AutoAwesomeRounded, DescriptionOutlined, WorkOutlineRounded } from '@mui/icons-material';
import { SFileInput } from '@/widgets/form';
import { CreateContractFormValues } from '../../types/createContract.type';

const ALLOWED_DOCUMENT_FORMATS = '.pdf,.doc,.docx,.xls,.xlsx';

type ContractFilesSectionProps = {
  control: Control<CreateContractFormValues>;
  errors: FieldErrors<CreateContractFormValues>;
  handleFileChange: (
    fieldName: 'financialModel' | 'businessPlan' | 'projectPresentation'
  ) => (file: File | null) => void;
};

export const ContractFilesSection = ({
  control,
  errors,
  handleFileChange,
}: ContractFilesSectionProps) => {
  const fileCards = [
    {
      name: 'financialModel' as const,
      title: 'Финансовая модель',
      required: true,
      helper: 'Обязательный документ: расчеты по доходам и расходам',
      icon: <WorkOutlineRounded fontSize="small" />,
      error: errors.financialModel,
    },
    {
      name: 'businessPlan' as const,
      title: 'Бизнес-план',
      required: true,
      helper: 'Обязательный документ: структура проекта и стратегия',
      icon: <DescriptionOutlined fontSize="small" />,
      error: errors.businessPlan,
    },
    {
      name: 'projectPresentation' as const,
      title: 'Презентация проекта',
      required: false,
      helper: 'Необязательный документ: слайды для презентации идеи',
      icon: <AutoAwesomeRounded fontSize="small" />,
      error: errors.projectPresentation,
    },
  ];

  return (
    <Grid container spacing={2}>
      {fileCards.map(fileCard => (
        <Grid key={fileCard.name} size={{ xs: 12, md: 4 }}>
          <Paper
            variant="outlined"
            sx={{
              p: 2,
              height: '100%',
              borderRadius: 2.5,
              borderColor: fileCard.error ? 'error.light' : '#eceff3',
              backgroundColor: '#fff',
            }}
          >
            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1} alignItems="center">
                {fileCard.icon}
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {fileCard.title} {fileCard.required ? '*' : ''}
                </Typography>
              </Stack>
              <Typography variant="caption" color="text.secondary">
                {fileCard.helper}
              </Typography>
              <Controller
                control={control}
                name={fileCard.name}
                render={({ field }) => (
                  <SFileInput
                    name={field.name}
                    value={field.value}
                    onBlur={field.onBlur}
                    onChange={handleFileChange(fileCard.name)}
                    accept={ALLOWED_DOCUMENT_FORMATS}
                    showPreview={false}
                    placeholder="Выберите файл (PDF / DOC / XLS)"
                    error={Boolean(fileCard.error)}
                    helperText={String(fileCard.error?.message ?? '')}
                  />
                )}
              />
            </Stack>
          </Paper>
        </Grid>
      ))}

      <Grid size={{ xs: 12 }}>
        <Typography variant="caption" color="text.secondary">
          Обязательные документы: финансовая модель и бизнес-план.
        </Typography>
      </Grid>
    </Grid>
  );
};
