import { Button, Icon, IconName, Text } from '@/components/atoms';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ActivityIndicator, View } from 'react-native';

type StateViewProps =
    | { kind: 'loading' }
    | { kind: 'error'; message?: string; onRetry?: () => void }
    | { kind: 'empty'; icon?: IconName; title: string; message?: string };

/** Loading / error / empty placeholder shared by all data screens. */
const StateView: React.FC<StateViewProps> = (props) => {
    const theme = useTheme();

    if (props.kind === 'loading') {
        return (
            <View style={{ padding: Spacing.xl, alignItems: 'center' }}>
                <ActivityIndicator color={theme.primary.default} />
            </View>
        );
    }

    if (props.kind === 'error') {
        return (
            <View style={{ padding: Spacing.lg, gap: Spacing.sm, alignItems: 'center' }}>
                <Text variant="bodyMd" color={theme.error.default} style={{ textAlign: 'center' }}>
                    {props.message ?? 'Something went wrong.'}
                </Text>
                {props.onRetry && (
                    <View style={{ width: 160 }}>
                        <Button variant="outline" onPress={props.onRetry}>
                            Retry
                        </Button>
                    </View>
                )}
            </View>
        );
    }

    return (
        <View style={{ padding: Spacing.lg, gap: Spacing.xs, alignItems: 'center' }}>
            <Icon name={props.icon ?? 'sport'} size={32} color={theme.text.tertiary} />
            <Text variant="headlineSm" style={{ textAlign: 'center' }}>
                {props.title}
            </Text>
            {props.message && (
                <Text variant="bodyMd" color={theme.text.secondary} style={{ textAlign: 'center' }}>
                    {props.message}
                </Text>
            )}
        </View>
    );
};

export default StateView;
