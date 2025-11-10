// eslint-disable-next-line
import { SuratKeluarProps } from './view/surat-keluar-table-row';

type SuratKeluarForm = {
  jenis_surat: number;
  jenis_tujuan: string;
  tujuan_surat: string[];
  kategori_surat: string;
  pembuat_surat: number;
  perihal_surat: string;
  tanggal_surat: string;
  no_suratkeluar: string;
  status_file: string;
};

export const visuallyHidden = {
  border: 0,
  margin: -1,
  padding: 0,
  width: "1px",
  height: "1px",
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  clip: "rect(0 0 0 0)",
} as const;

export function emptyRows(page: number, rowsPerPage: number, arrayLength: number) {
  return page ? Math.max(0, (1 + page) * rowsPerPage - arrayLength) : 0;
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

export function getComparator<Key extends keyof any>(
  order: "asc" | "desc",
  orderBy: Key
): (
  a: {
    [key in Key]: number | string;
  },
  b: {
    [key in Key]: number | string;
  }
) => number {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

type ApplyFilterProps = {
  inputData: SuratKeluarProps[];
  filterInput: string;
  comparator: (a: any, b: any) => number;
};

export function applyFilter({ inputData, comparator, filterInput }: ApplyFilterProps) {
  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  let filteredData = stabilizedThis.map((el) => el[0]);

  if (filterInput) {
    const lowerCaseFilterInput = filterInput.toLowerCase();
    filteredData = filteredData.filter((filter) => {
      const noSurat = filter.no_suratkeluar?.toLowerCase() || "";
      const jenisTujuan = filter.jenis_tujuan?.toLowerCase() || "";
      const perihalSurat = filter.perihal_surat?.toLowerCase() || "";
      const statusSurat = filter.status_surat?.toLowerCase() || "";
      const statusFile = filter.status_file?.toLowerCase() || "";
      const tanggalSurat = filter.tanggal_surat?.toLowerCase() || "";
      const kategoriSurat = filter.kategori_surat?.toLowerCase() || "";
      return (
        noSurat.includes(lowerCaseFilterInput) ||
        jenisTujuan.includes(lowerCaseFilterInput) ||
        perihalSurat.includes(lowerCaseFilterInput) ||
        statusSurat.includes(lowerCaseFilterInput) ||
        statusFile.includes(lowerCaseFilterInput) ||
        tanggalSurat.includes(lowerCaseFilterInput) ||
        kategoriSurat.includes(lowerCaseFilterInput)
      );
    });
  }

  return filteredData;
}

export function validateSuratKeluarForm(form: Partial<SuratKeluarForm>): boolean {
  const requiredKeys: (keyof SuratKeluarForm)[] = [
    'jenis_surat',
    'jenis_tujuan',
    'tujuan_surat',
    'kategori_surat',
    'pembuat_surat',
    'perihal_surat',
    'tanggal_surat',
    'no_suratkeluar',
    'status_file',
  ];

  return requiredKeys.every((key) => key in form);
}

export const getRektCode = (str: any) => {
  try {
    const parts = str.split('/');
    const result = parts[2];
    return result;
  } catch {
    return '';
  }
};
