import { Injectable } from '@angular/core';
declare var alertify: any;

@Injectable({
  providedIn: 'root',
})
export class Alertify {

  message(message: string, options: Partial<AlertifyOptions>) {
    alertify.set('notifier','position',options.position);
    const msg = alertify[options.messageType](message);
    if(options.dismissOthers) {
      msg.dismissOthers();
    }
    
  }

  dismiss() {
    alertify.dismissAll();
  }
  
}
export enum MessageType {
  Message = "message",
  Notify = "notify",
  Alert = "alert",
  Success = "success",
  Error = "error",
  Warning = "warning",
  DismissAll = "dismissAll"
}

export enum Position {
  TopRight = "top-right",
  TopLeft = "top-left",
  TopCenter = "top-center",
  BottomRight = "bottom-right",
  BottomLeft = "bottom-left",
  BottomCenter = "bottom-center"
}

export class AlertifyOptions {
messageType: MessageType=MessageType.Message;
position: Position=Position.BottomRight;
delay: number=5;
dismissOthers: boolean=false;

}      