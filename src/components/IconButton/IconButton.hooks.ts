import type { StyleProp, ViewStyle } from 'react-native'
import { styles } from './IconButton.styles'
import type { IconButtonProps, IconButtonSize, IconButtonVariant } from './IconButton.types'

/**
 * Builds the container style array for the IconButton component
 */
export const useIconButtonStyles = ({
    variant = 'ghost',
    size = 'md',
    selected = false,
    disabled = false,
    style,
}: Pick<IconButtonProps, 'variant' | 'size' | 'selected' | 'disabled' | 'style'>): StyleProp<ViewStyle> => {
    const sizeStyle = styles[size as IconButtonSize]
    const variantStyle = styles[variant as IconButtonVariant]
    const selectedKey = `${variant}Selected` as 'filledSelected' | 'outlineSelected' | 'ghostSelected'
    const selectedStyle = selected ? styles[selectedKey] : undefined

    return [
        styles.base,
        sizeStyle,
        variantStyle,
        selectedStyle,
        disabled && styles.disabled,
        style,
    ]
}
