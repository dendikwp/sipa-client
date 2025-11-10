import { Icon } from '@iconify/react/dist/iconify.js';
import { IconButton, Tooltip } from "@mui/material"

export default function DocumentStatus({ status }: any) {
  return (
    <>
      {status === "Draft" &&
        <Tooltip title="masih dalam draf">
          <IconButton sx={{ mr: 1, mt: 1.2 }}>
            <Icon
              icon="basil:document-solid"
              width="25px"
              style={{ cursor: 'pointer' }}
            />
          </IconButton>
        </Tooltip>
      }
      {status === "Published" &&
        <Tooltip title="sudah dipublikasikan">
          <IconButton sx={{ mr: 1, mt: 1.2 }}>
            <Icon
              icon="material-symbols:published-with-changes"
              color='#04bd54'
              width="25px"
              style={{ cursor: 'pointer' }}
            />
          </IconButton>
        </Tooltip>
      }
      {status === null && null}
    </>

  )
}