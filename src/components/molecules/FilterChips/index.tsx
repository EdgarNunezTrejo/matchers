import { Text } from '@/components/atoms';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Pressable, ScrollView } from 'react-native';

type Chip = { key: string; label: string };

type FilterChipsProps = {
    chips: Chip[];
    selected: string;
    onSelect: (key: string) => void;
};

/** Horizontal pills: outline when inactive, filled primary when active. */
const FilterChips: React.FC<FilterChipsProps> = ({ chips, selected, onSelect }) => {
    const theme = useTheme();
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.xs }}>
            {chips.map((chip) => {
                const active = chip.key === selected;
                return (
                    <Pressable
                        key={chip.key}
                        onPress={() => onSelect(chip.key)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        style={{
                            paddingHorizontal: Spacing.md,
                            paddingVertical: Spacing.xs,
                            borderRadius: Radius.full,
                            borderWidth: 0.5,
                            borderColor: active ? theme.primary.container : theme.outline.default,
                            backgroundColor: active ? theme.primary.container : 'transparent',
                        }}
                    >
                        <Text variant="labelMd" color={active ? theme.primary.onContainer : theme.text.secondary}>
                            {chip.label}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
};

export default FilterChips;
