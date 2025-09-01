import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Component } from '../engine/components/Component.js';
import { Rectangle } from '../engine/maths/Rectangle.js';
import { Vector } from '../engine/maths/Vector.js';
import { easeOutQuad } from '../engine/maths/Easing';

export class StaminaComponent extends Component {
    constructor(node, enabled = true) {
        super(node, enabled);
        this._maxValue = 100;
        this._curentValue = this._maxValue;
        this._restingCD = 1;
        this._restingElapsed = 0;
        this._valueAnimation = null;
    }
    initialize(layer = "UILayer") {
        this._graphicBox = this.node.scene.root.createGraphic("rectangle", layer);
        this._graphicBox.rectangle = new Rectangle(new Vector(18,0), new Vector(100,9));
        this._graphicBox.fill = "grey";
        this._graphicBox.stroke = "black";
        this._graphicInner = this.node.scene.root.createGraphic("rectangle", layer);
        this._graphicInner.rectangle = new Rectangle(new Vector(18,0), new Vector(100,9));
        this._graphicInner.fill = "green";
        this._graphicInner.stroke = "transparent";
    }

    get isResting() {
        return (this._restingElapsed <= 0);
    }

    get value() {
        return this._curentValue;
    }

    spend(v) {
        this._curentValue -= v;

        this._restingElapsed = this._restingCD;
        this._valueAnimation?.end();
        this._valueAnimation = null;
        this.updateGraphics()
    }
    updateGraphics() {
        this._graphicInner._rectangle.width = this._curentValue/this._maxValue*this._graphicBox._rectangle.width
    }
    update() {
        super.update()

        if(this.isResting) {
            if(null == this._valueAnimation) {
                this._valueAnimation = ServiceLocator.componentManager.create("Animation", this.node)
                this._valueAnimation.initialize(this._curentValue, this._maxValue, 10, easeOutQuad)
            }
            if(this._curentValue < this._maxValue) {
                this._curentValue = this._valueAnimation.value;
                this.updateGraphics()
            }
        } else {
            this._restingElapsed -= this.node.scene.dtime;
        }
    }
}
