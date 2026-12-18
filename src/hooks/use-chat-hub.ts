import { BASE_URL } from '@/lib/http';
import { useAuthStore } from '@/stores/auth.store';
import type { ChatMessage } from '@/types/api';
import {
    HttpTransportType,
    HubConnection,
    HubConnectionBuilder,
    HubConnectionState,
    LogLevel,
} from '@microsoft/signalr';
import { useCallback, useEffect, useRef, useState } from 'react';

type HubStatus = 'idle' | 'connecting' | 'connected' | 'error';

// State is tagged with the conversation it belongs to, so switching conversations
// never shows stale messages and "connecting" can be derived instead of set in the effect.
type HubState = { key: string | null; connected: boolean; error: string | null; messages: ChatMessage[] };
const empty = (key: string | null): HubState => ({ key, connected: false, error: null, messages: [] });

/**
 * Realtime chat over sports_api's ChatHub (/hubs/chat).
 * The hub only lets team leaders join, so pass `enabled = false` for everyone else.
 */
export const useChatHub = (conversationId?: string, enabled = true) => {
    const token = useAuthStore((s) => s.token);
    const key = conversationId && token && enabled ? conversationId : null;
    const [state, setState] = useState<HubState>(empty(null));
    const connectionRef = useRef<HubConnection | null>(null);

    useEffect(() => {
        if (!key || !token) return;

        const update = (fn: (s: HubState) => Partial<HubState>) =>
            setState((prev) => {
                const base = prev.key === key ? prev : empty(key);
                return { ...base, ...fn(base) };
            });

        const connection = new HubConnectionBuilder()
            .withUrl(`${BASE_URL}/hubs/chat`, {
                // The API reads the JWT from ?access_token= for /hubs requests.
                accessTokenFactory: () => token,
                transport: HttpTransportType.WebSockets,
                skipNegotiation: true,
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Warning)
            .build();

        connection.on('ReceiveHistory', (history: ChatMessage[]) => update(() => ({ messages: history })));
        connection.on('ReceiveMessage', (message: ChatMessage) =>
            update((s) => ({ messages: s.messages.some((m) => m.id === message.id) ? s.messages : [...s.messages, message] })));
        connection.on('Error', (msg: string) => update(() => ({ error: msg })));
        connection.onreconnecting(() => update(() => ({ connected: false })));
        // Groups are per-connection: re-join after an automatic reconnect.
        connection.onreconnected(() =>
            connection.invoke('JoinConversation', key).then(() => update(() => ({ connected: true }))).catch(() => {}));

        connectionRef.current = connection;
        connection
            .start()
            .then(() => connection.invoke('JoinConversation', key))
            .then(() => update(() => ({ connected: true, error: null })))
            .catch((e: unknown) =>
                update(() => ({ connected: false, error: e instanceof Error ? e.message : 'Could not connect to chat' })));

        return () => {
            connectionRef.current = null;
            connection.stop().catch(() => {});
        };
    }, [key, token]);

    const current = state.key === key ? state : empty(key);
    const status: HubStatus = !key ? 'idle' : current.error && !current.connected ? 'error' : current.connected ? 'connected' : 'connecting';

    const send = useCallback(
        async (senderPlayerId: string, content: string) => {
            const connection = connectionRef.current;
            if (!connection || connection.state !== HubConnectionState.Connected || !key) {
                throw new Error('Chat is not connected');
            }
            await connection.invoke('SendMessage', key, senderPlayerId, content);
        },
        [key],
    );

    return { messages: current.messages, status, error: current.error, send };
};
