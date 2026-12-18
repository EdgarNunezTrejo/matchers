import { Icon, Text } from "@/components/atoms";
import { AppHeader, MessageBubble, StateView } from "@/components/molecules";
import { ScreenTemplate } from "@/components/templates";
import { Radius, Spacing, Typography } from "@/constants/theme";
import { useConversation, useMe, useMessages } from "@/hooks/use-api";
import { useChatHub } from "@/hooks/use-chat-hub";
import { useTheme } from "@/hooks/use-theme";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, TextInput, View } from "react-native";
import Toast from "react-native-toast-message";

const MAX_LENGTH = 1000;

const ChatScreen = () => {
    const theme = useTheme();
    const { id } = useLocalSearchParams<{ id: string }>();
    const me = useMe();
    const conversation = useConversation(id);

    // The player I speak as: my membership on one of the two teams in this conversation.
    const sender = useMemo(() => {
        const c = conversation.data;
        if (!c) return undefined;
        return (me.data?.memberships ?? []).find((m) => m.teamId === c.teamAId || m.teamId === c.teamBId);
    }, [me.data, conversation.data]);

    // ChatHub only admits leaders; everyone else reads history over REST.
    const isLeader = !!sender?.isLeader;
    const hub = useChatHub(id, isLeader);
    const rest = useMessages(id, !isLeader && !!sender);
    const messages = isLeader ? hub.messages : rest.data ?? [];

    const [draft, setDraft] = useState("");
    const [sending, setSending] = useState(false);
    const listRef = useRef<FlatList>(null);

    useEffect(() => {
        if (hub.error) Toast.show({ type: "error", text1: "Chat", text2: hub.error });
    }, [hub.error]);

    const c = conversation.data;
    const opponent = c && sender ? (sender.teamId === c.teamAId ? c.teamBName : c.teamAName) : undefined;
    const teamNames: Record<string, string> = c ? { [c.teamAId]: c.teamAName, [c.teamBId]: c.teamBName } : {};

    const send = async () => {
        const content = draft.trim();
        if (!content || !sender) return;
        setSending(true);
        try {
            await hub.send(sender.playerId, content);
            setDraft("");
        } catch (e) {
            Toast.show({ type: "error", text1: "Message not sent", text2: e instanceof Error ? e.message : undefined });
        } finally {
            setSending(false);
        }
    };

    const header = (
        <AppHeader
            back
            title={opponent ? `Opponent: ${opponent}` : "Chat"}
            subtitle={isLeader ? (hub.status === "connected" ? "Connected" : hub.status === "connecting" ? "Connecting…" : undefined) : "Read only · leaders can reply"}
        />
    );

    if (conversation.isLoading || me.isLoading) {
        return <ScreenTemplate header={header}><StateView kind="loading" /></ScreenTemplate>;
    }
    if (conversation.error || !c) {
        return (
            <ScreenTemplate header={header}>
                <StateView kind="error" message={conversation.error?.message ?? "Conversation not found."} onRetry={conversation.refetch} />
            </ScreenTemplate>
        );
    }
    if (!sender) {
        return (
            <ScreenTemplate header={header}>
                <StateView kind="empty" icon="chat" title="Not your conversation" message="Only players of these two teams can see this chat." />
            </ScreenTemplate>
        );
    }

    const canSend = isLeader && hub.status === "connected" && draft.trim().length > 0 && !sending;

    return (
        <ScreenTemplate header={header} scroll={false}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <FlatList
                    ref={listRef}
                    data={messages}
                    keyExtractor={(m) => m.id}
                    contentContainerStyle={{ padding: Spacing.containerPadding, gap: Spacing.md, flexGrow: 1 }}
                    onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
                    ListEmptyComponent={
                        (isLeader ? hub.status === "connecting" : rest.isLoading)
                            ? <StateView kind="loading" />
                            : <StateView kind="empty" icon="chat" title="No messages yet" message="Say hi to coordinate the match." />
                    }
                    renderItem={({ item }) => (
                        <MessageBubble
                            message={item}
                            mine={item.senderPlayerId === sender.playerId}
                            teamName={item.senderTeamId ? teamNames[item.senderTeamId] : undefined}
                        />
                    )}
                />

                {isLeader ? (
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "flex-end",
                            gap: Spacing.xs,
                            padding: Spacing.sm,
                            borderTopWidth: 0.5,
                            borderTopColor: theme.outline.variant,
                            backgroundColor: theme.background.primary,
                        }}
                    >
                        <TextInput
                            value={draft}
                            onChangeText={setDraft}
                            placeholder="Type a message"
                            placeholderTextColor={theme.text.tertiary}
                            accessibilityLabel="Message"
                            multiline
                            maxLength={MAX_LENGTH}
                            style={[
                                Typography.bodyMd,
                                {
                                    flex: 1,
                                    maxHeight: 120,
                                    paddingHorizontal: Spacing.sm,
                                    paddingVertical: Spacing.xs,
                                    borderRadius: Radius.xl,
                                    backgroundColor: theme.surface.containerHigh,
                                    color: theme.text.primary,
                                },
                            ]}
                        />
                        <Pressable
                            onPress={send}
                            disabled={!canSend}
                            accessibilityRole="button"
                            accessibilityLabel="Send message"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: Radius.full,
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: canSend ? theme.primary.container : theme.surface.containerHighest,
                            }}
                        >
                            <Icon name="send" size={18} color={canSend ? theme.primary.onContainer : theme.text.tertiary} />
                        </Pressable>
                    </View>
                ) : (
                    <View style={{ padding: Spacing.md, borderTopWidth: 0.5, borderTopColor: theme.outline.variant }}>
                        <Text variant="labelMd" color={theme.text.tertiary} style={{ textAlign: "center" }}>
                            ONLY TEAM LEADERS CAN SEND MESSAGES
                        </Text>
                    </View>
                )}
            </KeyboardAvoidingView>
        </ScreenTemplate>
    );
};

export default ChatScreen;
