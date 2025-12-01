import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: theme.spacing.md,
        borderRadius: theme.roundness,
        borderWidth: 1,
        gap: theme.spacing.sm,
    },
    info: {
        backgroundColor: theme.colors.secondary,
        borderColor: theme.colors.border,
    },
    success: {
        backgroundColor: `${theme.colors.primary}15`,
        borderColor: theme.colors.primary,
    },
    warning: {
        backgroundColor: theme.colors.warning.background,
        borderColor: theme.colors.warning.border,
    },
    error: {
        backgroundColor: theme.colors.error.background,
        borderColor: theme.colors.error.border,
    },
    iconContainer: {
        marginTop: 2,
    },
    contentContainer: {
        flex: 1,
        gap: theme.spacing.xs,
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.typography,
    },
    titleWarning: {
        color: theme.colors.warning.text,
    },
    titleError: {
        color: theme.colors.error.text,
    },
    message: {
        fontSize: 14,
        color: theme.colors.typographySecondary,
    },
    messageWarning: {
        color: theme.colors.warning.text,
    },
    messageError: {
        color: theme.colors.error.text,
    },
}))
