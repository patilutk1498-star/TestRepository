import {LightningElement, api} from "lwc";

export default class childToParent extends LightningElement{
    @api messageToChild;
    msg;
    @api imperativeProperty;
    @api childMethod(newMsg){
        this.message = newMsg;
    }

    handleOnClick(){
        this.msg = this.messageToChild;
    }

    sendMsgToParentBtnClick(){
        const customEvent = new CustomEvent('eventname', {detail: {message: 'Hello from child'}});
        this.dispatchEvent(customEvent);
    }
}