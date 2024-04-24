import {Days} from "../Constants";
import {ContactProps} from "../component/Contacts";

export const listOfContacts: ContactProps[] = [{
  name: "Shobha",
  contact: 9980327034,
  field: Days.BIRTHDAY,
  date: "30-12-1989"
}, {
  name: "Lakki",
  contact: 9980462153,
  field: Days.BIRTHDAY,
  date: "16-03-1986"
}, {
  name: "Nikki",
  field: Days.BIRTHDAY,
  date: "19-11-2017",
  parent: {
    name: "Lakki",
    contact: 9980462153,
    field: Days.BIRTHDAY,
    date: "16-03-1986"
  }
}, {
  name: "Shobha",
  contact: 9980327034,
  field: Days.ANNIVERSARY,
  date: "03-02-2014",
  partner: {
    name: "Lakki",
    contact: 9980462153,
    field: Days.BIRTHDAY,
    date: "16-03-1986"
  }
}];
