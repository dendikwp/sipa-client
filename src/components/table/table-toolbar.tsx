import Toolbar from '@mui/material/Toolbar';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';
import { IconButton, Tooltip } from '@mui/material';

type TableToolbarProps = {
  filterInput: string;
  onFilterName?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  useFilter?: boolean;
  onCallbackFilter?: () => void;
};

export function TableToolbarComponent({ filterInput, onFilterName, useFilter = false, onCallbackFilter = () => { } }: TableToolbarProps) {
  return (
    <Toolbar
      sx={{
        height: 96,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <OutlinedInput
        fullWidth
        value={filterInput}
        onChange={onFilterName}
        placeholder="Cari..."
        startAdornment={
          <InputAdornment position="start">
            <Iconify width={20} icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
          </InputAdornment>
        }
        sx={useFilter ? { maxWidth: '85%' } : null}
      />
      {useFilter ?
        <Tooltip title="Filter list">
          <IconButton onClick={onCallbackFilter}>
            <Iconify icon="ic:round-filter-list" />
          </IconButton>
        </Tooltip>
        : null}
    </Toolbar>
  );
}
