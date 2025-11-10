import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Snackbar, { SnackbarCloseReason } from '@mui/material/Snackbar';
import { Alert } from '@mui/material';
import { ThemeProvider } from '../../theme/theme-provider';

type AlertProps = {
    duration: number;
    message: string;
    severity: 'success' | 'info' | 'warning' | 'error';
    vertical: 'top' | 'bottom';
    horizontal: 'left' | 'center' | 'right';
};

const AlertSnackbar = ({
    duration,
    message,
    severity,
    vertical,
    horizontal,
}: AlertProps) => {
    const [open, setOpen] = useState(true);

    const handleClose = (
        event: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') return;
        setOpen(false);
    };

    return (
        <Snackbar
            open={open}
            autoHideDuration={duration}
            onClose={handleClose}
            anchorOrigin={{ vertical, horizontal }}
            key={vertical + horizontal}
        >
            <Alert
                onClose={handleClose}
                severity={severity}
                variant="filled"
                sx={{ width: '100%' }}
            >
                {message}
            </Alert>
        </Snackbar>
    );
};

export const DikiAlert = () => {
    let alertDiv: HTMLDivElement | null = null;

    return (props: AlertProps) =>
        new Promise<void>((resolve) => {
            // Create a new alertDiv if it doesn't exist
            if (alertDiv) {
                document.body.removeChild(alertDiv);
            }

            alertDiv = document.createElement('div');
            document.body.appendChild(alertDiv);

            const root = ReactDOM.createRoot(alertDiv);

            // Render the alert into the new div
            root.render(
                <ThemeProvider>
                    <AlertSnackbar {...props} />
                </ThemeProvider>
            );

            // Ensure that the div is still attached to the body before attempting to remove it
            const timeout = setTimeout(() => {
                if (alertDiv && document.body.contains(alertDiv)) {
                    root.unmount();
                    document.body.removeChild(alertDiv);
                    alertDiv = null;  // Reset alertDiv after removal
                    resolve();
                }
            }, props.duration + 500);

            // Clear the timeout if the alert is manually closed before the timeout
            return () => clearTimeout(timeout);
        });
};
