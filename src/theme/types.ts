import * as z from 'zod'

const hexColorSchema = z.string().regex(/^#([0-9a-fA-F]{6})$/).describe('Hex color code')
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const colorSchema = z.object({
    '1': hexColorSchema.describe('Gray 1'),
    '2': hexColorSchema.describe('Gray 2'),
    '3': hexColorSchema.describe('Gray 3'),
    '4': hexColorSchema.describe('Gray 4'),
    '5': hexColorSchema.describe('Gray 5'),
    '6': hexColorSchema.describe('Gray 6'),
    '7': hexColorSchema.describe('Gray 7'),
    '8': hexColorSchema.describe('Gray 8'),
    '9': hexColorSchema.describe('Gray 9'),
    '10': hexColorSchema.describe('Gray 10'),
    '11': hexColorSchema.describe('Gray 11'),
    '12': hexColorSchema.describe('Gray 12'),
}).describe('Color palette')

type ColorPalette = z.infer<typeof colorSchema>

export type Spacing = {
    xs: number
    sm: number
    md: number
    lg: number
    xl: number
    '2xl': number
}

export type AlertColors = {
    background: string
    border: string
    text: string
}

export type Theme = {
    colors: {
        typography: string
        typographySecondary: string
        background: string
        primary: string
        primaryForeground: string
        secondary: string
        card: string
        input: string
        border: string
        notification: string
        gray: ColorPalette
        lime: ColorPalette
        warning: AlertColors
        error: AlertColors
    }
    spacing: Spacing
    roundness: number
    gap: (v: number) => number
}