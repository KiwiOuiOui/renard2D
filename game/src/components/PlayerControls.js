import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Component } from '../engine/components/Component.js';
import { Vector } from '../engine/maths/Vector';
import { Rectangle } from '../engine/maths/Rectangle';

export class PlayerControls extends Component {
    constructor(node, enabled = true) {
        super(node, enabled);
        this.direction = {
            left : 0,
            right : 0,
            up : 0,
            down : 0
        };
        this.queue = new Array();
    }


    initialize() {
        ServiceLocator.eventManager.subscribe(this, "keydown");
        ServiceLocator.eventManager.subscribe(this, "keyup");
    }

    pushQueue(v) {
        this.queue.push(v);
        this.computeMove()
    }
    popQueue(v){
        let i = this.queue.findIndex(e => (e.x == v.x && e.y == v.y));
        if (i > -1) {
            this.queue.splice(i, 1);
        }
        this.computeMove()
    }
    onEvent(event) {
        super.onEvent(event)

        if (event.type == "keydown") {
            if (event.code == ServiceLocator.game.commands.up.code) {
                this.direction.up = 1;
                this.pushQueue(new Vector(0,-1))
                return;
            }
            if (event.code == ServiceLocator.game.commands.left.code) {
                this.direction.left = 1;
                this.pushQueue(new Vector(-1,0))
                return;
            }
            if (event.code == ServiceLocator.game.commands.down.code) {
                this.direction.down = 1;
                this.pushQueue(new Vector(0,1))
                return;
            }
            if (event.code == ServiceLocator.game.commands.right.code) {
                this.direction.right = 1;
                this.pushQueue(new Vector(1,0))
                return;
            }
            if (event.code == ServiceLocator.game.commands.b.code) {
                return;
            }
            if (event.code == ServiceLocator.game.commands.a.code) {
                return;
            }
        }
        if (event.type == "keyup") {
            if (event.code == ServiceLocator.game.commands.up.code) {
                this.direction.up = 0;
                this.popQueue(new Vector(0,-1))
                return;
            }
            if (event.code == ServiceLocator.game.commands.left.code) {
                this.direction.left = 0;
                this.popQueue(new Vector(-1,0))
                return;
            }
            if (event.code == ServiceLocator.game.commands.down.code) {
                this.direction.down = 0;
                this.popQueue(new Vector(0,1))
                return;
            }
            if (event.code == ServiceLocator.game.commands.right.code) {
                this.direction.right = 0;
                this.popQueue(new Vector(1,0))
                return;
            }
            if (event.code == ServiceLocator.game.commands.b.code) {
                return;
            }
            if (event.code == ServiceLocator.game.commands.a.code) {
                return;
            }
        }
    }

    computeMove(v) {
        this.node._movement.direction = this.queue[0];
    }

    update() {
        super.update();
    }
}
