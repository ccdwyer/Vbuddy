import { StyleSheet } from 'react-native-unistyles'
import { AVATAR_SIZES } from '../Avatar/Avatar.styles'

export const styles = StyleSheet.create(theme => ({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        borderWidth: 2,
        borderColor: theme.colors.background,
        borderRadius: 999,
    },
    avatarWrapperStacked: {
        marginLeft: -12,
    },
    overflowContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary,
        borderWidth: 2,
        borderColor: theme.colors.background,
        marginLeft: -12,
    },
    overflowSm: {
        width: AVATAR_SIZES.sm,
        height: AVATAR_SIZES.sm,
        borderRadius: AVATAR_SIZES.sm / 2,
    },
    overflowMd: {
        width: AVATAR_SIZES.md,
        height: AVATAR_SIZES.md,
        borderRadius: AVATAR_SIZES.md / 2,
    },
    overflowLg: {
        width: AVATAR_SIZES.lg,
        height: AVATAR_SIZES.lg,
        borderRadius: AVATAR_SIZES.lg / 2,
    },
    overflowXl: {
        width: AVATAR_SIZES.xl,
        height: AVATAR_SIZES.xl,
        borderRadius: AVATAR_SIZES.xl / 2,
    },
    overflowText: {
        fontWeight: '600',
        color: theme.colors.primaryForeground,
    },
    overflowTextSm: {
        fontSize: 10,
    },
    overflowTextMd: {
        fontSize: 12,
    },
    overflowTextLg: {
        fontSize: 14,
    },
    overflowTextXl: {
        fontSize: 16,
    },
}))
