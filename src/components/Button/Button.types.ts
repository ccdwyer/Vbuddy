import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<PressableProps, 'style'> {
    /** The button variant */
    variant?: ButtonVariant
    /** The button size */
    size?: ButtonSize
    /** Button label text */
    children?: ReactNode
    /** Icon to display before the label */
    icon?: ReactNode
    /** Whether the button is in a loading state */
    loading?: boolean
    /** Whether the button takes full width */
    fullWidth?: boolean
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
