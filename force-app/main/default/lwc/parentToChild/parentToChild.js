import {LightningElement, api} from "lwc";

export default class parentToChild extends LightningElement{
    message = "test";
    messageFromChild;
    
    handleOnChange(event){
        this.message = event.target.value;
    }

    setChildProperty(){
        const childComponent = this.template.querySelector('c-child-to-parent');
        if(childComponent){
            childComponent.imperativeProperty = 'dynamic data from parent';
            childComponent.childMethod('msg from method');
        }
    }

    handleMessage(event){
        this.messageFromChild = event.detail.message;
    }
}