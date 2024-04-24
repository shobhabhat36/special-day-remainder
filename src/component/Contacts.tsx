import React, {ReactElement, useEffect, useState} from "react";
import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {defaultSpacing, Spacing} from "../theme/Layout";
import {Card} from "../theme/Card";
import moment, {Moment} from "moment";
import pluralize from "pluralize";
import {DATE_FORMAT, Days, SPECIAL_DATE_FORMAT} from "../Constants";
import assets from "../assets";
import {retrieveData} from "../core/Store";
import {useIsFocused} from "@react-navigation/native";
import {SwipeListView} from "react-native-swipe-list-view";
import {ColorType, defaultColor} from "../theme/Colors";
import {EmptyPage} from "../theme/EmptyPage";

export type ContactProps = {
  recordID: string;
  name: string;
  phoneNumbers?: string[];
  field: Days;
  date: string;
  relationship?: { type: string; id: string }
};

type CalculatedContactProps = {
  age: string;
  occursIn: number;
  nextAge: string;
} & ContactProps;

const getMyAgeAsString = (date: Moment): string => {
  const duration = moment.duration(moment().diff(date, "milliseconds"));
  const years = pluralize("year", duration.years(), true);
  const months = pluralize("month", duration.months(), true);
  const days = pluralize("day", duration.days(), true);
  return `${years} ${months} ${days}`;
}

const getMyNextAge = (date: Moment): string => {
  const duration = moment.duration(moment().add(1, "year").diff(date, "milliseconds"));
  return duration.years().toString();
}

const getOccurringIn = (date: Moment): number => {
  const now = moment();
  const day = date.format("MM-DD");
  const addYear = now.isAfter(moment(day, "MM-DD")) ? 1 : 0;
  return moment(day, "MM-DD")
    .add(addYear, "year")
    .diff(now, "days");
};

const DayIcon = ({type}: { type: Days }): ReactElement => {
  const dayImages = Object.freeze({
    [Days.BIRTHDAY]: assets.birthday,
    [Days.ANNIVERSARY]: assets.anniversary
  });
  return <Image source={dayImages[type]} style={styles.icon}/>;
}

const isAnniversary = (field: Days) => field === Days.ANNIVERSARY;

const Contact: React.FC<{ detail: CalculatedContactProps }> = (
  { detail: { name, field, date, age, occursIn, nextAge} }
): ReactElement => {
  const specialDate = moment(date, DATE_FORMAT);
  const occursInMessage = (isAnniversary(field) ? "Completing" : "Turning") + ` ${nextAge} in ${occursIn} days`;
  return <Card title={name}>
    <View>
      <Text>{age}</Text>
      <Text>{occursInMessage}</Text>
      <View style={styles.day}>
        <DayIcon type={field} />
        <Text>{specialDate.format(SPECIAL_DATE_FORMAT)}</Text>
      </View>
    </View>
  </Card>
};

const getAgeAdded = (contacts: ContactProps[]): CalculatedContactProps[] =>
  contacts.map(contact => {
    const specialDate = moment(contact.date, DATE_FORMAT);
    return {
      ...contact,
      age: getMyAgeAsString(specialDate),
      occursIn: getOccurringIn(specialDate),
      nextAge: getMyNextAge(specialDate)
    }
  });

const getSorted = (contacts: CalculatedContactProps[]) =>
  [...contacts].sort((a, b) => a.occursIn - b.occursIn);

export const Contacts: React.FC = (): ReactElement => {
  const [contacts, setContacts] = useState<CalculatedContactProps[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    (async() => {
      const listOfContacts: ContactProps[] = await retrieveData();
      setContacts(getSorted(getAgeAdded(listOfContacts)));
    })()
  }, [ isFocused ]);

  const closeRow = (rowMap: { [x: string]: { closeRow: () => void; }; }, rowKey: string) => {
    if (rowMap[rowKey]) {
      rowMap[rowKey].closeRow();
    }
  };

  const deleteRow = (rowMap: any, rowKey: string) => {
    closeRow(rowMap, rowKey);
    const newData = [...contacts];
    const prevIndex = contacts.findIndex(item => rowKey === item.recordID);
    newData.splice(prevIndex, 1);
    setContacts(newData);
  };

  const renderActionItems = (data: { item: CalculatedContactProps; }, rowMap: { [x: string]: { closeRow: () => void; }; }) => (
    <View style={styles.rowBack}>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnLeft]}
        onPress={() => closeRow(rowMap, data.item.recordID)}>
        <Image source={assets.cross} style={styles.actionIcon}/>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.backRightBtn, styles.backRightBtnRight]}
        onPress={() => deleteRow(rowMap, data.item.recordID)}>
        <Image source={assets.delete} style={styles.actionIcon}/>
      </TouchableOpacity>
    </View>
  );

  return <View style={styles.container}>
    <SwipeListView
      data={contacts}
      renderItem={contact => <Contact detail={contact.item}/>}
      renderHiddenItem={renderActionItems}
      keyExtractor={item => item.recordID}
      ListEmptyComponent={<EmptyPage message={"No contacts"} desc={"Import contacts from configure page or add new"} />}
      leftOpenValue={0}
      rightOpenValue={-110}
      previewRowKey={'0'}
      previewOpenValue={-40}
      previewOpenDelay={3000}/>
  </View>
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: defaultSpacing(Spacing.Small)
  },
  day: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },
  icon: {
    width: 25,
    height: 25,
    marginHorizontal: defaultSpacing(Spacing.Medium)
  },
  rowFront: {
    alignItems: 'center',
    backgroundColor: defaultColor(ColorType.Base, 0),
    borderBottomColor: 'black',
    borderBottomWidth: 1,
    justifyContent: 'center',
    height: 50,
  },
  rowBack: {
    alignItems: 'center',
    backgroundColor: "#ccc",
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 15,
  },
  backRightBtn: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: 55,
    marginVertical: defaultSpacing(Spacing.Smallest),
  },
  backRightBtnLeft: {
    right: 50,
  },
  backRightBtnRight: {
    right: 0,
  },
  actionIcon: {
    width: 30,
    height: 30
  }
});
