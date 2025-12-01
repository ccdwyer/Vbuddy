import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: theme.roundness,
    },
    disabled: {
        opacity: 0.5,
    },
    // Sizes
    sm: {
        width: 32,
        height: 32,
    },
    md: {
        width: 40,
        height: 40,
    },
    lg: {
        width: 48,
        height: 48,
    },
    // Variants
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
    ghost: {
        backgroundColor: 'transparent',
    },
    ghostSelected: {
        backgroundColor: theme.colors.primary,
    },
}))
