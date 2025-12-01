import type { StyleProp, ViewStyle } from 'react-native'
import { styles } from './Card.styles'
import type { CardProps, CardVariant } from './Card.types'

/**
 * Builds the container style array for the Card component
 */
export const useCardContainerStyles = ({
    variant = 'elevated',
    style,
}: Pick<CardProps, 'variant' | 'style'>): StyleProp<ViewStyle> => {
    const variantStyle = styles[variant as CardVariant]

    return [
        styles.base,
        variantStyle,
        style,
    ]
}
