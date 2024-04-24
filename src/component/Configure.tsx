import { StyleSheet, View} from "react-native";
import React from "react";
import { IconCard} from "../theme/Card";
import {defaultSpacing, Spacing} from "../theme/Layout";
import assets from "../assets";
import {PrimaryButton} from "../theme/Buttons";
import {importContacts} from "../core/Import";

export const Configure = () => {
  return <View style={styles.container}>
    <IconCard
      title={"Import from contacts"}
      iconSource={assets.contacts}
      desc={"Get all details from your contacts"}>
      <PrimaryButton
        text={"Import now"}
        action={importContacts}
        icon={assets.import}
        layout={styles.import}/>
    </IconCard>
  </View>
};

const styles = StyleSheet.create({
  container: {
    padding: defaultSpacing(Spacing.Medium)
  },
  import: {
    // alignSelf: "flex-end"
  }
});
