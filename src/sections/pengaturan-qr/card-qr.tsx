import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Icon } from '@iconify/react/dist/iconify.js'
import { MenuList, Popover } from '@mui/material';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';
import { Iconify } from 'src/components/iconify';
import { useCallback, useState } from 'react';
import { Label } from 'src/components/label';

interface CardQRProps {
  data: any;
  onEdit: (data: any) => void;
  onDelete: (id_qr: number) => void;
  handleReload: () => void;
}

export default function CardQR({ data, onEdit, onDelete, handleReload }: CardQRProps) {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);


  return (
    <>
      <Card sx={{ margin: '0 auto' }}>
        <CardHeader
          action={
            <IconButton aria-label="settings" onClick={handleOpenPopover}>
              <Icon
                icon="charm:menu-kebab"
                color='#3282d1'
                width="18px"
                style={{ cursor: 'pointer' }}
              />
            </IconButton>
          }
          subheader="QR Preview"
          sx={{ marginBottom: 2.2 }}
        />
        <CardMedia
          component="img"
          height="170"
          image={data.qr_code}
          alt="-"
          sx={{ objectFit: 'contain', objectPosition: 'center' }}
        />
        <CardContent>
          <Label>QR Code Milik</Label>
          <Typography variant="body2" sx={{ color: 'text.secondary', marginTop: 1 }}>
            {data.rektor_name}
          </Typography>
        </CardContent>
      </Card>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            width: 140,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              [`&.${menuItemClasses.selected}`]: { bgcolor: 'action.selected' },
            },
          }}
        >
          <MenuItem
            onClick={() => {
              handleClosePopover();
              onEdit({ ...data, id: data.id_qr });
              handleReload();
            }}
          >
            <Iconify icon="solar:pen-bold" />
            Edit
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClosePopover();
              onDelete(data.id_qr);
              handleReload();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" />
            Delete
          </MenuItem>
        </MenuList>
      </Popover>
    </>
  );
}
