import React from 'react'
import { Text, TextInput as RNTextInput, View } from 'react-native'
import { useUnistyles } from 'react-native-unistyles'
import { useTextInputFocus } from './TextInput.hooks'
import { styles } from './TextInput.styles'
import type { TextInputProps } from './TextInput.types'

/**
 * A themed text input component with label and error support
 */
const TextInput: React.FC<TextInputProps> = React.memo(({
    label,
    error,
    helperText,
    rightIcon,
    leftIcon,
    containerStyle,
    onFocus,
    onBlur,
    ...rest
}) => {
    const { theme } = useUnistyles()
    const { isFocused, handleFocus, handleBlur } = useTextInputFocus(onFocus, onBlur)

    return (
        <View style={[styles.container, containerStyle]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.inputContainerFocused,
                    error && styles.inputContainerError,
                ]}
            >
                {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
                <RNTextInput
                    style={styles.input}
                    placeholderTextColor={theme.colors.typographySecondary}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...rest}
                />
                {rightIcon && <View style={styles.rightIconContainer}>{rightIcon}</View>}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
            {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
        </View>
    )
})

TextInput.displayName = 'TextInput'

export default TextInput
