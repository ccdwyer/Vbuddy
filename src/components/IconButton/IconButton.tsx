import React from 'react'
import { Pressable } from 'react-native'
import { useIconButtonStyles } from './IconButton.hooks'
import type { IconButtonProps } from './IconButton.types'

/**
 * A themed icon button component
 */
const IconButton: React.FC<IconButtonProps> = React.memo(({
    icon,
    variant = 'ghost',
    size = 'md',
    selected = false,
    disabled = false,
    style,
    ...rest
}) => {
    const buttonStyle = useIconButtonStyles({ variant, size, selected, disabled, style })

    return (
        <Pressable style={buttonStyle} disabled={disabled} {...rest}>
            {icon}
        </Pressable>
    )
})

IconButton.displayName = 'IconButton'

export default IconButton
