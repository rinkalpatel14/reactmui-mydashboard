import React from 'react'
import { styled, useTheme, alpha } from '@mui/material/styles';
import { Box, CssBaseline, Divider, Link, IconButton, List, Tooltip, Menu, MenuItem, ListItem, ListItemButton, ListItemIcon, ListItemText, InputBase, Avatar, Badge, Toolbar } from "@mui/material";
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SearchIcon from '@mui/icons-material/Search';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoreIcon from '@mui/icons-material/MoreVert';
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined';
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import EmojiSymbolsOutlinedIcon from '@mui/icons-material/EmojiSymbolsOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import Footer from './Footer';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import Collapse from '@mui/material/Collapse';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import logo from './images/facelogo.avif';
import './Header.css'

const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),

    //  app bar
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    variants: [
        {
            props: ({ open }) => open,
            style: {
                marginLeft: drawerWidth,
                width: `calc(100% - ${drawerWidth}px)`,
                transition: theme.transitions.create(['width', 'margin'], {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.enteringScreen,
                }),
            },
        },
    ],
}));

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '20ch',
        },
    },
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        variants: [
            {
                props: ({ open }) => open,
                style: {
                    ...openedMixin(theme),
                    '& .MuiDrawer-paper': openedMixin(theme),
                },
            },
            {
                props: ({ open }) => !open,
                style: {
                    ...closedMixin(theme),
                    '& .MuiDrawer-paper': closedMixin(theme),
                },
            },
        ],

    }),
);

