import { useMemo } from 'react'
import type { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { styles } from './AvatarGroup.styles'
import type { AvatarGroupItem, AvatarGroupProps } from './AvatarGroup.types'

/**
 * Computes the visible avatars and overflow count
 */
export const useAvatarGroupItems = (
    avatars: AvatarGroupItem[],
    max: number
): { visible: AvatarGroupItem[]; overflow: number } => {
    return useMemo(() => {
        if (avatars.length <= max) {
            return { visible: avatars, overflow: 0 }
        }
        return {
            visible: avatars.slice(0, max),
            overflow: avatars.length - max,
        }
    }, [avatars, max])
}

/**
 * Builds the overflow container style array
 */
export const useOverflowContainerStyles = ({
    size = 'md',
}: Pick<AvatarGroupProps, 'size'>): StyleProp<ViewStyle> => {
    const sizeKey = `overflow${size.charAt(0).toUpperCase()}${size.slice(1)}` as 'overflowSm' | 'overflowMd' | 'overflowLg' | 'overflowXl'

    return [
        styles.overflowContainer,
        styles[sizeKey],
    ]
}

/**
 * Builds the overflow text style array
 */
export const useOverflowTextStyles = ({
    size = 'md',
}: Pick<AvatarGroupProps, 'size'>): StyleProp<TextStyle> => {
    const textSizeKey = `overflowText${size.charAt(0).toUpperCase()}${size.slice(1)}` as 'overflowTextSm' | 'overflowTextMd' | 'overflowTextLg' | 'overflowTextXl'

    return [
        styles.overflowText,
        styles[textSizeKey],
    ]
}
