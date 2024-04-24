import Contacts from 'react-native-contacts';
import {PermissionsAndroid, Platform} from "react-native";
import {compact, map} from "lodash";
import {Days} from "../Constants";
import {storeData} from "./Store";
import {ContactProps} from "../component/Contacts";

const getBirthday = (birthday: Contacts.Birthday): string => {
  const { day, month, year } = birthday;
  return compact(Array.from([day, month, year])).join("-");
}

const getPhoneNumbers = (numbers: Contacts.PhoneNumber[]): string[] => map(numbers, "number");

const createContactList = async (contacts: Contacts.Contact[]): Promise<void> => {
  if (!contacts) {
    console.log("Contacts are empty");
    return;
  }
  // handle contacts already in sync
  const list: ContactProps[] = compact(contacts.map(contact => {
    if (!contact.birthday) {
      return null;
    }
    const name = `${contact.givenName} ${contact.familyName}`.trim();
    const birthday = getBirthday(contact.birthday);
    const phoneNumbers = getPhoneNumbers(contact.phoneNumbers);

    return {
      recordID: contact.recordID,
      name,
      field: Days.BIRTHDAY,
      date: birthday,
      phoneNumbers,
      imAddresses: contact.imAddresses
    };
  }));
  await storeData(list);
};

export const importContacts = () => {
  console.log("import contacts");
  if (Platform.OS === 'android') {
    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS, {
      title: 'Contacts',
      message: 'ContactsList app would like to access your contacts.',
      buttonPositive: 'Accept',
    }).then(value => {
      if (value === 'granted') {
        Contacts.getAll().then(contacts => console.log(contacts));
      }
    });
  } else {
    Contacts.getAll().then(createContactList);
  }
};
