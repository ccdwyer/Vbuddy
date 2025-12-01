import type { StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export interface CheckboxProps {
    /** Whether the checkbox is checked */
    checked?: boolean
    /** Callback when the checkbox is toggled */
    onCheckedChange?: (checked: boolean) => void
    /** Label text or custom content */
    label?: ReactNode
    /** Whether the checkbox is disabled */
    disabled?: boolean
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
