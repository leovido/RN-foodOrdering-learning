import type { Product } from "@/types";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text } from "react-native";

type ProductListItemProps = {
	product: Product;
};

export const defaultPizzaImage =
	"https://notjustdev-dummy.s3.us-east-2.amazonaws.com/food/peperoni.png";

const ProductListItem = ({ product }: ProductListItemProps) => {
	return (
		<Link href={`/menu/${product.id}`} asChild>
			<Pressable style={styles.container}>
				<Image
					source={{ uri: product.image || defaultPizzaImage }}
					style={styles.image}
					resizeMode="contain"
				/>

				<Text style={styles.title}>{product.name}</Text>
				<Text style={styles.price}>${product.price}</Text>
			</Pressable>
		</Link>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "white",
		padding: 10,
		borderRadius: 20,
		maxWidth: "50%",
	},
	image: {
		width: "100%",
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
	price: {
		color: "black",
	},
});

export default ProductListItem;
