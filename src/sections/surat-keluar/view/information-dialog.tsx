import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog, { DialogProps } from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, IconButton, List, ListItem, Tooltip, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export default function ScrollDialog() {
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const descriptionElementRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);

  return (
    <>
      <Tooltip title="informasi fitur patch surat" onClick={() => setOpen(true)}>
        <IconButton>
          <Icon
            icon="duo-icons:info"
            color='#3282d1'
            width="22px"
          />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open}
        onClose={handleClose}
        scroll="paper"
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
      >
        <DialogTitle id="scroll-dialog-title">Dokumentasi Patch Surat</DialogTitle>
        <DialogContent dividers>
          <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
            <Typography>
              Fitur patch surat ini berfungsi untuk memberikan <b>nomor surat</b> otomatis untuk digitalisasi surat, adapun untuk memberikan nama tujuan otomatis (opsional).
              Untuk memberikan nomor surat otomatis maupun <b>tujuan</b> (opsional), dan <b>tanda tangan</b> (opsional). Sistem menyediakan tag placeholder,
              yang dapat anda berikan ketika membuat dokumen surat (.docx), seperti contoh dibawah ini :
            </Typography>
            <Box
              alt="patch surat doc"
              component="img"
              src="/assets/images/patch2.png"
              width="100%"
            />
            <Typography>
              Adapun tag placeholder yang disediakan adalah sebagai berikut:
            </Typography>
            <List sx={{ width: '100%' }}>
              <ListItem>
                <Typography>
                  &#9679; &nbsp;<b>{`{{nomor_surat}}`}</b>, untuk menggantikan nomor surat otomatis (wajib)
                </Typography>
              </ListItem>
              <ListItem>
                <Typography>
                  &#9679; &nbsp;<b>{`{{jenis_surat}}`}</b>, untuk menggantikan jenis surat otomatis, namun boleh dipakai atau tidak (opsional)
                </Typography>
              </ListItem>
              <ListItem>
                <Typography>
                  &#9679; &nbsp;<b>{`{{perihal_surat}}`}</b>, untuk menggantikan perihal surat otomatis, namun boleh dipakai atau tidak (opsional)
                </Typography>
              </ListItem>
              <ListItem>
                <Typography>
                  &#9679; &nbsp;<b>{`{{nama_tujuan}}`}</b>, untuk menggantikan nama tujuan otomatis, namun boleh dipakai atau tidak (opsional)
                </Typography>
              </ListItem>
            </List>
            <Typography>
              Tag placeholder dapat diberikan format seperti <b>Bold</b>, <i>Italic</i>, jenis font, warna, dsb.. sesuai dengan kebutuhan surat.
            </Typography>
            <Typography mt={2}>
              Adapun fitur untuk patch <b>tanda tangan digital</b> (QR Code), fitur ini dapat anda gunakan atau tidak (opsional), 
              namun tanda tangan digital hanya dapat dipakai jika pembuat surat adalah internal Staff Institusi.
              Disediakan dua jenis QR yaitu dari file yang anda upload dan juga generate otomatis dari sistem, 
              jika anda memilih menggunakan tanda tangan digital,
              dibawah ini adalah contoh penggunaanya :
            </Typography>
            <Box
              alt="patch surat doc"
              component="img"
              src="/assets/images/patch1.png"
              width="100%"
            />
            <Typography>
              Pada contoh diatas terlihat memiliki parameter angka seperti <b>qr_1</b>, hal tersebut karena penandatangan nantinya akan bisa lebih dari 1, maka jika penandatangan lebih dari satu,
              digunakan parameter angka untuk membedakan, seperti <b>qr_1</b> (tanda tangan pertama), <b>qr_2</b> (tanda tangan kedua), dst.., jika hanya satu penandatangan maka gunakan parameter angka 1 saja.
              adapun tag placeholder diatas dijelaskan dibawah berikut :
              <List sx={{ width: '100%' }}>
                <ListItem>
                  <Typography>
                    &#9679; &nbsp;<b>{`{{qr_(parameter)}}`}</b>, untuk menggantikan QR Code otomatis, parameter mengacu pada posisi penandatangan
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography>
                    &#9679; &nbsp;<b>{`{{penandatangan_(parameter)}}`}</b>, untuk menggantikan nama penandatangan otomatis, parameter mengacu pada posisi penandatangan
                  </Typography>
                </ListItem>
              </List>
            </Typography>
            <Typography>
              Pastikan posisi peletakan placeholder anda atur sesuai dengan kebutuhan, lalu dapat anda unggah ke sistem untuk melihat hasilnya, anda dapat mengunggah file anda berkali-kali untuk memastikan dokumen sudah sesuai,
              jika sudah sesuai dapat anda simpan sebagai draf ataupun anda terbitkan kapanpun dokumen siap.
            </Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
