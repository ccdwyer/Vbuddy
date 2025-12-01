import type { StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

export interface AlertProps {
    /** The alert variant/type */
    variant?: AlertVariant
    /** Alert title */
    title?: string
    /** Alert message or content */
    children?: ReactNode
    /** Icon to display */
    icon?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
