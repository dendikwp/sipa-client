import { useState, useCallback } from 'react';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import useTerimaSurat from 'src/hooks/use-surat-masuk';
import FormDialog from './modal';


export type SuratMasukProps = {
  id: string;
  id_suratmasuk: string;
  kode_suratmasuk: string;
  nomor_suratmasuk: string;
  pengirim: string;
  tujuan: string;
  rektor_name: string;
  alamat: string;
  tanggal_kirim: string;
  tanggal_terima: string;
  perihal_surat: string;
  kategori_surat: string;
  file: string;
  is_old?: boolean
};

type TableRowProps = {
  row: SuratMasukProps;
  handleReload: () => void;
};

export function SuratMasukTableRow({ row, handleReload }: TableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<SuratMasukProps | null>(null);

  const { deleteTerimaSurat } = useTerimaSurat();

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

  const handleDelete = async () => {
    try {
      await deleteTerimaSurat(row.id_suratmasuk);
      handleClosePopover();
      handleReload();
    } catch (error) {
      console.error('Gagal menghapus:', error);
    }
  };


  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox">
        <TableCell component="th" scope="row">
          {row.kode_suratmasuk}
        </TableCell>

        <TableCell>
          {row.nomor_suratmasuk}
        </TableCell>

        <TableCell>
          {row.pengirim}
        </TableCell>

        <TableCell align="center">
          {row.rektor_name}
        </TableCell>

        <TableCell>
          {row.alamat}
        </TableCell>

        <TableCell>
          {new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(row.tanggal_kirim))}
        </TableCell>

        <TableCell>
          {new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(row.tanggal_terima))}
        </TableCell>

        <TableCell>
          {row.perihal_surat}
        </TableCell>

        <TableCell>
          <Label color={row.kategori_surat === 'rahasia' ? 'error' : row.kategori_surat === 'penting' ? 'warning' : 'success'}>{row.kategori_surat}</Label>
        </TableCell>

        <TableCell>
          {row.is_old ? null :
            <IconButton component="a" href={row.file} download target="_blank">
              <Iconify icon="eva:download-outline" />
            </IconButton>
          }
        </TableCell>

        <TableCell align="right">
          {row.is_old ? null :
            <IconButton onClick={handleOpenPopover}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          }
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
            Preview
          </MenuItem>

          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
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
