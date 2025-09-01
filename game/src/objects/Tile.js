import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Rectangle } from '../engine/maths/Rectangle.js';
import { Vector } from '../engine/maths/Vector';
import { Node } from '../engine/Node.js';
import gameSpriteSrc from '/assets/gamesprite.png';
import { Hospital } from '../buildings/Hospital.js';

const sprite = new Image(320, 180);
sprite.src = gameSpriteSrc;

export class Tile extends Node {
    constructor(parent, name, position = new Vector(0,0), layer = "UndefinedLayer : Tile") {
        super(parent, name, position);
        this._tileHeight = ServiceLocator.game.gameValues.tileHeight
        this._graphic = this.createGraphic("animSprite", layer);
        this._collider = ServiceLocator.componentManager.create("RectangleCollider", this);
        ServiceLocator.componentManager.addCollider(this._collider);
        
        this._graphic.image = sprite
        this._graphic.frame = new Rectangle(new Vector(this._tileHeight*0,this._tileHeight*0),new Vector(this._tileHeight,this._tileHeight));
        this._graphic.position = new Vector(0,0);
        
        this._collider.hitbox = new Rectangle(new Vector(0,0), new Vector(this._tileHeight,this._tileHeight));
        
        this._defaultOnCollide = this._collider.onCollide;
        this._collider.onCollide = this.onCollide;
    }
    
    set map(v) {
        this._map = v;
    }
    set coords(v) {
        this._coords = v;
    }
    set color(value) {
        this._graphic.fill = value;
    }
    get orientation() {
        return this._orientation
    }
    set nature(n) {
        if(undefined == this._nature) {
            if("HOSPITAL" == n){
                
            }
            switch (n) {
                case "HOSPITAL":
                    this._nature = new Hospital(this, n+"["+this._coords.x+"]["+this._coords.y+"]");
                    break;
                default:
            }
        }
        this._nature = n;
    }
    set orientation(values) {
        this._orientation = values;
        
        if(values[0] && values[1] && values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*5,this._tileHeight*1),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        
        if(values[0] && !values[1] && !values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*1,this._tileHeight*1),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(!values[0] && values[1] && !values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*2,this._tileHeight*1),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        
        if(!values[0] && !values[1] && values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*3,this._tileHeight*1),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(!values[0] && !values[1] && !values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*4,this._tileHeight*1),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && !values[1] && values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*1,this._tileHeight*0),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(!values[0] && values[1] && !values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*2,this._tileHeight*0),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        
        if(!values[0] && values[1] && values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*1,this._tileHeight*2),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && !values[1] && values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*2,this._tileHeight*2),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && values[1] && !values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*3,this._tileHeight*2),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && values[1] && values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*4,this._tileHeight*2),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        
        if(!values[0] && !values[1] && values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*1,this._tileHeight*3),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && !values[1] && !values[2] && values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*2,this._tileHeight*3),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(values[0] && values[1] && !values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*3,this._tileHeight*3),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        if(!values[0] && values[1] && values[2] && !values[3]) {
            this._graphic.frame = new Rectangle(new Vector(this._tileHeight*4,this._tileHeight*3),new Vector(this._tileHeight,this._tileHeight));
            return;
        }
        
    }
    
    onCollide = (collider) => {
        this._defaultOnCollide(collider);
    }
}
