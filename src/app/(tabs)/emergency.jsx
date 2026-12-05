
import { useState, useEffect } from "react";
import {Text,View,Alert,Button, ScrollView,} from "react-native";

import * as Contacts from "expo-contacts";
import { Contact, ContactField } from "expo-contacts";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Emergency() {
    const [contacts, setContacts] = useState([]);
    const [selectedContacts, setSelectedContacts] = useState([]);


    useEffect(() => {
        const loadContacts = async () => {
            try {
                const data = await AsyncStorage.getItem("savedContacts");

                if (data !== null) {
                    setSelectedContacts(JSON.parse(data));
                }
            } catch (error) {
                console.log("Error loading contacts:", error);
            }
        };

        loadContacts();
    }, []);


    const getContact = async () => {
        const res = await Contacts.requestPermissionsAsync();

        if (!res.granted) {
            Alert.alert("Error", "Permission denied");
            return;
        }

        try {
            const data = await Contact.getAllDetails(
                [ContactField.FULL_NAME, ContactField.PHONES],
                { limit: 100, offset: 30 }
            );

            setContacts(data);
        } catch (error) {
            console.log("Error fetching contacts:", error);
        }
    };

    const addContact = async (contact) => {
        const alreadyAdded = selectedContacts.some(
            (item) => item.id === contact.id
        );

        if (alreadyAdded) {
            Alert.alert("Info", "Contact already added");
            return;
        }

        const updatedContacts = [...selectedContacts, contact];

        setSelectedContacts(updatedContacts);

        try {
            await AsyncStorage.setItem(
                "savedContacts",
                JSON.stringify(updatedContacts)
            );
        } catch (error) {
            console.log("Error saving contact:", error);
        }
    };
    
    const removeContact = async (id) => {
        const updatedContacts = selectedContacts.filter(
            (contact) => contact.id !== id
        );

        setSelectedContacts(updatedContacts);

        try {
            await AsyncStorage.setItem(
                "savedContacts",
                JSON.stringify(updatedContacts)
            );
        } catch (error) {
            console.log("Error removing contact:", error);
        }
    };

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>
                Emergency Contacts Setup
            </Text>

            <View style={{ marginVertical: 15 }}>
                <Button title="Get All Contacts" onPress={getContact} />
            </View>

            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
                All Contacts
            </Text>

            {contacts.map((contact) => (
                <View
                    key={contact.id}
                    style={{
                        padding: 12,
                        marginBottom: 10,
                        backgroundColor: "#eeeeee",
                        borderRadius: 8,
                    }}
                >
                    <Text>{contact.fullName || "Unknown Contact"}</Text>

                    <Text>
                        {contact.phones?.[0]?.number || "No phone number"}
                    </Text>

                    <Button
                        title="Add"
                        onPress={() => addContact(contact)}
                    />
                </View>
            ))}

            <Text style={{ fontSize: 20, fontWeight: "bold", marginVertical: 10 }}>
                Selected Emergency Contacts
            </Text>

            {selectedContacts.map((contact) => (
                <View
                    key={contact.id}
                    style={{
                        padding: 12,
                        marginBottom: 10,
                        backgroundColor: "#e0f2e9",
                        borderRadius: 8,
                    }}
                >
                    <Text>{contact.fullName || "Unknown Contact"}</Text>

                    <Text>
                        {contact.phones?.[0]?.number || "No phone number"}
                    </Text>

                    <Button
                        title="Remove"
                        onPress={() => removeContact(contact.id)}
                    />
                </View>
            ))}
        </ScrollView>
    );
}
