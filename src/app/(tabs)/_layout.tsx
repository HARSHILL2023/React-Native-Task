import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="home"
                options={{ title: "Home" }}
            />

            <Tabs.Screen 
                name="emergency"
                options={{title:"emergency"}}
            />
             <Tabs.Screen 
                name="location"
                options={{title:"location"}}
            />
            <Tabs.Screen 
                name="sos"
                options={{title:"sos"}}
            />
            <Tabs.Screen 
                name="noti"
                options={{title:"noti"}}
            />
            <Tabs.Screen 
            name="scanner"
            options={{title:"QR Scanner"}}
            />
            <Tabs.Screen
                name="history"
                options={{ title: "Scan History" }}
            />


        </Tabs>
    );
}