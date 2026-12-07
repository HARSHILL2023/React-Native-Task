
import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import * as Camera from "expo-camera";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Scanner = () => {

    const [permission, requestPermission] = Camera.useCameraPermissions();
    const [scannedinfo,setscaninfo]=useState("");

    const Cameraref = useRef(null);

    useEffect(() => {
        requestPermission();
    }, []);

    if (!permission) {
        return <Text>Loading...</Text>;
    }

    if (!permission.granted) {
        return (
            <View>
                <Text>Camera permission required</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <Camera.CameraView
                style={{ flex: 1 }}
                ref={Cameraref}
                facing="back"
                onBarcodeScanned={(result) => {
                    console.log(result.data);
                    setscaninfo(result.data);
                    AsyncStorage.setItem("barcodedata",scannedinfo);
                }}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"], 
                }}
            />

            <Text>Scanner</Text>
        </View>
    )
}

export default Scanner;
