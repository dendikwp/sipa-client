import { useState, useCallback } from 'react';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

export type SuratMasukProps = {
  id_suratkeluar: string,
  no_suratkeluar: string,
  perihal_surat: string,
  tanggal: string,
  jenis_surat: string
};

type TableRowProps = {
  row: SuratMasukProps;
};

export function SuratMasukTableRow({ row }: TableRowProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<SuratMasukProps | null>(null);
  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox">
        <TableCell>
          <b>{row.no_suratkeluar}</b>
        </TableCell>

        <TableCell>
          <Label color="primary">{row.jenis_surat}</Label>
        </TableCell>

        <TableCell>
          {row.tanggal
            ? new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(
              new Date(row.tanggal.replace(/(\d+)-(\d+)-(\d+) (\d+):(\d+):(\d+)/, '$3-$2-$1T$4:$5:$6'))
            )
            : 'Tanggal tidak tersedia'}
        </TableCell>

        <TableCell>
          {row.perihal_surat}
        </TableCell>

        <TableCell>
          <IconButton component="a" href={`/detail-surat/${row.id_suratkeluar}/view`}>
            <Iconify icon="ic:twotone-launch" />
          </IconButton>
        </TableCell>
      </TableRow>
    </>
  );
}
