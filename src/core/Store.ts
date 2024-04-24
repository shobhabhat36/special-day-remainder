import AsyncStorage from "@react-native-async-storage/async-storage";
import {ContactProps} from "../component/Contacts";

export const CONTACTS_STORAGE_KEY = "@MyStore:contacts";

export const storeData = async (contacts: ContactProps[]) => {
  try {
    await AsyncStorage.setItem(
      CONTACTS_STORAGE_KEY,
      JSON.stringify(contacts),
    );
  } catch (error) {
    // Error saving data
    console.log(error)
  }
};

export const retrieveData = async (): Promise<ContactProps[]> => {
  try {
    const value = await AsyncStorage.getItem(CONTACTS_STORAGE_KEY);
    if (value !== null) {
      return JSON.parse(value);
    }
  } catch (error) {
    // Error retrieving data
    console.log(error)
  }
  return [];
};
