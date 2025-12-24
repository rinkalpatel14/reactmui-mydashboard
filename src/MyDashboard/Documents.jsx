import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography, Button, Link } from '@mui/material';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import Footer from './Footer';

const Documents = () => {
    return (
        <>
            <CssBaseline />
            <Container maxWidth="xl" sx={{ minHeight: '100vh', bgcolor: '#f5f7ff' }}>
                <Grid container spacing={4} sx={{ pt: 4 }}>
                    <Grid item size={{ xs: 12 }}>
                        <Box sx={{ p: 3 }}>
                            <Link href="./">
                                <Button variant="contained" startIcon={<HomeOutlinedIcon />} sx={{ bgcolor: '#4B49AC', px: 4, py: 2, borderRadius: 4, textTransform: 'capitalize' }}>
                                    Back to home
                                </Button>
                            </Link>
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: 'center', mt: 20, mb: 20 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 3, lineHeight: 1, color: 'rgba(75, 73, 172, 0.8)', fontSize: '1.525rem' }}>
                                The detailed documentation of Skydash Admin Template is provided at<br />
                                <Link href="http://bootstrapdash.com/demo/skydash/docs/documentation.html" underline='hover' sx={{ wordBreak: 'break-word', color: '#e76161ff' }}>
                                    http://bootstrapdash.com/demo/skydash/docs/documentation.html
                                </Link>
                            </Typography>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontSize: '1.125rem', color: 'rgba(75, 73, 172, 0.8)' }}>
                                In case you want to refer the documentation file, it is available at <Link underline='hover' sx={{ color: '#e76161ff' }}> /docs/documentation.html</Link> in the downloaded folder
                            </Typography>
                        </Box>

                    </Grid>
                </Grid>
                <Footer></Footer>
            </Container>
        </>
    )
}

export default Documents
