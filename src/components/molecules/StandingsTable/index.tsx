import { Icon, Text } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { StandingRow } from '@/types/api';
import { View } from 'react-native';

type StandingsTableProps = {
    rows: StandingRow[];
    /** Teams the user plays on, highlighted with a star. */
    myTeamIds?: string[];
};

const COLS = [
    { key: 'played', label: 'PJ' },
    { key: 'won', label: 'W' },
    { key: 'drawn', label: 'D' },
    { key: 'lost', label: 'L' },
    { key: 'points', label: 'Pts' },
] as const;

const StandingsTable: React.FC<StandingsTableProps> = ({ rows, myTeamIds = [] }) => {
    const theme = useTheme();

    const Cell: React.FC<{ children: React.ReactNode; strong?: boolean; color?: string }> = ({ children, strong, color }) => (
        <Text variant={strong ? 'labelMd' : 'bodyMd'} color={color} style={{ width: 32, textAlign: 'center' }}>
            {children}
        </Text>
    );

    return (
        <View style={{ borderWidth: 0.5, borderColor: theme.outline.variant, borderRadius: Radius.lg, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: Spacing.sm, backgroundColor: theme.surface.containerHigh }}>
                <Text variant="labelSm" color={theme.text.tertiary} style={{ width: 24 }}>#</Text>
                <Text variant="labelSm" color={theme.text.tertiary} style={{ flex: 1 }}>TEAM</Text>
                {COLS.map((c) => (
                    <Text key={c.key} variant="labelSm" color={theme.text.tertiary} style={{ width: 32, textAlign: 'center' }}>
                        {c.label.toUpperCase()}
                    </Text>
                ))}
            </View>
            {rows.map((row, i) => {
                const mine = myTeamIds.includes(row.teamId);
                return (
                    <View
                        key={row.teamId}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: Spacing.sm,
                            backgroundColor: mine ? theme.surface.containerHighest : i % 2 ? theme.surface.containerLow : theme.surface.container,
                            borderLeftWidth: mine ? 2 : 0,
                            borderLeftColor: theme.primary.default,
                        }}
                    >
                        <Text variant="labelMd" color={theme.text.tertiary} style={{ width: 24 }}>
                            {row.position}
                        </Text>
                        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: Spacing.base }}>
                            {mine && <Icon name="star" size={14} color={theme.primary.default} />}
                            <Text variant="bodyMd" numberOfLines={1} style={{ flexShrink: 1 }}>
                                {row.teamName}
                            </Text>
                        </View>
                        <Cell>{row.played}</Cell>
                        <Cell>{row.won}</Cell>
                        <Cell>{row.drawn}</Cell>
                        <Cell>{row.lost}</Cell>
                        <Cell strong color={theme.primary.default}>{row.points}</Cell>
                    </View>
                );
            })}
        </View>
    );
};

export default StandingsTable;
