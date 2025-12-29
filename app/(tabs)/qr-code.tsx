import {View, Text, StyleSheet, Dimensions} from "react-native";

const {width, height} = Dimensions.get("window");

// Fonction pour créer des dimensions responsives
const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);
export default function QrCode() {
    return (
        <View style={styles.container}>
            <Text>QrCode</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});