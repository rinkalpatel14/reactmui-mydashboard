import React from 'react'
import {Container,CssBaseline,Grid,Typography,Stack,Box } from '@mui/material'
import Header from './Header' 

function Buttons2() {
    return (
        <>

            <Header>
                <section className='buttons2'>
                    <CssBaseline />
                    <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Dropdown menu
                                    </Typography>
                                    <Stack direction="row" useFlexGap spacing={2} sx={{ my: 2, flexWrap: "wrap" }}>
                                     <Box>
                                     </Box>
                                    </Stack>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </section>
            </Header>
        </>
    )
}

export default Buttons2
