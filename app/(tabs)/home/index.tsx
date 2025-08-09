// app/home/index.tsx
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  // Sample dog data
  const dogs = [
    {
      id: "1",
      name: "Bella",
      breed: "Labrador Retriever",
      age: "2 years",
      image: "https://placedog.net/400/300?id=1",
    },
    {
      id: "2",
      name: "Charlie",
      breed: "German Shepherd",
      age: "3 years",
      image: "https://placedog.net/400/300?id=2",
    },
    {
      id: "3",
      name: "Lucy",
      breed: "Golden Retriever",
      age: "1 year",
      image: "https://placedog.net/400/300?id=3",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Dogs</Text>
      <FlatList
        data={dogs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.details}>{item.breed}</Text>
            <Text style={styles.details}>{item.age}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  details: {
    fontSize: 14,
    color: "#555",
  },
});
