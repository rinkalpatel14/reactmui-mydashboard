import React from 'react'
import Header from './Header'
import { Container, CssBaseline, Grid, Box, Typography, Stack } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { LinePlot, MarkPlot } from '@mui/x-charts/LineChart';
import { ChartContainer } from '@mui/x-charts/ChartContainer';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import { BarPlot } from '@mui/x-charts/BarChart';
import { ChartsAxisHighlight } from '@mui/x-charts/ChartsAxisHighlight';
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';

//scatter chart
const data1 = [
  { x: 100, y: 200, id: 1 },
  { x: 120, y: 100, id: 2 },
  { x: 170, y: 300, id: 3 },
  { x: 140, y: 250, id: 4 },
  { x: 150, y: 400, id: 5 },
  { x: 110, y: 280, id: 6 },
];

const data2 = [
  { x: 300, y: 300, id: 1 },
  { x: 400, y: 500, id: 2 },
  { x: 200, y: 700, id: 3 },
  { x: 340, y: 350, id: 4 },
  { x: 560, y: 500, id: 5 },
  { x: 230, y: 780, id: 6 },
  { x: 500, y: 400, id: 7 },
  { x: 300, y: 500, id: 8 },
  { x: 240, y: 300, id: 9 },
  { x: 320, y: 550, id: 10 },
  { x: 500, y: 400, id: 11 },
  { x: 420, y: 280, id: 12 },
];


//bar chart
const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];

const xLabels = [
    'Page A',
    'Page B',
    'Page C',
    'Page D',
    'Page E',
    'Page F',
    'Page G',
];

//pie chart
const data = [
    { label: 'Group A', value: 616.89, color: '#0088FE' },
    { label: 'Group B', value: 310.89, color: '#00C49F' },
    { label: 'Group C', value: 650.56, color: '#FFBB28' },
    { label: 'Group D', value: 298.80, color: '#FF8042' },
];

const settings = {
    margin: { right: 5 },
    width: 300,
    height: 300,
    hideLegend: true,
};


