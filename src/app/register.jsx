
    import { useState } from "react";
    import { View, Button, Text, TextInput, StyleSheet } from "react-native";
    import AsyncStorage from "@react-native-async-storage/async-storage";
    import { router } from "expo-router";

    export default function Login() {
        const [name, setName] = useState("");
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [err, setErr] = useState("");

        const handleClick = async () => {
            if (!name || !email || !password) {
                setErr("Fill all fields properly");
                return;
            }

            if (password.length < 6) {
                setErr("Password must be at least 6 characters");
                return;
            }

            setErr("");

            const obj = JSON.stringify({
                name,
                email,
                password
            });

            await AsyncStorage.setItem("obj", obj);

            router.push("/login");
        };

        return (
            <View style={styles.container}>
                <Text style={styles.heading}>Create Account</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    onChangeText={setName}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onChangeText={setEmail}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    secureTextEntry
                    onChangeText={setPassword}
                />

                {err !== "" && <Text style={styles.error}>{err}</Text>}

                <Button title="Sign Up" onPress={handleClick} />
                <Button title="login" onPress={()=>{
                    router.push("/login")
                }} />
            </View>
        );
    }

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: "center",
            padding: 20,
            backgroundColor: "#fff"
        },
        heading: {
            fontSize: 26,
            fontWeight: "bold",
            marginBottom: 25,
            textAlign: "center"
        },
        input: {
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 12,
            marginBottom: 15,
            borderRadius: 6
        },
        error: {
            color: "red",
            marginBottom: 12
        }
    });
