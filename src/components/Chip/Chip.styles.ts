import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xs + 2,
        paddingHorizontal: theme.spacing.md,
        borderRadius: 999,
        gap: theme.spacing.xs,
    },
    filled: {
        backgroundColor: theme.colors.secondary,
    },
    filledSelected: {
        backgroundColor: theme.colors.primary,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    outlineSelected: {
        borderColor: theme.colors.primary,
        backgroundColor: theme.colors.primary,
    },
    text: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.typography,
    },
    textSelected: {
        color: theme.colors.primaryForeground,
    },
}))
