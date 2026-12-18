import ChatIcon from '@/assets/images/tabIcons/chat.svg';
import HomeIcon from '@/assets/images/tabIcons/home.svg';
import TeamsIcon from '@/assets/images/tabIcons/teams.svg';
import TrophyIcon from '@/assets/images/tabIcons/trophy.svg';
import { useTheme } from "@/hooks/use-theme";
import { Tabs } from "expo-router";

const TabsLayout = () => {
    const theme = useTheme();


    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarStyle: {
                backgroundColor: theme.background.primary,
                borderTopColor: theme.border.default
            },
            tabBarActiveTintColor: theme.text.primary,
            tabBarInactiveTintColor: theme.text.tertiary
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({color})=> (<HomeIcon width={16} height={16} color={color} />)
                }}
            />
            <Tabs.Screen
                name="leagues"
                options={{
                    title: "Leagues",
                    tabBarIcon: ({color})=> (<TrophyIcon width={16} height={16} color={color} />)
                }}
            />
            <Tabs.Screen
                name="my-team"
                options={{
                    title: "My Team",
                    tabBarIcon: ({color})=> (<TeamsIcon width={16} height={16} color={color} />)
                }}
            />
            <Tabs.Screen
                name="chat"
                options={{
                    title: "Chat",
                    tabBarIcon: ({color})=> (<ChatIcon width={16} height={16} color={color} />)
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;
