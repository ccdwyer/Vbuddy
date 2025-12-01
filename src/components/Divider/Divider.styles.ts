import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(theme => ({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    containerVertical: {
        flexDirection: 'column',
        alignSelf: 'stretch',
    },
    line: {
        flex: 1,
        height: StyleSheet.hairlineWidth,
        backgroundColor: theme.colors.border,
    },
    lineVertical: {
        flex: 1,
        width: StyleSheet.hairlineWidth,
        height: '100%',
        backgroundColor: theme.colors.border,
    },
    labelContainer: {
        paddingHorizontal: theme.spacing.md,
    },
    labelContainerVertical: {
        paddingVertical: theme.spacing.md,
    },
    label: {
        fontSize: 12,
        color: theme.colors.typographySecondary,
        textTransform: 'uppercase',
    },
}))
