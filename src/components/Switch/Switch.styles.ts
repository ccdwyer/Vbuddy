import { StyleSheet } from 'react-native-unistyles'

const TRACK_WIDTH = 48
const TRACK_HEIGHT = 28
const THUMB_SIZE = 22
const THUMB_MARGIN = 3

export const SWITCH_DIMENSIONS = {
    trackWidth: TRACK_WIDTH,
    trackHeight: TRACK_HEIGHT,
    thumbSize: THUMB_SIZE,
    thumbMargin: THUMB_MARGIN,
    thumbTranslate: TRACK_WIDTH - THUMB_SIZE - THUMB_MARGIN * 2,
} as const

export const styles = StyleSheet.create(theme => ({
    track: {
        width: TRACK_WIDTH,
        height: TRACK_HEIGHT,
        borderRadius: TRACK_HEIGHT / 2,
        backgroundColor: theme.colors.gray[6],
        justifyContent: 'center',
        paddingHorizontal: THUMB_MARGIN,
    },
    trackOn: {
        backgroundColor: theme.colors.primary,
    },
    trackDisabled: {
        opacity: 0.5,
    },
    thumb: {
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: THUMB_SIZE / 2,
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
    },
}))
