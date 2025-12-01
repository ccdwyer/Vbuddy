import React from 'react'
import { Pressable, Text } from 'react-native'
import { useChipContainerStyles, useChipTextStyles } from './Chip.hooks'
import type { ChipProps } from './Chip.types'

/**
 * A themed chip/tag component for filters and selections
 */
const Chip: React.FC<ChipProps> = React.memo(({
    variant = 'outline',
    children,
    selected = false,
    icon,
    style,
    ...rest
}) => {
    const containerStyle = useChipContainerStyles({ variant, selected, style })
    const textStyle = useChipTextStyles({ selected })

    return (
        <Pressable style={containerStyle} {...rest}>
            {icon}
            {typeof children === 'string' ? (
                <Text style={textStyle}>{children}</Text>
            ) : (
                children
            )}
        </Pressable>
    )
})

Chip.displayName = 'Chip'

export default Chip
