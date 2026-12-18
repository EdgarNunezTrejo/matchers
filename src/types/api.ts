// Response shapes of sports_api (System.Text.Json → camelCase).

export type MatchStatus = 'Scheduled' | 'InProgress' | 'Played' | 'Cancelled';
export type EventType = 'Goal' | 'Point' | 'Foul' | 'Card' | 'Substitution';
export type CardColor = 'Yellow' | 'Red';

export type Membership = {
    playerId: string;
    isLeader: boolean;
    status: string;
    positionId: string | null;
    positionName: string | null;
    teamId: string;
    teamName: string;
    teamLogoUrl: string;
    leagueId: string;
    leagueName: string;
    sportSlug: string;
};

export type Me = {
    id: string;
    email: string;
    name: string;
    lastName: string;
    avatarUrl: string;
    role: string;
    memberships: Membership[];
};

export type Sport = {
    id: string;
    name: string;
    slug: string;
};

export type League = {
    id: string;
    name: string;
    season: string;
    startDate: string;
    endDate: string;
    imageUrl: string;
    sportId: string;
    sportName: string;
    sportSlug: string;
    isPublic: boolean;
    maxTeams: number;
    maxPlayersPerTeam: number;
    teamCount: number;
};

export type Team = {
    id: string;
    name: string;
    inviteCode: string;
    leagueId: string;
    logoUrl: string;
};

export type Player = {
    id: string;
    name: string;
    isLeader: boolean;
    teamId: string;
    positionId: string | null;
    positionName: string | null;
    status: string;
};

export type Match = {
    id: string;
    leagueId: string;
    homeTeamId: string;
    awayTeamId: string;
    homeTeamName: string;
    awayTeamName: string;
    homeTeamLogoUrl: string;
    awayTeamLogoUrl: string;
    scheduledDate: string;
    status: MatchStatus;
    venue: string;
    startedAt: string | null;
    homeScore: number;
    awayScore: number;
};

export type MatchEvent = {
    id: string;
    matchId: string;
    teamId: string;
    playerId: string | null;
    type: EventType;
    points: number;
    minute: number | null;
    cardColor: CardColor | null;
    description: string | null;
};

export type Conversation = {
    id: string;
    teamAId: string;
    teamBId: string;
    matchId: string | null;
    teamAName: string;
    teamBName: string;
    teamALogoUrl: string;
    teamBLogoUrl: string;
    lastMessage: string | null;
    lastMessageAt: string | null;
};

export type ChatMessage = {
    id: string;
    conversationId: string;
    senderPlayerId: string;
    senderName: string;
    senderTeamId: string | null;
    content: string;
    sentAt: string;
    readAt: string | null;
};

export type StandingRow = {
    position: number;
    teamId: string;
    teamName: string;
    teamLogoUrl: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    pointsFor: number;
    pointsAgainst: number;
    pointDifference: number;
    points: number;
};
