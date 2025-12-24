import React from 'react'
import { Container, CssBaseline, Grid, Box, Typography, Button, Stack, Divider } from '@mui/material';
import IconButton from '@mui/material/IconButton';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import LanguageIcon from '@mui/icons-material/Language';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import QueueMusicOutlinedIcon from '@mui/icons-material/QueueMusicOutlined';
import LeaderboardOutlinedIcon from '@mui/icons-material/LeaderboardOutlined';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import Person4OutlinedIcon from '@mui/icons-material/Person4Outlined';
import ButtonGroup from '@mui/material/ButtonGroup';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VerticalAlignCenterOutlinedIcon from '@mui/icons-material/VerticalAlignCenterOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import LocalPrintshopOutlinedIcon from '@mui/icons-material/LocalPrintshopOutlined';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { TfiYoutube } from "react-icons/tfi";
import { FaDribbble } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { TiSocialGooglePlus } from "react-icons/ti";
import Header from "./Header"

const Buttons1 = () => {
    //buttons
    const btns = [
        { label: "Primary", color: "#4B49AC", text: "#fff" },
        { label: "Secondary", color: "#a3a4a5", text: "#000" },
        { label: "Success", color: "#57B657", text: "#fff" },
        { label: "Danger", color: "#FF4747", text: "#fff" },
        { label: "Warning", color: "#FFC100", text: "#000" },
        { label: "Info", color: "#248AFD", text: "#fff" },
        { label: "Light", color: "#f8f9fa", text: "#000", border: "#f8f9fa" },
        { label: "Dark", color: "#282f3a", text: "#fff" },
    ];

    // text buttons
    const textBtns = [
        { label: "Primary", bgcolor: "rgba(75, 73, 172,0.2)", color: "#4B49AC" },
        { label: "Secondary", bgcolor: "rgba(163, 164, 165, 0.2)", color: "#a3a4a5" },
        { label: "Success", bgcolor: "rgba(87, 182, 87, 0.2)", color: "#57B657" },
        { label: "Danger", bgcolor: "rgba(255, 71, 71, 0.2)", color: "#FF4747" },
        { label: "Warning", bgcolor: "rgba(255, 193, 0, 0.2)", color: "#FFC100" },
        { label: "Info", bgcolor: "rgba(36, 138, 253, 0.2)", color: "#248AFD" },
        { label: "Light", bgcolor: "rgba(248, 249, 250, 0.2)", color: "#87898c", },
        { label: "Dark", bgcolor: "rgba(40, 47, 58, 0.2)", color: "#282f3a" },
    ];

    //icons buttons1
    const iconsBtn1 = [
        { icon: <HomeOutlinedIcon />, bg: "#4B49AC" },
        { icon: <LanguageIcon />, bg: "#282f3a" },
        { icon: <EmailOutlinedIcon />, bg: "#FF4747" },
        { icon: <StarBorderOutlinedIcon />, bg: "#248AFD" },
        { icon: <LocationOnOutlinedIcon />, bg: "#57B657" }
    ];

    //icons buttons2
    const iconsBtn2 = [
        { icon: <HomeOutlinedIcon />, bg: "rgba(75, 73, 172,0.2)", hoverBg: "#4B49AC" },
        { icon: <LanguageIcon />, bg: "rgba(163, 164, 165, 0.2)", hoverBg: "#282f3a" },
        { icon: <EmailOutlinedIcon />, bg: "rgba(255, 71, 71, 0.2)", hoverBg: "#FF4747" },
        { icon: <StarBorderOutlinedIcon />, bg: "rgba(36, 138, 253, 0.2)", hoverBg: "#248AFD" },
        { icon: <LocationOnOutlinedIcon />, bg: "rgba(87, 182, 87, 0.2)", hoverBg: "#57B657" }
    ];

    //icons buttons3
    const iconsBtn3 = [
        { icon: < FavoriteBorderOutlinedIcon />, color: "#FF4747" },
        { icon: <QueueMusicOutlinedIcon />, color: "#282f3a" },
        { icon: < LeaderboardOutlinedIcon />, color: '#4B49AC' },
        { icon: <StarBorderOutlinedIcon />, color: '#248AFD' },
        { icon: < QueryStatsOutlinedIcon />, color: '#57B657' }
    ];

    // Button with text and icon
    const iconsBtn4 = [
        { label: "Submit", icon: <InsertDriveFileOutlinedIcon />, color: "rgba(75, 73, 172, 1)", text: "#fff" },
        { label: "Edit", icon: <InsertDriveFileOutlinedIcon />, color: "#282f3a", text: "#fff" },
        { label: "Warning", icon: <WarningAmberOutlinedIcon />, color: "#57B657", text: "#fff" },
    ];

    // Button with text and icon
    const iconsBtn5 = [
        { label: "Upload", icon: <FileUploadOutlinedIcon />, color: "#FF4747", text: "#fff" },
        { label: "Print", icon: <LocalPrintshopOutlinedIcon />, color: "#248AFD", text: "#fff" },
        { label: "Reset", icon: <RestartAltOutlinedIcon />, color: "#FFC100", text: "#fff" }

    ];

    //Social Icon Buttons
    const iconsBtn6 = [
        { icon: <FaFacebookF />, color: '#248AFD', hoverBg: '#4c7cf8' },
        { icon: <TfiYoutube />, color: '#FF4747', hoverBg: '#c21d17' },
        { icon: <FaTwitter />, color: '#4B49AC', hoverBg: '#37377e' },
        { icon: <FaDribbble />, color: '#ea4c89', hoverBg: '#e51e6b' },
        { icon: <FaLinkedinIn />, color: '#7978E9', hoverBg: '#4d4ce2' },
        { icon: <TiSocialGooglePlus />, color: '#dc4a38', hoverBg: '#bf3322' },
    ];

    //Social button with text
    const iconsBtn7 = [
        { icon: <FaFacebookF />, label: 'Facebook', color: '#248AFD', hoverBg: '#4c7cf8' },
        { icon: <TfiYoutube />, label: 'Youtube', color: '#FF4747', hoverBg: '#c21d17' },
        { icon: <FaTwitter />, label: 'Twitter', color: '#4B49AC', hoverBg: '#37377e' },
    ];

    const iconsBtn8 = [
        { icon: <FaDribbble />, label: 'Dribbble', color: '#ea4c89', hoverBg: '#e51e6b' },
        { icon: <FaLinkedinIn />, label: 'Likedin', color: '#7978E9', hoverBg: '#4d4ce2' },
        { icon: <TiSocialGooglePlus />, label: 'Google', color: '#dc4a38', hoverBg: '#bf3322' },
    ];
    return (
        <Header>
            <section className='buttons'>
                <CssBaseline />
                <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                    <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Single Color Buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'> .btn-{"{color}"} </span> for buttons in theme colors
                                </Typography>
                                <Stack direction="row" useFlexGap spacing={2} sx={{ my: 2, flexWrap: "wrap" }}>
                                    {btns.map((b) => (
                                        <Button
                                            key={b.label}
                                            variant="contained"
                                            sx={{
                                                bgcolor: b.color,
                                                color: b.text,
                                                borderRadius: 3,
                                                px: 3,
                                                py: 1,
                                                textTransform: "capitalize",
                                            }}>
                                            {b.label}
                                        </Button>
                                    ))}
                                    <Button sx={{ borderRadius: 3, px: 3, py: 1, textTransform: "capitalize", "&:hover": { textDecoration: "underline" }, }}>
                                        Link
                                    </Button>
                                </Stack>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 4 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Rounded buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'>.btn-rounded </span>
                                </Typography>
                                <Stack direction="row" useFlexGap spacing={2} sx={{ my: 2, flexWrap: "wrap" }}>
                                    {btns.map((b) => (
                                        <Button
                                            key={b.label}
                                            variant="contained"
                                            sx={{
                                                bgcolor: b.color,
                                                color: b.text,
                                                borderRadius: 50,
                                                px: 3,
                                                py: 1,
                                                textTransform: "capitalize",
                                            }}>
                                            {b.label}
                                        </Button>
                                    ))}
                                    <Button sx={{ borderRadius: 3, px: 3, py: 1, textTransform: "capitalize", "&:hover": { textDecoration: "underline" }, }}>
                                        Link
                                    </Button>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px", marginY: 4 }}>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Outlined buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'> .btn-outline-{"{color}"} </span> for outline buttons
                                </Typography>
                                <Stack direction="row" useFlexGap spacing={2} sx={{ my: 2, flexWrap: "wrap" }}>
                                    {btns.map((b) => (
                                        <Button
                                            key={b.label}
                                            variant="outlined"
                                            sx={{
                                                borderColor: b.border || b.color,
                                                color: b.color,
                                                borderRadius: 3,
                                                px: 3,
                                                py: 1,
                                                textTransform: "capitalize",
                                                "&:hover": {
                                                    bgcolor: b.border || b.color,
                                                    color: "#fff",
                                                },
                                            }}
                                        >
                                            {b.label}
                                        </Button>
                                    ))}
                                    <Button
                                        sx={{ borderRadius: 3, px: 3, py: 1, textTransform: "capitalize", "&:hover": { textDecoration: "underline" } }}>
                                        Link
                                    </Button>
                                </Stack>
                                {/* 11111111 */}
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 4 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Inverse buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'>.btn-inverse--{"{color}"} </span> for inverse buttons
                                </Typography>
                                <Stack direction="row" useFlexGap spacing={2} sx={{ my: 2, flexWrap: "wrap" }}>
                                    {textBtns.map((b) => (
                                        <Button
                                            key={b.label}
                                            variant="text"
                                            sx={{
                                                bgcolor: b.bgcolor,
                                                borderColor: b.border || b.color,
                                                color: b.color,
                                                borderRadius: 3,
                                                px: 3,
                                                py: 1,
                                                textTransform: "capitalize",
                                                "&:hover": {
                                                    bgcolor: b.border || b.color,
                                                    color: "#fff",
                                                },
                                            }}
                                        >
                                            {b.label}
                                        </Button>
                                    ))}
                                    <Button
                                        sx={{ borderRadius: 3, px: 3, py: 1, textTransform: "capitalize", "&:hover": { textDecoration: "underline" } }}>
                                        Link
                                    </Button>
                                </Stack>
                                {/* 22222222222222 */}
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={4} sx={{ borderRadius: "20px", marginY: 4 }}>
                        <Grid item size={{ xs: 12, md: 8 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Grid container>
                                    <Grid item size={{ xs: 12, md: 7 }}>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                                Icon Buttons
                                            </Typography>
                                            <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                                Add class <span className='btn-heading'> .btn-{"{icon}"} </span> for buttons with only icons
                                            </Typography>
                                            <Stack direction="row" spacing={5} sx={{ marginTop: 4, flexWrap: 'wrap' }}>
                                                {iconsBtn1.map((item, i) => (
                                                    <IconButton
                                                        key={i}
                                                        sx={{
                                                            bgcolor: item.bg, color: "white",
                                                            transition: "0.3s",
                                                            "&:hover": {
                                                                bgcolor: item.bg,
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}

                                                    >
                                                        {item.icon}
                                                    </IconButton>
                                                ))}
                                            </Stack>
                                            {/* 333333333333*/}
                                            <Stack direction="row" spacing={5} sx={{ marginTop: 2, marginBottom: 5, flexWrap: 'wrap' }}>
                                                {iconsBtn2.map((item, i) => (
                                                    <IconButton
                                                        key={i}
                                                        sx={{
                                                            color: item.hoverBg,
                                                            bgcolor: item.bg,
                                                            borderRadius: 3,
                                                            transition: "0.3s",
                                                            "&:hover": {
                                                                bgcolor: item.hoverBg,
                                                                color: "white",
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}
                                                    >
                                                        {item.icon}
                                                    </IconButton>
                                                ))}
                                            </Stack>
                                            {/* 4444444444444*/}
                                            <Stack direction="row" spacing={5} sx={{ flexWrap: 'wrap' }}>
                                                {iconsBtn3.map((item, i) => (
                                                    <IconButton
                                                        key={i}
                                                        sx={{
                                                            color: item.color,
                                                            border: 1,
                                                            borderColor: "#a3a4a5",
                                                            transition: "0.2s",
                                                            "&:hover": {
                                                                bgcolor: "#a3a4a5",
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}
                                                    >
                                                        {item.icon}
                                                    </IconButton>
                                                ))}
                                            </Stack>
                                            {/* 555555555555*/}
                                            <Stack direction="row" spacing={5} sx={{ marginTop: 2, marginBottom: 4, flexWrap: 'wrap' }}>
                                                {iconsBtn3.map((item, i) => (
                                                    <IconButton
                                                        key={i}
                                                        sx={{
                                                            border: 1,
                                                            borderColor: "#a3a4a5",
                                                            transition: "0.2s",
                                                            "&:hover": {
                                                                bgcolor: "#a3a4a5",
                                                                color: "black",
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}
                                                    >
                                                        {item.icon}
                                                    </IconButton>
                                                ))}
                                            </Stack>
                                            {/* 6666666666666*/}
                                        </Box>
                                    </Grid>
                                    <Grid item size={{ xs: 12, md: 4 }}>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                                Button Size
                                            </Typography>
                                            <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                                Use class <span className='btn-heading'> .btn-{"{size}"} </span>
                                            </Typography>
                                            <Stack direction="row" useFlexGap spacing={3} sx={{ marginTop: 4, flexWrap: 'wrap' }}>
                                                <Button variant="outlined" size="large" sx={{ borderColor: '#a3a4a5', color: '#a3a4a5', paddingX: 7, paddingY: 2, textTransform: 'lowercase', borderRadius: 5, "&:hover": { bgcolor: '#a3a4a5', color: '#525456ff' } }} >
                                                    btn-lg
                                                </Button>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Button variant="outlined" size="medium" sx={{ borderColor: '#a3a4a5', color: '#a3a4a5', paddingX: 3, paddingY: 1, textTransform: 'lowercase', borderRadius: 5, "&:hover": { bgcolor: '#a3a4a5', color: '#525456ff' } }} >
                                                        btn-md
                                                    </Button>
                                                </Box>
                                            </Stack>
                                            <Stack direction="row" useFlexGap spacing={3} sx={{ marginY: 2, flexWrap: 'wrap' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Button variant="outlined" size="small" sx={{ borderColor: '#a3a4a5', color: '#a3a4a5', paddingX: 2, textTransform: 'lowercase', borderRadius: 5, "&:hover": { bgcolor: '#a3a4a5', color: '#525456ff' } }} >
                                                        btn-md
                                                    </Button>
                                                </Box>
                                            </Stack>
                                            <Stack direction="row" useFlexGap spacing={3} sx={{ marginTop: 4, flexWrap: 'wrap' }}>
                                                <Button variant="contained" size="large" sx={{ bgcolor: '#FF4747', paddingX: 7, paddingY: 2, textTransform: 'lowercase', borderRadius: 5 }} >
                                                    btn-lg
                                                </Button>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Button variant="contained" size="medium" sx={{ bgcolor: '#57B657', paddingX: 3, paddingY: 1, textTransform: 'lowercase', borderRadius: 5 }} >
                                                        btn-md
                                                    </Button>
                                                </Box>
                                            </Stack>
                                            <Stack direction="row" useFlexGap spacing={3} sx={{ marginY: 2, flexWrap: 'wrap' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Button variant="contained" size="small" sx={{ bgcolor: '#4B49AC', paddingX: 2, textTransform: 'lowercase', borderRadius: 5 }} >
                                                        btn-md
                                                    </Button>
                                                </Box>
                                            </Stack>
                                        </Box>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 4 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Block buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'>btn-{"{block}"} </span>
                                </Typography>
                                <Stack direction="column" useFlexGap spacing={2} sx={{ marginY: 4, flexWrap: 'wrap' }}>
                                    <Button variant="contained" endIcon={<MenuOutlinedIcon />} sx={{ textTransform: 'capitalize', paddingY: 2.5, fontSize: 14, borderRadius: 5 }}>
                                        Block Buttons
                                    </Button>
                                    <Button variant="contained" sx={{ bgcolor: 'black', textTransform: 'capitalize', paddingY: 2.5, fontSize: 14, borderRadius: 5 }}>
                                        Block Buttons
                                    </Button>
                                    <Button variant="contained" startIcon={<Person4OutlinedIcon />} sx={{ bgcolor: '#4B49AC', textTransform: 'capitalize', paddingY: 2.5, fontSize: 14, borderRadius: 5 }}>
                                        Block Buttons
                                    </Button>
                                    <Button variant="outlined" sx={{ borderColor: '#a3a4a5', color: '#a3a4a5', textTransform: 'capitalize', paddingY: 2.5, fontSize: 14, borderRadius: 5, "&:hover": { bgcolor: '#a3a4a5', color: 'black' } }}>
                                        Block Buttons
                                    </Button>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={4} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Button groups
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Wrap a series of buttons with <span className='btn-heading'>.btn</span> in <span className='btn-heading'>.btn-group</span>
                                </Typography>
                                <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                                    <ButtonGroup variant="outlined" aria-label="button group">
                                        {[1, 2, 3].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0,
                                                    borderColor: '#a3a4a5',
                                                    color: '#a3a4a5',
                                                    '&:hover': {
                                                        bgcolor: '#a3a4a5',
                                                        color: 'black'
                                                    }
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                    <ButtonGroup variant="outlined" aria-label="button group">
                                        {[<FavoriteBorderOutlinedIcon />, <CalendarMonthOutlinedIcon />, <AccessTimeOutlinedIcon />].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0,
                                                    borderColor: '#a3a4a5',
                                                    color: '#a3a4a5',
                                                    '&:hover': {
                                                        bgcolor: '#a3a4a5',
                                                        color: 'black'
                                                    }
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" spacing={2} sx={{ my: 2 }}>
                                    <ButtonGroup variant="contained" aria-label="button group" sx={{ borderRadius: 4 }}>
                                        {[1, 2, 3].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    bgcolor: '#4B49AC',
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                    <ButtonGroup variant="contained" aria-label="button group" sx={{ borderRadius: 4 }}>
                                        {[<FavoriteBorderOutlinedIcon />, <CalendarMonthOutlinedIcon />, <AccessTimeOutlinedIcon />].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    bgcolor: '#4B49AC',
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="vertical" aria-label="button group">
                                        {[<FileUploadOutlinedIcon />, <VerticalAlignCenterOutlinedIcon />, <FileDownloadOutlinedIcon />].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0,
                                                    borderColor: '#a3a4a5',
                                                    color: '#a3a4a5',
                                                    '&:hover': {
                                                        bgcolor: '#a3a4a5',
                                                        color: 'black'
                                                    }
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                    <ButtonGroup orientation="vertical" aria-label="button group">
                                        {["Default", "Droupdown", "Defalult"].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    textTransform: "capitalize",
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0,
                                                    borderColor: '#a3a4a5',
                                                    color: '#a3a4a5',
                                                    '&:hover': {
                                                        bgcolor: '#a3a4a5',
                                                        color: 'black'
                                                    }
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                    <ButtonGroup orientation="vertical" aria-label="button group">
                                        {["Top", "Midddle", "Bottom"].map((num, index) => (
                                            <Button
                                                key={num}
                                                sx={{
                                                    px: 3,
                                                    py: 1,
                                                    textTransform: "capitalize",
                                                    borderRadius: index === 0 || index === 2 ? 4 : 0,
                                                    borderColor: '#a3a4a5',
                                                    color: '#a3a4a5',
                                                    '&:hover': {
                                                        bgcolor: '#a3a4a5',
                                                        color: 'black'
                                                    }
                                                }}
                                            >
                                                {num}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Button with text and icon
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Wrap icon and text inside <span className='btn-heading'>btn-icon-text </span> and use <span className='btn-heading'>.btn-icon-prepend </span>  or <span className='btn-heading'>.btn-icon-append </span>for icon tags
                                </Typography>
                                <Stack direction="row" sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn4.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="contained"
                                                sx={{
                                                    bgcolor: b.color,
                                                    color: b.text,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}> {b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn5.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="contained"
                                                sx={{
                                                    bgcolor: b.color,
                                                    color: b.text,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}> {b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn4.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="outlined"
                                                sx={{
                                                    borderColor: b.color,
                                                    color: b.color,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                    '&:hover': {
                                                        bgcolor: b.color,
                                                        color: b.text,
                                                    }
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}> {b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn5.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="outlined"
                                                sx={{
                                                    borderColor: b.color,
                                                    color: b.color,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                    '&:hover': {
                                                        bgcolor: b.color,
                                                        color: b.text,
                                                    }
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}> {b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                    <Grid container spacing={4} sx={{ mt: 4 }}>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Social Icon Buttons
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'>.btn-social-icon</span>
                                </Typography>
                                <Stack direction="row" spacing={4} sx={{ marginTop: 4, flexWrap: 'wrap' }}>
                                    {iconsBtn6.map((item, i) => (
                                        <IconButton
                                            key={i}
                                            sx={{
                                                borderColor: item.color,
                                                border: 1,
                                                borderRadius: 2,
                                                p: 1.1,
                                                color: item.color,
                                                transition: "0.3s",
                                                "&:hover": {
                                                    bgcolor: item.color,
                                                    color: 'white',
                                                    transform: "scale(1.1)",
                                                },
                                            }}

                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Stack>
                                <Stack direction="row" spacing={4} sx={{ marginTop: 2, flexWrap: 'wrap' }}>
                                    {iconsBtn6.map((item, i) => (
                                        <IconButton
                                            key={i}
                                            sx={{
                                                borderRadius: 2,
                                                color: 'white',
                                                p: 1.2,
                                                bgcolor: item.color,
                                                transition: "0.3s",
                                                "&:hover": {
                                                    bgcolor: item.hoverBg,
                                                    color: 'white',
                                                    transform: "scale(1.1)",
                                                },
                                            }}
                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Stack>
                                <Stack direction="row" spacing={4} sx={{ marginTop: 2, flexWrap: 'wrap' }}>
                                    {iconsBtn6.map((item, i) => (
                                        <IconButton
                                            key={i}
                                            sx={{
                                                borderRadius: 50,
                                                color: 'white',
                                                p: 1.2,
                                                bgcolor: item.color,
                                                transition: "0.3s",
                                                "&:hover": {
                                                    bgcolor: item.hoverBg,
                                                    color: 'white',
                                                    transform: "scale(1.1)",
                                                },
                                            }}
                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Stack>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Social button with text
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: '#76838f' }}>
                                    Add class <span className='btn-heading'>.btn-social-icon-text</span>
                                </Typography>
                                <Stack direction="row" sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn7.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="contained"
                                                sx={{
                                                    bgcolor: b.color,
                                                    color: b.text,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}>{b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                                <Stack direction="row" sx={{ mt: 4 }}>
                                    <ButtonGroup orientation="contained" aria-label="button group">
                                        {iconsBtn8.map((b, index) => (
                                            <Button
                                                key={b.label}
                                                variant="contained"
                                                sx={{
                                                    bgcolor: b.color,
                                                    color: b.text,
                                                    borderRadius: 3,
                                                    px: 3,
                                                    py: 1,
                                                    mx: 1,
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {(index === 0 || index === 2) && <span style={{ marginRight: 5, display: 'flex', alignItems: 'center' }}>{b.icon}</span>}
                                                {b.label}
                                                {index === 1 && <span style={{ marginLeft: 6, display: 'flex', alignItems: 'center' }}> {b.icon} </span>}
                                            </Button>
                                        ))}
                                    </ButtonGroup>
                                </Stack>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </section >
        </Header>
    )
}

export default Buttons1
