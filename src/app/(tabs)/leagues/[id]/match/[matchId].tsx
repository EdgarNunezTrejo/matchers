import { Badge, Card, Icon, Text } from "@/components/atoms";
import { AppHeader, SectionHeader, StateView, TeamAvatar, TimelineItem } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Spacing } from "@/constants/theme";
import { useLeague, useMatch, useMatchEvents, useTeamPlayers } from "@/hooks/use-api";
import { useTheme } from "@/hooks/use-theme";
import { formatDay, formatTime, liveMinute } from "@/lib/format";
import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";

const MatchDetail = () => {
    const theme = useTheme();
    const { id: leagueId, matchId } = useLocalSearchParams<{ id: string; matchId: string }>();

    const match = useMatch(matchId);
    const live = match.data?.status === "InProgress";
    const events = useMatchEvents(matchId, live);
    const league = useLeague(leagueId);
    const homePlayers = useTeamPlayers(match.data?.homeTeamId);
    const awayPlayers = useTeamPlayers(match.data?.awayTeamId);

    const playerNames = useMemo(
        () =>
            Object.fromEntries(
                [...(homePlayers.data ?? []), ...(awayPlayers.data ?? [])].map((p) => [p.id, p.name]),
            ) as Record<string, string>,
        [homePlayers.data, awayPlayers.data],
    );

    // Newest first, like the design's timeline.
    const timeline = useMemo(
        () => [...(events.data ?? [])].sort((a, b) => (b.minute ?? -1) - (a.minute ?? -1)),
        [events.data],
    );

    const refresh = () => Promise.all([match.refetch(), events.refetch(), homePlayers.refetch(), awayPlayers.refetch()]);

    if (match.isLoading) {
        return <ScreenTemplate header={<AppHeader back title="Match" />}><StateView kind="loading" /></ScreenTemplate>;
    }
    if (match.error || !match.data) {
        return (
            <ScreenTemplate header={<AppHeader back title="Match" />}>
                <StateView kind="error" message={match.error?.message ?? "Match not found."} onRetry={match.refetch} />
            </ScreenTemplate>
        );
    }

    const m = match.data;
    const teamName = (teamId: string) => (teamId === m.homeTeamId ? m.homeTeamName : teamId === m.awayTeamId ? m.awayTeamName : undefined);
    const minute = liveMinute(m);
    const showScore = m.status === "InProgress" || m.status === "Played";
    const statusLabel = { InProgress: "Live", Played: "Full time", Cancelled: "Cancelled", Scheduled: "Scheduled" }[m.status];

    return (
        <ScreenTemplate
            header={<AppHeader back title={league.data?.name ?? "Match"} subtitle={m.venue || undefined} />}
            onRefresh={refresh}
        >
            <Card highlighted={live}>
                <View style={{ alignItems: "center" }}>
                    <Badge label={statusLabel} tone={live ? "live" : m.status === "Scheduled" ? "primary" : "neutral"} />
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: Spacing.sm }}>
                    <View style={{ flex: 1, alignItems: "center", gap: Spacing.xs }}>
                        <TeamAvatar name={m.homeTeamName} logoUrl={m.homeTeamLogoUrl} size={56} />
                        <Text variant="bodyLg" numberOfLines={2} style={{ textAlign: "center" }}>{m.homeTeamName || "—"}</Text>
                    </View>
                    <Text variant="displayLg" style={{ minWidth: 96, textAlign: "center" }}>
                        {showScore ? `${m.homeScore} : ${m.awayScore}` : "VS"}
                    </Text>
                    <View style={{ flex: 1, alignItems: "center", gap: Spacing.xs }}>
                        <TeamAvatar name={m.awayTeamName} logoUrl={m.awayTeamLogoUrl} size={56} />
                        <Text variant="bodyLg" numberOfLines={2} style={{ textAlign: "center" }}>{m.awayTeamName || "—"}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: Spacing.base }}>
                    <Icon name="schedule" size={14} color={live ? theme.error.default : theme.text.tertiary} />
                    <Text variant="labelMd" color={live ? theme.error.default : theme.text.tertiary}>
                        {minute ? `${minute} MINUTES PLAYED` : `${formatDay(m.scheduledDate)} • ${formatTime(m.scheduledDate)}`.toUpperCase()}
                    </Text>
                </View>
            </Card>

            <View style={{ gap: Spacing.sm }}>
                <SectionHeader title="Match Timeline" trailing={timeline.length ? `${timeline.length} events` : undefined} />
                {events.isLoading ? (
                    <StateView kind="loading" />
                ) : events.error ? (
                    <StateView kind="error" message={events.error.message} onRetry={events.refetch} />
                ) : timeline.length === 0 ? (
                    <StateView
                        kind="empty"
                        icon="schedule"
                        title="No events yet"
                        message={m.status === "Scheduled" ? "The timeline fills in once the match starts." : undefined}
                    />
                ) : (
                    <View>
                        {timeline.map((e, i) => (
                            <TimelineItem
                                key={e.id}
                                event={e}
                                playerName={e.playerId ? playerNames[e.playerId] : undefined}
                                teamName={teamName(e.teamId)}
                                sportSlug={league.data?.sportSlug}
                                isLast={i === timeline.length - 1}
                            />
                        ))}
                    </View>
                )}
            </View>
        </ScreenTemplate>
    );
};

export default MatchDetail;
