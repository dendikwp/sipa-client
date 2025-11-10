import { useState, useCallback } from 'react';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Label } from 'src/components/label';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';
import { Iconify } from 'src/components/iconify';
import FormDialog from './modal';

export type JenisSuratProps = {
  id_jenis: string;
  kode_jenis: string;
  nama_jenis: string;
  keterangan_jenis: string;
  status: string;
  jumlah_ttd: string
};

type TableRowProps = {
  row: JenisSuratProps;
  handleReload: () => void;
};

export function JenisSuratTableRow({ row, handleReload }: TableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<JenisSuratProps | null>(null);


  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleEdit = () => {
    setSelectedRow(row);
    setOpenModal(true);
    handleClosePopover();
  };

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox">
        <TableCell component="th" scope="row">
          <Label color="info">
            <b>{row.kode_jenis}</b>
          </Label>
        </TableCell>
        <TableCell>{row.keterangan_jenis}</TableCell>
        <TableCell>
          <Label color={row.status === '1' ? 'success' : 'error'}>
            {row.status === '1' ? 'Aktif' : 'Non Aktif'}
          </Label>
        </TableCell>
        <TableCell align="right">
          <IconButton onClick={handleOpenPopover}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            width: 140,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              [`&.${menuItemClasses.selected}`]: { bgcolor: 'action.selected' },
            },
          }}
        >
          <MenuItem onClick={handleEdit}>
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>
        </MenuList>
      </Popover>

      {/* Modal Form */}
      {selectedRow && (
        <FormDialog
          open={openModal}
          setOpen={setOpenModal}
          defaultValues={selectedRow}
          handleReload={handleReload}
        />
      )}
    </>
  );
}
