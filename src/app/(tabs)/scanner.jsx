
import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react'
import * as Camera from "expo-camera";

const Scanner = () => {

    const [permission, requestPermission] = Camera.useCameraPermissions();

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
