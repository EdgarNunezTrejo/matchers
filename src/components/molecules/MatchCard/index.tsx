import { Badge, BadgeTone, Button, Card, Icon, Text } from '@/components/atoms';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatDay, formatTime, liveMinute } from '@/lib/format';
import type { Match } from '@/types/api';
import { View } from 'react-native';
import TeamAvatar from '../TeamAvatar';

type MatchCardProps = {
    match: Match;
    onPress?: () => void;
    /** Featured card on Home: highlighted border + "View Match Details" button. */
    featured?: boolean;
};

const statusBadge = (match: Match): { label: string; tone: BadgeTone } | null => {
    switch (match.status) {
        case 'InProgress':
            return { label: 'Live', tone: 'live' };
        case 'Played':
            return { label: 'Played', tone: 'neutral' };
        case 'Cancelled':
            return { label: 'Cancelled', tone: 'neutral' };
        default: {
            const hoursAway = (new Date(match.scheduledDate).getTime() - Date.now()) / 3_600_000;
            return hoursAway >= 0 && hoursAway <= 3 ? { label: 'Live soon', tone: 'live' } : { label: 'Scheduled', tone: 'primary' };
        }
    }
};

const MatchCard: React.FC<MatchCardProps> = ({ match, onPress, featured }) => {
    const theme = useTheme();
    const badge = statusBadge(match);
    const showScore = match.status === 'InProgress' || match.status === 'Played';
    const minute = liveMinute(match);

    return (
        <Card highlighted={featured} onPress={featured ? undefined : onPress} accessibilityLabel={`${match.homeTeamName} vs ${match.awayTeamName}`}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.xs }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.base, flex: 1 }}>
                    <Icon name="calendar" size={14} color={theme.text.tertiary} />
                    <Text variant="labelMd" color={theme.text.tertiary} numberOfLines={1}>
                        {`${formatDay(match.scheduledDate)} • ${formatTime(match.scheduledDate)}`}
                        {match.venue ? ` · ${match.venue}` : ''}
                    </Text>
                </View>
                {badge && <Badge label={badge.label} tone={badge.tone} />}
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
                <View style={{ flex: 1, alignItems: 'center', gap: Spacing.base }}>
                    <TeamAvatar name={match.homeTeamName} logoUrl={match.homeTeamLogoUrl} />
                    <Text variant="bodyMd" numberOfLines={1} style={{ textAlign: 'center' }}>
                        {match.homeTeamName || '—'}
                    </Text>
                </View>

                <View style={{ alignItems: 'center', minWidth: 72 }}>
                    {showScore ? (
                        <Text variant="headlineMd">{`${match.homeScore} - ${match.awayScore}`}</Text>
                    ) : (
                        <Text variant="labelMd" color={theme.text.tertiary}>
                            VS
                        </Text>
                    )}
                    {minute && (
                        <Text variant="labelSm" color={theme.error.default}>
                            {minute}
                        </Text>
                    )}
                </View>

                <View style={{ flex: 1, alignItems: 'center', gap: Spacing.base }}>
                    <TeamAvatar name={match.awayTeamName} logoUrl={match.awayTeamLogoUrl} />
                    <Text variant="bodyMd" numberOfLines={1} style={{ textAlign: 'center' }}>
                        {match.awayTeamName || '—'}
                    </Text>
                </View>
            </View>

            {featured && onPress && (
                <Button onPress={onPress}>View Match Details</Button>
            )}
        </Card>
    );
};

export default MatchCard;
