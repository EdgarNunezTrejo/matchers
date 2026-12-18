import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Text } from '../Text';

export type BadgeTone = 'live' | 'public' | 'private' | 'primary' | 'neutral';

type BadgeProps = {
    label: string;
    tone?: BadgeTone;
    style?: StyleProp<ViewStyle>;
};

/** Small uppercase status pill (LIVE, PUBLIC, PRIVATE, SCHEDULED, PLAYED, Leader...). */
const Badge: React.FC<BadgeProps> = ({ label, tone = 'neutral', style }) => {
    const theme = useTheme();
    const tones = {
        live: { bg: theme.error.container, fg: theme.error.onContainer },
        public: { bg: theme.secondary.container, fg: theme.secondary.onContainer },
        private: { bg: theme.tertiary.container, fg: theme.tertiary.onContainer },
        primary: { bg: theme.primary.container, fg: theme.primary.onContainer },
        neutral: { bg: theme.surface.containerHighest, fg: theme.text.secondary },
    } as const;
    const { bg, fg } = tones[tone];

    return (
        <View
            style={[
                { backgroundColor: bg, borderRadius: Radius.full, paddingHorizontal: Spacing.xs, paddingVertical: 2, alignSelf: 'flex-start' },
                style,
            ]}
        >
            <Text variant="labelSm" color={fg}>
                {label.toUpperCase()}
            </Text>
        </View>
    );
};

export default Badge;
