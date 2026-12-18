import { MatchCard, MyLeagueCard, SectionHeader, StateView, AppHeader } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Text } from "@/components/atoms";
import { Spacing } from "@/constants/theme";
import { useLeagues, useMatches, useMe } from "@/hooks/use-api";
import useAuth from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";
import { isUpcoming } from "@/lib/format";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { ScrollView, View } from "react-native";

const UPCOMING_LIMIT = 5;

const Index = () => {
    const theme = useTheme();
    const router = useRouter();
    const { signOut } = useAuth();

    const me = useMe();
    const leagues = useLeagues();
    const matches = useMatches();

    const memberships = useMemo(() => me.data?.memberships ?? [], [me.data]);
    const myTeamIds = useMemo(() => new Set(memberships.map((m) => m.teamId)), [memberships]);
    const leaguesById = useMemo(
        () => Object.fromEntries((leagues.data ?? []).map((l) => [l.id, l])),
        [leagues.data],
    );

    const upcoming = useMemo(
        () =>
            (matches.data ?? [])
                .filter((m) => isUpcoming(m) && (myTeamIds.has(m.homeTeamId) || myTeamIds.has(m.awayTeamId)))
                .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate))
                .slice(0, UPCOMING_LIMIT),
        [matches.data, myTeamIds],
    );

    const refresh = () => Promise.all([me.refetch(), leagues.refetch(), matches.refetch()]);
    const openMatch = (leagueId: string, matchId: string) =>
        router.push({ pathname: "/leagues/[id]/match/[matchId]", params: { id: leagueId, matchId } });

    return (
        <ScreenTemplate
            header={<AppHeader action={{ icon: "logout", label: "Sign out", onPress: signOut }} />}
            onRefresh={refresh}
        >
            {me.isLoading ? (
                <StateView kind="loading" />
            ) : me.error ? (
                <StateView kind="error" message={me.error.message} onRetry={me.refetch} />
            ) : (
                <View style={{ gap: Spacing.base }}>
                    <Text variant="displayLg">{`Hi, ${me.data?.name || "there"}!`}</Text>
                    <Text variant="bodyLg" color={theme.text.secondary}>
                        Ready for your next match?
                    </Text>
                </View>
            )}

            <View style={{ gap: Spacing.sm }}>
                <SectionHeader
                    title="My Leagues"
                    actionLabel="View all"
                    onAction={() => router.push("/leagues")}
                />
                {memberships.length === 0 && !me.isLoading ? (
                    <StateView
                        kind="empty"
                        icon="trophy"
                        title="No leagues yet"
                        message="Join a team with an invite code or explore the available leagues."
                    />
                ) : (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ gap: Spacing.gutter }}
                    >
                        {memberships.map((m) => (
                            <MyLeagueCard
                                key={m.playerId}
                                league={leaguesById[m.leagueId]}
                                leagueName={m.leagueName}
                                sportSlug={m.sportSlug}
                                teamName={m.teamName}
                                onPress={() => router.push({ pathname: "/leagues/[id]", params: { id: m.leagueId } })}
                            />
                        ))}
                    </ScrollView>
                )}
            </View>

            <View style={{ gap: Spacing.sm }}>
                <SectionHeader title="Upcoming Matches" />
                {matches.isLoading ? (
                    <StateView kind="loading" />
                ) : matches.error ? (
                    <StateView kind="error" message={matches.error.message} onRetry={matches.refetch} />
                ) : upcoming.length === 0 ? (
                    <StateView kind="empty" icon="calendar" title="No upcoming matches" />
                ) : (
                    upcoming.map((match, i) => (
                        <MatchCard
                            key={match.id}
                            match={match}
                            featured={i === 0}
                            onPress={() => openMatch(match.leagueId, match.id)}
                        />
                    ))
                )}
            </View>
        </ScreenTemplate>
    );
};

export default Index;
