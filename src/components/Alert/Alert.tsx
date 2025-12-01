import React from 'react'
import { Text, View } from 'react-native'
import { useAlertContainerStyles, useAlertMessageStyles, useAlertTitleStyles } from './Alert.hooks'
import { styles } from './Alert.styles'
import type { AlertProps } from './Alert.types'

/**
 * A themed alert/callout component for displaying messages
 */
const Alert: React.FC<AlertProps> = React.memo(({
    variant = 'info',
    title,
    children,
    icon,
    style,
}) => {
    const containerStyle = useAlertContainerStyles({ variant, style })
    const titleStyle = useAlertTitleStyles({ variant })
    const messageStyle = useAlertMessageStyles({ variant })

    return (
        <View style={containerStyle}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <View style={styles.contentContainer}>
                {title && <Text style={titleStyle}>{title}</Text>}
                {typeof children === 'string' ? (
                    <Text style={messageStyle}>{children}</Text>
                ) : (
                    children
                )}
            </View>
        </View>
    )
})

Alert.displayName = 'Alert'

export default Alert
