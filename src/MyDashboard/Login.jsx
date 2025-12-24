import React from 'react'
import { Container, CssBaseline, Grid, Box, Stack, Typography, TextField, Button, Checkbox, Link } from '@mui/material';
import { FaFacebookF } from "react-icons/fa";

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

const Login = () => {
    return (
         <>
            <section className='login'>
                <CssBaseline />
                <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3, bgcolor: '#F5F7FF' }}>
                    <Container maxWidth="sm" sx={{ my: 2}}>
                        <Grid container spacing={4} sx={{ bgcolor: 'white' }}>
                            <Grid item size={{ xs: 12 }}>
                                <Box sx={{ width: '100%', p:{ xs: 2, sm: 4, md: 6, lg: 8 } }}>
                                    <Stack spacing={2}>
                                        <Box>
                                            <Box sx={{ width: '40%', mb: 2 }}>
                                                <img src="https://technext.github.io/skydash/images/logo.svg" alt="logo" style={{ width: '100%', height: '100' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant='h6' sx={{ fontSize: '1.125rem', lineHeight: 1.3 }}>
                                                    Hello! let's get started
                                                </Typography>
                                                <Typography variant='subtitle1' sx={{ fontSize: '.9375rem', fontWeight: 300, color: '#726f6fff' }}>
                                                    Sign in to continue.
                                                </Typography>
                                            </Box>

                                            {/* //username */}
                                            <Box
                                                component="form"
                                                sx={{ '& > :not(style)': { mt: 2,mb:1, width: '100%' } }}
                                                noValidate
                                                autoComplete="off"
                                            >
                                                <TextField id="outlined-basic" label="Username" variant="outlined" />
                                            </Box>
                                            <Box
                                                component="form"
                                                sx={{ '& > :not(style)': { my: 1, width: '100%' } }}
                                                noValidate
                                                autoComplete="off"
                                            >
                                                <TextField id="outlined-basic" label="Password" variant="outlined" />
                                            </Box>

                                            <Button variant="contained"
                                                sx={{
                                                    width: '100%',
                                                    my: 1,
                                                    py: 1.8,
                                                    borderRadius: 4,
                                                    bgcolor: '#3b3a88',
                                                }}
                                            >
                                                <Link  href="/" underline="none" sx={{ color: 'white', fontSize: '0.975rem' }}>SIGN IN</Link>
                                            </Button>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    flexDirection: 'row',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        flexDirection: 'row',
                                                        alignItems: 'center'
                                                    }}
                                                >
                                                    <Checkbox {...label} />
                                                    <Typography variant='subtitle1'
                                                        sx={{
                                                            fontSize: '.9375rem',
                                                            my: 1,
                                                            fontWeight: 300, color: '#726f6fff', display: 'flex', flexDirection: 'row', flexWrap: 'wrap'
                                                        }}>
                                                        Keep me signed in
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                                                    <Link href="#" underline="hover" sx={{ fontSize: '.9375rem', fontWeight: 300, color: 'black' }}>
                                                        Forgot password?
                                                    </Link>
                                                </Box>

                                            </Box>
                                            <Button variant="contained" startIcon={<FaFacebookF />}
                                                sx={{
                                                    width: '100%',
                                                    my: 1,
                                                    py: 1.8,
                                                    borderRadius: 4,
                                                    bgcolor: 'rgba(76, 124, 248, 0.8)',
                                                    '&:hover': { bgcolor: 'rgba(36, 138, 253, 0.9)' }
                                                }}
                                            >
                                                <Link href="/" underline="none" sx={{ color: 'white', fontSize: '0.975rem', textTransform: 'capitalize' }}>Connect using facebook</Link>
                                            </Button>
                                            <Box
                                                sx={{
                                                    mt: 2,
                                                    display: 'flex',
                                                    flexDirection: 'row',
                                                    justifyContent: 'center',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                                    <Typography variant='subtitle1' sx={{ fontSize: '.9375rem', fontWeight: 300, color: '#726f6fff' }}>
                                                        Don't have an account?
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                                                    <Link href="./register" underline="hover" sx={{ fontSize: '.9375rem', fontWeight: 300 }}>
                                                        Create
                                                    </Link>
                                                </Box>
                                            </Box>
                                        </Box>
                                    </Stack>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Container>
            </section>
        </>
    )
}

export default Login
