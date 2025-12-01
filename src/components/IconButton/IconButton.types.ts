import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type IconButtonVariant = 'filled' | 'outline' | 'ghost'
export type IconButtonSize = 'sm' | 'md' | 'lg'

export interface IconButtonProps extends Omit<PressableProps, 'style'> {
    /** The icon to display */
    icon: ReactNode
    /** The button variant */
    variant?: IconButtonVariant
    /** The button size */
    size?: IconButtonSize
    /** Whether the button is selected/active */
    selected?: boolean
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
