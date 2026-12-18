import { Text } from '@/components/atoms';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Pressable, View } from 'react-native';

type SegmentedTabsProps<T extends string> = {
    tabs: { key: T; label: string }[];
    selected: T;
    onSelect: (key: T) => void;
};

/** Underlined tab strip (League detail: Standings / Matches / Teams). */
const SegmentedTabs = <T extends string>({ tabs, selected, onSelect }: SegmentedTabsProps<T>) => {
    const theme = useTheme();
    return (
        <View style={{ flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: theme.outline.variant }}>
            {tabs.map((tab) => {
                const active = tab.key === selected;
                return (
                    <Pressable
                        key={tab.key}
                        onPress={() => onSelect(tab.key)}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                        style={{
                            flex: 1,
                            alignItems: 'center',
                            paddingVertical: Spacing.sm,
                            borderBottomWidth: 2,
                            borderBottomColor: active ? theme.primary.default : 'transparent',
                        }}
                    >
                        <Text variant="labelMd" color={active ? theme.primary.default : theme.text.tertiary}>
                            {tab.label.toUpperCase()}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};

export default SegmentedTabs;
