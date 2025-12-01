import { StyleSheet } from 'react-native-unistyles'

export const AVATAR_SIZES = {
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
} as const

export const styles = StyleSheet.create(theme => ({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary,
        overflow: 'hidden',
    },
    sm: {
        width: AVATAR_SIZES.sm,
        height: AVATAR_SIZES.sm,
        borderRadius: AVATAR_SIZES.sm / 2,
    },
    md: {
        width: AVATAR_SIZES.md,
        height: AVATAR_SIZES.md,
        borderRadius: AVATAR_SIZES.md / 2,
    },
    lg: {
        width: AVATAR_SIZES.lg,
        height: AVATAR_SIZES.lg,
        borderRadius: AVATAR_SIZES.lg / 2,
    },
    xl: {
        width: AVATAR_SIZES.xl,
        height: AVATAR_SIZES.xl,
        borderRadius: AVATAR_SIZES.xl / 2,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    initialsText: {
        fontWeight: '600',
        color: theme.colors.primaryForeground,
    },
    initialsTextSm: {
        fontSize: 12,
    },
    initialsTextMd: {
        fontSize: 14,
    },
    initialsTextLg: {
        fontSize: 16,
    },
    initialsTextXl: {
        fontSize: 20,
    },
}))
