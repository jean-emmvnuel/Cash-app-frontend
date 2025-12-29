import { View, Text, StyleSheet, Dimensions } from 'react-native';


const { width, height } = Dimensions.get('window');

// Fonction pour créer des dimensions responsives
const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default function Transaction() {
    return (
        <View style={styles.container}>
            <Text>Transaction</Text>
        </View>
    );
}