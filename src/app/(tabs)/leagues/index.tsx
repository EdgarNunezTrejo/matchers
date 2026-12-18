import { AppHeader, ExploreLeagueCard, FilterChips, SearchField, SectionHeader, StateView } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Spacing } from "@/constants/theme";
import { useLeagues, useSports } from "@/hooks/use-api";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

const ALL = "all";

const ExploreLeagues = () => {
    const router = useRouter();
    const leagues = useLeagues();
    const sports = useSports();
    const [query, setQuery] = useState("");
    const [sportId, setSportId] = useState(ALL);

    const chips = useMemo(
        () => [{ key: ALL, label: "All" }, ...(sports.data ?? []).map((s) => ({ key: s.id, label: s.name }))],
        [sports.data],
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return (leagues.data ?? []).filter(
            (l) =>
                (sportId === ALL || l.sportId === sportId) &&
                (!q || l.name.toLowerCase().includes(q) || l.sportName.toLowerCase().includes(q)),
        );
    }, [leagues.data, query, sportId]);

    return (
        <ScreenTemplate
            header={<AppHeader />}
            onRefresh={() => Promise.all([leagues.refetch(), sports.refetch()])}
        >
            <View style={{ gap: Spacing.sm }}>
                <SearchField value={query} onChangeText={setQuery} placeholder="Search leagues" />
                <FilterChips chips={chips} selected={sportId} onSelect={setSportId} />
            </View>

            <View style={{ gap: Spacing.gutter }}>
                <SectionHeader title="Available Leagues" trailing={`${filtered.length} results`} />
                {leagues.isLoading ? (
                    <StateView kind="loading" />
                ) : leagues.error ? (
                    <StateView kind="error" message={leagues.error.message} onRetry={leagues.refetch} />
                ) : filtered.length === 0 ? (
                    <StateView kind="empty" icon="trophy" title="No leagues found" message="Try another sport or search term." />
                ) : (
                    filtered.map((league) => (
                        <ExploreLeagueCard
                            key={league.id}
                            league={league}
                            onPress={() => router.push({ pathname: "/leagues/[id]", params: { id: league.id } })}
                        />
                    ))
                )}
            </View>
        </ScreenTemplate>
    );
};

export default ExploreLeagues;
