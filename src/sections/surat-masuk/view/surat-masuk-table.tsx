import { useState, useEffect, useRef } from 'react';
import useTerimaSurat from 'src/hooks/use-surat-masuk';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import SkeletonLoader from 'src/components/skeleton-loader';
import { TableNoData, TableHeadComponent, TableEmptyRows, TableToolbarComponent } from '../../../components/table';
import { emptyRows, applyFilter, getComparator } from '../utils';
import { SuratMasukTableRow } from './surat-masuk-table-row';
import FormDialog from './modal';
import FilterDrawer from './filter-drawer';

export function SuratMasukTable() {
  const table = useTable();

  const reloadTableRef = useRef<((filters: { kategori_surat: string; tahun_surat: string; }) => Promise<void>) | undefined>(undefined);
  const { viewTerimaSurat, listTerimaSurat, preloading } = useTerimaSurat();

  const [openDrawer, setOpenDrawer] = useState(false);

  reloadTableRef.current = viewTerimaSurat;

  const [filterParams, setFilterParams] = useState({
    kategori_surat: '',
    tahun_surat: '',
  });

  const [filterInput, setFilterInput] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpenDrawer(newOpen);
  };

  useEffect(() => {
    if (!listTerimaSurat) {
      viewTerimaSurat({ kategori_surat: filterParams.kategori_surat, tahun_surat: filterParams.tahun_surat } as const);
    }
  }, [listTerimaSurat, viewTerimaSurat, filterParams]);

  const dataFiltered = applyFilter({
    inputData: listTerimaSurat || [],
    comparator: getComparator(table.order, table.orderBy),
    filterInput,
  });


  const notFound = !dataFiltered.length && !!filterInput;

  const handleReload = (filters: { kategori_surat: string; tahun_surat: string; }) => {
    if (reloadTableRef.current) {
      reloadTableRef.current(filters);
    }
  };

  const handleApplyFilter = (filters: { kategori_surat: string; tahun_surat: string }) => {
    setFilterParams(filters);
    viewTerimaSurat(filters);
  };

  const handleClickOpenDialog = () => {
    setOpenDialog(true);
  };

  return (
    <>
      <Box display="flex" alignItems="center" mb={4} mt={7}>
        <Typography variant="h4" flexGrow={1}>
          Arsip Surat Masuk
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleClickOpenDialog}
        >
          Surat Masuk
        </Button>
      </Box>

      <Card>
        <TableToolbarComponent
          filterInput={filterInput}
          onFilterName={(event) => setFilterInput(event.target.value)}
          useFilter
          onCallbackFilter={toggleDrawer(true)}
        />

        <FilterDrawer toggleDrawer={toggleDrawer} openDrawer={openDrawer} onApplyFilter={handleApplyFilter} />

        {preloading ? <SkeletonLoader /> :
          <>
            <Scrollbar>
              <TableContainer sx={{ overflow: 'unset' }}>
                <Table sx={{ minWidth: 800 }}>
                  <TableHeadComponent
                    order={table.order}
                    orderBy={table.orderBy}
                    onSort={table.onSort}
                    headLabel={[
                      { id: 'kode_suratmasuk', label: 'Kode Surat' },
                      { id: 'nomor_suratmasuk', label: 'Nomor Surat' },
                      { id: 'pengirim', label: 'Pengirim' },
                      { id: 'rektor_name', label: 'Tujuan' },
                      { id: 'alamat', label: 'Alamat' },
                      { id: 'tanggal_kirim', label: 'Tanggal Kirim' },
                      { id: 'tanggal_terima', label: 'Tanggal Terima' },
                      { id: 'perihal_surat', label: 'Perihal Surat' },
                      { id: 'kategori_surat', label: 'Kategori' },
                      { id: 'file', label: 'File' },
                      { id: '', label: '' },
                    ]}
                  />
                  <TableBody>
                    {dataFiltered
                      .slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage)
                      .map((row) => (
                        <SuratMasukTableRow key={row.id} row={row} handleReload={() => handleReload(filterParams)} />
                      ))}
                    <TableEmptyRows
                      height={68}
                      emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                    />

                    {notFound && <TableNoData searchQuery={filterInput} colSpanNum={11} />}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                page={table.page}
                count={dataFiltered.length}
                rowsPerPage={table.rowsPerPage}
                onPageChange={table.onChangePage}
                onRowsPerPageChange={table.onChangeRowsPerPage}
              />
            </Scrollbar>
          </>
        }
      </Card>

      <FormDialog
        open={openDialog}
        setOpen={setOpenDialog}
        defaultValues={null}
        handleReload={() => handleReload(filterParams)}
      />

    </>
  );
}

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('tanggal_create');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const onSort = (id: string) => {
    const isAsc = orderBy === id && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(id);
  };

  const onChangePage = (event: unknown, newPage: number) => setPage(newPage);
  const onChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return { page, rowsPerPage, order, orderBy, onSort, onChangePage, onChangeRowsPerPage };
}
