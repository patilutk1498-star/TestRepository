import {LightningElement, api} from "lwc";
import NAME_FIELD from "@salesforce/schema/Account.Name";

export default class testLwc extends LightningElement{
    //@api recordId;
    @api objectApiName;

    nameField = NAME_FIELD;
}