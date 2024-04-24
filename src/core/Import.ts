import {compact, findIndex, map} from "lodash";
import {Days} from "../Constants";
import {storeData} from "./Store";
import {ContactProps} from "../component/Contacts";
import * as Contacts from "expo-contacts";

const getDayString = (birthday: Contacts.Date ): string => {
  const { day, month, year } = birthday;
  return compact(Array.from([day, month + 1, year])).join("-");
}

const getPhoneNumbers = (numbers: Contacts.PhoneNumber[]): string[] => map(numbers, "number");

const getAnniversaryIfExists = (dates: Contacts.Date[]) => {
  const hasAnniversaryAt = findIndex(dates, { label: "anniversary"});
  if (hasAnniversaryAt < 0) {
    return null;
  }
  return getDayString(dates[hasAnniversaryAt]);
};

const createContactListExpo = async (contacts: Contacts.Contact[]): Promise<void> => {
  if (!contacts) {
    console.log("Contacts are empty");
    return;
  }
  // todo: handle contacts already in sync
  const anniversaries: ContactProps[] = [];
  const birthdays: ContactProps[] = compact(contacts.map(contact => {
    if (!contact.birthday) {
      return null;
    }
    const birthday = getDayString(contact.birthday);
    const phoneNumbers = getPhoneNumbers(contact.phoneNumbers);
    const anniversary = getAnniversaryIfExists(contact.dates);
    if (anniversary) {
      anniversaries.push({
        recordID: contact.id + ":A",
        name: contact.name,
        field: Days.ANNIVERSARY,
        date: anniversary,
        phoneNumbers,
      });
    }
    // const relationship = relationships

    return {
      recordID: contact.id,
      name: contact.name,
      field: Days.BIRTHDAY,
      date: birthday,
      phoneNumbers,
    };
  }));
  await storeData(birthdays.concat(anniversaries));
};

export const importContactsFromExpo = async () => {
  const { status } = await Contacts.requestPermissionsAsync();
  if (status === 'granted') {
    const { data: contacts } = await Contacts.getContactsAsync();

    if (contacts.length > 0) {
      await createContactListExpo(contacts);
    }
  }
}
