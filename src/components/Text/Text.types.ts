import type { TextProps as RNTextProps } from 'react-native'

export type TextVariant = 'body' | 'heading' | 'label' | 'caption'
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold'

export interface TextProps extends RNTextProps {
    /** The text variant to use */
    variant?: TextVariant
    /** The font weight */
    weight?: TextWeight
    /** Whether to use secondary color */
    secondary?: boolean
    /** Custom color override */
    color?: string
    /** Children content */
    children?: React.ReactNode
}
