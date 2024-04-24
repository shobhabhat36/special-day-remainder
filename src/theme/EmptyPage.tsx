import React, {ReactElement} from "react";
import {Image, View, Text, StyleSheet, Dimensions} from "react-native";
import assets from "../assets";

type EmptyPageProps = {
  message?: string;
  desc?: string;
}

export const EmptyPage: React.FC<EmptyPageProps> = ({ message, desc }): ReactElement => {
  const msg = message || "There is nothing to show";
  return <View style={styles.container}>
    <Image source={assets.info} />
    <Text style={styles.emptyMsg}>{msg}</Text>
    { desc ? <Text>{desc}</Text> : <></> }
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: Dimensions.get("window").height * 0.8,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center"
  },
  emptyMsg: {
    fontWeight: "bold",
    fontSize: 30
  }
});
