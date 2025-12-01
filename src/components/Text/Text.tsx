import React from 'react'
import { Text as RNText } from 'react-native'
import { useTextStyles } from './Text.hooks'
import type { TextProps } from './Text.types'

/**
 * A themed text component with variant and weight support
 */
const Text: React.FC<TextProps> = React.memo(({
    variant = 'body',
    weight = 'regular',
    secondary = false,
    color,
    style,
    children,
    ...rest
}) => {
    const textStyle = useTextStyles({ variant, weight, secondary, color, style })

    return (
        <RNText style={textStyle} {...rest}>
            {children}
        </RNText>
    )
})

Text.displayName = 'Text'

export default Text
