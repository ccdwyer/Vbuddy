import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type ChipVariant = 'filled' | 'outline'

export interface ChipProps extends Omit<PressableProps, 'style'> {
    /** The chip variant */
    variant?: ChipVariant
    /** Chip label text */
    children?: ReactNode
    /** Whether the chip is selected */
    selected?: boolean
    /** Icon to display before the label */
    icon?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
