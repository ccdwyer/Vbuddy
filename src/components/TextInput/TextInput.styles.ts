import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    container: {
        gap: theme.spacing.xs,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.typography,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.input,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.roundness,
        paddingHorizontal: theme.spacing.md,
        minHeight: 44,
    },
    inputContainerFocused: {
        borderColor: theme.colors.primary,
    },
    inputContainerError: {
        borderColor: '#EF4444',
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: theme.colors.typography,
        paddingVertical: theme.spacing.sm + 2,
    },
    leftIconContainer: {
        marginRight: theme.spacing.sm,
    },
    rightIconContainer: {
        marginLeft: theme.spacing.sm,
    },
    helperText: {
        fontSize: 12,
        color: theme.colors.typographySecondary,
    },
    errorText: {
        fontSize: 12,
        color: '#EF4444',
    },
}))
