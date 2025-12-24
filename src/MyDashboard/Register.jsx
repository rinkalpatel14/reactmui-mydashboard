import React from 'react'
import { Container, CssBaseline, Grid, Box, Stack, Typography, TextField, Button, Checkbox, Link, InputLabel, MenuItem, FormControl, Select } from '@mui/material';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

const Register = () => {

    //contry
    const [country, setCountry] = React.useState('');

    const handleChange = (event) => {
        setCountry(event.target.value);
    };

    return (
        <>
            <section className='login'>
                <CssBaseline />
                <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 1, bgcolor: '#F5F7FF' }}>
                    <Container maxWidth="sm" sx={{ my: 2 }}>
                        <Grid container spacing={4} sx={{ bgcolor: 'white' }}>
                            <Grid item size={{ xs: 12 }}>
                                <Box sx={{ width: '100%', p: { xs: 2, sm: 4, md: 6, lg: 8 } }}>
                                    <Stack spacing={2}>
                                        <Box>
                                            <Box sx={{ width: '40%', mb: 2 }}>
                                                <img src="https://technext.github.io/skydash/images/logo.svg" alt="logo" style={{ width: '100%', height: '100' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant='h6' sx={{ fontSize: '1.125rem', lineHeight: 1.3 }}>
                                                    New here?
                                                </Typography>
                                                <Typography variant='subtitle1' sx={{ fontSize: '.9375rem', fontWeight: 300, color: '#726f6fff' }}>
                                                    Signing up is easy. It only takes a few steps
                                                </Typography>
                                            </Box>

                                            {/* //username */}
                                            <Box
                                                component="form"
                                                sx={{ '& > :not(style)': { mt: 2, mb: 1, width: '100%' } }}
                                                noValidate
                                                autoComplete="off"
                                            >
                                                <TextField id="outlined-basic" label="Username" variant="outlined" />
                                            </Box>
                                            <Box
                                                component="form"
                                                sx={{ '& > :not(style)': { mt: 2, mb: 1, width: '100%' } }}
                                                noValidate
                                                autoComplete="off"
                                            >
                                                <TextField id="outlined-basic" label="Email" type="email" variant="outlined" />
                                            </Box>
                                            <Box sx={{ minWidth: 120, my: 2 }}>
                                                <FormControl fullWidth>
                                                    <InputLabel id="demo-simple-select-label">Country</InputLabel>
                                                    <Select
                                                        labelId="demo-simple-select-label"
                                                        id="demo-simple-select"
                                                        value={country}
                                                        label="Country"
                                                        onChange={handleChange}
                                                    >
                                                        <MenuItem value={10}>United States of America</MenuItem>
                                                        <MenuItem value={20}>United Kingdom</MenuItem>
                                                        <MenuItem value={30}>India</MenuItem>
                                                        <MenuItem value={40}>Germany</MenuItem>
                                                        <MenuItem value={50}>Argentina</MenuItem>
                                                    </Select>
                                                </FormControl>
                                            </Box>
                                            <Box
                                                component="form"
                                                sx={{ '& > :not(style)': { my: 1, width: '100%' } }}
                                                noValidate
                                                autoComplete="off"
                                            >
                                                <TextField id="outlined-basic" label="Password" variant="outlined" />
                                            </Box>
                                            <Box>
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
                                                        I agree to all Terms & Conditions
                                                    </Typography>
                                                </Box>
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
                                                <Link href="./" underline="none" sx={{ color: 'white', fontSize: '0.975rem' }}>SIGN IN</Link>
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
                                                        Already have an account?
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                                                    <Link href="./login" underline="hover" sx={{ fontSize: '.9375rem', fontWeight: 300, ml: 0.5 }}>
                                                        Login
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

export default Register
