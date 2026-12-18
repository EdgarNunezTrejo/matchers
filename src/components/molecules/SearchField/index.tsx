import { Icon } from '@/components/atoms';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { TextInput, View } from 'react-native';

type SearchFieldProps = {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
};

const SearchField: React.FC<SearchFieldProps> = ({ value, onChangeText, placeholder = 'Search' }) => {
    const theme = useTheme();
    return (
        <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: Spacing.xs,
                paddingHorizontal: Spacing.sm,
                borderRadius: Radius.lg,
                borderWidth: 0.5,
                borderColor: theme.outline.variant,
                backgroundColor: theme.surface.containerLow,
            }}
        >
            <Icon name="search" size={18} color={theme.text.tertiary} />
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={theme.text.tertiary}
                accessibilityLabel={placeholder}
                autoCorrect={false}
                returnKeyType="search"
                style={[Typography.bodyMd, { flex: 1, paddingVertical: Spacing.sm, color: theme.text.primary }]}
            />
        </View>
    );
};

export default SearchField;
