import { useState, useCallback } from 'react';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

export type SuratUserProps = {
  id_suratkeluar: string,
  no_suratkeluar: string,
  perihal_surat: string,
  tanggal: string,
  jenis_surat: string,
  kategori_surat: string,
  status_surat: string,
  tujuan_surat: string[],
  sign_status: string,
};

type TableRowProps = {
  row: SuratUserProps;
};

export function SuratUserTableRow({ row }: TableRowProps) {
  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox">
        <TableCell component="th" scope="row">
          {row.no_suratkeluar}
        </TableCell>

        <TableCell>
          <Label color='primary'>{row.jenis_surat}</Label>
        </TableCell>

        <TableCell>
          {row.perihal_surat}
        </TableCell>

        <TableCell>
          <ul>
            {row.tujuan_surat.map((name: string, index: number) => (
              <li key={index}>
                <Label color="default" sx={{ mb: 0.7 }}>{name}</Label>
              </li>
            ))}
          </ul>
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
          {row.tanggal
            ? new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(
              new Date(row.tanggal.replace(/(\d+)-(\d+)-(\d+) (\d+):(\d+):(\d+)/, '$3-$2-$1T$4:$5:$6'))
            )
            : 'Tanggal tidak tersedia'}
        </TableCell>

        <TableCell>
          <IconButton component="a" href={`/detail-surat/${row.id_suratkeluar}/sign-page`}>
            {/* eslint-disable-next-line */}
            {row.sign_status === "not verified yet" && <label style={{ width: 12, height: 12, backgroundColor: 'red', borderRadius: '50%', position: 'absolute', top: 5.5, left: 4, border: '2px solid white' }} />}
            <Iconify icon="ic:twotone-launch" />
          </IconButton>
        </TableCell>
      </TableRow>
    </>
  );
}
