import FontAwesome from '@react-native-vector-icons/fontawesome'
import React, { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import {
    Alert,
    Avatar,
    AvatarGroup,
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    Chip,
    Divider,
    IconButton,
    Switch,
    Text,
    TextInput,
} from '@/components'

export default function KitchenSinkScreen() {
    const insets = useSafeAreaInsets()
    const { theme } = useUnistyles()
    const [switchValue, setSwitchValue] = useState(false)
    const [switchValue2, setSwitchValue2] = useState(true)
    const [checkboxStates, setCheckboxStates] = useState({
        item1: false,
        item2: true,
        item3: true,
    })
    const [selectedChip, setSelectedChip] = useState<string | null>('chip2')
    const [inputValue, setInputValue] = useState('')

    const toggleCheckbox = (key: keyof typeof checkboxStates) => {
        setCheckboxStates(prev => ({ ...prev, [key]: !prev[key] }))
    }

    const avatarData = [
        { key: '1', initials: 'EA' },
        { key: '2', initials: 'JD' },
        { key: '3', initials: 'V' },
        { key: '4', initials: 'BG' },
        { key: '5', initials: 'MK' },
        { key: '6', initials: 'TS' },
    ]

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={[
                styles.content,
                { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 },
            ]}
        >
            <Text variant="heading" weight="bold">Kitchen Sink</Text>
            <Text secondary>A showcase of all UI components</Text>

            {/* Typography Section */}
            <SectionTitle>Typography</SectionTitle>
            <View style={styles.section}>
                <Text variant="heading" weight="bold">Heading Bold</Text>
                <Text variant="heading" weight="semibold">Heading Semibold</Text>
                <Text variant="heading">Heading Regular</Text>
                <Divider style={styles.dividerSmall} />
                <Text variant="body" weight="bold">Body Bold</Text>
                <Text variant="body" weight="semibold">Body Semibold</Text>
                <Text variant="body" weight="medium">Body Medium</Text>
                <Text variant="body">Body Regular</Text>
                <Divider style={styles.dividerSmall} />
                <Text variant="label" weight="semibold">Label Semibold</Text>
                <Text variant="label">Label Regular</Text>
                <Divider style={styles.dividerSmall} />
                <Text variant="caption">Caption Regular</Text>
                <Text variant="caption" secondary>Caption Secondary</Text>
            </View>

            {/* Button Section */}
            <SectionTitle>Buttons</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Variants</Text>
                <View style={styles.row}>
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                </View>
                <View style={styles.row}>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Sizes</Text>
                <View style={styles.row}>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>States</Text>
                <View style={styles.row}>
                    <Button loading>Loading</Button>
                    <Button disabled>Disabled</Button>
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Full Width</Text>
                <Button fullWidth>Full Width Button</Button>
            </View>

            {/* TextInput Section */}
            <SectionTitle>Text Inputs</SectionTitle>
            <View style={styles.section}>
                <TextInput
                    label="Full name"
                    placeholder="Enter your name"
                    value={inputValue}
                    onChangeText={setInputValue}
                />
                <TextInput
                    label="Email"
                    placeholder="Enter your email address"
                    keyboardType="email-address"
                />
                <TextInput
                    label="Password"
                    placeholder="Enter your password"
                    secureTextEntry
                />
                <TextInput
                    label="With Error"
                    placeholder="Enter something"
                    error="This field is required"
                />
                <TextInput
                    label="With Helper Text"
                    placeholder="Enter something"
                    helperText="This is some helpful information"
                />
            </View>

            {/* Chips Section */}
            <SectionTitle>Chips</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Outline (Selectable)</Text>
                <View style={styles.row}>
                    <Chip
                        selected={selectedChip === 'chip1'}
                        onPress={() => setSelectedChip('chip1')}
                    >
                        Fully-featured
                    </Chip>
                    <Chip
                        selected={selectedChip === 'chip2'}
                        onPress={() => setSelectedChip('chip2')}
                    >
                        Built with Radix
                    </Chip>
                    <Chip
                        selected={selectedChip === 'chip3'}
                        onPress={() => setSelectedChip('chip3')}
                    >
                        Open source
                    </Chip>
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Filled Variant</Text>
                <View style={styles.row}>
                    <Chip variant="filled">Default</Chip>
                    <Chip variant="filled" selected>Selected</Chip>
                </View>
            </View>

            {/* Avatar Section */}
            <SectionTitle>Avatars</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Sizes</Text>
                <View style={styles.row}>
                    <Avatar size="sm" initials="SM" />
                    <Avatar size="md" initials="MD" />
                    <Avatar size="lg" initials="LG" />
                    <Avatar size="xl" initials="XL" />
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>With Initials</Text>
                <View style={styles.row}>
                    <Avatar initials="Emily Adams" />
                    <Avatar initials="V" />
                    <Avatar initials="BG" />
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Avatar Group</Text>
                <AvatarGroup avatars={avatarData} max={5} />
                <View style={styles.spacerSmall} />
                <AvatarGroup avatars={avatarData} max={3} size="lg" />
            </View>

            {/* Icon Buttons Section */}
            <SectionTitle>Icon Buttons</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Variants</Text>
                <View style={styles.row}>
                    <IconButton icon={<FontAwesome name="star" size={18} color={theme.colors.typography} />} variant="filled" />
                    <IconButton icon={<FontAwesome name="bookmark" size={18} color={theme.colors.typography} />} variant="outline" />
                    <IconButton icon={<FontAwesome name="heart" size={18} color={theme.colors.typography} />} variant="ghost" />
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Selected State</Text>
                <View style={styles.row}>
                    <IconButton icon={<FontAwesome name="star" size={18} color={theme.colors.primaryForeground} />} variant="filled" selected />
                    <IconButton icon={<FontAwesome name="bookmark" size={18} color={theme.colors.primaryForeground} />} variant="outline" selected />
                    <IconButton icon={<FontAwesome name="heart" size={18} color={theme.colors.primaryForeground} />} variant="ghost" selected />
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Sizes</Text>
                <View style={styles.row}>
                    <IconButton icon={<FontAwesome name="star" size={14} color={theme.colors.typography} />} size="sm" variant="outline" />
                    <IconButton icon={<FontAwesome name="star" size={18} color={theme.colors.typography} />} size="md" variant="outline" />
                    <IconButton icon={<FontAwesome name="star" size={22} color={theme.colors.typography} />} size="lg" variant="outline" />
                </View>
            </View>

            {/* Switch Section */}
            <SectionTitle>Switches</SectionTitle>
            <View style={styles.section}>
                <View style={styles.switchRow}>
                    <Text>Off state</Text>
                    <Switch value={switchValue} onValueChange={setSwitchValue} />
                </View>
                <View style={styles.switchRow}>
                    <Text>On state</Text>
                    <Switch value={switchValue2} onValueChange={setSwitchValue2} />
                </View>
                <View style={styles.switchRow}>
                    <Text secondary>Disabled</Text>
                    <Switch value={false} disabled />
                </View>
            </View>

            {/* Checkbox Section */}
            <SectionTitle>Checkboxes</SectionTitle>
            <View style={styles.section}>
                <Checkbox
                    checked={checkboxStates.item1}
                    onCheckedChange={() => toggleCheckbox('item1')}
                    label="Respond to comment #384 from Travis"
                />
                <Checkbox
                    checked={checkboxStates.item2}
                    onCheckedChange={() => toggleCheckbox('item2')}
                    label="Close Q2 finances"
                />
                <Checkbox
                    checked={checkboxStates.item3}
                    onCheckedChange={() => toggleCheckbox('item3')}
                    label="Review invoice #3456"
                />
                <Checkbox
                    checked={false}
                    disabled
                    label="Disabled checkbox"
                />
            </View>

            {/* Alert Section */}
            <SectionTitle>Alerts</SectionTitle>
            <View style={styles.section}>
                <Alert variant="info" icon={<FontAwesome name="info-circle" size={16} color={theme.colors.typography} />}>
                    Please upgrade to the new version.
                </Alert>
                <Alert variant="success" icon={<FontAwesome name="check-circle" size={16} color={theme.colors.primary} />} title="Success!">
                    Your changes have been saved successfully.
                </Alert>
                <Alert variant="warning" icon={<FontAwesome name="exclamation-triangle" size={16} color={theme.colors.warning.text} />} title="Warning">
                    This action cannot be undone.
                </Alert>
                <Alert variant="error" icon={<FontAwesome name="times-circle" size={16} color={theme.colors.error.text} />} title="Error">
                    Something went wrong. Please try again.
                </Alert>
            </View>

            {/* Card Section */}
            <SectionTitle>Cards</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Elevated (default)</Text>
                <Card>
                    <CardHeader
                        title="Emily Adams"
                        subtitle="emily.adams@example.com"
                        left={<Avatar initials="EA" />}
                    />
                </Card>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Outlined</Text>
                <Card variant="outlined">
                    <CardHeader
                        title="Emily Adams"
                        subtitle="emily.adams@example.com"
                        left={<Avatar initials="EA" />}
                    />
                </Card>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Filled with Content</Text>
                <Card variant="filled">
                    <CardHeader title="Card Title" subtitle="Card subtitle" />
                    <CardContent>
                        <Text>
                            Susan Kare is an American graphic designer and artist, who contributed
                            interface elements and typefaces for the first Apple Macintosh personal
                            computer from 1983 to 1986.
                        </Text>
                    </CardContent>
                </Card>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Pressable Card</Text>
                <Card variant="outlined" onPress={() => {}}>
                    <CardContent>
                        <Text>Tap me! This is a pressable card.</Text>
                    </CardContent>
                </Card>
            </View>

            {/* Divider Section */}
            <SectionTitle>Dividers</SectionTitle>
            <View style={styles.section}>
                <Text variant="label" weight="semibold">Simple</Text>
                <View style={styles.dividerDemo}>
                    <Text>Content above</Text>
                    <Divider />
                    <Text>Content below</Text>
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>With Label</Text>
                <View style={styles.dividerDemo}>
                    <Divider label="OR" />
                </View>

                <Text variant="label" weight="semibold" style={styles.subsectionTitle}>Vertical</Text>
                <View style={styles.verticalDividerDemo}>
                    <Text>Left</Text>
                    <Divider orientation="vertical" />
                    <Text>Right</Text>
                </View>
            </View>

            {/* Combined Example */}
            <SectionTitle>Combined Example</SectionTitle>
            <View style={styles.section}>
                <Card variant="outlined">
                    <CardContent>
                        <Text variant="heading" weight="semibold">Sign up</Text>
                        <View style={styles.spacer} />
                        <TextInput label="Full name" placeholder="Enter your name" />
                        <TextInput label="Email" placeholder="Enter your email address" />
                        <TextInput label="Password" placeholder="Enter your password" secureTextEntry />
                        <View style={styles.spacer} />
                        <Button fullWidth>Create account</Button>
                        <View style={styles.spacer} />
                        <Divider label="OR" />
                        <View style={styles.spacer} />
                        <Button variant="outline" fullWidth>Continue with GitHub</Button>
                    </CardContent>
                </Card>
            </View>
        </ScrollView>
    )
}

const SectionTitle: React.FC<{ children: string }> = ({ children }) => (
    <View style={styles.sectionTitleContainer}>
        <Text variant="label" weight="bold" style={styles.sectionTitle}>{children}</Text>
        <Divider />
    </View>
)

const styles = StyleSheet.create(theme => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.md,
        gap: theme.spacing.md,
    },
    section: {
        gap: theme.spacing.sm,
    },
    sectionTitleContainer: {
        marginTop: theme.spacing.lg,
        gap: theme.spacing.xs,
    },
    sectionTitle: {
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: theme.colors.typographySecondary,
    },
    subsectionTitle: {
        marginTop: theme.spacing.sm,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
        alignItems: 'center',
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.xs,
    },
    dividerSmall: {
        marginVertical: theme.spacing.xs,
    },
    dividerDemo: {
        gap: theme.spacing.sm,
        paddingVertical: theme.spacing.sm,
    },
    verticalDividerDemo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
        height: 40,
    },
    spacer: {
        height: theme.spacing.md,
    },
    spacerSmall: {
        height: theme.spacing.sm,
    },
}))
