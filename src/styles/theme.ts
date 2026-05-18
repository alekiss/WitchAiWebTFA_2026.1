import { createTheme } from '@mui/material/styles'

export const witchTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {main: '#7B2CBF'},
        background: {default: '#0F0014', paper: '#1E0B36'},
        text: {primary: '#E0AAFF'},
    },
    shape: {borderRadius: 16},
})