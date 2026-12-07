
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import * as LocalAuth from "expo-local-authentication";

export default function Home() {
    const [obj, setObj] = useState({});
    const [data, setData] = useState(false);

    useEffect(() => {
        const getUser = async () => {
            const data = await AsyncStorage.getItem("obj");

            if (data) {
                setObj(JSON.parse(data));
            }
        };

        getUser();
    }, []);

    const handleLogout = async () => {
        await AsyncStorage.removeItem("obj");
        router.replace("/register");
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
                title="hide you data"
                onPress={()=>setData(false)}
            />

            <Button title="Emergency conacts" onPress={()=>{router.push("/emergency")}}/>

            <Button title="move to location" onPress={()=>{router.push("/location")}}/>

            <Button
                title="Logout"
                onPress={handleLogout}
            />
        </View>
    );
}