const Chart = () => {

    //line chart
    const weekDay = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const stepCurves = ['step', 'stepBefore', 'stepAfter'];

    const [strictStepCurve, setStrictStepCurve] = React.useState(false);
    const [connectNulls, setConnectNulls] = React.useState(false);
    const [curve, setCurve] = React.useState('step');

    return (

        <Header>
            <CssBaseline />
            <Container maxWidth="xl" sx={{ minHeight: '100vh', py: 3 }} className='space'>
                <Grid container spacing={4}>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Line chart
                            </Typography>
                            <Box>
                                <Stack sx={{ width: '100%' }}>
                                    <Stack direction="row" justifyContent="space-between">
                                        <Stack>
                                            <FormControlLabel
                                                checked={connectNulls}
                                                control={
                                                    <Checkbox
                                                        onChange={(event) => setConnectNulls(event.target.checked)}
                                                    />
                                                }
                                                label="connectNulls"
                                                labelPlacement="end"
                                            />
                                            <FormControlLabel
                                                checked={strictStepCurve}
                                                control={
                                                    <Checkbox
                                                        onChange={(event) => setStrictStepCurve(event.target.checked)}
                                                    />
                                                }
                                                label="strictStepCurve"
                                                labelPlacement="end"
                                            />
                                        </Stack>
                                        <TextField
                                            select
                                            label="curve"
                                            value={curve}
                                            sx={{ minWidth: 100, mb: 2 }}
                                            onChange={(event) => setCurve(event.target.value)}
                                        >
                                            {stepCurves.map((curveType) => (
                                                <MenuItem key={curveType} value={curveType}>
                                                    {curveType}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Stack>

                                    <ChartContainer
                                        xAxis={[{ scaleType: 'band', data: weekDay }]}
                                        series={[
                                            {
                                                type: 'line',
                                                curve,
                                                connectNulls,
                                                strictStepCurve,
                                                data: [5, 10, 16, 9, null, 6],
                                                showMark: true,
                                                color: 'blue',
                                            },
                                            {
                                                type: 'line',
                                                curve,
                                                connectNulls,
                                                strictStepCurve,
                                                data: [null, 15, 9, 6, 8, 3, 10],
                                                showMark: true,
                                                color: 'red',
                                            },
                                            {
                                                data: [1, 2, 3, 4, 3, 2, 1],
                                                type: 'bar',
                                            },
                                        ]}
                                        height={250}
                                        margin={{ bottom: 10 }}
                                        skipAnimation
                                    >
                                        <ChartsAxisHighlight x="band" />
                                        <BarPlot />
                                        <LinePlot />
                                        <MarkPlot />
                                        <ChartsXAxis />
                                        <ChartsYAxis />
                                    </ChartContainer>
                                </Stack>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px", }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Bar chart
                            </Typography>
                            <Box>
                                <Box sx={{ width: '100%', height: 340 }}>
                                    <BarChart
                                        series={[
                                            {
                                                data: pData,
                                                label: 'pv',
                                                id: 'pvId',
                                                yAxisId: 'leftAxisId',
                                            },
                                            {
                                                data: uData,
                                                label: 'uv',
                                                id: 'uvId',
                                                yAxisId: 'rightAxisId',
                                            },
                                        ]}
                                        xAxis={[{ data: xLabels }]}
                                        yAxis={[
                                            { id: 'leftAxisId', width: 50 },
                                            { id: 'rightAxisId', position: 'right' },
                                        ]}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
                <Grid container spacing={4} sx={{ mt: 4 }}>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Area chart
                            </Typography>
                            <Box>
                                <LineChart
                                    xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                                    series={[
                                        {
                                            data: [2, 5.5, 2, 8.5, 1.5, 5],
                                            area: true,
                                        },
                                    ]}
                                    height={300}
                                />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Doughnut chart
                            </Typography>
                            <Box>
                                <PieChart
                                    series={[
                                        {
                                            data: [
                                                { id: 0, value: 10, label: 'series A' },
                                                { id: 1, value: 15, label: 'series B' },
                                                { id: 2, value: 20, label: 'series C' },
                                            ],
                                        },
                                    ]}
                                    width={250}
                                    height={300}
                                />
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
                <Grid container spacing={4} sx={{ mt: 4 }}>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Pie chart
                            </Typography>
                            <Box>
                                <PieChart
                                    series={[{ innerRadius: 50, outerRadius: 100, data, arcLabel: 'value' }]}
                                    {...settings}
                                />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'white', borderRadius: "20px" }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" component="" sx={{ fontSize: '18px', mb: 2, fontWeight: 600 }}>
                                Scatter chart
                            </Typography>
                            <Box>
                                <Box sx={{ width: '100%', height: 300 }}>
                                    <ScatterChart
                                        series={[
                                            {
                                                data: data1,
                                                yAxisId: 'leftAxis',
                                                valueFormatter: (value) => value && `${value.x}cm, ${value.y}kg`,
                                            },
                                            {
                                                data: data2,
                                                yAxisId: 'rightAxis',
                                                valueFormatter: (value) => value && `${value.x}cm, ${value.y}kg`,
                                            },
                                        ]}
                                        xAxis={[{ min: 0 }]}
                                        yAxis={[
                                            { id: 'leftAxis', min: 0 },
                                            { id: 'rightAxis', min: 0, position: 'right' },
                                        ]}
                                        sx={{
                                            [`& .${axisClasses.left}`]: {
                                                line: { stroke: '#8884d8' },
                                                text: { fill: '#8884d8' },
                                            },
                                            [`& .${axisClasses.right}`]: {
                                                line: { stroke: '#82ca9d' },
                                                text: { fill: '#82ca9d' },
                                            },
                                        }}
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Header>
    )
}

export default Chart
