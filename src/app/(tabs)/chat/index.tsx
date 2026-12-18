import { Card, Text } from "@/components/atoms";
import { AppHeader, StateView, TeamAvatar } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Spacing } from "@/constants/theme";
import { useConversations, useMe } from "@/hooks/use-api";
import { useTheme } from "@/hooks/use-theme";
import { formatDay, formatTime } from "@/lib/format";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";

const ChatList = () => {
    const theme = useTheme();
    const router = useRouter();
    const me = useMe();
    const conversations = useConversations();
    const myTeamIds = useMemo(() => new Set((me.data?.memberships ?? []).map((m) => m.teamId)), [me.data]);

    return (
        <ScreenTemplate header={<AppHeader />} onRefresh={() => Promise.all([me.refetch(), conversations.refetch()])}>
            {conversations.isLoading || me.isLoading ? (
                <StateView kind="loading" />
            ) : conversations.error ? (
                <StateView kind="error" message={conversations.error.message} onRetry={conversations.refetch} />
            ) : (conversations.data ?? []).length === 0 ? (
                <StateView
                    kind="empty"
                    icon="chat"
                    title="No conversations"
                    message="Team leaders can coordinate with opponents here once a conversation is created."
                />
            ) : (
                <View style={{ gap: Spacing.gutter }}>
                    {conversations.data!.map((c) => {
                        // The opponent is whichever side isn't one of my teams.
                        const iAmA = myTeamIds.has(c.teamAId);
                        const opponent = iAmA
                            ? { name: c.teamBName, logo: c.teamBLogoUrl }
                            : { name: c.teamAName, logo: c.teamALogoUrl };
                        const mine = iAmA ? c.teamAName : c.teamBName;
                        return (
                            <Card
                                key={c.id}
                                onPress={() => router.push({ pathname: "/chat/[id]", params: { id: c.id } })}
                                accessibilityLabel={`Chat with ${opponent.name}`}
                                style={{ flexDirection: "row", alignItems: "center" }}
                            >
                                <TeamAvatar name={opponent.name} logoUrl={opponent.logo} />
                                <View style={{ flex: 1, gap: 2 }}>
                                    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: Spacing.xs }}>
                                        <Text variant="bodyLg" numberOfLines={1} style={{ flexShrink: 1 }}>{opponent.name}</Text>
                                        {c.lastMessageAt && (
                                            <Text variant="labelSm" color={theme.text.tertiary}>
                                                {formatDay(c.lastMessageAt) === "Today" ? formatTime(c.lastMessageAt) : formatDay(c.lastMessageAt)}
                                            </Text>
                                        )}
                                    </View>
                                    <Text variant="bodyMd" color={theme.text.secondary} numberOfLines={1}>
                                        {c.lastMessage ?? `Start coordinating as ${mine}`}
                                    </Text>
                                </View>
                            </Card>
                        );
                    })}
                </View>
            )}
        </ScreenTemplate>
    );
};

export default ChatList;
