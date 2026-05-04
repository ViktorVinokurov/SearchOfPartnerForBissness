import { useEffect, useState } from 'react';
import { useConfirm } from '@/widgets/Confirm';
import { TMetaData, TRowTable } from '../types/table.type';

export const useTable = (metaData: TMetaData) => {
  const confirm = useConfirm();
  const [open, setOpen] = useState(false);
  const [editRowData, setEditRowData] = useState<TRowTable>({});
  const headerCells = metaData.fields.filter(field => field.isShowTable);
  const [rows, setRows] = useState<TRowTable[]>([]);
  const filteredRows = rows.map((row: TRowTable) => {
    return {
      id: row.id,
      ...Object.fromEntries(
        headerCells.map(header => [
          header.keyName,
          header.mutateValueTable
            ? header.mutateValueTable(row[header.keyName])
            : row[header.keyName],
        ])
      ),
    };
  });
  const getRows = async () => {
    const response = await metaData.api.get();
    if (response.success) {
      setRows(response.data);
    }
  };

  const editRow = (id: number) => {
    setEditRowData(() => rows.find(row => row.id === id) as TRowTable);
    setOpen(() => true);
  };
  const deleteRow = async (id: number) => {
    const isConfirmed = await confirm({
      title: 'Удалить запись?',
      message: 'Это действие нельзя отменить.',
      confirmText: 'Удалить',
      cancelText: 'Отмена',
      confirmColor: 'error',
    });

    if (!isConfirmed) {
      return;
    }

    await metaData.api.delete(id);
    setRows(prev => prev.filter(p => p.id !== id));
  };
  const handleAddRow = () => {
    setEditRowData(() => ({}));
    setOpen(() => true);
  };
  const changeRowData = async (values?: TRowTable) => {
    if (values) {
      editRowData.id && await metaData.api.update(editRowData.id as number, values);
      !editRowData?.id && await metaData.api.create(values);
    }
    setOpen(() => false);
    setEditRowData(() => ({}));
    await getRows();
  };
  useEffect(() => {
    getRows();
  }, [metaData]);
  return {
    headerCells,
    rows,
    filteredRows,
    editRow,
    deleteRow,
    open,
    setOpen,
    editRowData,
    handleAddRow,
    changeRowData,
  };
};
