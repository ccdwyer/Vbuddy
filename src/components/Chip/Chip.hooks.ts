import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './Chip.styles'
import type { ChipProps, ChipVariant } from './Chip.types'

/**
 * Builds the container style array for the Chip component
 */
export const useChipContainerStyles = ({
    variant = 'outline',
    selected = false,
    style,
}: Pick<ChipProps, 'variant' | 'selected' | 'style'>): StyleProp<ViewStyle> => {
    const variantStyle = styles[variant as ChipVariant]
    const selectedKey = `${variant}Selected` as 'filledSelected' | 'outlineSelected'
    const selectedStyle = selected ? styles[selectedKey] : undefined

    return [
        styles.base,
        variantStyle,
        selectedStyle,
        style,
    ]
}

/**
 * Builds the text style array for the Chip component
 */
export const useChipTextStyles = ({
    selected = false,
}: Pick<ChipProps, 'selected'>): StyleProp<TextStyle> => {
    return [
        styles.text,
        selected && styles.textSelected,
    ]
}
