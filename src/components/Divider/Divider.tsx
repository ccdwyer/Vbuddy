import React from 'react'
import { Text, View } from 'react-native'
import { useDividerContainerStyles, useDividerLabelContainerStyles, useDividerLineStyles } from './Divider.hooks'
import { styles } from './Divider.styles'
import type { DividerProps } from './Divider.types'

/**
 * A themed divider/separator component
 */
const Divider: React.FC<DividerProps> = React.memo(({
    orientation = 'horizontal',
    label,
    style,
}) => {
    const containerStyle = useDividerContainerStyles({ orientation, style })
    const lineStyle = useDividerLineStyles({ orientation })
    const labelContainerStyle = useDividerLabelContainerStyles({ orientation })

    if (!label) {
        return <View style={lineStyle} />
    }

    return (
        <View style={containerStyle}>
            <View style={lineStyle} />
            <View style={labelContainerStyle}>
                {typeof label === 'string' ? (
                    <Text style={styles.label}>{label}</Text>
                ) : (
                    label
                )}
            </View>
            <View style={lineStyle} />
        </View>
    )
})

Divider.displayName = 'Divider'

export default Divider
