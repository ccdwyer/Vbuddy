import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './Button.styles'
import type { ButtonProps, ButtonSize, ButtonVariant } from './Button.types'

/**
 * Builds the container style array for the Button component
 */
export const useButtonContainerStyles = ({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    style,
}: Pick<ButtonProps, 'variant' | 'size' | 'fullWidth' | 'disabled' | 'style'>): StyleProp<ViewStyle> => {
    const sizeStyle = styles[size as ButtonSize]
    const variantStyle = styles[variant as ButtonVariant]

    return [
        styles.base,
        sizeStyle,
        variantStyle,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
    ]
}

/**
 * Builds the text style array for the Button component
 */
export const useButtonTextStyles = ({
    variant = 'primary',
    size = 'md',
}: Pick<ButtonProps, 'variant' | 'size'>): StyleProp<TextStyle> => {
    const textSizeKey = `text${size.charAt(0).toUpperCase()}${size.slice(1)}` as 'textSm' | 'textMd' | 'textLg'
    const textVariantKey = `text${variant.charAt(0).toUpperCase()}${variant.slice(1)}` as 'textPrimary' | 'textSecondary' | 'textOutline' | 'textGhost'

    return [
        styles.textBase,
        styles[textSizeKey],
        styles[textVariantKey],
    ]
}
