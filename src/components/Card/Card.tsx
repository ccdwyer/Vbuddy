import React from 'react'
import { Pressable, Text, View } from 'react-native'
import { useCardContainerStyles } from './Card.hooks'
import { styles } from './Card.styles'
import type { CardContentProps, CardHeaderProps, CardProps } from './Card.types'

/**
 * A themed card container component
 */
const Card: React.FC<CardProps> = React.memo(({
    variant = 'elevated',
    children,
    style,
    onPress,
    ...rest
}) => {
    const containerStyle = useCardContainerStyles({ variant, style })

    if (onPress) {
        return (
            <Pressable style={containerStyle} onPress={onPress} {...rest}>
                {children}
            </Pressable>
        )
    }

    return <View style={containerStyle}>{children}</View>
})

Card.displayName = 'Card'

/**
 * Card header component with title, subtitle, and optional left/right elements
 */
const CardHeader: React.FC<CardHeaderProps> = React.memo(({
    title,
    subtitle,
    left,
    right,
    style,
}) => {
    return (
        <View style={[styles.header, style]}>
            {left}
            <View style={styles.headerTextContainer}>
                {title && <Text style={styles.headerTitle}>{title}</Text>}
                {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
            </View>
            {right}
        </View>
    )
})

CardHeader.displayName = 'CardHeader'

/**
 * Card content wrapper component
 */
const CardContent: React.FC<CardContentProps> = React.memo(({
    children,
    style,
}) => {
    return <View style={[styles.content, style]}>{children}</View>
})

CardContent.displayName = 'CardContent'

export default Card
export { CardHeader, CardContent }
