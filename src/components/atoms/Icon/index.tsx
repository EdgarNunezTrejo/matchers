import { useTheme } from '@/hooks/use-theme';
import { SymbolView, SymbolViewProps } from 'expo-symbols';
import { StyleProp, ViewStyle } from 'react-native';

// SF Symbols on iOS, Material Symbols (same set as the Stitch designs) on Android/web.
const ICONS = {
    search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
    back: { ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' },
    chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
    calendar: { ios: 'calendar', android: 'calendar_today', web: 'calendar_today' },
    schedule: { ios: 'clock', android: 'schedule', web: 'schedule' },
    trophy: { ios: 'trophy', android: 'emoji_events', web: 'emoji_events' },
    groups: { ios: 'person.3', android: 'groups', web: 'groups' },
    star: { ios: 'star.fill', android: 'stars', web: 'stars' },
    personAdd: { ios: 'person.badge.plus', android: 'person_add', web: 'person_add' },
    send: { ios: 'paperplane.fill', android: 'send', web: 'send' },
    share: { ios: 'square.and.arrow.up', android: 'share', web: 'share' },
    check: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
    card: { ios: 'rectangle.portrait.fill', android: 'style', web: 'style' },
    swap: { ios: 'arrow.left.arrow.right', android: 'swap_horiz', web: 'swap_horiz' },
    whistle: { ios: 'exclamationmark.triangle', android: 'sports', web: 'sports' },
    logout: { ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' },
    chat: { ios: 'bubble.left.and.bubble.right', android: 'chat', web: 'chat' },
    soccer: { ios: 'soccerball', android: 'sports_soccer', web: 'sports_soccer' },
    basketball: { ios: 'basketball', android: 'sports_basketball', web: 'sports_basketball' },
    tennis: { ios: 'tennisball', android: 'sports_tennis', web: 'sports_tennis' },
    volleyball: { ios: 'volleyball', android: 'sports_volleyball', web: 'sports_volleyball' },
    sport: { ios: 'sportscourt', android: 'sports', web: 'sports' },
} as const satisfies Record<string, Extract<SymbolViewProps['name'], object>>;

export type IconName = keyof typeof ICONS;

/** Maps a sport slug from the API ("football", "soccer", "basketball", ...) to an icon. */
export const sportIcon = (slug?: string): IconName => {
    switch (slug) {
        case 'football':
        case 'soccer':
            return 'soccer';
        case 'basketball':
            return 'basketball';
        case 'tennis':
            return 'tennis';
        case 'volleyball':
            return 'volleyball';
        default:
            return 'sport';
    }
};

type IconProps = {
    name: IconName;
    size?: number;
    color?: string;
    style?: StyleProp<ViewStyle>;
};

const Icon: React.FC<IconProps> = ({ name, size = 20, color, style }) => {
    const theme = useTheme();
    return (
        <SymbolView
            name={ICONS[name]}
            size={size}
            tintColor={color ?? theme.text.primary}
            style={[{ width: size, height: size }, style]}
        />
    );
};

export default Icon;
