import type { StyleProp, TextStyle } from 'react-native'
import { styles } from './Text.styles'
import type { TextProps, TextVariant, TextWeight } from './Text.types'

/**
 * Builds the style array for the Text component based on props
 */
export const useTextStyles = ({
    variant = 'body',
    weight = 'regular',
    secondary = false,
    color,
    style,
}: Pick<TextProps, 'variant' | 'weight' | 'secondary' | 'color' | 'style'>): StyleProp<TextStyle> => {
    const variantStyle = styles[variant as TextVariant]
    const weightStyle = styles[weight as TextWeight]

    return [
        styles.base,
        variantStyle,
        weightStyle,
        secondary && styles.secondary,
        color ? { color } : undefined,
        style,
    ]
}
