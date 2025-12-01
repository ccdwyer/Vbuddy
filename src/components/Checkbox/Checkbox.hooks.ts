import { useCallback } from 'react'
import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './Checkbox.styles'
import type { CheckboxProps } from './Checkbox.types'

/**
 * Builds the checkbox box style array
 */
export const useCheckboxBoxStyles = ({
    checked = false,
    disabled = false,
}: Pick<CheckboxProps, 'checked' | 'disabled'>): StyleProp<ViewStyle> => {
    return [
        styles.checkbox,
        checked && styles.checkboxChecked,
        disabled && styles.checkboxDisabled,
    ]
}

/**
 * Builds the label style array
 */
export const useCheckboxLabelStyles = ({
    disabled = false,
}: Pick<CheckboxProps, 'disabled'>): StyleProp<TextStyle> => {
    return [
        styles.label,
        disabled && styles.labelDisabled,
    ]
}

/**
 * Handles the checkbox toggle action
 */
export const useCheckboxToggle = (
    checked: boolean,
    onCheckedChange?: (checked: boolean) => void,
    disabled?: boolean
) => {
    const handlePress = useCallback(() => {
        if (!disabled) {
            onCheckedChange?.(!checked)
        }
    }, [checked, onCheckedChange, disabled])

    return handlePress
}
