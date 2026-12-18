import { Badge, Button, Card, Icon, Text, sportIcon } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatShortDate } from '@/lib/format';
import type { League } from '@/types/api';
import { View } from 'react-native';

const SportBadgeIcon: React.FC<{ slug?: string; size?: number }> = ({ slug, size = 40 }) => {
    const theme = useTheme();
    return (
        <View
            style={{
                width: size,
                height: size,
                borderRadius: Radius.lg,
                backgroundColor: theme.primary.container,
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Icon name={sportIcon(slug)} size={size * 0.55} color={theme.primary.onContainer} />
        </View>
    );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => {
    const theme = useTheme();
    return (
        <View style={{ gap: 2 }}>
            <Text variant="labelSm" color={theme.text.tertiary}>
                {label.toUpperCase()}
            </Text>
            <Text variant="bodyLg">{value}</Text>
        </View>
    );
};

type MyLeagueCardProps = {
    league?: League;
    leagueName: string;
    sportSlug: string;
    teamName: string;
    onPress: () => void;
};

/** Home → "My Leagues": horizontal card with the user's team in that league. */
export const MyLeagueCard: React.FC<MyLeagueCardProps> = ({ league, leagueName, sportSlug, teamName, onPress }) => {
    const theme = useTheme();
    return (
        <Card onPress={onPress} style={{ width: 240 }} accessibilityLabel={leagueName}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <SportBadgeIcon slug={sportSlug} />
                {league && <Badge label={league.isPublic ? 'Public' : 'Private'} tone={league.isPublic ? 'public' : 'private'} />}
            </View>
            <View style={{ gap: 2 }}>
                <Text variant="headlineSm" numberOfLines={1}>
                    {leagueName}
                </Text>
                <Text variant="labelMd" color={theme.text.tertiary}>
                    {league?.sportName ?? sportSlug}
                </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: Spacing.lg }}>
                <Stat label="Team" value={teamName} />
                {league && <Stat label="Participants" value={`${league.teamCount} Teams`} />}
            </View>
        </Card>
    );
};

type ExploreLeagueCardProps = {
    league: League;
    onPress: () => void;
};

/** Explore Leagues list item. */
export const ExploreLeagueCard: React.FC<ExploreLeagueCardProps> = ({ league, onPress }) => {
    const theme = useTheme();
    const full = league.teamCount >= league.maxTeams;
    return (
        <Card>
            <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' }}>
                <SportBadgeIcon slug={league.sportSlug} size={48} />
                <View style={{ flex: 1, gap: 2 }}>
                    <Text variant="headlineSm" numberOfLines={1}>
                        {league.name}
                    </Text>
                    <Text variant="labelMd" color={theme.text.tertiary} numberOfLines={1}>
                        {[league.sportName, league.season].filter(Boolean).join(' • ')}
                    </Text>
                </View>
                <Badge label={league.isPublic ? 'Public' : 'Private'} tone={league.isPublic ? 'public' : 'private'} />
            </View>
            <View style={{ flexDirection: 'row', gap: Spacing.xl }}>
                <Stat label="Teams" value={`${league.teamCount} / ${league.maxTeams}`} />
                <Stat label="Starts" value={formatShortDate(league.startDate)} />
                {full && <Badge label="Full" tone="neutral" style={{ alignSelf: 'center' }} />}
            </View>
            <Button variant={league.isPublic ? 'primary' : 'outline'} onPress={onPress}>
                View League
            </Button>
        </Card>
    );
};
