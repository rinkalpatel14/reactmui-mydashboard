import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography, Menu, Button, MenuItem, Stack, Divider } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import { LineChart } from '@mui/x-charts/LineChart';
import { BarChart } from '@mui/x-charts/BarChart';
import { styled } from '@mui/material/styles';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { PieChart } from '@mui/x-charts/PieChart';
import { useDrawingArea } from '@mui/x-charts/hooks';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import face1 from './images/face1.jpg'
import face2 from './images/face2.jpg'
import face3 from './images/face3.jpg'
import face4 from './images/face4.jpg'
import face5 from './images/face5.jpg'
import Header from './Header';

//donut(pie)chart 
const data = [
    { value: 10, label: 'Offline sales', sub: 495343 },
    { value: 10, label: 'Online sales', sub: 985343 },
    { value: 10, label: 'Return sales', sub: 345343 },
];

const size = {
    width: 300,
    height: 220,
};

const StyledText = styled('text')(({ theme }) => ({
    fill: theme.palette.text.primary,
    textAnchor: 'middle',
    dominantBaseline: 'central',
    fontSize: 40,
    fontWeight: 600
}));

function PieCenterLabel({ children }) {
    const { width, height, left, top } = useDrawingArea();
    return (
        <StyledText x={left + width / 2} y={top + height / 2}>
            {children}
        </StyledText>
    );
}

//BorderLinearProgress 
const BorderLinearProgress = styled(LinearProgress)(
    ({ theme, barcolor }) => ({
        height: 10,
        borderRadius: 20,

        [`&.${linearProgressClasses.colorPrimary}`]: {
            backgroundColor: "#E9ECEF", // track color
        },

        [`& .${linearProgressClasses.bar}`]: {
            borderRadius: 20,
            backgroundColor: barcolor, //  dynamic bar color
        },
    })
);

//product table

function createData3(product, price, date, status, color, text) {
    return { product, price, date, status, color, text };
}
const rows3 = [
    createData3('Search Engine Marketin', '$362', ' 21 Sep 2018', 'Completed', '#57b657', 'white'),
    createData3('Search Engine Optimization', '$116', ' 13 Jun 2018', 'Completed', '#57b657', 'white'),
    createData3('Display Advertising', '$551', ' 28 Sep 2018', 'Pending', '#ffc100'),
    createData3('Pay Per Click Advertising', '$523', ' 30 Jun 2018', 'Pending', '#ffc100'),
    createData3('E-Mail Marketing', '$$781', ' 01 Nov 2018', 'Cancelled', '#ff4747', 'white'),
    createData3('Referral Marketing	', '$283', '20 Mar 2018', 'Pending', '#ffc100'),
    createData3('Social media marketing', '$897', ' 26 Oct 2018', 'Completed', '#57b657', 'white'),

];

//Projects table

function createData4(places, orders, users) {
    return { places, orders, users };
}

const rows4 = [
    createData4('Kentucky', '65 (2.15%)', 65),
    createData4('Ohio', '54(3.25%)', 51),
    createData4('Nevada', '22(2.22%)', 32),
    createData4('North Carolina', '46(3.27%)', 15),
    createData4('Montana', '17(1.25%)', 25),
    createData4('Nevada', '52(3.11%)', 71),
    createData4('Louisiana', '25(1.32%)', 14),
];

//card 
const bull = (
    <Box
        component="span"
        sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
        •
    </Box>
);

//notification

const notification = [
    { icon: face1, name: 'Isabella Becker', msg: 'Sales dashboard have been created', time: '9:30 am' },
    { icon: face2, name: 'Adam Warren', msg: 'You have done a great job #TW111', time: '10:30 am' },
    { icon: face3, name: 'Leonard Thornton', msg: 'Sales dashboard have been created', time: '11:30 am' },
    { icon: face4, name: 'George Morrison', msg: 'Sales dashboard have been created', time: '8:50 am' },
    { icon: face5, name: 'Ryan Cortez', msg: 'Herbs are fun and easy to grow.', time: '9:00 am' },
]

