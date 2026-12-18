import { useHttp } from '@/hooks/use-http';
import { useAuthStore } from '@/stores/auth.store';
import type {
    ChatMessage,
    Conversation,
    League,
    Match,
    MatchEvent,
    Me,
    Player,
    Sport,
    StandingRow,
    Team,
} from '@/types/api';
import { useQuery } from '@tanstack/react-query';

// Every key starts with the token so data never leaks between accounts after sign-out/in.
const useKey = (...parts: unknown[]) => {
    const token = useAuthStore((s) => s.token);
    return [token, ...parts];
};

export const useMe = () => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('me'),
        queryFn: () => http.get<Me>({ path: 'user/me' }),
    });
};

export const useSports = () => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('sports'),
        queryFn: () => http.get<Sport[]>({ path: 'sport' }),
    });
};

export const useLeagues = () => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('leagues'),
        queryFn: () => http.get<League[]>({ path: 'league' }),
    });
};

export const useLeague = (id?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('league', id),
        queryFn: () => http.get<League>({ path: `league/${id}` }),
        enabled: !!id,
    });
};

export const useTeam = (id?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('team', id),
        queryFn: () => http.get<Team>({ path: `team/${id}` }),
        enabled: !!id,
    });
};

export const useMatches = (filter: { leagueId?: string; teamId?: string } = {}, enabled = true) => {
    const http = useHttp();
    const params: Record<string, string> = {};
    if (filter.leagueId) params.leagueId = filter.leagueId;
    if (filter.teamId) params.teamId = filter.teamId;
    return useQuery({
        queryKey: useKey('matches', params),
        queryFn: () => http.get<Match[]>({ path: 'match', params }),
        enabled,
    });
};

export const useMatch = (id?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('match', id),
        queryFn: () => http.get<Match>({ path: `match/${id}` }),
        enabled: !!id,
        // Live matches change while the screen is open.
        refetchInterval: (q) => (q.state.data?.status === 'InProgress' ? 30_000 : false),
    });
};

export const useMatchEvents = (matchId?: string, live = false) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('match-events', matchId),
        queryFn: () => http.get<MatchEvent[]>({ path: `matches/${matchId}/events` }),
        enabled: !!matchId,
        refetchInterval: live ? 30_000 : false,
    });
};

export const useTeamPlayers = (teamId?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('players', teamId),
        queryFn: () => http.get<Player[]>({ path: 'player', params: { teamId } }),
        enabled: !!teamId,
    });
};

export const useConversations = () => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('conversations'),
        queryFn: () => http.get<Conversation[]>({ path: 'conversation' }),
    });
};

export const useConversation = (id?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('conversation', id),
        queryFn: () => http.get<Conversation>({ path: `conversation/${id}` }),
        enabled: !!id,
    });
};

/** REST history. Used by non-leaders, who can read but cannot join the realtime hub. */
export const useMessages = (conversationId?: string, enabled = true) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('messages', conversationId),
        queryFn: () => http.get<ChatMessage[]>({ path: `conversation/${conversationId}/messages` }),
        enabled: !!conversationId && enabled,
        refetchInterval: 15_000,
    });
};

/** League table, computed by the API from played matches. */
export const useStandings = (leagueId?: string) => {
    const http = useHttp();
    return useQuery({
        queryKey: useKey('standings', leagueId),
        queryFn: () => http.get<StandingRow[]>({ path: `league/${leagueId}/standings` }),
        enabled: !!leagueId,
    });
};
