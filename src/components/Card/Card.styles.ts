import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    base: {
        borderRadius: theme.roundness,
        overflow: 'hidden',
    },
    elevated: {
        backgroundColor: theme.colors.card,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    outlined: {
        backgroundColor: theme.colors.card,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    filled: {
        backgroundColor: theme.colors.card,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        gap: theme.spacing.md,
    },
    headerTextContainer: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.typography,
    },
    headerSubtitle: {
        fontSize: 14,
        color: theme.colors.typographySecondary,
        marginTop: 2,
    },
    content: {
        padding: theme.spacing.md,
    },
}))
