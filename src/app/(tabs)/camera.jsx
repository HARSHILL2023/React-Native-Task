
import * as ImageManipulator from "expo-image-manipulator";
import { View, Button, Image } from "react-native";
import { useCameraPermissions, CameraView } from "expo-camera";
import { useEffect, useRef, useState } from "react";

export default function Caamera() {

    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setfacing] = useState("back");
    const [flash, setflash] = useState(false);
    const [photo, setphoto] = useState(null);

    const Cameraref = useRef(null);

    useEffect(() => {
        requestPermission();
    }, []);

    if (!permission) return null;

    if (!permission.granted) {
        return (
            <Button
                title="Grant Permission"
                onPress={requestPermission}
            />
        );
    }

    const rotateimage = async (uri) => {

        const context = ImageManipulator.ImageManipulator.manipulate(uri);

        context.rotate(90);

        const image = await context.renderAsync();

        const result = await image.saveAsync();

        setphoto(result);
    };              

    return (
        <View style={{ flex: 1 }}>

            <CameraView
                ref={Cameraref}
                style={{ flex: 1 }}
                facing={facing}
                enableTorch={flash}
            />

            <Button
                title="Switch Camera"
                onPress={() => {
                    facing === "back"
                        ? setfacing("front")
                        : setfacing("back");
                }}
            />

            <Button
                title={flash ? "Flash OFF" : "Flash ON"}
                onPress={() => setflash(!flash)}
            />

            <Button
                title="Click Photo"
                onPress={async () => {
                    const photo = await Cameraref.current.takePictureAsync();
                    setphoto(photo);
                }}
            />

            <Button
                title="Retake Photo"
                onPress={() => setphoto(null)}
            />

            <Button
                title="Rotate"
                onPress={() => rotateimage(photo.uri)}
                disabled={!photo}
            />

            {photo && (
                <Image
                    source={{ uri: photo.uri }}
                    style={{ width: 200, height: 200 }}
                />
            )}

        </View>
    );
}
