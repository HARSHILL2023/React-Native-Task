
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Login() {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [err, setErr] = useState("");

    const handlelogin = async () => {
          router.push("/home");
        const data = await AsyncStorage.getItem("obj");

        if (!data) {
            setErr("No user found. Please signup first.");
            return;
        }

        const checkObj = JSON.parse(data);

        if (checkObj.email !== email) {
            setErr("Wrong email");
            return;
        }

        if (checkObj.password !== password) {
            setErr("Wrong password");
            return;
        }

    
        setErr("");
        router.replace("/(tabs)/home");
    };

    return (
      
            <View style={styles.container}>
            <Text style={styles.heading}>Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your email"
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                secureTextEntry
                onChangeText={setPassword}
            />

            {err !== "" && <Text style={styles.error}>{err}</Text>}

            <Button title="Login" onPress={handlelogin} />

            <Button title="register" onPress={()=>{
                router.push("/register")
            }}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },
    heading: {
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 25,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        marginBottom: 15,
        borderRadius: 6,
    },
    error: {
        color: "red",
        marginBottom: 10,
    },
});