const Header = ({ children }) => {

    //profile avtar
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open1 = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };


    const menuItems = [
        { text: "Dashboard", icon: < SpaceDashboardOutlinedIcon />, path: '/dashboard', },
        {
            text: "Buttons", icon: <WidgetsOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Buttons", path: '/buttons1' },
                // { text: "Droupdowns", path: '/buttons2' },
                { text: "Typography", path: '/buttons3' },
            ]
        },
        {
            text: "Form Elements", icon: <DescriptionOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Basic Elements", path: '/forms' }
            ]
        },
        {
            text: "Charts", icon: <InsertChartOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Basic Charts", path: '/chart' }
            ]
        },
        {
            text: "Tables", icon: <TableChartOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Basic Tables", path: 'tables' }
            ]
        },
        {
            text: "Icons", icon: <EmojiSymbolsOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Mdi Icons", path: 'icons' }
            ]
        },
        {
            text: "User Pages", icon: <PersonOutlineOutlinedIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "Login", path: '/login' },
                { text: "Register", path: '/register' }
            ]
        },
        {
            text: "Error Pages", icon: <ErrorOutlineIcon />, subicon: <ChevronRightOutlinedIcon />,
            children: [
                { text: "404", path: '/error404' },
                { text: "505", path: '/error500' }
            ]
        },
        { text: "Documentation", icon: <MenuBookOutlinedIcon />, path: 'documents' },
    ];

    const theme = useTheme();
    const [open, setOpen] = React.useState(true);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    //submenu
    const [openSubMenu, setOpenSubMenu] = React.useState({});

    const handleSubMenu = (menuText) => {
        setOpenSubMenu((prev) => ({
            ...prev,
            [menuText]: !prev[menuText]
        }));
    };

    return (
        <>
            <section className='header'>
                <Box sx={{
                    display: 'flex',
                }}>
                    <CssBaseline />
                    <AppBar position="fixed" open={open}
                        sx={{
                            background: 'linear-gradient(90deg, #2d2d91, #1e1e6f)',
                            boxShadow: '0 6px 10px rgba(45,45,145,0.3)',
                        }}
                    >
                        <Toolbar>
                            <Box sx={{ width: 48 }}>
                                <IconButton
                                    color="inherit"
                                    aria-label="open drawer"
                                    onClick={handleDrawerOpen}
                                    edge="start"
                                    sx={{
                                        color: '#E5E7EB',
                                        marginRight: 2,
                                        transition: 'all 0.3s ease',
                                        ...(open && {
                                            opacity: 0,
                                            pointerEvents: 'none',
                                            width: 0,
                                        }),
                                    }}
                                >
                                    <MenuIcon />
                                </IconButton>
                            </Box>
                            <Search sx={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                            }}>
                                <SearchIconWrapper>
                                    <SearchIcon />
                                </SearchIconWrapper>
                                <StyledInputBase
                                    placeholder="Search Now..."
                                    inputProps={{ 'aria-label': 'search' }}
                                />
                            </Search>
                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                ml: "auto",
                                gap: 2,
                            }}>
                                {/* Last Sync */}
                                <Box
                                    sx={{
                                        fontSize: '13px',
                                        color: '#E0E7FF',
                                        backgroundColor: 'rgba(255,255,255,0.15)',
                                        px: 1.5,
                                        py: 0.5,
                                        borderRadius: '20px',
                                        display: { xs: 'none', md: 'block' }, // mobile hide
                                    }}
                                >
                                    ⟳ Last Sync: 2 mins ago
                                </Box>
                                <Tooltip title="Mail">
                                    <Badge badgeContent={4} color="error">
                                        <MailOutlineIcon />
                                    </Badge>
                                </Tooltip>
                                <Tooltip title="Notification">
                                    <Badge badgeContent={17} color="error">
                                        <NotificationsIcon />
                                    </Badge>
                                </Tooltip>
                                <React.Fragment>
                                    <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
                                        <Tooltip title="Account settings">
                                            <IconButton
                                                onClick={handleClick}
                                                size="small"
                                                aria-controls={open1 ? 'account-menu' : undefined}
                                                aria-haspopup="true"
                                                aria-expanded={open1 ? 'true' : undefined}
                                            >
                                                <Avatar sx={{ width: 34, height: 34, border: '2px solid #A5B4FC' }} alt="Travis Howard" src={logo}></Avatar>
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                    <Menu
                                        anchorEl={anchorEl}
                                        id="account-menu"
                                        open={open1}
                                        onClose={handleClose}
                                        onClick={handleClose}
                                        slotProps={{
                                            paper: {
                                                elevation: 0,
                                                sx: {
                                                    overflow: 'visible',
                                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                                    mt: 1.5,
                                                    '& .MuiAvatar-root': {
                                                        width: 32,
                                                        height: 32,
                                                        ml: -0.5,
                                                        mr: 1,
                                                    },
                                                    '&::before': {
                                                        content: '""',
                                                        display: 'block',
                                                        position: 'absolute',
                                                        top: 0,
                                                        right: 14,
                                                        width: 10,
                                                        height: 10,
                                                        bgcolor: 'background.paper',
                                                        transform: 'translateY(-50%) rotate(45deg)',
                                                        zIndex: 0,
                                                    },
                                                },
                                            },
                                        }}
                                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                    >
                                        <MenuItem onClick={handleClose}>
                                            <Avatar alt="Travis Howard" src="https://frlive.prium.me/assets/3-D4PjxlY5.jpg" /> Profile
                                        </MenuItem>
                                        <MenuItem onClick={handleClose}>
                                            <Avatar alt="" src="https://technext.github.io/skydash/images/faces/face1.jpg" /> My account
                                        </MenuItem>
                                        <Divider />
                                        <MenuItem onClick={handleClose}>
                                            <ListItemIcon>
                                                <PersonAdd fontSize="small" />
                                            </ListItemIcon>
                                            Add another account
                                        </MenuItem>
                                        <MenuItem onClick={handleClose}>
                                            <ListItemIcon>
                                                <Settings fontSize="small" />
                                            </ListItemIcon>
                                            Settings
                                        </MenuItem>
                                        <MenuItem onClick={handleClose}>
                                            <ListItemIcon>
                                                <Logout fontSize="small" />
                                            </ListItemIcon>
                                            Logout
                                        </MenuItem>
                                    </Menu>
                                </React.Fragment>
                                <MoreIcon />
                            </Box>
                        </Toolbar>
                    </AppBar>
                    <Drawer variant="permanent" open={open}>
                        <DrawerHeader>
                            <IconButton onClick={handleDrawerClose}>
                                {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                            </IconButton>
                        </DrawerHeader>
                        <Divider />
                        {/* menuitems map */}
                        <List>
                            {menuItems.map((item) => (
                                <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
                                    <Link href={item.path} sx={{ textDecoration: 'none', color: '#6C7383' }}>
                                        <ListItemButton
                                            onClick={() => item.children && handleSubMenu(item.text)}
                                            sx={{
                                                minHeight: 48,
                                                px: 2.5,
                                                justifyContent: 'flex-start', // fixed
                                                '&:hover': {
                                                    backgroundColor: '#2d2d91',   // hover bg-color
                                                    color: 'white',

                                                    '& .MuiListItemIcon-root': {
                                                        color: 'white',
                                                    },
                                                },
                                            }}
                                        >
                                            <ListItemIcon
                                                sx={{
                                                    minWidth: 40,
                                                    justifyContent: 'flex-start', //fixed listicon
                                                    color: '#6C7383',

                                                }}
                                            >
                                                {item.icon}
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={item.text}
                                                sx={{ opacity: open ? 1 : 0 }}
                                            />

                                            {item.children && (
                                                <Box sx={{ opacity: open ? 1 : 0 }}>
                                                    {item.subicon}
                                                </Box>
                                            )}
                                        </ListItemButton>
                                        {/* //submenu */}
                                        {item.children && (
                                            <Collapse in={openSubMenu[item.text]} timeout="auto" unmountOnExit>
                                                <List component="div" disablePadding>
                                                    {item.children.map((child) => (
                                                        <ListItemButton
                                                            key={child.text}
                                                            href={child.path}
                                                            sx={{ pl: open ? 8 : 4 }}
                                                        >
                                                            <ListItemText primary={child.text} />
                                                        </ListItemButton>
                                                    ))}
                                                </List>
                                            </Collapse>
                                        )}

                                    </Link>
                                </ListItem>
                            ))}
                        </List>
                    </Drawer>
                    <Box component="main" sx={{ flexGrow: 1, backgroundColor: "#F5F7FF", maxHeight: 'auto' }}>
                        {children}
                        {/* <DrawerHeader /> */}
                        {/* <DashBoard></DashBoard> */}
                        {/* <Dashboard /> */}
                        {/* <Buttons /> */}
                        {/* <Tables /> */}
                        <Footer></Footer>
                    </Box>
                </Box>
            </section >
        </>
    )
}

export default Header
