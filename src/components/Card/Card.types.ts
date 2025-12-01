import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type CardVariant = 'elevated' | 'outlined' | 'filled'

export interface CardProps extends Omit<PressableProps, 'style'> {
    /** The card variant */
    variant?: CardVariant
    /** Card content */
    children?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}

export interface CardHeaderProps {
    /** Header title */
    title?: string
    /** Header subtitle */
    subtitle?: string
    /** Left element (e.g., avatar) */
    left?: ReactNode
    /** Right element (e.g., action button) */
    right?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}

export interface CardContentProps {
    /** Content children */
    children?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
