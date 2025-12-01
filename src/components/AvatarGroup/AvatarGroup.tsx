import React from 'react'
import { Text, View } from 'react-native'
import Avatar from '../Avatar'
import { useAvatarGroupItems, useOverflowContainerStyles, useOverflowTextStyles } from './AvatarGroup.hooks'
import { styles } from './AvatarGroup.styles'
import type { AvatarGroupProps } from './AvatarGroup.types'

/**
 * A component for displaying a group of stacked avatars
 */
const AvatarGroup: React.FC<AvatarGroupProps> = React.memo(({
    avatars,
    size = 'md',
    max = 5,
    style,
}) => {
    const { visible, overflow } = useAvatarGroupItems(avatars, max)
    const overflowContainerStyle = useOverflowContainerStyles({ size })
    const overflowTextStyle = useOverflowTextStyles({ size })

    return (
        <View style={[styles.container, style]}>
            {visible.map((avatar, index) => (
                <View
                    key={avatar.key}
                    style={[
                        styles.avatarWrapper,
                        index > 0 && styles.avatarWrapperStacked,
                    ]}
                >
                    <Avatar
                        source={avatar.source}
                        initials={avatar.initials}
                        fallbackIcon={avatar.fallbackIcon}
                        size={size}
                    />
                </View>
            ))}
            {overflow > 0 && (
                <View style={overflowContainerStyle}>
                    <Text style={overflowTextStyle}>+{overflow}</Text>
                </View>
            )}
        </View>
    )
})

AvatarGroup.displayName = 'AvatarGroup'

export default AvatarGroup
