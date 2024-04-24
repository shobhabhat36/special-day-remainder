import AsyncStorage from "@react-native-async-storage/async-storage";
import {ContactProps} from "../component/Contacts";

export const CONTACTS_STORAGE_KEY = "@MyStore:contacts";
export const IMPORT_DONE_KEY = "@MyStore:import-success";

export const storeData = async (contacts: ContactProps[]) => {
  try {
    await AsyncStorage.multiSet([[
      CONTACTS_STORAGE_KEY,
      JSON.stringify(contacts),
    ], [
      IMPORT_DONE_KEY, "true"
    ]]);
  } catch (error) {
    // Error saving data
    console.log(error)
  }
};

export const getStoredData = async (key: string, parse: boolean = true) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return parse ? JSON.parse(value) : value;
    }
  } catch (error) {
    // Error retrieving data
    console.log(error)
  }
  return null;
}

export const retrieveData = async (): Promise<ContactProps[]> => {
  const contacts = await getStoredData(CONTACTS_STORAGE_KEY);
  return contacts || [];
};

export const deleteAll = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    // Error retrieving data
    console.log(error)
  }
};
