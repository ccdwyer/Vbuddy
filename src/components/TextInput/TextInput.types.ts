import type { TextInputProps as RNTextInputProps, StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export interface TextInputProps extends RNTextInputProps {
    /** Label text displayed above the input */
    label?: string
    /** Error message to display */
    error?: string
    /** Helper text displayed below the input */
    helperText?: string
    /** Icon or element to display on the right side */
    rightIcon?: ReactNode
    /** Icon or element to display on the left side */
    leftIcon?: ReactNode
    /** Container style override */
    containerStyle?: StyleProp<ViewStyle>
}
