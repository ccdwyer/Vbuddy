import type { StyleProp, ViewStyle } from 'react-native'
import type { ReactNode } from 'react'

export type DividerOrientation = 'horizontal' | 'vertical'

export interface DividerProps {
    /** The orientation of the divider */
    orientation?: DividerOrientation
    /** Optional label to display in the center */
    label?: ReactNode
    /** Custom style override */
    style?: StyleProp<ViewStyle>
}
