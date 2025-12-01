import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'

export interface AvatarProps {
    /** Image source for the avatar */
    source?: ImageSourcePropType
    /** Fallback initials when no image is provided */
    initials?: string
    /** Size of the avatar */
    size?: AvatarSize
    /** Custom icon to display when no image or initials */
    fallbackIcon?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
