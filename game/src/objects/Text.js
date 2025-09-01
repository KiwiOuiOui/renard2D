import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Node } from '../engine/Node.js';
import { Rectangle } from '../engine/maths/Rectangle';
import { Vector } from '../engine/maths/Vector';

export class Text extends Node {
    constructor(parent, name, position, text, layer = "UndefinedLayer : Text") {
        super(parent, name, position);

        this._txt = this.createGraphic("text", layer);
        this._txt.text = text;
        this._txt.color = "red";
        this._txt.size = 10;
    }
}