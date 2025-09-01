import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Component } from '../engine/components/Component.js';
import { Vector } from '../engine/maths/Vector';
import { Animation } from '../engine/time/Animation';
import { easeOutQuad } from '../engine/maths/Easing';

export class MoveComponent extends Component {
    constructor(node, enabled = true) {
        super(node, enabled);
        this._direction = null;
        this._cooldown = .3;
        this._animations = [];
        this._staminaCost = 10;
    }
    
    set direction(direction) {
        this._direction = direction;
    }
    
    get direction() {
        return this._direction;
    }
    
    set cooldown(value) {
        this._cooldown = value;
    }
    
    get cooldown() {
        return this._cooldown;
    }
    
    update() {
        super.update();
        
        if(null != this._animations[0]) {
            this.node.position.x = this._animations[0].value;
            this.node.position.y = this._animations[1].value;
            if(this._animations.length > 2) {
                this.node.scene.map.node.position.x = this._animations[2].value;
                this.node.scene.map.node.position.y = this._animations[3].value;
            }
            
            if(this._animations[0].progress == 1) {
                this._animations[0].end()
                this._animations[1].end()
                this._animations[2]?.end()
                this._animations[3]?.end()
                this._animations = [];
            }
        }
        else if(null != this._direction && this.node._stamina.value >= this._staminaCost) {
            //player coord on visible map
            //console.log(this.node.curentTile.substract(this.node.scene.map.playerCoord))
            //mapTile coord in the center of the screen
            //console.log(this.node.scene.map.playerCoord)
            let curentTile = this.node.scene.map.get(this.node.curentTile.x, this.node.curentTile.y)
            if(curentTile) {
                if(!curentTile.orientation[0] && -1 == this._direction.y)
                    return
                if(!curentTile.orientation[1] && 1 == this._direction.x)
                    return
                if(!curentTile.orientation[2] && 1 == this._direction.y)
                    return
                if(!curentTile.orientation[3] && -1 == this._direction.x)
                    return
            }
            
            let tileHeight = ServiceLocator.game.gameValues.tileHeight;
            
            let playerEndPosition = this.node.position.add(this._direction.multiply(tileHeight));
            
            this._animations.push(ServiceLocator.componentManager.create("Animation", this.node))
            this._animations.push(ServiceLocator.componentManager.create("Animation", this.node))
            this._animations[0].initialize(this.node.position.x, playerEndPosition.x, this._cooldown, easeOutQuad)
            this._animations[1].initialize(this.node.position.y, playerEndPosition.y, this._cooldown, easeOutQuad)
            
            this.node.position.x = this._animations[0].value;
            this.node.position.y = this._animations[1].value;
            
            let playerCoordsOnVisibleMap = this.node.curentTile.substract(this.node.scene.map.playerCoord);
            let mapEndPosition = null;
            if(playerCoordsOnVisibleMap.x > 1) {
                mapEndPosition = this.node.scene.map.node.position.substract(new Vector(tileHeight, 0));
            }
            else if(playerCoordsOnVisibleMap.x < -1) {
                mapEndPosition = this.node.scene.map.node.position.substract(new Vector(-1 * tileHeight, 0));
            }
            else if(playerCoordsOnVisibleMap.y > 1) {
                mapEndPosition = this.node.scene.map.node.position.substract(new Vector(0, tileHeight));
            }
            else if(playerCoordsOnVisibleMap.y < -1) {
                mapEndPosition = this.node.scene.map.node.position.substract(new Vector(0, -1 * tileHeight));
            }
            
            if(mapEndPosition) {
                this._animations.push(ServiceLocator.componentManager.create("Animation", this.node))
                this._animations.push(ServiceLocator.componentManager.create("Animation", this.node))
                this._animations[2].initialize(this.node.scene.map.node.position.x, mapEndPosition.x, this._cooldown)
                this._animations[3].initialize(this.node.scene.map.node.position.y, mapEndPosition.y, this._cooldown)
                
                this.node.scene.map.node.position.x = this._animations[2].value;
                this.node.scene.map.node.position.y = this._animations[3].value;    
            }
            
            this.node._stamina.spend(this._staminaCost);
        }
    }
}
