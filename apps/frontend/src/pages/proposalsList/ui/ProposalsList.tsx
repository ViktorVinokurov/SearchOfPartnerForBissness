import { BoxAnimation } from '@/widgets/BoxAnimation';
import { TitleCard } from '@/widgets/titleCard';
import { CardTask } from './CardProposal';
import { Box, IconButton } from '@mui/material';
import Grid from '@mui/material/Grid';
import { CONTENT_MARGIN_X_SX } from '@/shared/config';
import MenuIcon from '@mui/icons-material/Menu';
import WindowIcon from '@mui/icons-material/Window';
import { useProposalsListModel } from '../model';
import { SSelect } from '@/widgets/form';
import { SORT_ENUM, type SortKey } from '@/shared/enums/sort.enum';
import { SInput } from '@/widgets/form/ui/SInput';

export const ProposalsList = () => {
  const {
    isRow,
    checkRow,
    items,
    setSort,
    setSearch,
    nameCategory,
    setCityFilter,
    setStatusFilter,
    cityItems,
    statusItems,
    cityFilter,
    statusFilter
  } = useProposalsListModel();
  return (
    <>
      <BoxAnimation>
        <TitleCard title={nameCategory}></TitleCard>
      </BoxAnimation>
      <Box sx={{ ...CONTENT_MARGIN_X_SX, display: 'flex', justifyContent: 'flex-end' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1.4fr 1.4fr 1.4fr auto' },
            gap: 2,
            alignItems: 'center',
            justifyItems: 'stretch',
            width: { xs: '100%', md: '100%' },
          }}
        >
          <Box sx={{ width: '100%' }}>
            <SInput
              label="Поиск"
              size="small"
              onChange={v => setSearch(typeof v === 'string' ? v : '')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <SSelect
              items={SORT_ENUM}
              label="Сортировка"
              itemTitle="name"
              itemValue="value"
              size="small"
              onChange={v => setSort((v as SortKey) ?? '')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <SSelect
              items={cityItems}
              label="Город"
              itemTitle="title"
              itemValue="value"
              value={cityFilter}
              size="small"
              clearable
              clearLabel="Все города"
              onChange={v => setCityFilter((v as string) ?? '')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <SSelect
              items={statusItems}
              value={statusFilter}
              label="Статус"
              itemTitle="title"
              itemValue="value"
              size="small"
              clearable
              clearLabel="Все статусы"
              onChange={v => setStatusFilter((v as string) ?? '')}
            />
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={checkRow}>
              {!isRow ? <MenuIcon /> : <WindowIcon />}
            </IconButton>
          </Box>
        </Box>
      </Box>
      <Box sx={{ ...CONTENT_MARGIN_X_SX }}>
        <Grid container spacing={2} sx={{ alignItems: 'stretch' }}>
          {items.map(proposal => (
            <Grid
              key={proposal.id}
              size={{ xs: 12, sm: 12, md: isRow ? 12 : 6, lg: isRow ? 12 : 4 }}
              sx={{ display: 'flex' }}
            >
              <CardTask proposal={proposal} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};
