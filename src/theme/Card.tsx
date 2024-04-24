import React, {ReactElement} from "react";
import {FlexStyle, Image, ImageSourcePropType, StyleProp, StyleSheet, Text, View} from "react-native";
import {ColorType, defaultColor} from "./Colors";
import {defaultSpacing, Spacing} from "./Layout";

type CardProps = {
  title?: string;
  layout?: StyleProp<FlexStyle>;
  children: ReactElement;
  desc?: string;
}

export const Card = (props: CardProps) => {
  return <View style={[styles.layout, props.layout]}>
    {props.title ? <Text style={styles.title}>{props.title}</Text> : <></>}
    { props.desc
      ? <View>
          <Text>{props.desc}</Text>
        </View>
      : <></> }
    {props.children}
  </View>
};

export const IconCard = (props: CardProps & { iconSource: ImageSourcePropType }) => {
  return <View style={[styles.layout, props.layout]}>
    <View style={styles.iconContainer}>
      <Image source={props.iconSource} style={styles.icon}/>
      {props.title ? <Text style={[styles.title, { alignSelf: "center" }]}>{props.title}</Text> : <></>}
    </View>
    { props.desc
      ? <View style={styles.desc}>
        <Text>{props.desc}</Text>
      </View>
      : <></>
    }
    {props.children}
  </View>
};

const styles = StyleSheet.create({
  layout: {
    backgroundColor: defaultColor(ColorType.Base, 2),
    padding: defaultSpacing(Spacing.Medium),
    margin: defaultSpacing(Spacing.Smallest),
    borderRadius: 5
  },
  title: {
    fontWeight: "bold",
    fontSize: 20
  },
  iconContainer: {
    flexDirection: "row",
    paddingBottom: defaultSpacing(Spacing.Medium)
  },
  icon: {
    width: 30,
    height: 30,
    marginRight: defaultSpacing(Spacing.Medium)
  },
  desc: {
    paddingBottom: defaultSpacing(Spacing.Medium)
  }
});
