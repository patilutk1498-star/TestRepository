import {LightningElement, wire} from "lwc";
import MSGCHANNEL from "@salesforce/messageChannel/lwcMsgChannel__c";
import {publish, MessageContext} from "lightning/messageService";

export default class lmsWithLwc extends LightningElement{
    inputValue = "";

    @wire(MessageContext)
    createMessageContextObj;

    handleOnChange(event){
        this.inputValue = event.target.value;
    }

    handleMsgBtnOnClick(){
        const payload = {message: this.inputValue};
        publish(this.createMessageContextObj, MSGCHANNEL, payload);
    }

}