import { useState, useCallback } from 'react'
import type { NativeSyntheticEvent, TargetedEvent } from 'react-native'

type FocusEvent = NativeSyntheticEvent<TargetedEvent>

/**
 * Manages focus state for the TextInput component
 */
export const useTextInputFocus = (
    onFocus?: (e: FocusEvent) => void,
    onBlur?: (e: FocusEvent) => void
) => {
    const [isFocused, setIsFocused] = useState(false)

    const handleFocus = useCallback((e: FocusEvent) => {
        setIsFocused(true)
        onFocus?.(e)
    }, [onFocus])

    const handleBlur = useCallback((e: FocusEvent) => {
        setIsFocused(false)
        onBlur?.(e)
    }, [onBlur])

    return { isFocused, handleFocus, handleBlur }
}