const DashBoard = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    //barchart
    const [seriesNb, setSeriesNb] = React.useState(2);
    const [itemNb, setItemNb] = React.useState(5);
    const [skipAnimation, setSkipAnimation] = React.useState(false);

    const handleItemNbChange = (event, newValue) => {
        if (typeof newValue !== 'number') {
            return;
        }
        setItemNb(newValue);
    };

    return (
        <>
            <Header>
                <section className='dashboard'>
                    <CssBaseline />
                    <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                        <Grid container spacing={2}>
                            <Grid item size={{ xs: 12, md: 8 }}>
                                <Box sx={{ p: 1 }}>
                                    <Typography variant="h5" color="#1F1F1F" sx={{ fontWeight: 600 }}>
                                       Good Morning, Rinkal 👋
                                    </Typography>
                                    <Typography variant="subtitle1">
                                       Here’s your business snapshot for today
                                        <span style={{ color: "#45439eff", paddingLeft: 5 }}>
                                            3 unread alerts!
                                        </span>
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 4 }}>
                                <Box sx={{ p: 1, textAlign: 'right' }}>
                                    <Button
                                        id="basic-button"
                                        aria-controls={open ? 'basic-menu' : undefined}
                                        aria-haspopup="true"
                                        aria-expanded={open ? 'true' : undefined}
                                        onClick={handleClick}
                                        sx={{
                                            bgcolor: 'white',
                                            borderRadius: 50,
                                            color: 'black',
                                            fontSize: 13,
                                            textTransform: "none"
                                        }}
                                    >
                                        Today (11 Jan 2025)
                                        <KeyboardArrowDownIcon sx={{ ml: 1 }} />
                                    </Button>
                                    <Menu
                                        id="basic-menu"
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        PaperProps={{
                                            sx: { borderRadius: 3 }
                                        }}
                                        slotProps={{
                                            list: {
                                                'aria-labelledby': 'basic-button',
                                            },
                                        }}
                                    >
                                        <MenuItem onClick={handleClose} sx={{ fontSize: 14 }}>January - March</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{ fontSize: 14 }}>March - June</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{ fontSize: 14 }}>June - August</MenuItem>
                                        <MenuItem onClick={handleClose} sx={{ fontSize: 14 }}>August - November</MenuItem>
                                    </Menu>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={2} sx={{ marginY: 3 }}>
                            <Grid item size={{ xs: 12, sm: 6, md: 6 }}>
                                <Box sx={{ p: 1, position: 'relative' }}>
                                    <img src="https://technext.github.io/skydash/images/dashboard/people.svg" alt=""

                                        style={{
                                            width: "100%",
                                            height: "auto",
                                            borderRadius: "20px"
                                        }} />
                                    <Box sx={{ p: 2, position: 'absolute', top: 0, right: 0 }}>
                                        <Box sx={{ display: "flex", alignItems: 'center', mt: 1 }}>
                                            <WbSunnyIcon sx={{ fontSize: 40, mr: 1 }} />
                                            <Typography variant="h5" sx={{ fontWeight: 500, p: 1 }}>
                                                31°C
                                            </Typography>
                                            <Box>
                                                <Typography variant="h6" sx={{ lineHeight: 1.3 }}>
                                                    Bangalore
                                                </Typography>
                                                <Typography variant="subtitle2">India</Typography>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, sm: 6, md: 6 }}>
                                <Box sx={{ p: 1 }}>
                                    <Grid container spacing={2}>
                                        <Grid item size={{ xs: 12, md: 6 }}>
                                            <Box sx={{
                                                bgcolor: "#7DA0FA",
                                                p: 3,
                                                borderRadius: "20px",
                                                textAlign: "center"
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    flexDirection: 'column',
                                                    color: "white",
                                                }}>
                                                    <Typography variant="subtitle1" component="" sx={{ marginBottom: 2, fontSize: '0.875rem' }}>
                                                        Today's Booking
                                                    </Typography>
                                                    <Typography variant="h4" component="" sx={{ fontSize: '30px' }}>
                                                        4006
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem' }}>
                                                        10.00% (30 days)
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 6 }}>
                                            <Box sx={{
                                                bgcolor: "#4747A1",
                                                p: 3,
                                                borderRadius: "20px",
                                                textAlign: "center"
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    flexDirection: 'column',
                                                    color: "white",
                                                }}>
                                                    <Typography variant="subtitle1" component="" sx={{ marginBottom: 2, fontSize: '0.875rem' }}>
                                                        Total Bookings
                                                    </Typography>
                                                    <Typography variant="h4" component="" sx={{ fontSize: '30px' }}>
                                                        61344
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem' }}>
                                                        22.00% (30 days)
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 6 }}>
                                            <Box sx={{
                                                bgcolor: "#7978E9",
                                                p: 3,
                                                borderRadius: "20px",
                                                textAlign: "center"
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    flexDirection: 'column',
                                                    color: "white",
                                                }}>
                                                    <Typography variant="subtitle1" component="" sx={{ marginBottom: 2, fontSize: '0.875rem' }}>
                                                        Number of Meetings
                                                    </Typography>
                                                    <Typography variant="h4" component="" sx={{ fontSize: '30px' }}>
                                                        34040
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem' }}>
                                                        2.00% (30 days)
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 6 }}>
                                            <Box sx={{
                                                bgcolor: "#F3797E",
                                                p: 3,
                                                borderRadius: "20px",
                                                textAlign: "center"
                                            }}>
                                                <Box sx={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    flexDirection: 'column',
                                                    color: "white",
                                                }}>
                                                    <Typography variant="subtitle1" component="" sx={{ marginBottom: 2, fontSize: '0.875rem' }}>
                                                        Number of Clients
                                                    </Typography>
                                                    <Typography variant="h4" component="" sx={{ fontSize: '30px' }}>
                                                        47033
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem' }}>
                                                        0.22% (30 days)
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={3} sx={{ marginY: 3 }}>
                            <Grid item size={{ xs: 12, sm: 6, md: 6 }}>
                                <Box sx={{ p: 3, bgcolor: 'white', borderRadius: '20px' }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Order Details
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '15px', lineHeight: 1.4, }}>
                                        The total number of sessions within the date range. It is the period time a user is actively engaged with your website, page or app, etc
                                    </Typography>
                                    <Box>
                                        <Grid container spacing={2} sx={{ marginY: 2 }}>
                                            <Grid item size={{ xs: 12, md: 3 }}>
                                                <Box>
                                                    <Typography variant="h6" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.3, color: '#737F8B' }}>
                                                        Order value
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '30px', color: '#4B49AC', fontWeight: 600 }}>
                                                        12.3k
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 12, md: 3 }}>
                                                <Box>
                                                    <Typography variant="h6" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.3, color: '#737F8B' }}>
                                                        Order
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '30px', color: '#4B49AC', fontWeight: 600 }}>
                                                        14k
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 12, md: 3 }}>
                                                <Box>
                                                    <Typography variant="h6" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.3, color: '#737F8B' }}>
                                                        Users
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '30px', color: '#4B49AC', fontWeight: 600 }}>
                                                        71.56%
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                            <Grid item size={{ xs: 12, md: 3 }}>
                                                <Box>
                                                    <Typography variant="h6" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.3, color: '#737F8B' }}>
                                                        Downloads
                                                    </Typography>
                                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '30px', color: '#4B49AC', fontWeight: 600 }}>
                                                        34040
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box>
                                        <LineChart
                                            xAxis={[{ data: [1, 2, 3, 5, 8, 10, 12, 15, 16] }]}
                                            series={[
                                                {
                                                    data: [2, 5.5, 2, 8.5, 1.5, 5],
                                                    valueFormatter: (value) => (value == null ? 'NaN' : value.toString()),
                                                },
                                                {
                                                    data: [null, null, null, null, 5.5, 2, 8.5, 1.5, 5],
                                                },
                                                {
                                                    data: [7, 8, 5, 4, null, null, 2, 5.5, 1],
                                                    valueFormatter: (value) => (value == null ? '?' : value.toString()),
                                                },
                                            ]}
                                            height={230}
                                            margin={{ bottom: 5 }}
                                        />
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, sm: 6, md: 6 }}>
                                <Box sx={{ p: 3, bgcolor: 'white', borderRadius: '20px' }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                        Sales Report
                                    </Typography>
                                    <Typography variant="subtitle1" component="" sx={{ fontSize: '15px', lineHeight: 1.4, }}>
                                        The total number of sessions within the date range. It is the period time a user is actively engaged with your website, page or app, etc
                                    </Typography>
                                    <Box>
                                        <Box sx={{ width: '100%' }}>
                                            <BarChart
                                                height={300}
                                                series={series
                                                    .slice(0, seriesNb)
                                                    .map((s) => ({ ...s, data: s.data.slice(0, itemNb) }))}
                                                skipAnimation={skipAnimation}
                                                margin={{ left: 0 }}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid item size={{ xs: 12 }}>
                                <Box sx={{ p: 1, bgcolor: 'white', borderRadius: '20px' }}>
                                    <Grid container spacing={2}>
                                        <Grid item size={{ xs: 12, md: 8 }}>
                                            <Box sx={{ p: 3 }}>
                                                <Grid container spacing={2}>
                                                    <Grid item size={{ xs: 12, md: 6 }}>
                                                        <Box>
                                                            <Typography variant="h6" component="" sx={{ fontSize: '18px', fontWeight: 600 }}>
                                                                Detailed Reports
                                                            </Typography>
                                                            <Typography variant="h" component="" sx={{ fontSize: '50px', color: '#4b49ac' }}>
                                                                $34040
                                                            </Typography>
                                                            <Typography variant="h6" component="" sx={{ fontSize: '24.4px', mt: -2, mb: 2, color: '#4b49ac' }}>
                                                                North America
                                                            </Typography>
                                                            <Typography variant="subtitle1" component="" sx={{ fontSize: '15px', lineHeight: 1.4, paddingRight: 5 }}>
                                                                The total number of sessions within the date range. It is the period time a user is actively engaged with your website, page or app, etc
                                                            </Typography>
                                                        </Box>
                                                    </Grid>
                                                    <Grid item size={{ xs: 12, md: 6 }}>
                                                        <Box className="progressbar">
                                                            {[
                                                                { name: "Illinois", value: 713, progress: 70, color: '#4B49Ac' },
                                                                { name: "Washington", value: 583, progress: 30, color: '#FFC100' },
                                                                { name: "Mississippi", value: 924, progress: 90, color: '#FF4747' },
                                                                { name: "California", value: 664, progress: 60, color: '#248AFD' },
                                                                { name: "Maryland", value: 560, progress: 50, color: '#4B49Ac' },
                                                                { name: "Alaska", value: 793, progress: 80, color: '#FF4747' },
                                                            ].map((item, index) => (
                                                                <Stack
                                                                    direction="row"
                                                                    spacing={2}
                                                                    alignItems="center"
                                                                    key={index}
                                                                    sx={{ mt: 3 }}
                                                                >
                                                                    {/* LEFT LABEL — fixed width */}
                                                                    <Typography
                                                                        sx={{
                                                                            width: "90px",
                                                                            fontSize: "0.875rem",
                                                                            color: "#737F8B",
                                                                            whiteSpace: "nowrap",
                                                                        }}
                                                                    >
                                                                        {item.name}
                                                                    </Typography>

                                                                    {/* PROGRESS BAR WITH DYNAMIC COLOR */}
                                                                    <BorderLinearProgress
                                                                        variant="determinate"
                                                                        value={item.progress}
                                                                        barcolor={item.color}   //dynamic color
                                                                        sx={{ flexGrow: 1 }}
                                                                    />

                                                                    {/* RIGHT NUMBER — fixed width */}
                                                                    <Typography
                                                                        sx={{
                                                                            width: "50px",
                                                                            fontSize: "16px",
                                                                            fontWeight: 600,
                                                                            color: "#212529",
                                                                            textAlign: "right"
                                                                        }}
                                                                    >
                                                                        {item.value}
                                                                    </Typography>
                                                                </Stack>
                                                            ))}
                                                        </Box>
                                                    </Grid>
                                                </Grid>
                                            </Box>
                                        </Grid>
                                        <Grid item sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center" }}>
                                            <Divider orientation="vertical" flexItem />
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 3.8 }} sx={{ display: 'flex', justifyContent: 'left', alignItems: 'center' }}>
                                            <Box sx={{ p: 3 }}>

                                                {/* Left: Pie Chart */}
                                                <PieChart
                                                    series={[
                                                        {
                                                            data,
                                                            innerRadius: 80,
                                                        },
                                                    ]}
                                                    width={240}
                                                    height={220}
                                                >
                                                    <PieCenterLabel>76</PieCenterLabel>
                                                </PieChart>

                                                {/* Right: Custom Legend */}
                                                <Box sx={{ ml: 4, mt: 2 }}>
                                                    {data.map((item, index) => (
                                                        <Box key={index} sx={{ display: "flex", alignItems: "center", mb: 1 }}>

                                                            {/* Color Dot */}
                                                            <Box
                                                                sx={{
                                                                    width: 12,
                                                                    height: 12,
                                                                    borderRadius: "50%",
                                                                    bgcolor: ["#4B49AC", "#FFC100", "#FF4747"][index], // your slice colors
                                                                    mr: 1,
                                                                }}
                                                            />

                                                            {/* Label + Sub */}
                                                            <Stack
                                                                direction="row"
                                                                spacing={15}
                                                                key={index}
                                                            >
                                                                <Typography sx={{ fontSize: 15, marginRight: 10, color: "#333", fontWeight: 500 }}>
                                                                    {item.label}
                                                                </Typography>
                                                                <Typography sx={{ fontSize: 15, color: "#333", fontWeight: 500 }}>
                                                                    {item.sub}
                                                                </Typography>
                                                            </Stack>
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>
                        </Grid>
                        <Grid container spacing={2} sx={{ mt: 3 }}>
                            <Grid item size={{ xs: 12 }} sx={{ bgcolor: "white", borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', fontWeight: 600 }}>
                                        Top Products
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="mediam" aria-label="simple table">
                                                <TableHead sx={{ "th": { color: '#484e53ff' } }} >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Price</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows3.map((row) => (
                                                        <TableRow
                                                            key={row.product}
                                                            sx={{
                                                                "td": { color: "#484e53ff" },
                                                                '&:nth-of-type(odd)': {
                                                                    backgroundColor: ' #F5F7FF',

                                                                },
                                                            }}
                                                        >
                                                            <TableCell>{row.product}</TableCell>
                                                            <TableCell>{row.price}</TableCell>
                                                            <TableCell>{row.date}</TableCell>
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
                        <Grid container spacing={2} sx={{ my: 3 }}>
                            <Grid item size={{ xs: 12, md: 4 }} sx={{ bgcolor: "white", borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', fontWeight: 600 }}>
                                        Advanced Table
                                    </Typography>
                                    <Box sx={{ my: 3 }}>
                                        <TableContainer>
                                            <Table size="mediam" aria-label="simple table">
                                                <TableHead sx={{ "th": { color: '#484e53ff' } }} >
                                                    <TableRow>
                                                        <TableCell sx={{ fontWeight: 600 }}>Places</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Orders</TableCell>
                                                        <TableCell sx={{ fontWeight: 600 }}>Users</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {rows4.map((row) => (
                                                        <TableRow
                                                            key={row.places}
                                                            sx={{
                                                                "td": { color: "#484e53ff" },
                                                                '&:nth-of-type(odd)': {
                                                                    backgroundColor: ' #fdf5ffff',

                                                                },
                                                            }}
                                                        >
                                                            <TableCell>{row.places}</TableCell>
                                                            <TableCell>{row.orders}</TableCell>
                                                            <TableCell>{row.users}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item size={{ xs: 12, md: 4 }}>
                                <Grid container spacing={4}>
                                    <Grid item size={{ xs: 12 }} sx={{ bgcolor: "white", borderRadius: "20px" }}>
                                        <Box sx={{ p: 3 }}>
                                            <Typography variant="h6" component="" sx={{ fontSize: '18px', fontWeight: 600 }}>
                                                Charts
                                            </Typography>
                                            <Stack spacing={2}>
                                                <Box sx={{ display: 'flex', flexDirection: "column" }}>
                                                    <Typography sx={{ fontSize: '14px', pt: 1 }}>
                                                        Data 1
                                                    </Typography>
                                                    <Typography>
                                                        <BorderLinearProgress variant="determinate" value={100} sx={{ my: 2 }} />
                                                    </Typography>
                                                    <Typography sx={{ fontSize: '14px' }}>
                                                        Data 2
                                                    </Typography>
                                                    <Typography>
                                                        <BorderLinearProgress variant="determinate" value={60} sx={{ my: 2 }} />
                                                    </Typography>
                                                    <Typography sx={{ fontSize: '14px' }}>
                                                        Data 3
                                                    </Typography>
                                                    <Typography>
                                                        <BorderLinearProgress variant="determinate" value={40} sx={{ my: 2 }} />
                                                    </Typography>
                                                    <Typography sx={{ fontSize: '14px' }}>
                                                        Data 4
                                                    </Typography>
                                                    <Typography>
                                                        <BorderLinearProgress variant="determinate" value={80} sx={{ my: 2 }} />
                                                    </Typography>

                                                </Box>
                                            </Stack>
                                        </Box>
                                    </Grid>
                                    <Grid item size={{ xs: 12 }} sx={{ bgcolor: '#4b49ac', color: 'white', py: 2, borderRadius: '20px' }}>
                                        <Box sx={{ p: 3 }}>
                                            <Typography gutterBottom sx={{ fontSize: '1.3rem', fontWeight: 600 }}>
                                                Number of Meetings
                                            </Typography>
                                            <Typography variant="h5" component="div" sx={{ fontSize: '2rem', fontWeight: 600 }}>
                                                34040
                                            </Typography>
                                            <Typography variant="body2" sx={{ fontSize: '1rem', py: 2, paddingRight: 5 }} >
                                                The total number of sessions within the date range.It is calculated as the sum .
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                            </Grid>
                            <Grid item size={{ xs: 12, md: 4 }} sx={{ bgcolor: "white", borderRadius: "20px" }}>
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h6" component="" sx={{ fontSize: '18px', fontWeight: 600 }}>
                                        Notifications
                                    </Typography>
                                    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                                        {notification.map((item, index) => (
                                            <React.Fragment key={index}>
                                                <ListItem alignItems="flex-start">
                                                    <ListItemAvatar>
                                                        <Avatar alt={item.name} src={item.icon}></Avatar>
                                                    </ListItemAvatar>
                                                    <ListItemText
                                                        primary={
                                                            <Typography
                                                                variant='subtitle1'
                                                                sx={{ color: '#248AFD', fontSize: '0.875rem' }}
                                                            >
                                                                {item.name}
                                                            </Typography>
                                                        }
                                                        secondary={
                                                            <React.Fragment>
                                                                <Typography
                                                                    component="span"
                                                                    variant='body2'
                                                                    sx={{ fontSize: '0.875rem', display: 'block' }}
                                                                >
                                                                    {item.msg}
                                                                </Typography>
                                                                <Typography sx={{ fontSize: '80%' }}>
                                                                    {item.time}
                                                                </Typography>
                                                            </React.Fragment>
                                                        }
                                                    >

                                                    </ListItemText>
                                                </ListItem>
                                                <Divider variant="inset" component="li" />
                                            </React.Fragment>

                                        ))}
                                    </List>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </section>
            </Header>
        </>

    )
}


const highlightScope = {
    highlight: 'series',
    fade: 'global',
};

const series = [
    {
        label: 'series 1',
        data: [
            2423, 2210, 764, 1879, 1478, 1373, 1891, 2171, 620, 1269, 724, 1707, 1188,
            1879, 626, 1635, 2177, 516, 1793, 1598,
        ],
    },
    {
        label: 'series 2',
        data: [
            2362, 2254, 1962, 1336, 586, 1069, 2194, 1629, 2173, 2031, 1757, 862, 2446,
            910, 2430, 2300, 805, 1835, 1684, 2197,
        ],
    },
    {
        label: 'series 3',
        data: [
            1145, 1214, 975, 2266, 1768, 2341, 747, 1282, 1780, 1766, 2115, 1720, 1057,
            2000, 1716, 2253, 619, 1626, 1209, 1786,
        ],
    },
    {
        label: 'series 4',
        data: [
            2361, 979, 2430, 1768, 1913, 2342, 1868, 1319, 1038, 2139, 1691, 935, 2262,
            1580, 692, 1559, 1344, 1442, 1593, 1889,
        ],
    },
    {
        label: 'series 5',
        data: [
            968, 1371, 1381, 1060, 1327, 934, 1779, 1361, 878, 1055, 1737, 2380, 875, 2408,
            1066, 1802, 1442, 1567, 1552, 1742,
        ],
    },
    {
        label: 'series 6',
        data: [
            2316, 1845, 2057, 1479, 1859, 1015, 1569, 1448, 1354, 1007, 799, 1748, 1454,
            1968, 1129, 1196, 2158, 540, 1482, 880,
        ],
    },
    {
        label: 'series 7',
        data: [
            2140, 2082, 708, 2032, 554, 1365, 2121, 1639, 2430, 2440, 814, 1328, 883, 1811,
            2322, 1743, 700, 2131, 1473, 957,
        ],
    },
    {
        label: 'series 8',
        data: [
            1074, 744, 2487, 823, 2252, 2317, 2139, 1818, 2256, 1769, 1123, 1461, 672,
            1335, 960, 1871, 2305, 1231, 2005, 908,
        ],
    },
    {
        label: 'series 9',
        data: [
            1792, 886, 2472, 1546, 2164, 2323, 2435, 1268, 2368, 2158, 2200, 1316, 552,
            1874, 1771, 1038, 1838, 2029, 1793, 1117,
        ],
    },
    {
        label: 'series 10',
        data: [
            1433, 1161, 1107, 1517, 1410, 1058, 676, 1280, 1936, 1774, 698, 1721, 1421,
            785, 1752, 800, 990, 1809, 1985, 665,
        ],
    },
].map((s) => ({ ...s, highlightScope }));


export default DashBoard
