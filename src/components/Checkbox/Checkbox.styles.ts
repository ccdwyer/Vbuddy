import { StyleSheet } from 'react-native-unistyles'

const CHECKBOX_SIZE = 20

export const styles = StyleSheet.create(theme => ({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.sm,
    },
    checkbox: {
        width: CHECKBOX_SIZE,
        height: CHECKBOX_SIZE,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    checkboxDisabled: {
        opacity: 0.5,
    },
    checkmark: {
        color: theme.colors.primaryForeground,
        fontSize: 14,
        fontWeight: '700',
    },
    label: {
        fontSize: 14,
        color: theme.colors.typography,
        flex: 1,
    },
    labelDisabled: {
        opacity: 0.5,
    },
}))
