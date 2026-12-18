import { Icon, Text } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatTime } from '@/lib/format';
import type { ChatMessage } from '@/types/api';
import { View } from 'react-native';

type MessageBubbleProps = {
    message: ChatMessage;
    mine: boolean;
    teamName?: string;
};

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, mine, teamName }) => {
    const theme = useTheme();
    return (
        <View style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '80%', gap: 2 }}>
            <Text variant="labelSm" color={theme.text.tertiary} style={{ textAlign: mine ? 'right' : 'left' }}>
                {mine ? 'You' : [message.senderName, teamName].filter(Boolean).join(' · ')}
            </Text>
            <View
                style={{
                    backgroundColor: mine ? theme.primary.container : theme.surface.containerHigh,
                    borderRadius: Radius.xl,
                    borderTopRightRadius: mine ? Radius.sm : Radius.xl,
                    borderTopLeftRadius: mine ? Radius.xl : Radius.sm,
                    paddingHorizontal: Spacing.sm,
                    paddingVertical: Spacing.xs,
                }}
            >
                <Text variant="bodyMd" color={mine ? theme.primary.onContainer : theme.text.primary}>
                    {message.content}
                </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: mine ? 'flex-end' : 'flex-start' }}>
                <Text variant="labelSm" color={theme.text.tertiary}>
                    {formatTime(message.sentAt)}
                </Text>
                {mine && message.readAt && <Icon name="check" size={12} color={theme.primary.default} />}
            </View>
        </View>
    );
};

export default MessageBubble;
