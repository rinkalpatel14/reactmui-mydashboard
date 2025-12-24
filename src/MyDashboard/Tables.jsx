import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography, Avatar, Divider } from '@mui/material';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import face1 from './images/face1.jpg'
import face2 from './images/face2.jpg'
import face3 from './images/face3.jpg'
import face4 from './images/face4.jpg'
import face5 from './images/face5.jpg'
import face6 from './images/face6.jpg'
import face7 from './images/face7.jpg'
import Header from './Header';

//basic table
function createData(profile, vatNo, created, status, color, text) {
    return { profile, vatNo, created, status, color, text };
}

const rows = [
    createData('Jacob', 53275531, '12 May 2017', 'pending', '#ff4747', 'white'),
    createData('Messsy', 53275532, '15 May 2017', 'In progress', '#ffc100', 'black'),
    createData('John', 53275533, '14 May 2017	', 'Fixed', '#248afd', 'white'),
    createData('Peter', 53275534, '16 May 2017', 'Completed', '#57b657', 'white'),
    createData('Dave', 53275535, '20 May 2017', 'In progress', '#ffc100', 'black'),
];

//hoverable table
function createData1(user, product, sale, icon, status, color, text) {
    return { user, product, sale, status, icon, color, text };
}

const rows1 = [
    createData1('Jacob', 'Photoshop', '28.76%', <ArrowDownwardIcon />, 'pending', '#ff4747', 'white'),
    createData1('Messsy', 'Flash', '21.06%', <ArrowDownwardIcon />, 'In progress', '#ffc100', 'black'),
    createData1('John', 'Premier', '	35.00%', <ArrowDownwardIcon />, 'Fixed', '#248afd', 'white'),
    createData1('Peter', 'After effects', '82.00%', <ArrowUpwardIcon />, 'Completed', '#57b657', 'white'),
    createData1('Dave', 53275535, '98.05%', <ArrowUpwardIcon />, 'In progress', '#ffc100', 'black'),
];

//Striped Table

function createData2(id, img, fname, progress, pcolor, amt, deadline) {
    return { id, img, fname, progress, pcolor, amt, deadline };
}

const rows2 = [
    createData2(1, face1, 'Herman Beck', 25, '#57b657', '$ 77.99', 'May 15, 2015'),
    createData2(2, face2, 'Messsy Adam', 80, '#ff4747', '$245.30', 'July 1, 2015'),
    createData2(3, face3, 'John Richards', 90, '#ffc100', '$138.00', 'Apr 12, 2015'),
    createData2(4, face4, 'Peter Meggik', 40, '#4B49AC', '$ 77.99', 'May 15, 2015'),
    createData2(5, face5, 'Edward', 30, '#ff4747', '$ 160.25', 'May 03, 2015'),
    createData2(6, face6, 'John Doe', 60, '#248afd', '$ 123.21', 'April 05, 2015'),
    createData2(7, face7, 'Henry Tom', 20, '#ffc100', '$ 150.00', 'June 16, 2015'),
];

//contextual classes

function createData3(id, fname, product, amt, deadline, bgcolor, bcolor) {
    return { id, fname, product, amt, deadline, bgcolor, bcolor };
}
const rows3 = [
    createData3(1, 'Herman Beck', 'Photoshop', '$ 77.99', 'May 15, 2015', '#c2defe', '#8dc2fe'),
    createData3(2, 'Messsy Adam Beck', 'Flash', '$245.30', 'July 1, 2015', '#ffeeb8', '#ffdf7a'),
    createData3(3, 'John Richaeds', 'Premeire', '$138.00', 'Apr 12, 2015', '#ffcbcb', '#ff9f9f'),
    createData3(4, 'Peter Meggik', 'After effects', '$ 77.99', 'May 15, 2015', '#d0ebd0', '#a8d9a8'),
    createData3(5, 'Edward', 'Illustrator', '$ 160.25', 'May 03, 2015', '#cdcce8', '#a1a0d4'),
];


