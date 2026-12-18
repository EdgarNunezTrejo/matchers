import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useState } from 'react';
import { RefreshControl, ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenTemplateProps = {
    header?: React.ReactNode;
    children: React.ReactNode;
    onRefresh?: () => Promise<unknown>;
    /** false for screens that manage their own list (e.g. chat). */
    scroll?: boolean;
    contentStyle?: StyleProp<ViewStyle>;
};

/** Safe-area screen with a fixed header and a scrollable, pull-to-refresh body. */
const ScreenTemplate: React.FC<ScreenTemplateProps> = ({ header, children, onRefresh, scroll = true, contentStyle }) => {
    const theme = useTheme();
    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = async () => {
        if (!onRefresh) return;
        setRefreshing(true);
        try {
            await onRefresh();
        } finally {
            setRefreshing(false);
        }
    };

    return (
        <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.background.primary }}>
            {header}
            {scroll ? (
                <ScrollView
                    contentContainerStyle={[{ padding: Spacing.containerPadding, gap: Spacing.lg, paddingBottom: Spacing.xl }, contentStyle]}
                    refreshControl={
                        onRefresh ? (
                            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={theme.primary.default} />
                        ) : undefined
                    }
                >
                    {children}
                </ScrollView>
            ) : (
                <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
            )}
        </SafeAreaView>
    );
};

export default ScreenTemplate;
