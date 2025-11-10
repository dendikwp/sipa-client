import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import useSuratUser from 'src/hooks/use-surat-user';
import { DashboardContent } from 'src/layouts/dashboard';
import { Scrollbar } from 'src/components/scrollbar';
import SkeletonLoader from 'src/components/skeleton-loader';
import { useUserSuratContext } from 'src/pages/context/surat-user-context';
import { TableNoData, TableHeadComponent, TableEmptyRows, TableToolbarComponent } from '../../../../components/table';
import { emptyRows, applyFilter, getComparator } from './utils';
import { SuratUserTableRow } from './surat-user-table-row';
import FilterDrawer from './filter-drawer';

export function SuratUser() {
  const table = useTable();
  const { listTerimaSuratTTD, preloading, handleFetchSurat } = useUserSuratContext();


  const currentTime = new Date()
  const currentYear = currentTime.getFullYear()

  const [filterInput, setFilterInput] = useState('');
  const [tahun, setTahun] = useState(currentYear);
  const [openDrawer, setOpenDrawer] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpenDrawer(newOpen);
  };

  const handleApplyFilter = () => {
    handleFetchSurat(tahun);
    setOpenDrawer(false);
  };

  const dataFiltered = applyFilter({
    inputData: listTerimaSuratTTD || [],
    comparator: getComparator(table.order, table.orderBy),
    filterInput,
  });


  const notFound = !dataFiltered.length && !!filterInput;

  return (
    <DashboardContent>
      <Box display="flex" alignItems="center" mb={2} mt={4}>
        <Typography variant="h4" flexGrow={1}>
          Kotak Surat Saya
        </Typography>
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
          setTahun={setTahun}
          tahun={tahun}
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
                      { id: 'nomor_suratmasuk', label: 'Nomor Surat' },
                      { id: 'jenis_surat', label: 'Jenis Surat' },
                      { id: 'perihal_surat', label: 'Perihal Surat' },
                      { id: 'tujuan_surat', label: 'Tujuan Surat' },
                      { id: 'kategori_surat', label: 'Kategori Surat' },
                      { id: 'status_surat', label: 'Status Surat' },
                      { id: 'tanggal', label: 'Tanggal' },
                      { id: 'tinjau', label: 'Tinjau' }
                    ]}
                  />
                  <TableBody>
                    {dataFiltered
                      .slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage)
                      .map((row) => (
                        <SuratUserTableRow key={row.id_suratkeluar} row={row} />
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
                count={2}
                rowsPerPage={table.rowsPerPage}
                onPageChange={table.onChangePage}
                onRowsPerPageChange={table.onChangeRowsPerPage}
              />
            </Scrollbar>
          </>
        }
      </Card>
    </DashboardContent>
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
