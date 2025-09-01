import { ServiceLocator } from '../ServiceLocator.js';
import { Component } from '../components/Component.js';
import { linear } from '../maths/Easing';

export class Animation extends Component {
    constructor(node, enabled = true) {
        super(node, enabled);
        this._loop = false;
    }

    initialize(startValue, endValue, duration, easingFunc = linear) {
        this._elapsed = this.node.scene.dtime;
        this._duration = duration;
        this._startValue = startValue;
        this._endValue = endValue;
        this._duration = duration;
        this._easingFunc = easingFunc;

        return this;
    }


    end() {
        let endValue = this._endValue;
        ServiceLocator.componentManager.removeComponent(this);
        return endValue;
    }

    get progress() {
        return this._elapsed/this._duration;
    }

    get value() {
        return this._startValue + (this._easingFunc(this.progress) * (this._endValue-this._startValue));
    }

    update() {
        super.update();
        if(this._elapsed >= this._duration) {
            return;
        }

        this._elapsed += this.node.scene.dtime;
        if(this._elapsed >= this._duration) {
            if(this._loop)
                this._elapsed %= this._duration;
            else
                this._elapsed = this._duration;
        }
    }
}
