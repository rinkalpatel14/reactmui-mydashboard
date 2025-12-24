import React from 'react'
import { Container, CssBaseline, Grid, Box, Stack, Typography, Link } from '@mui/material';

const Error404 = ()  => {
  return (
     <>
            <section className='login'>
                <CssBaseline />
                <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3, bgcolor: '#4B49AC' }}>
                    <Container maxWidth="xl" sx={{ my: 2 }}>
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12 }}>
                                <Box sx={{ width: '100%', color: 'white',p:{xs:2,md:8} }} >
                                    <Stack spacing={2} sx={{ display: 'flex', flexDirection: 'row',gap:4, justifyContent: 'center', color: 'white', alignItems: 'center', alignContent: 'center', flexWrap: 'wrap' }}>
                                        <Box>
                                            <Typography variant='h1' sx={{ fontSize: '12rem'}}>
                                                404
                                            </Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant='h6' sx={{ fontSize: '2.187rem' }}>
                                                SORRY!
                                            </Typography>
                                            <Typography variant='h6' sx={{ fontSize: '1.525rem' }}>
                                                The page you’re looking for was<br /> not found.
                                            </Typography>
                                        </Box>
                                    </Stack>
                                    <Link href="/" underline="hover" sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', mt: 8, color: 'white' }}>
                                        Back to home
                                    </Link>
                                    <Typography variant='h6' sx={{display: 'flex', flexDirection: 'row', justifyContent: 'center', mt: 8, fontSize: '0.875rem' }}>
                                      Copyright © 2021  All rights reserved.
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Container>
            </section>
        </>
  )
}

export default Error404
