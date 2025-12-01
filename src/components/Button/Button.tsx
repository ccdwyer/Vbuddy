import React from 'react'
import { ActivityIndicator, Pressable, Text } from 'react-native'
import { useButtonContainerStyles, useButtonTextStyles } from './Button.hooks'
import type { ButtonProps } from './Button.types'

/**
 * A themed button component with variant and size support
 */
const Button: React.FC<ButtonProps> = React.memo(({
    variant = 'primary',
    size = 'md',
    children,
    icon,
    loading = false,
    fullWidth = false,
    disabled = false,
    style,
    ...rest
}) => {
    const containerStyle = useButtonContainerStyles({ variant, size, fullWidth, disabled: disabled || loading, style })
    const textStyle = useButtonTextStyles({ variant, size })

    return (
        <Pressable
            style={containerStyle}
            disabled={disabled || loading}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator size="small" color={variant === 'primary' ? '#000' : undefined} />
            ) : (
                <>
                    {icon}
                    {typeof children === 'string' ? (
                        <Text style={textStyle}>{children}</Text>
                    ) : (
                        children
                    )}
                </>
            )}
        </Pressable>
    )
})

Button.displayName = 'Button'

export default Button
