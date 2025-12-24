import React from 'react'
import Header from './Header'
import { Container, CssBaseline, Grid, Box, Typography, Stack, Button } from '@mui/material';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import FormGroup from '@mui/material/FormGroup';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { pink } from '@mui/material/colors';


//checkbox
const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

    const Forms = () => {

           //select gender
    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    //file upload
    const VisuallyHiddenInput = styled('input')({
        clip: 'rect(0 0 0 0)',
        clipPath: 'inset(50%)',
        height: 1,
        overflow: 'hidden',
        position: 'absolute',
        bottom: 0,
        left: 0,
        whiteSpace: 'nowrap',
        width: 1,
    });

    //color radio
    const [selectedValue, setSelectedValue] = React.useState('a');

    const handleChange1 = (event) => {
        setSelectedValue(event.target.value);
    };

    const controlProps = (item) => ({
        checked: selectedValue === item,
        onChange: handleChange1,
        value: item,
        name: 'color-radio-button-demo',
        inputProps: { 'aria-label': item },
    });

    
        return (
            <Header>
                <CssBaseline />
                <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                    <Grid container spacing={4}>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 1, fontWeight: 600 }}>
                                    Default form
                                </Typography>
                                <Typography variant="h6" component="" sx={{ fontSize: '14px', mb: 2, color: '#76838f' }}>
                                    Basic form layout
                                </Typography>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', mb: 2 }}>
                                        Username
                                    </Typography>
                                    <TextField id="outlined-basic" label="Username" variant="outlined" fullWidth size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Email address
                                    </Typography>
                                    <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth type='email' size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Password
                                    </Typography>
                                    <TextField id="outlined-basic" label="Password" variant="outlined" fullWidth type="password" size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Confirm Password
                                    </Typography>
                                    <TextField id="outlined-basic" label="Password" variant="outlined" fullWidth type="password" size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <FormControlLabel control={<Checkbox />} label="Remember me" sx={{ my: 2 }} />
                                    <Box>
                                        <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#4B49AC', px: 3, py: 1, borderRadius: 3 }}>Submit</Button>
                                        <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#f8f9fa', color: 'black', px: 3, py: 1, borderRadius: 3, ml: 3 }}>Cancle</Button>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Horizontal Form
                                </Typography>
                                <Typography variant="h6" component="" sx={{ fontSize: '14px', mb: 2, color: '#76838f' }}>
                                    Horizontal form layout
                                </Typography>
                                <Box>
                                    <Box sx={{ my: 4 }}>
                                        <Grid container>
                                            <Grid item size={3}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '14px' }}>
                                                    Username
                                                </Typography>
                                            </Grid>
                                            <Grid iteem size={9}>
                                                <TextField id="outlined-basic" label="Username" variant="outlined" fullWidth size="small"
                                                    InputLabelProps={{
                                                        sx: { fontSize: '14px', color: "#acaeafff" }
                                                    }} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box>
                                        <Grid container>
                                            <Grid item size={3}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                    Email
                                                </Typography>
                                            </Grid>
                                            <Grid iteem size={9}>
                                                <TextField id="outlined-basic" label="Email" variant="outlined" fullWidth type='email' size="small"
                                                    InputLabelProps={{
                                                        sx: { fontSize: '14px', color: "#acaeafff" }
                                                    }} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box sx={{ my: 4 }}>
                                        <Grid container>
                                            <Grid item size={3}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                    Mobile
                                                </Typography>
                                            </Grid>
                                            <Grid iteem size={9}>
                                                <TextField id="outlined-basic" label="Mobile number" variant="outlined" fullWidth size="small"
                                                    InputLabelProps={{
                                                        sx: { fontSize: '14px', color: "#acaeafff" }
                                                    }} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box>
                                        <Grid container>
                                            <Grid item size={3}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                    Password
                                                </Typography>
                                            </Grid>
                                            <Grid iteem size={9}>
                                                <TextField id="outlined-basic" label="Password" variant="outlined" fullWidth type='password' size="small"
                                                    InputLabelProps={{
                                                        sx: { fontSize: '14px', color: "#acaeafff" }
                                                    }} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <Box sx={{ my: 2 }}>
                                        <Grid container>
                                            <Grid item size={3}>
                                                <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                    Re Password
                                                </Typography>
                                            </Grid>
                                            <Grid iteem size={9}>
                                                <TextField id="outlined-basic" label="Password" variant="outlined" fullWidth type='password' size="small"
                                                    InputLabelProps={{
                                                        sx: { fontSize: '14px', color: "#acaeafff" }
                                                    }} />
                                            </Grid>
                                        </Grid>
                                    </Box>
                                    <FormControlLabel control={<Checkbox />} label="Remember me" sx={{ my: 2 }} />
                                    <Box>
                                        <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#4B49AC', px: 3, py: 1, borderRadius: 3 }}>Submit</Button>
                                        <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#f8f9fa', color: 'black', px: 3, py: 1, borderRadius: 3, ml: 3 }}>Cancle</Button>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 1, fontWeight: 600 }}>
                                    Basic form elements
                                </Typography>
                                <Typography variant="h6" component="" sx={{ fontSize: '14px', mb: 2, color: '#76838f' }}>
                                    Basic form elements
                                </Typography>
                                <Box>
                                    <Stack spacing={2}>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                Name
                                            </Typography>
                                            <TextField fullWidth label="Name" id="fullWidth" size='small' />
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                Email Address
                                            </Typography>
                                            <TextField fullWidth label="Email" id="fullWidth" type='email' size='small' />
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                Password
                                            </Typography>
                                            <TextField fullWidth label="Password" id="fullWidth" type='password' size='small' />
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                Gender
                                            </Typography>
                                            <FormControl fullWidth>
                                                <InputLabel id="demo-simple-select-label" size='small'>Male</InputLabel>
                                                <Select
                                                    labelId="demo-simple-select-label"
                                                    id="demo-simple-select"
                                                    value={age}
                                                    label="age"
                                                    onChange={handleChange}
                                                    size='small'
                                                >
                                                    <MenuItem value={10}>Male</MenuItem>
                                                    <MenuItem value={20}>Female</MenuItem>
                                                </Select>
                                            </FormControl>
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                File upload
                                            </Typography>
                                            <Box sx={{ border: 1, borderRadius: 2, borderColor: '#CED4DA' }}>
                                                <Button
                                                    component="label"
                                                    role={undefined}
                                                    variant="contained"
                                                    tabIndex={-1}
                                                    startIcon={<CloudUploadIcon />}
                                                    sx={{ bgcolor: '#4B49AC' }}
                                                >
                                                    Upload
                                                    <VisuallyHiddenInput
                                                        type="file"
                                                        onChange={(event) => console.log(event.target.files)}
                                                        multiple
                                                    />
                                                </Button>
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                City
                                            </Typography>
                                            <TextField fullWidth label="Location" id="fullWidth" size='small' />
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                                Teaxtarea
                                            </Typography>
                                            <TextareaAutosize
                                                aria-label="minimum height"
                                                minRows={6}
                                                style={{ width: "100%" }}
                                                className='textarea'
                                            />
                                        </Box>
                                        <Box>
                                            <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#4B49AC', px: 3, py: 1, borderRadius: 3 }}>Submit</Button>
                                            <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#f8f9fa', color: 'black', px: 3, py: 1, borderRadius: 3, ml: 3 }}>Cancle</Button>
                                        </Box>
                                    </Stack>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 1, fontWeight: 600 }}>
                                    Input size
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f' }}>
                                    Add classes like <span className='btn-heading'>.form-control-lg</span> and  <span className='btn-heading'>.form-control-sm</span>
                                </Typography>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Large Input
                                    </Typography>
                                    <TextField fullWidth label="Username" id="fullWidth"
                                        sx={{
                                            '& .MuiInputBase-input': {
                                                padding: '17px 14px'
                                            }
                                        }}
                                    />
                                </Box>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Default input
                                    </Typography>
                                    <TextField fullWidth label="Username" id="fullWidth" />
                                </Box>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Small input
                                    </Typography>
                                    <TextField fullWidth label="Username" id="fullWidth" size='small' />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Select size
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f' }}>
                                    Add classes like <span className='btn-heading'>.form-control-lg</span> and  <span className='btn-heading'>.form-control-sm</span>
                                </Typography>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Large select
                                    </Typography>
                                    <FormControl fullWidth>
                                        <InputLabel id="demo-simple-select-label"
                                            sx={{
                                                '& .MuiInputBase-input': {
                                                    padding: '17px 14px'
                                                }
                                            }}
                                        >1</InputLabel>
                                        <Select
                                            labelId="demo-simple-select-label"
                                            id="demo-simple-select"
                                            value={age}
                                            label="age"
                                            onChange={handleChange}
                                            size='small'
                                        >
                                            <MenuItem value={10}>1</MenuItem>
                                            <MenuItem value={20}>2</MenuItem>
                                            <MenuItem value={20}>3</MenuItem>
                                            <MenuItem value={20}>4</MenuItem>
                                            <MenuItem value={20}>5</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Box>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Default select
                                    </Typography>
                                    <FormControl fullWidth>
                                        <InputLabel id="demo-simple-select-label">1</InputLabel>
                                        <Select
                                            labelId="demo-simple-select-label"
                                            id="demo-simple-select"
                                            value={age}
                                            label="age"
                                            onChange={handleChange}
                                            size='small'
                                        >
                                            <MenuItem value={10}>1</MenuItem>
                                            <MenuItem value={20}>2</MenuItem>
                                            <MenuItem value={20}>3</MenuItem>
                                            <MenuItem value={20}>4</MenuItem>
                                            <MenuItem value={20}>5</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Box>
                                <Box>
                                    <Typography variant="h6" component="" sx={{ fontSize: '14px', my: 2 }}>
                                        Small select
                                    </Typography>
                                    <FormControl fullWidth>
                                        <InputLabel id="demo-simple-select-label">1</InputLabel>
                                        <Select
                                            labelId="demo-simple-select-label"
                                            id="demo-simple-select"
                                            value={age}
                                            label="age"
                                            onChange={handleChange}
                                            size='small'
                                        >
                                            <MenuItem value={10}>1</MenuItem>
                                            <MenuItem value={20}>2</MenuItem>
                                            <MenuItem value={20}>3</MenuItem>
                                            <MenuItem value={20}>4</MenuItem>
                                            <MenuItem value={20}>5</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 1, fontWeight: 600 }}>
                                    Basic input groups
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f' }}>
                                    Basic bootstrap input groups
                                </Typography>
                                <Box>

                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                    Checkbox Controls
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f', mb: 2 }}>
                                    Checkbox and radio controls (default appearance is in primary color)
                                </Typography>
                                <Box>
                                    <Grid container spacing={4}>
                                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <FormGroup>
                                                <FormControlLabel required control={<Checkbox />} label="Default" />
                                                <FormControlLabel control={<Checkbox defaultChecked />} label="Checked" />
                                                <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
                                                <FormControlLabel disabled control={<Checkbox disabled checked />} label="Disabled checked" />
                                            </FormGroup>
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <FormControl>
                                                <RadioGroup
                                                    column
                                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                                    name="row-radio-buttons-group"
                                                    defaultValue="selected"
                                                >
                                                    <FormControlLabel value="default" control={<Radio />} label="Default" />
                                                    <FormControlLabel value="selected" control={<Radio />} label="Selected" />
                                                    <FormControlLabel
                                                        value="disabled"
                                                        disabled
                                                        control={<Radio />}
                                                        label="other"
                                                    />
                                                    <FormControlLabel
                                                        value="disabled"
                                                        disabled
                                                        checked
                                                        control={<Radio />}
                                                        label="Selected and Disabled"
                                                    />
                                                </RadioGroup>
                                            </FormControl>
                                        </Grid>
                                    </Grid>
                                </Box>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f', my: 2 }}>
                                    Add classes<span className='btn-heading'>.form-check-{'{color}'}</span>  for checkbox and radio controls in theme colors
                                </Typography>
                                <Box>
                                    <Grid container spacing={4}>
                                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <Box sx={{
                                                display: 'flex', flexDirection: "column"
                                            }}>

                                                <FormControlLabel
                                                    control={<Checkbox defaultChecked
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#4B49AC",
                                                            },
                                                        }} />}
                                                    label="Primary"
                                                />
                                                <FormControlLabel
                                                    control={<Checkbox defaultChecked color="secondary"
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#57B657",
                                                            },
                                                        }} />}
                                                    label="Secondary"
                                                />
                                                <FormControlLabel
                                                    control={<Checkbox defaultChecked
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#248AFD",
                                                            },
                                                        }} />}
                                                    label="Success"
                                                />
                                                <FormControlLabel
                                                    control={<Checkbox defaultChecked color="default"
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#FF4747",
                                                            },
                                                        }} />}
                                                    label="Danger"
                                                />
                                                <FormControlLabel
                                                    control={<Checkbox defaultChecked
                                                        sx={{
                                                            color: pink[800],
                                                            '&.Mui-checked': {
                                                                color: "#FFC100",
                                                            },
                                                        }} />}
                                                    label="Default"
                                                />
                                            </Box>
                                        </Grid>
                                        <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                                            <Box sx={{
                                                display: 'flex', flexDirection: "column"
                                            }}>
                                                <FormControlLabel
                                                    control={<Radio {...controlProps('a')} checked
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#4B49AC",
                                                            },
                                                        }} />}
                                                    label="Primary"
                                                />
                                                <FormControlLabel
                                                    control={<Radio {...controlProps('b')} checked
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#57B657",
                                                            },
                                                        }} />}
                                                    label="Secondary"
                                                />
                                                <FormControlLabel
                                                    control={<Radio {...controlProps('c')} checked
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#248AFD",
                                                            },
                                                        }} />}
                                                    label="Success"
                                                />
                                                <FormControlLabel
                                                    control={<Radio {...controlProps('d')} checked color="default"
                                                        sx={{
                                                            '&.Mui-checked': {
                                                                color: "#FF4747",
                                                            },
                                                        }} />}
                                                    label="Default"
                                                />
                                                <FormControlLabel
                                                    control={<Radio
                                                        {...controlProps('e')}
                                                        checked
                                                        sx={{
                                                            color: pink[800],
                                                            '&.Mui-checked': {
                                                                color: "#FFC100",
                                                            },
                                                        }}
                                                    />}
                                                    label="Danger"
                                                />
                                            </Box>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item size={{ xs: 12 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                            <Box sx={{ p: 3 }}>
                                <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 1, fontWeight: 600 }}>
                                    Inline forms
                                </Typography>
                                <Typography variant="subtitle1" component="" sx={{ fontSize: '14px', lineHeight: 1.4, color: '#76838f' }}>
                                    Use the<span className='btn-heading'>.form-inline</span>class to display a series of labels, form controls, and buttons on a single horizontal row
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', my: 2, gap: 1 }}>
                                    <TextField id="outlined-basic" label="Jone Doe" variant="outlined" size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <TextField id="outlined-basic" label="Username" variant="outlined" size="small"
                                        InputLabelProps={{
                                            sx: { fontSize: '14px', color: "#acaeafff" }
                                        }} />
                                    <FormControlLabel control={<Checkbox checked />} label="Remember me" />
                                    <Button variant="contained" sx={{ textTransform: 'capitalize', bgcolor: '#4B49AC', px: 3, py: 1, borderRadius: 3 }}>Submit</Button>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Header>
        )
    }

    export default Forms
