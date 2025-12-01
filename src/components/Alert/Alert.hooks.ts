import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './Alert.styles'
import type { AlertProps, AlertVariant } from './Alert.types'

/**
 * Builds the container style array for the Alert component
 */
export const useAlertContainerStyles = ({
    variant = 'info',
    style,
}: Pick<AlertProps, 'variant' | 'style'>): StyleProp<ViewStyle> => {
    const variantStyle = styles[variant as AlertVariant]

    return [
        styles.container,
        variantStyle,
        style,
    ]
}

/**
 * Builds the title style array for the Alert component
 */
export const useAlertTitleStyles = ({
    variant = 'info',
}: Pick<AlertProps, 'variant'>): StyleProp<TextStyle> => {
    return [
        styles.title,
        variant === 'warning' && styles.titleWarning,
        variant === 'error' && styles.titleError,
    ]
}

/**
 * Builds the message style array for the Alert component
 */
export const useAlertMessageStyles = ({
    variant = 'info',
}: Pick<AlertProps, 'variant'>): StyleProp<TextStyle> => {
    return [
        styles.message,
        variant === 'warning' && styles.messageWarning,
        variant === 'error' && styles.messageError,
    ]
}
