import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: theme.roundness,
        gap: theme.spacing.sm,
    },
    fullWidth: {
        width: '100%',
    },
    disabled: {
        opacity: 0.5,
    },
    // Sizes
    sm: {
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        minHeight: 32,
    },
    md: {
        paddingVertical: theme.spacing.sm + 4,
        paddingHorizontal: theme.spacing.lg,
        minHeight: 40,
    },
    lg: {
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.xl,
        minHeight: 48,
    },
    // Variants
    primary: {
        backgroundColor: theme.colors.primary,
    },
    secondary: {
        backgroundColor: theme.colors.secondary,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    // Text styles
    textBase: {
        fontWeight: '600',
    },
    textSm: {
        fontSize: 14,
    },
    textMd: {
        fontSize: 16,
    },
    textLg: {
        fontSize: 18,
    },
    textPrimary: {
        color: theme.colors.primaryForeground,
    },
    textSecondary: {
        color: theme.colors.typography,
    },
    textOutline: {
        color: theme.colors.typography,
    },
    textGhost: {
        color: theme.colors.typography,
    },
}))
