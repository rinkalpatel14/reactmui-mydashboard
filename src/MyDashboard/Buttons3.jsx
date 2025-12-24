import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography } from '@mui/material';
import Header from './Header';
import { LuPackage } from "react-icons/lu";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import CheckIcon from '@mui/icons-material/Check';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import { LuDot } from "react-icons/lu";
import { TbWorld } from "react-icons/tb";



//list with icon

const listWithIcons = [
    { text: 'Lorem ipsum dolor sit amet' },
    { text: 'Consectetur adipiscing elit' },
    { text: 'Integer molestie lorem at massa' },
    { text: 'Facilisis in pretium nisl aliquet' },
    { text: 'Nulla volutpat aliquam velit>' },
]
//text color

const textColors1 = [
    { text: '.text-primary', color: '#4B49AC' },
    { text: '.text-success', color: '#57B657' },
    { text: '.text-danger', color: '#FF4747' },
    { text: '.text-warning', color: '#FFC100' },
    { text: '.text-info', color: '#248AFD' },
]

const textColors2 = [
    { text: '.text-light', color: '#f8f9fa', bgcolor: '#282f3a' },
    { text: '.text-secondary', color: '#a3a4a5' },
    { text: '.text-dark', color: '#282f3a' },
    { text: '.text-muted', color: '#737F8B' },
    { text: '.text-white', color: '#ffffff', bgcolor: '#282f3a' },
]

