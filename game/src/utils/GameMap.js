import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Node } from '../engine/Node';
import { Rectangle } from '../engine/maths/Rectangle';
import { Vector } from '../engine/maths/Vector';
import { Tile } from '../objects/Tile';

class GameMap extends Map {
    constructor(parent, width) {
        super();

        for (let i = 0; i < width; i++) {
            this.set(i, new Map());
        }
        this.node = new Node(parent,"Map");
        this.tileHeight = ServiceLocator.game.gameValues.tileHeight;
    }
    
    get(x, y = null) {
        let row = super.get(x);
        
        if(null == y)
            return row;
        else if(undefined != row) {
            return super.get(x).get(y);
        }
    }
    set(x, y, v = null) {
        if(null == v)
            super.set(x, y);
        else 
            super.get(x).set(y, v);
    }
    add(x, y, v) {
        v.coords = {x:x, y:y};
        v.map = this;
        this.set(x, y, v);
    }
    remove(x, y) {
        let node = this.get(x, y);
        if(node == node.parent.source) {
            node.parent.source.disable();
        }
        node.disable();
    }
    get playerCoord() {
        let h = ServiceLocator.context.canvas.height/ServiceLocator.scale;
        let w = ServiceLocator.context.canvas.width/ServiceLocator.scale;

        return this.node.position
        .multiply(-1/this.tileHeight)
        .add(new Vector(Math.floor(w/this.tileHeight/2), Math.floor(h/this.tileHeight/2)));
    }
    parse(data) {
        data.forEach(e => {
            if(!e.nature)
                return
            let tile = new Tile(this.node, "Tile["+e.x+"]["+e.y+"]", new Vector(this.tileHeight*e.x, this.tileHeight*e.y), "MapLayer")
            tile.orientation = e.orientation
            tile.coords = new Vector(e.x, e.y)
            tile.nature = e.nature
            this.set(e.x,e.y,tile);
        });
    }
}


export function parseData(parent, data){
    let width = data.reduce((prev, current) => {
        return (prev && prev.x > current.x) ? prev : current
    }).x;
    let map = new GameMap(parent, width)
    map.parse(data);
    return map;
}
