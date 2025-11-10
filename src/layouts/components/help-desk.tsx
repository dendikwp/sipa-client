import type { StackProps } from '@mui/material/Stack';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { textGradient } from 'src/theme/styles';

// ----------------------------------------------------------------------

export function HelpDesk({ sx, ...other }: StackProps) {
  return (
    <Box
      display="flex"
      alignItems="center"
      flexDirection="column"
      sx={{ mb: 4, textAlign: 'center', ...sx }}
      {...other}
    >
      <Typography
        variant='h6'
        sx={(theme) => ({
          ...textGradient(
            `to right, ${theme.vars.palette.secondary.main}, ${theme.vars.palette.warning.main}`
          ),
          mt: 2
        })}
      >
        Ada kendala?
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {`Hubungi `}
        <Box component="strong" sx={{ color: 'text.primary' }}>
          Tim Teknis
        </Box>
      </Typography>

      <Button
        href="https://api.whatsapp.com/send/?phone=62882002552992&text&type=phone_number&app_absent=0"
        target="_blank"
        variant="contained"
        color="inherit"
        sx={{ mt: 2 }}
      >
        <Typography>
          Kontak Kami
        </Typography>
      </Button>
    </Box>
  );
}
