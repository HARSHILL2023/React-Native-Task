import { Stack } from "expo-router";

export default function StackNavigator(){
    return(
    <Stack>
        <Stack.Screen name="register"/>
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)"/>
    </Stack>
    )
}