
import { Button, Text, TextInput, View, Alert } from "react-native";
import * as Notification from "expo-notifications";
import { useState } from "react";

export default function Noti() {

    const [title, settitle] = useState("");
    const [body, setbody] = useState("");
    const [time, settime] = useState("");
    const [id, setid] = useState(null);

    const handleNoti = async () => {

        const res = await Notification.requestPermissionsAsync();

        if (res.status !== "granted") {
            alert("Permission not granted");
            return;
        }

        const notificationId = await Notification.scheduleNotificationAsync({
            content: {
                title: title,
                body: body,
            },
            trigger: {
                type: Notification.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds: Number(time),
            },
        });

        setid(notificationId);

        Alert.alert("Success", "Notification scheduled successfully!");
    };

    const handleCancel = async () => {

        if (id) {
            await Notification.cancelScheduledNotificationAsync(id);
            setid(null);
            Alert.alert("Cancelled", "Notification cancelled");
        } else {
            Alert.alert("Error", "No notification scheduled");
        }
    };

    return (
        <View>
            <Text>Schedule the notification</Text>

            <TextInput
                placeholder="Enter title"
                onChangeText={settitle}
            />

            <TextInput
                placeholder="Enter body"
                onChangeText={setbody}
            />

            <TextInput
                placeholder="Enter time in seconds"
                keyboardType="numeric"
                onChangeText={settime}
            />

            <Button title="Set notification" onPress={handleNoti} />

            <Button title="Cancel notification" onPress={handleCancel} />
        </View>
    );
}
