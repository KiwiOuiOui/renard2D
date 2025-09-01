import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Node } from '../engine/Node.js';
import { Vector } from '../engine/maths/Vector.js';
import { Rectangle } from '../engine/maths/Rectangle.js';
import gameSpriteSrc from '/assets/gamesprite.png';

export class Hospital extends Node {
    constructor(parent, name, position = new Vector(0,0), layer = parent._graphic.layer) {
        super(parent, name, position);

        let tileHeight = ServiceLocator.game.gameValues.tileHeight;

        this._graphic = this.createGraphic("animSprite", layer);
        let sprite = new Image(320, 180);
        sprite.src = gameSpriteSrc;
        this._graphic.image = sprite
        this._graphic.frame = new Rectangle(new Vector(tileHeight*1,tileHeight*4),new Vector(tileHeight,tileHeight));
        this._graphic.position = new Vector(0,0);
        this._graphic.lastFrameNb = 0
        
        this.objects = ["alcool", "pansement"]
        this.description = ""
        this.splashArt = ""
    }

    onUpdate() {
    }

    onCollide = (collider) => {
        this._defaultOnCollide(collider);
    }
}
