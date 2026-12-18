import { Card, Text } from "@/components/atoms";
import {
    AppHeader,
    MatchCard,
    SectionHeader,
    SegmentedTabs,
    StandingsTable,
    StateView,
    TeamAvatar,
} from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Spacing } from "@/constants/theme";
import { useLeague, useMatches, useMe, useStandings } from "@/hooks/use-api";
import { useTheme } from "@/hooks/use-theme";
import { isUpcoming } from "@/lib/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

type Tab = "standings" | "matches" | "teams";
const FIXTURES_PREVIEW = 3;

const LeagueDetail = () => {
    const theme = useTheme();
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [tab, setTab] = useState<Tab>("standings");

    const league = useLeague(id);
    const me = useMe();
    const standings = useStandings(id);
    const matches = useMatches({ leagueId: id }, !!id);
    const leagueMatches = useMemo(() => matches.data ?? [], [matches.data]);
    const rows = standings.data ?? [];

    const myTeamIds = useMemo(
        () => (me.data?.memberships ?? []).filter((m) => m.leagueId === id).map((m) => m.teamId),
        [me.data, id],
    );

    const sortedMatches = useMemo(() => {
        // Live first, then upcoming (soonest first), then played (most recent first).
        const live = leagueMatches.filter((m) => m.status === "InProgress");
        const upcoming = leagueMatches
            .filter((m) => m.status === "Scheduled")
            .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
        const played = leagueMatches
            .filter((m) => m.status === "Played")
            .sort((a, b) => b.scheduledDate.localeCompare(a.scheduledDate));
        return [...live, ...upcoming, ...played];
    }, [leagueMatches]);

    const played = leagueMatches.filter((m) => m.status === "Played");
    const avgPoints = played.length
        ? (played.reduce((sum, m) => sum + m.homeScore + m.awayScore, 0) / played.length).toFixed(1)
        : "—";
    const remaining = leagueMatches.filter(isUpcoming).length;

    const openMatch = (matchId: string) =>
        router.push({ pathname: "/leagues/[id]/match/[matchId]", params: { id: id!, matchId } });

    const renderMatches = (list: typeof sortedMatches) =>
        list.length === 0 ? (
            <StateView kind="empty" icon="calendar" title="No matches scheduled" />
        ) : (
            list.map((m) => (
                <MatchCard
                    key={m.id}
                    match={m}
                    onPress={() => openMatch(m.id)}
                />
            ))
        );

    const title = league.data ? `${league.data.name} (${league.data.sportName})` : "League";

    return (
        <ScreenTemplate
            header={<AppHeader back title={title} subtitle={league.data?.season} />}
            onRefresh={() => Promise.all([league.refetch(), standings.refetch(), matches.refetch()])}
        >
            <SegmentedTabs
                tabs={[
                    { key: "standings", label: "Standings" },
                    { key: "matches", label: "Matches" },
                    { key: "teams", label: "Teams" },
                ]}
                selected={tab}
                onSelect={setTab}
            />

            {standings.isLoading || league.isLoading || matches.isLoading ? (
                <StateView kind="loading" />
            ) : standings.error || league.error || matches.error ? (
                <StateView
                    kind="error"
                    message={(standings.error ?? league.error ?? matches.error)?.message}
                    onRetry={() => { league.refetch(); standings.refetch(); matches.refetch(); }}
                />
            ) : tab === "standings" ? (
                <>
                    {rows.length === 0 ? (
                        <StateView kind="empty" icon="groups" title="No teams yet" />
                    ) : (
                        <StandingsTable rows={rows} myTeamIds={myTeamIds} />
                    )}
                    <View style={{ flexDirection: "row", gap: Spacing.gutter }}>
                        <Card style={{ flex: 1 }}>
                            <Text variant="labelSm" color={theme.text.tertiary}>LEAGUE AVG PTS/GAME</Text>
                            <Text variant="headlineMd" color={theme.primary.default}>{avgPoints}</Text>
                        </Card>
                        <Card style={{ flex: 1 }}>
                            <Text variant="labelSm" color={theme.text.tertiary}>GAMES REMAINING</Text>
                            <Text variant="headlineMd" color={theme.primary.default}>{remaining}</Text>
                        </Card>
                    </View>
                    <View style={{ gap: Spacing.gutter }}>
                        <SectionHeader title="Upcoming Fixtures" actionLabel="All matches" onAction={() => setTab("matches")} />
                        {renderMatches(sortedMatches.filter(isUpcoming).slice(0, FIXTURES_PREVIEW))}
                    </View>
                </>
            ) : tab === "matches" ? (
                <View style={{ gap: Spacing.gutter }}>{renderMatches(sortedMatches)}</View>
            ) : (
                <View style={{ gap: Spacing.gutter }}>
                    <SectionHeader
                        title="Teams"
                        trailing={league.data ? `${rows.length} / ${league.data.maxTeams}` : undefined}
                    />
                    {rows.length === 0 ? (
                        <StateView kind="empty" icon="groups" title="No teams yet" />
                    ) : (
                        [...rows].sort((a, b) => a.teamName.localeCompare(b.teamName)).map((t) => (
                            <Card key={t.teamId} style={{ flexDirection: "row", alignItems: "center" }}>
                                <TeamAvatar name={t.teamName} logoUrl={t.teamLogoUrl} highlighted={myTeamIds.includes(t.teamId)} />
                                <Text variant="bodyLg" style={{ flex: 1 }} numberOfLines={1}>{t.teamName}</Text>
                            </Card>
                        ))
                    )}
                </View>
            )}
        </ScreenTemplate>
    );
};

export default LeagueDetail;
