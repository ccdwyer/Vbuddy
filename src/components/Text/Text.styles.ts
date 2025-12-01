import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    base: {
        color: theme.colors.typography,
    },
    secondary: {
        color: theme.colors.typographySecondary,
    },
    // Variants
    body: {
        fontSize: 16,
        lineHeight: 24,
    },
    heading: {
        fontSize: 24,
        lineHeight: 32,
    },
    label: {
        fontSize: 14,
        lineHeight: 20,
    },
    caption: {
        fontSize: 12,
        lineHeight: 16,
    },
    // Weights
    regular: {
        fontWeight: '400',
    },
    medium: {
        fontWeight: '500',
    },
    semibold: {
        fontWeight: '600',
    },
    bold: {
        fontWeight: '700',
    },
}))
