import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Node } from '../engine/Node.js';
import { Vector } from '../engine/maths/Vector.js';
import { Rectangle } from '../engine/maths/Rectangle.js';
import { SolidObject } from './SolidObject';
import gameSpriteSrc from '/assets/gamesprite.png';

export class Player extends Node {
    constructor(parent, name, position) {
        super(parent, name, position);

        let tileHeight = ServiceLocator.game.gameValues.tileHeight;

        this._graphic = this.createGraphic("animSprite", "PlayerLayer");
        let sprite = new Image(320, 180);
        sprite.src = gameSpriteSrc;
        this._graphic.image = sprite
        this._graphic.frame = new Rectangle(new Vector(tileHeight*0,tileHeight*0),new Vector(tileHeight,tileHeight));
        this._graphic.position = new Vector(0,0);
        this._graphic.lastFrameNb = 0

        this._pauseBtn = ServiceLocator.componentManager.create("PauseKeyComponent", this);
        this._pauseBtn.initialize();

        this._controls = ServiceLocator.componentManager.create("PlayerControls", this);
        this._controls.initialize();

        this._movement = ServiceLocator.componentManager.create("MoveComponent", this);
        this._movement.initialize();

        this._stamina = ServiceLocator.componentManager.create("StaminaComponent", this);
        this._stamina.initialize("UILayer");


        // this._collider = ServiceLocator.componentManager.create("RectangleCollider", this);
        // ServiceLocator.componentManager.addCollider(this._collider);
        // this._collider.hitbox = new Rectangle(new Vector(-5,2), new Vector(10, 8));

        // this._debug = false;
        // this._defaultOnCollide = this._collider.onCollide;
        // this._collider.onCollide = this.onCollide;
    }

    get curentTile() {
        return this.position.multiply(1/ServiceLocator.game.gameValues.tileHeight);
    }

    onUpdate() {
        this._graphic.checkNextFrameOrNotAndProceed()
    }

    onCollide = (collider) => {
        this._defaultOnCollide(collider);

        // if (collider instanceof ForceComponent) {
        //     ServiceLocator.debug("\n\n\n\n[" + this.name + "] collide ForceComponent ", collider);
        //     this._collider.computeCollision = () => {}
        //     this._physics.addForce(collider.force)
        //     return;
        // }
        // if (collider.node instanceof SolidObject) {
        //     let ownHitbox = this._collider.hitbox.move(this.globalPosition);
        //     let ownCenter = ownHitbox.center;
        //     let colHitbox = collider.hitbox.move(collider.node.globalPosition);
        //     let intersect = ownHitbox.intersect(colHitbox);
        //     let intersectCenter = intersect.center;
        //     return;
        // }
    }
}
