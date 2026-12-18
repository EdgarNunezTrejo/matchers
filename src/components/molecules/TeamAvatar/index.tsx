import { Text } from '@/components/atoms';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { initials } from '@/lib/format';
import { Image } from 'expo-image';
import { View } from 'react-native';

type TeamAvatarProps = {
    name: string;
    logoUrl?: string;
    size?: number;
    highlighted?: boolean;
};

/** Team logo, or initials on a tonal square when the team has no logo. */
const TeamAvatar: React.FC<TeamAvatarProps> = ({ name, logoUrl, size = 40, highlighted }) => {
    const theme = useTheme();
    const box = {
        width: size,
        height: size,
        borderRadius: Radius.lg,
        backgroundColor: highlighted ? theme.primary.container : theme.surface.containerHighest,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        overflow: 'hidden' as const,
    };

    if (logoUrl) {
        return (
            <View style={box}>
                <Image source={{ uri: logoUrl }} style={{ width: size, height: size }} contentFit="cover" accessibilityLabel={`${name} logo`} />
            </View>
        );
    }

    return (
        <View style={box}>
            <Text variant="labelMd" color={highlighted ? theme.primary.onContainer : theme.text.secondary}>
                {initials(name) || '?'}
            </Text>
        </View>
    );
};

export default TeamAvatar;
