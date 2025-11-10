import { Box, Card, Grid, Skeleton } from '@mui/material'

export default function SkeletonLoader({ variant }: any) {
    if (variant === 'rectangular') {
        return (
            <Grid container spacing={2.5} sx={{ padding: '20px 20px' }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Skeleton variant="rectangular" animation="wave" height={280} sx={{ borderRadius: '10px' }} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Skeleton variant="rectangular" animation="wave" height={280} sx={{ borderRadius: '10px' }} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Skeleton variant="rectangular" animation="wave" height={280} sx={{ borderRadius: '10px' }} />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Skeleton variant="rectangular" animation="wave" height={280} sx={{ borderRadius: '10px' }} />
                </Grid>
            </Grid>
        )
    }
    return (
        <Box paddingX={3} paddingBottom={3}>
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
            <br />
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
            <br />
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
            <br />
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
        </Box>
    )
}
