import { createTheme } from "@mui/material/styles";


const theme = createTheme({

    palette: {

        primary: {
            main: "#2F2FE4",
        },

        secondary: {
            main: "#162E93",
            light: "#6165E7",
        },

        background: {
            default: "#080616",
            paper: "#1A1953",
        },

        text : {
            primary: "#ffffff",
            secondary: "#333333",
        },
    },

    components: {
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& label': {
                        color: '#a0a0c0', // Muted purple-gray — readable but not harsh
                    },
                    '& label.Mui-focused': {
                        color: '#8080f0', // Brighter purple when focused
                    },
                    '& .MuiOutlinedInput-root': {
                        color: '#ffffff',
                        '& fieldset': {
                            borderColor: 'rgba(255,255,255,0.2)',
                        },
                        '&:hover fieldset': {
                            borderColor: 'rgba(255,255,255,0.4)',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#6165E7',
                        },
                    },
                },
            },
        },
    },

});

export const colors = {
    darkGray: "#828282",
    lightGray: "#E0E0E0",
    label: "#E5E7EB",
}


export default theme;