const Buttons3 = () => {
    return (
        <>
            <Header>
                <section className='buttons3'>
                    <CssBaseline />
                    <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Headings
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add tags <span className='btn-heading'> {"<h1>"} to  {"<h6>"}</span> or class <span className='btn-heading'> {".h1"} to  {".h6"}</span>
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 550 }}>
                                        <Typography variant="h1" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '3.125rem', my: 1 }} >
                                            h1. Heading
                                        </Typography>
                                        <Typography variant="h2" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '2.187rem', my: 1 }}>
                                            h2. Heading
                                        </Typography>
                                        <Typography variant="h3" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1.525rem', my: 1 }}>
                                            h3. Heading
                                        </Typography>
                                        <Typography variant="h4" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1.125rem', my: 1 }}>
                                            h4. Heading
                                        </Typography>
                                        <Typography variant="h5" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1rem', my: 1 }}>
                                            h5. Heading
                                        </Typography>
                                        <Typography variant="h6" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '.9375rem', my: 1 }}>
                                            h6. Heading
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Headings with secondary text
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add faded secondary text to headings
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 550 }}>
                                        <Typography variant="h1" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '3.125rem', my: 1 }} >
                                            h1. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                        <Typography variant="h2" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '2.187rem', my: 1 }}>
                                            h2. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                        <Typography variant="h3" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1.525rem', my: 1 }}>
                                            h3. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                        <Typography variant="h4" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1.125rem', my: 1 }}>
                                            h4. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                        <Typography variant="h5" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1rem', my: 1 }}>
                                            h5. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                        <Typography variant="h6" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '.9375rem', my: 1 }}>
                                            h6. Heading <span className='Ty-heading'>Seconary text</span>
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Display headings
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> {".display1"} </span> to <span className='btn-heading'> {".display-4"} </span>
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 550 }}>
                                        <Typography variant="h1" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '3.75rem', my: 1 }} >
                                            Display 1
                                        </Typography>
                                        <Typography variant="h2" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '3.125rem', my: 1 }}>
                                            Display 2
                                        </Typography>
                                        <Typography variant="h3" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '2.5rem', my: 1 }}>
                                            Display 3
                                        </Typography>
                                        <Typography variant="h4" gutterBottom sx={{ borderTop: '1px solid #ced4da', fontSize: '1.875rem', mt: 1 }}>
                                            Display 4
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }}>
                                <Box>
                                    <Grid container spacing={4}>
                                        <Grid item size={{ xs: 12 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <Box sx={{ p: 3 }}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                                    Paragraph
                                                </Typography>
                                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                                    Write text in <span className='btn-heading'> {"<p>"} </span> tag
                                                </Typography>
                                                <Typography variant="body2" gutterBottom>
                                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley not only five centuries,
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12 }} sx={{ bgcolor: 'white', borderRadius: "20px", my: 1 }}>
                                            <Box sx={{ p: 3 }}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                                    Icon size
                                                </Typography>
                                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                                    Add class  <span className='btn-heading'> {".icon-lg, .icon-md, .icon-sm"} </span>
                                                </Typography>
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { sm: 8, md: 6, lg: 6 } }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', }}>
                                                        <LuPackage size={70} color='#FFC100' /> icon-lg
                                                    </Box>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', }}>
                                                        <LuPackage size={50} color='#57B657' /> icon-md
                                                    </Box>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', }}>
                                                        <LuPackage size={30} color='#FF4747' /> icon-sm
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4, bgcolor: 'white', borderRadius: "20px" }}>

                            <Grid item size={{ xs: 12 }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Text colors
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Use class <span className='btn-heading'> {".text-primary"} </span>, <span className='btn-heading'> {".text-secondary"} </span>  etc. for text in theme colors
                                    </Typography>
                                    <Box>
                                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <Grid item size={{ xs: 12, md: 6 }}>
                                                <Box sx={{ pt: 2 }}>
                                                    {textColors1.map((item) => (
                                                        <Box>
                                                            <Typography variant="subtitle1" component=""
                                                                sx={{
                                                                    fontSize: '0.875rem', mb: 1,
                                                                    color: item.color,
                                                                }}>
                                                                {item.text}
                                                            </Typography>
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 12, md: 6 }}>
                                                <Box sx={{ pt: 2 }}>
                                                    {textColors2.map((item) => (
                                                        <Box>
                                                            <Typography variant="subtitle1" component=""
                                                                sx={{
                                                                    fontSize: '0.875rem', mb: 1,
                                                                    color: item.color,
                                                                    bgcolor: item.bgcolor,
                                                                }}>
                                                                {item.text}
                                                            </Typography>
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Top Aligned Media
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Box sx={{ display: 'flex', alignSelf: 'flex-start' }}>
                                            <TbWorld size={40} color='#248afd' />
                                        </Box>
                                        <Typography variant="body2" gutterBottom>
                                            Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque.Nulla vel metus scelerisque.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Center Aligned Media
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Box sx={{ display: 'flex', alignSelf: 'center' }}>
                                            <TbWorld size={40} color='#248afd' />
                                        </Box>
                                        <Typography variant="body2" gutterBottom>
                                            Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque.Nulla vel metus scelerisque.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Bottom Aligned Media
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Box sx={{ display: 'flex', alignSelf: 'flex-end' }}>
                                            <TbWorld size={40} color='#248afd' />
                                        </Box>
                                        <Typography variant="body2" gutterBottom>
                                            Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque.Nulla vel metus scelerisque.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                            Highlighted Text
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Wrap the text in <span className='btn-heading'> {"<mark>"} </span> to highlight text
                                        </Typography>
                                        <Typography variant="body2" gutterBottom>
                                            It is a long <span style={{ backgroundColor: 'yellow' }}>established fact</span>  that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                            List Unordered
                                        </Typography>
                                        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                            <nav aria-label="main mailbox folders">
                                                {listWithIcons.map((item, index) => (
                                                    <List>
                                                        <ListItem disablePadding sx={{ display: 'flex', alignItems: 'center' }}>
                                                            <span style={{ fontSize: '20px', paddingRight: '1px' }}><LuDot /></span>
                                                            <ListItemText primary={item.text} />
                                                        </ListItem>
                                                    </List>
                                                ))}
                                            </nav>
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                            Bold text
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Use class  <span className='btn-heading'> {".font-weight-bold"} </span>
                                        </Typography>
                                        <Typography variant="body2" gutterBottom>
                                            It is a long <span style={{ fontWeight: 'bold' }}>established fact</span>  that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                            List Ordered
                                        </Typography>
                                        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                            <nav aria-label="main mailbox folders">
                                                {listWithIcons.map((item, index) => (
                                                    <List>
                                                        <ListItem disablePadding>
                                                            <span style={{ fontSize: '15px', paddingRight: '3px' }}>{index + 1}.</span>
                                                            <ListItemText primary={item.text} />
                                                        </ListItem>
                                                    </List>
                                                ))}
                                            </nav>
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600, color: '#4b49ac' }}>
                                            Underline
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Wrap in  <span className='btn-heading'> {"<u>"} </span> tag for underline
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ textDecoration: 'underline' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                    <Box sx={{ mt: 4 }}>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600, color: '#ff4747' }}>
                                            Lowercase
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Use class   <span className='btn-heading'> {".text-uppercase"} </span>
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ textTransform: 'lowercase' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                    <Box sx={{ mt: 4 }}>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600, color: '#ffc100' }}>
                                            Uppercase
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Use class  <span className='btn-heading'> {".text-uppercase"} </span>
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ textTransform: 'uppercase' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Box>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                            Mute
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Use class  <span className='btn-heading'> {".text-muted"} </span>
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ color: '#76838f' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                    <Box sx={{ mt: 4 }}>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600, color: '#E91E63' }}>
                                            Strike
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Wrap content in  <span className='btn-heading'> {"<del>"} </span> tag
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ textDecoration: 'line-through' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                    <Box sx={{ mt: 4 }}>
                                        <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600, color: '#248AFD' }}>
                                            Capitalized
                                        </Typography>
                                        <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                            Use class <span className='btn-heading'> {".text-capitalize"} </span>
                                        </Typography>
                                        <Typography variant="body2" gutterBottom sx={{ textTransform: 'capitalize' }}>
                                            lorem ipsum dolor sit amet, consectetur mod tempor incididunt ut labore et dolore magna aliqua.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ my: 4 }}>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        List with icon
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> {".list-ticked"} </span> to <span className='btn-heading'> {"<ul>"} </span>
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                        <nav aria-label="main mailbox folders">
                                            {listWithIcons.map((item) => (
                                                <List>
                                                    <ListItem disablePadding>
                                                        <CheckIcon sx={{ fontSize: 15, mr: 0.5, color: '#ff4747' }} />
                                                        <ListItemText primary={item.text} />
                                                    </ListItem>
                                                </List>
                                            ))}
                                        </nav>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        List with icon
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> {".list-arrow"} </span> to <span className='btn-heading'> {"<ul>"} </span>
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                        <nav aria-label="main mailbox folders">
                                            {listWithIcons.map((item) => (
                                                <List>
                                                    <ListItem disablePadding>
                                                        <ChevronRightIcon sx={{ fontSize: 18, mr: 0.5, color: '#57B657' }} />
                                                        <ListItemText primary={item.text} />
                                                    </ListItem>
                                                </List>
                                            ))}
                                        </nav>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6, lg: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        List with icon
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', mb: 2, lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> {".list-star"} </span> to <span className='btn-heading'> {"<ul>"} </span>
                                    </Typography>
                                    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                        <nav aria-label="main mailbox folders">
                                            {listWithIcons.map((item) => (
                                                <List>
                                                    <ListItem disablePadding>
                                                        <StarOutlineIcon sx={{ fontSize: 14, mr: 0.5, color: '#FFC100' }} />
                                                        <ListItemText primary={item.text} />
                                                    </ListItem>
                                                </List>
                                            ))}
                                        </nav>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </section>
            </Header >
        </>
    )
}

export default Buttons3
