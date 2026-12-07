
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import * as LocalAuth from "expo-local-authentication";
import { getScanHistory } from "../../utils/scanHistory";

export default function Home() {
    const [obj, setObj] = useState({});
    const [data, setData] = useState(false);
    const [scanHistory, setScanHistory] = useState([]);
    const [biometricStatus, setBiometricStatus] = useState("Checking...");

    useFocusEffect(
        useCallback(() => {
            const loadHomeData = async () => {
                try {
                    const savedUser = await AsyncStorage.getItem("obj");
                    if (savedUser) {
                        setObj(JSON.parse(savedUser));
                    }
                    setScanHistory(await getScanHistory());
                    const hasHardware = await LocalAuth.hasHardwareAsync();
                    const isEnrolled = hasHardware && await LocalAuth.isEnrolledAsync();
                    setBiometricStatus(
                        !hasHardware ? "Not available" : isEnrolled ? "Ready" : "Not enrolled"
                    );
                } catch {
                    Alert.alert("Error", "Could not load your saved information.");
                }
            };

            loadHomeData();
        }, [])
    );

    const lastScan = scanHistory[0];

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem("obj");
            router.replace("/register");
        } catch {
            Alert.alert("Error", "Could not log out. Please try again.");
        }
    };

    const handleBiometricLogin = async () => {
        const hardware = await LocalAuth.hasHardwareAsync();

        if (!hardware) {
            Alert.alert("Error", "No biometric hardware detected");
            return;
        }

        const check = await LocalAuth.isEnrolledAsync();

        if (!check) {
            Alert.alert("Error", "No biometrics enrolled");
            return;
        }

        const res = await LocalAuth.authenticateAsync({
            promptMessage: "Want to unlock data?",
        });

        if (res.success) {
            setData(true);
        }
    };

    return (
        <View>
            <Text>Welcome, {obj.name}</Text>
            <Text>Email: {obj.email}</Text>
            <Text>Biometric Authentication: {biometricStatus}</Text>

            <Text>Total QR codes scanned: {scanHistory.length}</Text>
            <Text>
                Last scanned QR code: {lastScan ? lastScan.content : "No scans yet"}
            </Text>
            <Button title="Open QR Scanner" onPress={() => router.push("/(tabs)/scanner")} />
            <Button title="View Scan History" onPress={() => router.push("/(tabs)/history")} />

            <Text>
                {data ? <>
                    <Text>Account Number:12359867</Text>
                    <Text>Account Balance:201948</Text>
                    <Text>Registered Mobile Number:9967573228</Text>
                    <Text>You have too much balance, kindly give to poor people like me!😁</Text>
                </>: "Unlock your data"}
            </Text>

            <Button
                title="Unlock My Data"
                onPress={handleBiometricLogin}
            />
            <Button
                title="Hide your data"
                onPress={() => setData(false)}
            />

            <Button title="Emergency contacts" onPress={() => router.push("/emergency")} />
            <Button title="Move to location" onPress={() => router.push("/location")} />
            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
}
