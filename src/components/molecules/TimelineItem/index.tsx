import { Icon, IconName, Text } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { MatchEvent } from '@/types/api';
import { View } from 'react-native';

type TimelineItemProps = {
    event: MatchEvent;
    playerName?: string;
    teamName?: string;
    sportSlug?: string;
    isLast?: boolean;
};

const eventLabel = (e: MatchEvent) => {
    if (e.type === 'Card') return `${e.cardColor ?? ''} Card`.trim();
    if (e.type === 'Point') return e.points > 1 ? `${e.points} Points` : 'Point';
    return e.type;
};

const TimelineItem: React.FC<TimelineItemProps> = ({ event, playerName, teamName, sportSlug, isLast }) => {
    const theme = useTheme();

    const icon: IconName =
        event.type === 'Card' ? 'card'
            : event.type === 'Substitution' ? 'swap'
                : event.type === 'Foul' ? 'whistle'
                    : sportSlug === 'basketball' ? 'basketball' : 'soccer';
    const iconColor =
        event.type === 'Card'
            ? event.cardColor === 'Red' ? theme.match.redCard : theme.match.yellowCard
            : event.points > 0 ? theme.primary.default : theme.text.tertiary;

    const title = [event.minute != null ? `${event.minute}'` : null, eventLabel(event)].filter(Boolean).join(' ');
    const caption = event.description ?? teamName;

    return (
        <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
            <View style={{ alignItems: 'center' }}>
                <View
                    style={{
                        width: 32,
                        height: 32,
                        borderRadius: Radius.full,
                        backgroundColor: theme.surface.containerHigh,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Icon name={icon} size={16} color={iconColor} />
                </View>
                {!isLast && <View style={{ flex: 1, width: 1, backgroundColor: theme.outline.variant, marginVertical: 2 }} />}
            </View>
            <View style={{ flex: 1, paddingBottom: Spacing.md, gap: 2 }}>
                <Text variant="labelMd" color={theme.primary.default}>
                    {title.toUpperCase()}
                </Text>
                {playerName && <Text variant="bodyLg">{playerName}</Text>}
                {caption && (
                    <Text variant="bodyMd" color={theme.text.secondary}>
                        {caption}
                    </Text>
                )}
            </View>
        </View>
    );
};

export default TimelineItem;
