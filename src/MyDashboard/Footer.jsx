import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography, Divider } from '@mui/material';

const Footer = () => {
    return (
        <>
            <section className='footer'>
                <CssBaseline />
                <Container maxWidth="xl">
                    <Grid container spacing={4} sx={{ borderRadius: "20px" }}>
                        <Grid item size={{ xs: 12 }}>
                            <Box sx={{ p: 3 }}>
                                <Divider sx={{ mt: 2 }} />
                                <Grid container spacing={4}>
                                    <Grid item size={{ xs: 12, md: 6 }} >
                                        <Box sx={{ pt: 3, px: 2 }}>
                                            <Typography variant="subtitle1" component="" className='footer_heading'>
                                                Copyright © 2021. Premium <span sx={{ color: '#4B49AC' }}> Bootstrap admin template </span>from BootstrapDash. All rights reserved.
                                            </Typography>
                                        </Box>
                                    </Grid>
                                    <Grid item size={{ xs: 12, md: 6 }} >
                                        <Box sx={{ pt: 3, px: 2, textAlign: "right" }}>
                                            <Typography variant="subtitle1" component="" className='footer_heading'>
                                                Hand-crafted & made with
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </section>
        </>
    )
}

export default Footer
