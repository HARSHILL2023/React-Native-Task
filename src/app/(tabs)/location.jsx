
    import { useState } from "react";
    import { Button, Text, View } from "react-native";
    import * as Location from "expo-location";
    import AsyncStorage from "@react-native-async-storage/async-storage";

    export default function LocationScreen() {
        const [location, setLocation] = useState(null);
        const [address, setAddress] = useState("");

        const getLocation = async () => {
            // Ask for permission
            const permission = await Location.requestForegroundPermissionsAsync();

            if (permission.status !== "granted") {
                alert("Location permission denied");
                return;
            }

            // Get current location
            const currentLocation = await Location.getCurrentPositionAsync({});
           await AsyncStorage.setItem("currentLocation", JSON.stringify(currentLocation));
            setLocation(currentLocation);


            // Get address
            const result = await Location.reverseGeocodeAsync({
                latitude: currentLocation.coords.latitude,
                longitude: currentLocation.coords.longitude,
            });

            if (result.length > 0) {
                setAddress(
                    `${result[0].city}, ${result[0].region}, ${result[0].country}`
                );
            }
        };

        return (
            <View style={{ padding: 20, gap: 10 }}>
                <Button title="Get Location" onPress={getLocation} />

                {location && (
                    <View>
                        <Text>Latitude: {location.coords.latitude}</Text>
                        <Text>Longitude: {location.coords.longitude}</Text>
                        <Text>Address: {address}</Text>
                    </View>
                )}

                <Button onPress={getLocation} title="refresh"/>
            </View>
        );
    }
                                