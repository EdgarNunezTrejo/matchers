import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Pressable, StyleProp, View, ViewStyle } from 'react-native';

type CardProps = {
    children: React.ReactNode;
    onPress?: () => void;
    highlighted?: boolean;
    style?: StyleProp<ViewStyle>;
    accessibilityLabel?: string;
};

/** Flat surface with a hairline outline (design: tonal separation, no shadows). */
const Card: React.FC<CardProps> = ({ children, onPress, highlighted, style, accessibilityLabel }) => {
    const theme = useTheme();
    const base: ViewStyle = {
        backgroundColor: theme.surface.container,
        borderColor: highlighted ? theme.primary.container : theme.outline.variant,
        borderWidth: highlighted ? 1 : 0.5,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        gap: Spacing.sm,
    };

    if (!onPress) return <View style={[base, style]}>{children}</View>;

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            style={({ pressed }) => [base, pressed && { backgroundColor: theme.surface.containerHigh }, style]}
        >
            {children}
        </Pressable>
    );
};

export default Card;