const Tables = () => {
    return (
        <>
            <Header>
                <section className='tables'>
                    <CssBaseline />
                    <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                        <Grid container spacing={4}>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Basic Table
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table sx={{ minWidth: 600 }} aria-label="simple table">
                                                <TableHead>
                                                    <TableRow >
                                                        <TableCell sx={{ fontWeight: 600 }}>Profile</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>VatNo.</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Created</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows.map((row) => (
                                                        <TableRow
                                                            key={row.name}
                                                            sx={{
                                                                "td,th": { color: "#484e53ff" },
                                                                '&:last-child td, &:last-child th': { border: 0 },
                                                            }}
                                                        >
                                                            <TableCell component="th" scope="row">
                                                                {row.profile}
                                                            </TableCell>
                                                            <TableCell>{row.vatNo}</TableCell>
                                                            <TableCell>{row.created}</TableCell>
                                                            <TableCell>
                                                                <Chip
                                                                    label={row.status}
                                                                    sx={{
                                                                        bgcolor: row.color,
                                                                        color: row.text,
                                                                        borderRadius: 20,
                                                                        px: 1,
                                                                        height: 25,
                                                                    }}
                                                                />
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Hoverable Table
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table-hover</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table sx={{ minWidth: 600 }} aria-label="simple table">
                                                <TableHead>
                                                    <TableRow >
                                                        <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Sale</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows1.map((row, index) => (
                                                        <TableRow
                                                            key={row.user}
                                                            sx={{
                                                                "td,th": { color: "#484e53ff" },
                                                                '&:last-child td, &:last-child th': { border: 0 },
                                                                '&:hover': {
                                                                    backgroundColor: '#e6e9ed',
                                                                    cursor: 'pointer'
                                                                }
                                                            }}
                                                        >
                                                            <TableCell component="th" scope="row">
                                                                {row.user}
                                                            </TableCell>
                                                            <TableCell>{row.product}</TableCell>
                                                            <TableCell>
                                                                {(index === 0 || index === 1 || index === 2) && <span style={{ color: '#ff4747', display: 'flex', alignItems: 'center', gap: 3 }}>{row.sale} {row.icon}</span>}
                                                                {(index === 3 || index === 4) && <span style={{ color: '#57b657', display: 'flex', alignItems: 'center', gap: 3 }}>{row.sale} {row.icon}</span>}
                                                            </TableCell>
                                                            <TableCell>
                                                                <Chip
                                                                    label={row.status}
                                                                    sx={{
                                                                        bgcolor: row.color,
                                                                        color: row.text,
                                                                        borderRadius: 20,
                                                                        px: 1,
                                                                        height: 25,
                                                                    }}
                                                                />
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px", mt: 4 }}>
                            <Grid item size={{ xs: 12 }} >
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Striped Table
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table-striped</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="small" aria-label="simple table" sx={{ "& th": { height: 50 } }}>
                                                <TableHead >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>First Name</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Progress</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows2.map((row) => (
                                                        <TableRow
                                                            key={row.img}
                                                            sx={{
                                                                "& td": { color: "#484e53ff" },
                                                                '&:last-child td, &:last-child th': { border: 0 },
                                                                '&:nth-of-type(odd)': {
                                                                    backgroundColor: ' #F5F7FF',

                                                                },
                                                            }
                                                            }
                                                        >
                                                            <TableCell>
                                                                <Avatar
                                                                    alt="Travis Howard"
                                                                    src={row.img}
                                                                />
                                                            </TableCell>
                                                            <TableCell>{row.fname}</TableCell>
                                                            <TableCell sx={{ width: 200 }}>
                                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                                    <LinearProgress
                                                                        variant="determinate"
                                                                        value={row.progress}
                                                                        sx={{
                                                                            width: "100%",
                                                                            height: 8,
                                                                            mr: 1,
                                                                            borderRadius: 5,
                                                                            backgroundColor: '#e9ecef',    // track color
                                                                            "& .MuiLinearProgress-bar": {
                                                                                backgroundColor: row.pcolor //bar color
                                                                            }
                                                                        }}
                                                                    />
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell>{row.amt}</TableCell>
                                                            <TableCell>{row.deadline}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px", mt: 4 }}>
                            <Grid item size={{ xs: 12 }} >
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Bordered table
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table-bordered</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="mediam" border='1' sx={{ borderColor: '#CED4DA' }} aria-label="simple table">
                                                <TableHead >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>First Name</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Progress</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows2.map((row) => (
                                                        <TableRow
                                                            key={row.img}
                                                            sx={{ "td": { color: "#484e53ff" } }}
                                                        >
                                                            <TableCell>{row.id}</TableCell>
                                                            <TableCell>{row.fname}</TableCell>
                                                            <TableCell sx={{ width: 200 }}>
                                                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                                    <LinearProgress
                                                                        variant="determinate"
                                                                        value={row.progress}
                                                                        sx={{
                                                                            width: "100%",
                                                                            height: 8,
                                                                            mr: 1,
                                                                            borderRadius: 5,
                                                                            backgroundColor: '#e9ecef',    // track color
                                                                            "& .MuiLinearProgress-bar": {
                                                                                backgroundColor: row.pcolor //bar color
                                                                            }
                                                                        }}
                                                                    />
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell>{row.amt}</TableCell>
                                                            <TableCell>{row.deadline}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px", mt: 4 }}>
                            <Grid item size={{ xs: 12 }} >
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Inverse table
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table-dark</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="mediam" sx={{
                                                bgcolor: "#343a40", "& td, & th": {
                                                    borderBottom: "1px solid #555"
                                                }
                                            }} aria-label="simple table">
                                                <TableHead sx={{ "th": { color: 'white' } }} >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>First Name</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows2.map((row) => (
                                                        <TableRow
                                                            key={row.img}
                                                            sx={{ "td": { color: "white" } }}
                                                        >
                                                            <TableCell>{row.id}</TableCell>
                                                            <TableCell>{row.fname}</TableCell>
                                                            <TableCell>{row.amt}</TableCell>
                                                            <TableCell>{row.deadline}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px", mt: 4 }}>
                            <Grid item size={{ xs: 12 }} >
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Table with contextual classes
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                        Add class <span className='btn-heading'> .table-{"{color}"}</span>
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="mediam" border="1" sx={{ borderColor: "#CED4DA" }} aria-label="simple table">
                                                <TableHead sx={{ "th": { color: '#484e53ff' } }} >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>#</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>First Name</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Amount</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows3.map((row) => (
                                                        <TableRow
                                                            key={row.id}
                                                            sx={{
                                                                "td": { color: "#484e53ff" },
                                                                border: "1px solid",
                                                                borderColor: row.bcolor,
                                                                backgroundColor: row.bgcolor,
                                                            }}
                                                        >
                                                            <TableCell>{row.id}</TableCell>
                                                            <TableCell>{row.fname}</TableCell>
                                                            <TableCell>{row.product}</TableCell>
                                                            <TableCell>{row.amt}</TableCell>
                                                            <TableCell>{row.deadline}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </section>
            </Header>
        </>
    )
}

export default Tables
