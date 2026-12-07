
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, Text, Button, Share } from "react-native";

export default function Sos() {

    const handleShare = async () => {
        const currentLocation = await AsyncStorage.getItem("currentLocation");

        if (!currentLocation) {
            alert("Location not found!");
            return;
        }

        const res = JSON.parse(currentLocation);

        await Share.share({
            message: `Emergency Alert!\nLatitude: ${res.coords.latitude}\nLongitude: ${res.coords.longitude} help me brother`
        });
    };

    return (
        <View>
            <Text>SOS Screen</Text>

            <Button
                title="SOS button"
                onPress={handleShare}
            />
        </View>
    );
}
