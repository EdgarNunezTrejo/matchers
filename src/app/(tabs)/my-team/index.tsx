import { Card, Icon, Text } from "@/components/atoms";
import { AppHeader, FilterChips, RosterItem, SectionHeader, StateView, TeamAvatar } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Radius, Spacing } from "@/constants/theme";
import { useLeague, useMe, useStandings, useTeam, useTeamPlayers } from "@/hooks/use-api";
import { useTheme } from "@/hooks/use-theme";
import { ordinal } from "@/lib/format";
import { useState } from "react";
import { Pressable, Share, View } from "react-native";

const MyTeam = () => {
    const theme = useTheme();
    const me = useMe();
    const memberships = me.data?.memberships ?? [];
    const [selectedTeamId, setSelectedTeamId] = useState<string>();

    const membership = memberships.find((m) => m.teamId === selectedTeamId) ?? memberships[0];
    const { data: team, refetch: refetchTeam } = useTeam(membership?.teamId);
    const league = useLeague(membership?.leagueId);
    const players = useTeamPlayers(membership?.teamId);
    const standings = useStandings(membership?.leagueId);
    const row = standings.data?.find((r) => r.teamId === membership?.teamId);

    const refresh = () => Promise.all([me.refetch(), refetchTeam(), players.refetch(), standings.refetch()]);

    const shareInvite = () => {
        if (!team) return;
        Share.share({ message: `Join ${team.name} on Matchers with invite code ${team.inviteCode}` });
    };

    if (me.isLoading) {
        return <ScreenTemplate header={<AppHeader />}><StateView kind="loading" /></ScreenTemplate>;
    }
    if (me.error) {
        return (
            <ScreenTemplate header={<AppHeader />}>
                <StateView kind="error" message={me.error.message} onRetry={me.refetch} />
            </ScreenTemplate>
        );
    }
    if (!membership) {
        return (
            <ScreenTemplate header={<AppHeader />} onRefresh={refresh}>
                <StateView
                    kind="empty"
                    icon="groups"
                    title="You're not on a team yet"
                    message="Ask your team leader for an invite code to join their roster."
                />
            </ScreenTemplate>
        );
    }

    const rosterMax = league.data?.maxPlayersPerTeam;
    const rosterCount = players.data?.length ?? 0;

    return (
        <ScreenTemplate header={<AppHeader />} onRefresh={refresh}>
            {memberships.length > 1 && (
                <FilterChips
                    chips={memberships.map((m) => ({ key: m.teamId, label: m.teamName }))}
                    selected={membership.teamId}
                    onSelect={setSelectedTeamId}
                />
            )}

            <Card>
                <View style={{ flexDirection: "row", alignItems: "center", gap: Spacing.sm }}>
                    <TeamAvatar name={membership.teamName} logoUrl={membership.teamLogoUrl} size={56} highlighted />
                    <View style={{ flex: 1, gap: 2 }}>
                        <Text variant="headlineMd" numberOfLines={1}>{membership.teamName}</Text>
                        <Text variant="labelMd" color={theme.text.tertiary} numberOfLines={1}>{membership.leagueName}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: "row", gap: Spacing.gutter }}>
                    <View style={{ flex: 1, padding: Spacing.sm, borderRadius: Radius.lg, backgroundColor: theme.surface.containerHigh }}>
                        <Text variant="labelSm" color={theme.text.tertiary}>POSITION</Text>
                        <Text variant="headlineMd" color={theme.primary.default}>{row ? ordinal(row.position) : "—"}</Text>
                    </View>
                    <View style={{ flex: 1, padding: Spacing.sm, borderRadius: Radius.lg, backgroundColor: theme.surface.containerHigh }}>
                        <Text variant="labelSm" color={theme.text.tertiary}>POINTS</Text>
                        <Text variant="headlineMd" color={theme.primary.default}>{row?.points ?? "—"}</Text>
                    </View>
                </View>
            </Card>

            <View>
                <SectionHeader title={rosterMax ? `Roster (${rosterCount}/${rosterMax})` : `Roster (${rosterCount})`} />
                {players.isLoading ? (
                    <StateView kind="loading" />
                ) : players.error ? (
                    <StateView kind="error" message={players.error.message} onRetry={players.refetch} />
                ) : (
                    (players.data ?? []).map((p) => (
                        <RosterItem key={p.id} player={p} isMe={p.id === membership.playerId} />
                    ))
                )}
            </View>

            {team && (
                <Pressable
                    onPress={shareInvite}
                    accessibilityRole="button"
                    accessibilityLabel={`Share invite code ${team.inviteCode}`}
                    style={({ pressed }) => ({
                        flexDirection: "row",
                        alignItems: "center",
                        gap: Spacing.sm,
                        padding: Spacing.md,
                        borderRadius: Radius.lg,
                        borderWidth: 1,
                        borderStyle: "dashed",
                        borderColor: theme.primary.container,
                        backgroundColor: pressed ? theme.surface.containerHigh : "transparent",
                    })}
                >
                    <Icon name="personAdd" color={theme.primary.default} />
                    <View style={{ flex: 1 }}>
                        <Text variant="bodyLg">Invite player</Text>
                        <Text variant="labelMd" color={theme.text.tertiary}>{`CODE: ${team.inviteCode}`}</Text>
                    </View>
                    <Icon name="share" size={18} color={theme.text.secondary} />
                </Pressable>
            )}
        </ScreenTemplate>
    );
};

export default MyTeam;
