import type { StyleProp, ViewStyle } from 'react-native'
import { styles } from './Divider.styles'
import type { DividerProps } from './Divider.types'

/**
 * Builds the container style array for the Divider component
 */
export const useDividerContainerStyles = ({
    orientation = 'horizontal',
    style,
}: Pick<DividerProps, 'orientation' | 'style'>): StyleProp<ViewStyle> => {
    return [
        styles.container,
        orientation === 'vertical' && styles.containerVertical,
        style,
    ]
}

/**
 * Builds the line style for the Divider component
 */
export const useDividerLineStyles = ({
    orientation = 'horizontal',
}: Pick<DividerProps, 'orientation'>): StyleProp<ViewStyle> => {
    return orientation === 'vertical' ? styles.lineVertical : styles.line
}

/**
 * Builds the label container style for the Divider component
 */
export const useDividerLabelContainerStyles = ({
    orientation = 'horizontal',
}: Pick<DividerProps, 'orientation'>): StyleProp<ViewStyle> => {
    return orientation === 'vertical' ? styles.labelContainerVertical : styles.labelContainer
}
