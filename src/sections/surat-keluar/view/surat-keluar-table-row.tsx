import { useState, useCallback } from 'react';
// eslint-disable-next-line
import useSuratKeluar from 'src/hooks/use-surat-keluar';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Tooltip } from '@mui/material';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Navigate } from 'react-router-dom';
import { valueJenisSurat } from './contextJenisSurat';


export type SuratKeluarProps = {
  id: string;
  id_suratkeluar: string;
  no_suratkeluar: string;
  jenis_tujuan: string;
  tujuan_names: string;
  jenis_surat: string;
  perihal_surat: string;
  tujuan_surat: string;
  kategori_surat: string;
  status_surat: string;
  status_file: string;
  tanggal_surat: string;
  file: string;
  is_old?: boolean;
};

type TableRowProps = {
  row: SuratKeluarProps;
  handleReload: () => void;
};

export function SuratKeluarTableRow({ row, handleReload }: TableRowProps) {
  const { deleteKeluarSurat } = useSuratKeluar();
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [redirect, setRedirect] = useState<string | null>(null);
  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);


  const handleDetail = () => {
    setRedirect(`/surat-keluar/form/${row.id_suratkeluar}`);
    handleClosePopover();
  };

  const handleDelete = async () => {
    try {
      await deleteKeluarSurat(row.id_suratkeluar);
      handleClosePopover();
      handleReload();
    } catch (error) {
      console.error('Gagal menghapus:', error);
    }
  };

  if (redirect) {
    return <Navigate to={redirect} />;
  }

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox">
        <TableCell component="th" scope="row">
          {row.no_suratkeluar}
        </TableCell>

        <TableCell>
          {row.jenis_tujuan ? (
            <Label color={row.jenis_tujuan === 'Internal' ? 'info' : 'warning'}>
              {row.jenis_tujuan}
            </Label>
          ) : (
            '-'
          )}
        </TableCell>

        <TableCell>
          <b>{valueJenisSurat(Number(row.jenis_surat))}</b>
        </TableCell>

        <TableCell>
          {row.perihal_surat}
        </TableCell>

        <TableCell align="center">
          {Array.isArray(row.tujuan_names) ? (
            <ul>
              {row.tujuan_names.map((name: string, index: number) => (
                <li key={index}>
                  <Tooltip title={name} arrow>
                    <Label
                      color="default"
                      sx={{ mb: 0.7 }}
                    >
                      {name.length > 50 ? `${name.slice(0, 50)}...` : name}
                    </Label>
                  </Tooltip>
                </li>
              ))}
            </ul>
          ) : (
            <Tooltip title={row.tujuan_names} arrow>
              <Label
                color="default"
                sx={{ mb: 0.7 }}
              >
                {row.tujuan_names.length > 50 ? `${row.tujuan_names.slice(0, 50)}...` : row.tujuan_names}
              </Label>
            </Tooltip>
          )}
        </TableCell>

        <TableCell>
          {row.kategori_surat || '-'}
        </TableCell>

        <TableCell>
          {row.status_surat ? (
            <Label color={row.status_surat === 'emergency' ? 'error' : 'success'}>
              {row.status_surat}
            </Label>
          ) : (
            '-'
          )}
        </TableCell>

        <TableCell>
          {row.status_file ? (
            <Label color={row.status_file === 'Published' ? 'primary' : 'secondary'}>
              {row.status_file}
            </Label>
          ) : (
            '-'
          )}
        </TableCell>

        <TableCell>
          {new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(row.tanggal_surat))}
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
          <MenuItem onClick={handleDetail}>
            <Iconify icon="solar:pen-bold" />
            Preview
          </MenuItem>
          {!row.status_file || row.status_file !== 'Published' && (
            <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
              <Iconify icon="solar:trash-bin-trash-bold" />
              Delete
            </MenuItem>
          )}
        </MenuList>
      </Popover>
    </>
  );
}
