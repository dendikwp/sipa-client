import { useRef, useState } from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import { Icon } from '@iconify/react';
import { Box } from '@mui/material';
import { LoadingButton } from '@mui/lab';

export type ButtonProps = {
  icon?: any;
  label: string;
  onclick: () => void;
};

type SplitButtonProps = {
  style?: React.CSSProperties;
  options: ButtonProps[];
  loading?: boolean;
  disabled?: boolean;
  color?: "inherit" | "primary" | "secondary" | "error" | "info" | "success" | "warning";
  ref?: React.Ref<HTMLDivElement>;
};

export default function SplitButton({ style, options, loading, disabled, color, ref }: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleClick = () => {
    options[selectedIndex].onclick();
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
      return;
    }
    setOpen(false);
  };

  return (
    <Box sx={style} ref={ref}>
      {loading ?
        <LoadingButton
          loading
          variant="contained"
          href="/surat-keluar">
          Loading...
        </LoadingButton>
        :
        <>
          <ButtonGroup
            variant="contained"
            color={color || 'primary'}
            ref={anchorRef}
            aria-label="Button group with a nested menu"
            disabled={disabled}
          >
            <Button onClick={handleClick} startIcon={options[selectedIndex]?.icon}>{options[selectedIndex].label}</Button>
            <Button
              size="small"
              aria-controls={open ? 'split-button-menu' : undefined}
              aria-expanded={open ? 'true' : undefined}
              aria-label="select merge strategy"
              aria-haspopup="menu"
              onClick={handleToggle}
            >
              <Icon icon="mingcute:down-fill" style={{ cursor: 'pointer' }} />
            </Button>
          </ButtonGroup>

          <Popper
            sx={{ zIndex: 999 }}
            open={open}
            anchorEl={anchorRef.current}
            role={undefined}
            transition
            disablePortal
          >
            {({ TransitionProps, placement }) => (
              <Grow
                {...TransitionProps}
                style={{
                  transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom',
                }}
              >
                <Paper>
                  <ClickAwayListener onClickAway={handleClose}>
                    <MenuList id="split-button-menu" autoFocusItem>
                      {options.map((option, index) => (
                        <MenuItem
                          key={index}
                          onClick={(event) => handleMenuItemClick(event, index)}
                        >
                          {option.label}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </ClickAwayListener>
                </Paper>
              </Grow>
            )}
          </Popper>
        </>
      }
    </Box>
  );
}
