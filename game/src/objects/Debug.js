import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Node } from '../engine/Node.js';

export class Debug extends Node {
    constructor(parent, name, position) {
        super(parent, name, position);

        //let pauseKey = ServiceLocator.componentManager.create("PauseKeyComponent", this);
        this._txt = this.createGraphic("text", 'UILayer');

        this._txt.color = "red";
        this._txt.size = 10;

        //pauseKey.initialize()
    }

    update() {
        this._txt.text = ServiceLocator.FPSCounter.FPS.toString();
        super.update();
    }
}