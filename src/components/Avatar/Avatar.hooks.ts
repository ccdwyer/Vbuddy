import { useMemo } from 'react'
import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './Avatar.styles'
import type { AvatarProps, AvatarSize } from './Avatar.types'

/**
 * Builds the container style array for the Avatar component
 */
export const useAvatarContainerStyles = ({
    size = 'md',
    style,
}: Pick<AvatarProps, 'size' | 'style'>): StyleProp<ViewStyle> => {
    const sizeStyle = styles[size as AvatarSize]

    return [
        styles.container,
        sizeStyle,
        style,
    ]
}

/**
 * Builds the initials text style array for the Avatar component
 */
export const useAvatarTextStyles = ({
    size = 'md',
}: Pick<AvatarProps, 'size'>): StyleProp<TextStyle> => {
    const textSizeKey = `initialsText${size.charAt(0).toUpperCase()}${size.slice(1)}` as 'initialsTextSm' | 'initialsTextMd' | 'initialsTextLg' | 'initialsTextXl'

    return [
        styles.initialsText,
        styles[textSizeKey],
    ]
}

/**
 * Extracts initials from a name string
 */
export const useAvatarInitials = (initials?: string): string => {
    return useMemo(() => {
        if (!initials) return ''
        const parts = initials.trim().split(' ')
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        }
        return initials.slice(0, 2).toUpperCase()
    }, [initials])
}
