import { Badge, Text } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { initials } from '@/lib/format';
import type { Player } from '@/types/api';
import { View } from 'react-native';

const RosterItem: React.FC<{ player: Player; isMe?: boolean }> = ({ player, isMe }) => {
    const theme = useTheme();
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: Spacing.sm,
                paddingVertical: Spacing.sm,
                borderBottomWidth: 0.5,
                borderBottomColor: theme.outline.variant,
            }}
        >
            <View
                style={{
                    width: 40,
                    height: 40,
                    borderRadius: Radius.full,
                    backgroundColor: player.isLeader ? theme.primary.container : theme.surface.containerHighest,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Text variant="labelMd" color={player.isLeader ? theme.primary.onContainer : theme.text.secondary}>
                    {initials(player.name) || '?'}
                </Text>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
                <Text variant="bodyLg" numberOfLines={1}>
                    {isMe ? `${player.name} (You)` : player.name}
                </Text>
                <Text variant="labelMd" color={theme.text.tertiary}>
                    {player.positionName ?? 'No position'}
                </Text>
            </View>
            {player.isLeader && <Badge label="Leader" tone="primary" />}
            {player.status !== 'Active' && <Badge label={player.status} tone="neutral" />}
        </View>
    );
};

export default RosterItem;
