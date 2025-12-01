import React from 'react'
import { Animated, Pressable } from 'react-native'
import { useSwitchToggle, useSwitchTrackStyles } from './Switch.hooks'
import { styles, SWITCH_DIMENSIONS } from './Switch.styles'
import type { SwitchProps } from './Switch.types'

/**
 * A themed toggle switch component
 */
const Switch: React.FC<SwitchProps> = React.memo(({
    value = false,
    onValueChange,
    disabled = false,
    style,
}) => {
    const trackStyle = useSwitchTrackStyles({ value, disabled, style })
    const handlePress = useSwitchToggle(value, onValueChange, disabled)

    const translateX = React.useRef(new Animated.Value(value ? SWITCH_DIMENSIONS.thumbTranslate : 0)).current

    React.useEffect(() => {
        Animated.spring(translateX, {
            toValue: value ? SWITCH_DIMENSIONS.thumbTranslate : 0,
            useNativeDriver: true,
            bounciness: 4,
        }).start()
    }, [value, translateX])

    return (
        <Pressable
            style={trackStyle}
            onPress={handlePress}
            disabled={disabled}
            accessibilityRole="switch"
            accessibilityState={{ checked: value, disabled }}
        >
            <Animated.View
                style={[
                    styles.thumb,
                    { transform: [{ translateX }] },
                ]}
            />
        </Pressable>
    )
})

Switch.displayName = 'Switch'

export default Switch
