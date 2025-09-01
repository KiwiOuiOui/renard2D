import { Scene } from '../engine/Scene.js';
import { Vector } from '../engine/maths/Vector.js';
import { Debug } from '../objects/Debug.js';
import { ServiceLocator } from '../engine/ServiceLocator.js';
import { Button } from '../objects/Button';
import { Rectangle } from '../engine/maths/Rectangle';
import { Node } from '../engine/Node';
import { Tile } from '../objects/Tile';
import { parseData } from '../utils/GameMap';
import { Player } from '../objects/Player.js';
import mapData from '/assets/map.json';

export class Home extends Scene {
    initialize() {
        ServiceLocator.error("init Scene ", this.name);

        //FPS indicator
        let debug = new Debug(this.root, "debug");

        let h = ServiceLocator.context.canvas.height/ServiceLocator.scale;
        let w = ServiceLocator.context.canvas.width/ServiceLocator.scale;

        this.tileHeight = ServiceLocator.game.gameValues.tileHeight;


        let gameParent = new Node(this.root, "game node");
        
        this.map = parseData(gameParent, mapData);

        let player = new Player(this.map.node, "Victor");
        player.position = new Vector(Math.floor(w/this.tileHeight/2)*this.tileHeight, Math.floor(h/this.tileHeight/2)*this.tileHeight);

        this.initialized = true;
    }

    enable() {
        super.enable();
        ServiceLocator.graphicManager.changePalette('steel');
    }
}
