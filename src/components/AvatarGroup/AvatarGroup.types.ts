import type { StyleProp, ViewStyle } from 'react-native'
import type { AvatarProps, AvatarSize } from '../Avatar/Avatar.types'

export interface AvatarGroupItem extends Omit<AvatarProps, 'size' | 'style'> {
    /** Unique key for the avatar */
    key: string
}

export interface AvatarGroupProps {
    /** Array of avatar items to display */
    avatars: AvatarGroupItem[]
    /** Size of all avatars in the group */
    size?: AvatarSize
    /** Maximum number of avatars to show before "+N" */
    max?: number
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
