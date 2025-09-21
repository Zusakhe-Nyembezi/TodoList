import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from "react-native";

const Completed = ({ navigation }: { navigation: any }) => {
  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Ionicons name="menu" style={styles.menu} size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.title}>To do list</Text>
            <TouchableOpacity onPress={() => {alert()}}>
                <Image source={require('../assets/images/profile.png')} style={styles.image} />
            </TouchableOpacity> 
        </View>
        <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
            <Text>Completed Tasks</Text>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menu: {
    marginLeft: 20,
  },
    
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 20,
    fontFamily: 'American Typewriter',
  },
  image: {
    width: 50, 
    height: 50, 
    borderRadius: 50,
    marginRight: 20,
  },
});

export default Completed;