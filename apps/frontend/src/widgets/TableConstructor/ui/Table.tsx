import { ReactElement } from 'react';
import {
  IconButton,
  Paper,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Toolbar,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { TMetaData, TRowTable } from '../types/table.type';
import { useTable } from '../model/useTable';
import { FormsModal } from './formsModal';

export const Table = ({ meta }: { meta: TMetaData }) => {
  const { headerCells, filteredRows, editRow, deleteRow, open, editRowData, handleAddRow, changeRowData } = useTable(meta);

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={700}>
          {meta.title}
        </Typography>
        {meta.showAddButton && (
          <IconButton
            onClick={handleAddRow}
            aria-label="add-row"
          >
            <AddIcon />
          </IconButton>
        )}
      </Toolbar>

      <TableContainer>
        <MuiTable size="small">
          <TableHead>
            <TableRow>
              {headerCells.map(header => (
                <TableCell key={header.keyName}>{header.label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.map((row: TRowTable) => (
              <TableRow key={row.id! as number} hover>
                {headerCells.map(r => (
                  <TableCell key={r.keyName}>
                    {row[r.keyName] as string | ReactElement}
                  </TableCell>
                ))}
                <TableCell sx={{ display: 'flex' }}>
                  <IconButton
                    onClick={() => editRow(row.id as number)}
                    aria-label="edit-row"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    onClick={() => deleteRow(row.id as number)}
                    aria-label="delete-row"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </MuiTable>
      </TableContainer>
      <FormsModal open={open} onClose={changeRowData} fields={meta.fields} data={editRowData as TRowTable} title={meta.title} />
    </Paper>
    
  );
};
