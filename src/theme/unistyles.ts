import { StyleSheet } from 'react-native-unistyles'
import { darkGray, darkLime, lightGray, lightLime } from '../constants/colors'
import type { Spacing, Theme } from './types'

const spacing: Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
}

const lightTheme: Theme = {
    colors: {
        typography: lightGray[12],
        typographySecondary: lightGray[11],
        background: lightGray[1],
        primary: lightLime[9],
        primaryForeground: lightGray[12],
        secondary: lightGray[3],
        card: lightGray[2],
        input: lightGray[1], // Lighter than card in light mode
        border: lightGray[6],
        notification: lightLime[9],

        // Full palettes if needed
        gray: lightGray,
        lime: lightLime,

        // Alert colors
        warning: {
            background: '#FEF3C7',
            border: '#F59E0B',
            text: '#92400E',
        },
        error: {
            background: '#FEE2E2',
            border: '#EF4444',
            text: '#991B1B',
        },
    },
    spacing,
    roundness: 8,
    gap: (v: number) => v * 8
}

const darkTheme: Theme = {
    colors: {
        typography: darkGray[12],
        typographySecondary: darkGray[11],
        background: darkGray[1],
        primary: darkLime[9],
        primaryForeground: darkGray[1],
        secondary: darkGray[3],
        card: darkGray[2],
        input: darkGray[1], // Darker than card in dark mode
        border: darkGray[6],
        notification: darkLime[9],

        // Full palettes if needed
        gray: darkGray,
        lime: darkLime,

        // Alert colors (dark mode - more muted backgrounds, lighter text)
        warning: {
            background: '#422006',
            border: '#F59E0B',
            text: '#FDE68A',
        },
        error: {
            background: '#450A0A',
            border: '#EF4444',
            text: '#FECACA',
        },
    },
    spacing,
    roundness: 8,
    gap: (v: number) => v * 8
}

const appThemes = {
    light: lightTheme,
    dark: darkTheme
}

const breakpoints = {
    xs: 0,
    sm: 300,
    md: 500,
    lg: 800,
    xl: 1200
}

const settings = {
    adaptiveThemes: true
}

type AppThemes = typeof appThemes
type AppBreakpoints = typeof breakpoints

declare module 'react-native-unistyles' {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    export interface UnistylesThemes extends AppThemes {}
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
    themes: appThemes,
    breakpoints,
    settings
})
