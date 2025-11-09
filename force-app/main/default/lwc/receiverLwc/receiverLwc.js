import { LightningElement, wire } from 'lwc';
import { MessageContext, APPLICATION_SCOPE, subscribe, unsubscribe } from 'lightning/messageService';
import MESSAGE_CHANNEL from "@salesforce/messageChannel/lwcMsgChannel__c";

export default class ReceiverLwc extends LightningElement {
    receivedMsg;
    subscription = null;

    @wire(MessageContext)
    createMessageContextObj;

    connectedCallback(){
        this.subscribeToMsgChannel();
    }

    subscribeToMsgChannel(){
        if(!this.subscription){
            this.subscription = subscribe(this.createMessageContextObj, MESSAGE_CHANNEL, (message) => this.handleMessage(message), {scope: APPLICATION_SCOPE});
        }
    }

    handleMessage(message){
        this.receivedMsg = message.message;
    }

    disconnectedCallback(){
        unsubscribe(this.subscription);
        this.subscription = null;
    }
}