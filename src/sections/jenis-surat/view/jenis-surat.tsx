import { useState, useCallback, useEffect, useRef } from 'react';
import useJenisSurat from 'src/hooks/use-jenis-surat';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import SkeletonLoader from 'src/components/skeleton-loader';
import { TableNoData, TableHeadComponent, TableEmptyRows, TableToolbarComponent } from '../../../components/table';
import { emptyRows, applyFilter, getComparator } from '../utils';
import { JenisSuratTableRow } from './jenis-surat-table-row'
import type { JenisSuratProps } from './jenis-surat-table-row';
import FormDialog from './modal';

export function JenisSuratView() {
  const [open, setOpen] = useState(false);

  const reloadTableRef = useRef<() => void>();

  const { viewJenisSurat, listJenisSurat, preloading } = useJenisSurat();

  reloadTableRef.current = viewJenisSurat;

  const handleClickOpen = () => {
    setOpen(true);
  };

  const table = useTable();

  const [filterInput, setFilterInput] = useState('');

  const dataFiltered: JenisSuratProps[] = applyFilter({
    inputData: listJenisSurat || [],
    comparator: getComparator(table.order, table.orderBy),
    filterInput,
  });

  const notFound = !dataFiltered.length && !!filterInput;

  useEffect(() => {
    if (!listJenisSurat) {
      viewJenisSurat();
    }
  }, [listJenisSurat, viewJenisSurat]);

  const handleReload = () => {
    if (reloadTableRef.current) {
      reloadTableRef.current();
    }
  };

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={4}>
        <Typography variant="h4" flexGrow={1}>
          Daftar Jenis Surat
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleClickOpen}
        >
          Jenis Surat
        </Button>
      </Box>

      <Card>
        <TableToolbarComponent
          filterInput={filterInput}
          onFilterName={(event: React.ChangeEvent<HTMLInputElement>) => {
            setFilterInput(event.target.value);
            table.onResetPage();
          }}
        />
        {preloading ? <SkeletonLoader />
          :
          <>
            <Scrollbar>
              <TableContainer sx={{ overflow: 'unset' }}>
                <Table sx={{ minWidth: 800 }}>
                  <TableHeadComponent
                    order={table.order}
                    orderBy={table.orderBy}
                    onSort={table.onSort}
                    headLabel={[
                      { id: 'kode_jenis', label: 'Kode Jenis' },
                      { id: 'keterangan_jenis', label: 'Keterangan Jenis Surat' },
                      { id: 'status', label: 'Status' },
                      { id: '', label: '' },
                    ]}
                  />
                  <TableBody>
                    {dataFiltered
                      .slice(
                        table.page * table.rowsPerPage,
                        table.page * table.rowsPerPage + table.rowsPerPage
                      )
                      .map((row) => (
                        <JenisSuratTableRow
                          key={row.id_jenis}
                          row={row}
                          handleReload={handleReload}
                        />
                      ))}

                    <TableEmptyRows
                      height={68}
                      emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                    />

                    {notFound && <TableNoData searchQuery={filterInput} colSpanNum={4} />}
                  </TableBody>
                </Table>
              </TableContainer>
            </Scrollbar>

            <TablePagination
              component="div"
              page={table.page}
              count={dataFiltered.length}
              rowsPerPage={table.rowsPerPage}
              onPageChange={table.onChangePage}
              rowsPerPageOptions={[50, 100, 250]}
              onRowsPerPageChange={table.onChangeRowsPerPage}
            />
          </>
        }
      </Card>
      <FormDialog
        open={open}
        setOpen={setOpen}
        handleReload={handleReload}
      />
    </DashboardContent>
  );
}

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('id_jenis');
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');

  const onSort = useCallback(
    (id: string) => {
      const isAsc = orderBy === id && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    },
    [order, orderBy]
  );

  const onResetPage = useCallback(() => {
    setPage(0);
  }, []);

  const onChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const onChangeRowsPerPage = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setRowsPerPage(parseInt(event.target.value, 10));
      onResetPage();
    },
    [onResetPage]
  );

  return {
    page,
    order,
    onSort,
    orderBy,
    rowsPerPage,
    onResetPage,
    onChangePage,
    onChangeRowsPerPage,
  };
}
