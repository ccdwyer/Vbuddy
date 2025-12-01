import type { StyleProp, ViewStyle } from 'react-native'

export interface SwitchProps {
    /** Whether the switch is on */
    value?: boolean
    /** Callback when the switch is toggled */
    onValueChange?: (value: boolean) => void
    /** Whether the switch is disabled */
    disabled?: boolean
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
