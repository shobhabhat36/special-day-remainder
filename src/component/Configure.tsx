import { StyleSheet, View} from "react-native";
import React, {useEffect, useState} from "react";
import {Card, IconCard} from "../theme/Card";
import {defaultSpacing, Spacing} from "../theme/Layout";
import assets from "../assets";
import {PrimaryButton, WarningButton} from "../theme/Buttons";
import {deleteAll, getStoredData, IMPORT_DONE_KEY} from "../core/Store";
import {importContactsFromExpo} from "../core/Import";

export const Configure = () => {
  const [showImport, setShowImport] = useState(true);

  useEffect(() => {
    (async() => {
      const isImportDone = await getStoredData(IMPORT_DONE_KEY, false);
      setShowImport(isImportDone !== "true");
    })();
  }, [showImport]);

  return <View style={styles.container}>
    { showImport
      ? <IconCard
        title={"Import from contacts"}
        iconSource={assets.contacts}
        desc={"Import all contacts once and sync anytime!"}>
        <PrimaryButton
          text={"Import all special days now"}
          action={() => {
            importContactsFromExpo().then(() => setShowImport(false));
          }}
          icon={assets.import}
          layout={styles.import}/>
      </IconCard>
      : <IconCard
        title={"Sync contacts"}
        iconSource={assets.contacts}
        desc={"Import all contacts once and sync anytime!"}>
        <PrimaryButton
          text={"Sync now"}
          action={importContactsFromExpo}
          icon={assets.sync}
          layout={styles.import}/>
      </IconCard>
    }
    <Card>
      <WarningButton
        text={"Delete all"}
        action={() => {
          deleteAll().then(() => setShowImport(true));
        }}
        icon={assets.delete}
        layout={styles.import}/>
    </Card>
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
