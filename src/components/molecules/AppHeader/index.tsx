import { Icon, IconName, Text } from '@/components/atoms';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

type Action = { icon: IconName; label: string; onPress: () => void };

type AppHeaderProps = {
    /** Defaults to the "Matchers" brand title. */
    title?: string;
    subtitle?: string;
    back?: boolean;
    action?: Action;
};

/** Top app bar from the designs: back arrow or brand, title, optional trailing action. */
const AppHeader: React.FC<AppHeaderProps> = ({ title, subtitle, back, action }) => {
    const theme = useTheme();
    const router = useRouter();

    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: Spacing.sm,
                paddingHorizontal: Spacing.containerPadding,
                paddingVertical: Spacing.sm,
                borderBottomWidth: 0.5,
                borderBottomColor: theme.outline.variant,
                backgroundColor: theme.background.primary,
            }}
        >
            {back && (
                <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back" hitSlop={8}>
                    <Icon name="back" color={theme.primary.default} />
                </Pressable>
            )}
            <View style={{ flex: 1 }}>
                <Text variant="headlineSm" color={title ? theme.text.primary : theme.primary.default} numberOfLines={1}>
                    {title ?? 'Matchers'}
                </Text>
                {subtitle && (
                    <Text variant="labelSm" color={theme.text.tertiary} numberOfLines={1}>
                        {subtitle}
                    </Text>
                )}
            </View>
            {action && (
                <Pressable onPress={action.onPress} accessibilityRole="button" accessibilityLabel={action.label} hitSlop={8}>
                    <Icon name={action.icon} color={theme.text.secondary} />
                </Pressable>
            )}
        </View>
    );
};

export default AppHeader;
