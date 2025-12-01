import React from 'react'
import { Pressable, Text, View } from 'react-native'
import { useCheckboxBoxStyles, useCheckboxLabelStyles, useCheckboxToggle } from './Checkbox.hooks'
import { styles } from './Checkbox.styles'
import type { CheckboxProps } from './Checkbox.types'

/**
 * A themed checkbox component with optional label
 */
const Checkbox: React.FC<CheckboxProps> = React.memo(({
    checked = false,
    onCheckedChange,
    label,
    disabled = false,
    style,
}) => {
    const boxStyle = useCheckboxBoxStyles({ checked, disabled })
    const labelStyle = useCheckboxLabelStyles({ disabled })
    const handlePress = useCheckboxToggle(checked, onCheckedChange, disabled)

    return (
        <Pressable
            style={[styles.container, style]}
            onPress={handlePress}
            disabled={disabled}
            accessibilityRole="checkbox"
            accessibilityState={{ checked, disabled }}
        >
            <View style={boxStyle}>
                {checked && <Text style={styles.checkmark}>✓</Text>}
            </View>
            {label && (
                typeof label === 'string' ? (
                    <Text style={labelStyle}>{label}</Text>
                ) : (
                    label
                )
            )}
        </Pressable>
    )
})

Checkbox.displayName = 'Checkbox'

export default Checkbox
