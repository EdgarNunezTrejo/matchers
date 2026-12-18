import { Text } from '@/components/atoms';
import { useTheme } from '@/hooks/use-theme';
import { Pressable, View } from 'react-native';

type SectionHeaderProps = {
    title: string;
    trailing?: string;
    actionLabel?: string;
    onAction?: () => void;
};

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, trailing, actionLabel, onAction }) => {
    const theme = useTheme();
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text variant="headlineSm">{title}</Text>
            {actionLabel && onAction ? (
                <Pressable onPress={onAction} accessibilityRole="button" hitSlop={8}>
                    <Text variant="labelMd" color={theme.primary.default}>
                        {actionLabel.toUpperCase()}
                    </Text>
                </Pressable>
            ) : trailing ? (
                <Text variant="labelMd" color={theme.text.tertiary}>
                    {trailing}
                </Text>
            ) : null}
        </View>
    );
};

export default SectionHeader;
