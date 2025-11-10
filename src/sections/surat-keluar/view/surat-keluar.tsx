import { useState, useCallback, useRef, useEffect } from 'react';
import useSuratKeluar from 'src/hooks/use-surat-keluar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import { useNavigate } from 'react-router-dom';
import SplitButton from 'src/components/splitbutton';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import SkeletonLoader from 'src/components/skeleton-loader';
import FilterDrawer from './filter-drawer';
import FormDialog from './check-emergency-modal';
import { TableNoData, TableHeadComponent, TableEmptyRows, TableToolbarComponent } from '../../../components/table';

import { emptyRows, applyFilter, getComparator } from '../utils';
import { SuratKeluarTableRow } from './surat-keluar-table-row'

export function SuratKeluarView() {
  const navigate = useNavigate();
  const table = useTable();
  const reloadTableRef = useRef<((filters: { kategori_surat: string; status_surat: string; jenis_surat: string; tahun_surat: string; }) => Promise<void>) | undefined>(undefined);
  const { viewKeluarSurat, listSuratKeluar, preloading } = useSuratKeluar();

  const [openDrawer, setOpenDrawer] = useState(false);
  reloadTableRef.current = viewKeluarSurat;

  const [filterParams, setFilterParams] = useState({
    kategori_surat: '',
    status_surat: '',
    jenis_surat: '',
    tahun_surat: ''
  });

  const [filterInput, setFilterInput] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpenDrawer(newOpen);
  };

  const handleClickOpenDialog = () => {
    setOpenDialog(true);
  };

  useEffect(() => {
    if (!listSuratKeluar) {
      viewKeluarSurat({ kategori_surat: filterParams.kategori_surat, jenis_surat: filterParams.jenis_surat, status_surat: filterParams.status_surat, tahun_surat: filterParams.tahun_surat } as const);
    }
  }, [listSuratKeluar, viewKeluarSurat, filterParams]);

  const dataFiltered = applyFilter({
    inputData: listSuratKeluar || [],
    comparator: getComparator(table.order, table.orderBy),
    filterInput,
  });


  const handleReload = (filters: { kategori_surat: string; status_surat: string; jenis_surat: string; tahun_surat: string; }) => {
    if (reloadTableRef.current) {
      reloadTableRef.current(filters);
    }
  };

  const handleApplyFilter = (filters: { kategori_surat: string; status_surat: string; jenis_surat: string; tahun_surat: string }) => {
    setFilterParams(filters);
    viewKeluarSurat(filters);
  };

  const notFound = !dataFiltered.length && !!filterInput;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={4}>
        <Typography variant="h4" flexGrow={1}>
          Arsip Surat Keluar
        </Typography>
        <SplitButton
          color='inherit'
          options={[
            {
              icon: <Iconify icon="mingcute:add-line" />,
              label: "Surat Keluar",
              onclick: () => navigate("/surat-keluar/form")
            },
            {
              icon: <Iconify icon="mingcute:add-line" />,
              label: "Surat Emergency",
              onclick: handleClickOpenDialog
            }

          ]}
          style={{ marginTop: 1 }}
        />
      </Box>

      <Card>
        <TableToolbarComponent
          filterInput={filterInput}
          onFilterName={(event) => setFilterInput(event.target.value)}
          useFilter
          onCallbackFilter={toggleDrawer(true)}
        />

        <FilterDrawer
          toggleDrawer={toggleDrawer}
          openDrawer={openDrawer}
          onApplyFilter={handleApplyFilter}
        />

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
                      { id: 'no_suratkeluar', label: 'Kode Surat' },
                      { id: 'jenis_tujuan', label: 'Jenis Tujuan' },
                      { id: 'jenis_surat', label: 'Jenis Surat' },
                      { id: 'perihal_surat', label: 'Perihal' },
                      { id: 'tujuan_surat', label: 'Tujuan' },
                      { id: 'kategori_surat', label: 'Kategori' },
                      { id: 'status_surat', label: 'Status Surat' },
                      { id: 'status_file', label: 'Status File' },
                      { id: 'tanggal_surat', label: 'Tanggal' },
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
                        <SuratKeluarTableRow
                          key={row.id}
                          row={row}
                          handleReload={() => handleReload(filterParams)}
                        />
                      ))}

                    <TableEmptyRows
                      height={68}
                      emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                    />

                    {notFound && <TableNoData searchQuery={filterInput} colSpanNum={11} />}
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
        open={openDialog}
        setOpen={setOpenDialog}
      />
    </DashboardContent>
  );
}

export function useTable() {
  const [page, setPage] = useState(0);
  const [orderBy, setOrderBy] = useState('id_suratkeluar');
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
