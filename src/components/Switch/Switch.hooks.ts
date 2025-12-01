import { useCallback } from 'react'
import type { StyleProp, ViewStyle } from 'react-native'
import { styles } from './Switch.styles'
import type { SwitchProps } from './Switch.types'

/**
 * Builds the track style array for the Switch component
 */
export const useSwitchTrackStyles = ({
    value = false,
    disabled = false,
    style,
}: Pick<SwitchProps, 'value' | 'disabled' | 'style'>): StyleProp<ViewStyle> => {
    return [
        styles.track,
        value && styles.trackOn,
        disabled && styles.trackDisabled,
        style,
    ]
}

/**
 * Handles the switch toggle action
 */
export const useSwitchToggle = (
    value: boolean,
    onValueChange?: (value: boolean) => void,
    disabled?: boolean
) => {
    const handlePress = useCallback(() => {
        if (!disabled) {
            onValueChange?.(!value)
        }
    }, [value, onValueChange, disabled])

    return handlePress
}
