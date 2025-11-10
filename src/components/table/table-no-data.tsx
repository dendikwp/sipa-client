import type { TableRowProps } from '@mui/material/TableRow';

import Box from '@mui/material/Box';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

type TableNoDataProps = TableRowProps & {
  searchQuery: string;
  colSpanNum?: number;
};

export function TableNoData({ searchQuery, colSpanNum, ...other }: TableNoDataProps) {
  return (
    <TableRow {...other}>
      <TableCell align="center" colSpan={colSpanNum}>
        <Box sx={{ py: 15, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Tidak Ditemukan
          </Typography>

          <Typography variant="body2">
            Tidak ditemukan data untuk &nbsp;
            <strong>&quot;{searchQuery}&quot;</strong>.
            <br /> Silahkan coba cari data yang lain.
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
}
