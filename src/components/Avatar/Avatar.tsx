import React from 'react'
import { Image, Text, View } from 'react-native'
import { useAvatarContainerStyles, useAvatarInitials, useAvatarTextStyles } from './Avatar.hooks'
import { styles } from './Avatar.styles'
import type { AvatarProps } from './Avatar.types'

/**
 * A themed avatar component for displaying user images or initials
 */
const Avatar: React.FC<AvatarProps> = React.memo(({
    source,
    initials,
    size = 'md',
    fallbackIcon,
    style,
}) => {
    const containerStyle = useAvatarContainerStyles({ size, style })
    const textStyle = useAvatarTextStyles({ size })
    const displayInitials = useAvatarInitials(initials)

    return (
        <View style={containerStyle}>
            {source ? (
                <Image source={source} style={styles.image} />
            ) : displayInitials ? (
                <Text style={textStyle}>{displayInitials}</Text>
            ) : (
                fallbackIcon
            )}
        </View>
    )
})

Avatar.displayName = 'Avatar'

export default Avatar
