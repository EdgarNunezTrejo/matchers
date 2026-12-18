import { Stack } from "expo-router";

const MyTeamLayout: React.FC = () => {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
        </Stack>
    );
}

export default MyTeamLayout;
