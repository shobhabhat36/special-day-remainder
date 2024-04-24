// Primary button
// Secondary button

import {Image, ImageProps, StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle} from "react-native";
import React from "react";
import {ColorType, defaultColor} from "./Colors";
import {defaultSpacing, Spacing} from "./Layout";

type ButtonProps = { text: string; action: () => void; icon?: ImageProps; layout?: StyleProp<ViewStyle> };

export const PrimaryButton = (props: ButtonProps) => {
  return <TouchableOpacity onPress={props.action} style={[style.button, style.primary, props.layout]}>
    { props.icon
      ? <Image source={props.icon} style={style.icon}/>
      : <></> }
    <Text style={style.text}>{props.text}</Text>
  </TouchableOpacity>
};

export const SecondaryButton = (props: ButtonProps) => {
  return <TouchableOpacity onPress={props.action} style={[style.button, style.secondary, props.layout]}>
    { props.icon
      ? <Image source={props.icon} style={style.icon}/>
      : <></> }
    <Text style={style.text}>{props.text}</Text>
  </TouchableOpacity>
};

export const WarningButton = (props: ButtonProps) => {
  return <TouchableOpacity onPress={props.action} style={[style.button, style.warning, props.layout]}>
    { props.icon
      ? <Image source={props.icon} style={style.icon}/>
      : <></> }
    <Text style={[style.text, {color: defaultColor(ColorType.Base, 1)}]}>{props.text}</Text>
  </TouchableOpacity>
};

const style = StyleSheet.create({
  button: {
    flexDirection: "row",
    justifyContent: "center",
    padding: defaultSpacing(Spacing.Medium),
    borderRadius: 7
  },
  primary: {
    color: "white",
    backgroundColor: defaultColor(ColorType.Primary, 1)
  },
  secondary: {
    color: defaultColor(ColorType.Base, 1),
    backgroundColor: defaultColor(ColorType.Secondary, 3)
  },
  icon: {
    width: 25,
    height: 25,
    marginHorizontal: 10
  },
  text: {
    color: defaultColor(ColorType.Base, 2),
    alignSelf: "center",
    fontSize: 20
  },
  warning: {
    backgroundColor: defaultColor(ColorType.Warning, 0)
  }
});
