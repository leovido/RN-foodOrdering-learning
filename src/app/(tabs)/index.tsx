import products from "assets/data/products";
import { Image, StyleSheet, Text, View } from "react-native";

export default function TabOneScreen() {
	return (
		<View style={styles.container}>
			<Image source={{uri: products[0].image}} style={styles.image} />
			<Text style={styles.text}>{products[0].name}</Text>
			<Text style={styles.text}>${products[0].price}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: 'white',
    padding: 10,
    borderRadius: 20,
    margin: 10
	},
  image: {
    width: '100%',
    aspectRatio: 1,
  },
	title: {
		fontSize: 20,
		fontWeight: "bold",
	},
	separator: {
		marginVertical: 30,
		height: 1,
		width: "80%",
	},
	text: {
		color: "black",
	},
});
