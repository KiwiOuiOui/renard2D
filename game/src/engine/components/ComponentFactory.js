import { ServiceLocator } from '../ServiceLocator.js';
import { Animation } from '../time/Animation';
import { RectangleCollider } from './RectangleCollider.js';
import { CircleCollider } from './CircleCollider.js';
import { ButtonComponent } from '../../components/ButtonComponent.js';
import { ButtonHitBox } from '../../components/ButtonHitBox.js';
import { PlayerControls } from '../../components/PlayerControls.js';
import { PauseKeyComponent } from '../../components/PauseKeyComponent.js';
import { MoveComponent } from '../../components/MoveComponent.js';
import { StaminaComponent } from '../../components/StaminaComponent.js';

export class ComponentFactory {
    static initialize() {
        this.registerComponent("ButtonHitBox", ButtonHitBox);
        this.registerComponent("ButtonComponent", ButtonComponent);
        this.registerComponent("RectangleCollider", RectangleCollider);
        this.registerComponent("CircleCollider", CircleCollider);
        this.registerComponent("PlayerControls", PlayerControls);
        this.registerComponent("PauseKeyComponent", PauseKeyComponent);
        this.registerComponent("MoveComponent", MoveComponent);
        this.registerComponent("Animation", Animation);
        this.registerComponent("StaminaComponent", StaminaComponent);
    }

    static registerComponent(type, componentClass) {
        this._creators.set(type, (node) => { return new componentClass(node); });
        console.log("ComponentFactory registration \"" + type + "\"...");
    }

    static create(type, node) {
        let component = null;

        if (this._creators.has(type)) {
            ServiceLocator.debug("Component Factory creating \"" + type + "\"...");
            component = this._creators.get(type)(node);

            ServiceLocator.componentManager.addComponent(component);
            if (node) node.addComponent(component);

            return component;
        } else {
            ServiceLocator.error("Component Factory cannot create \"" + type + "\"...");
        }

        return null;
    }
}

ComponentFactory._creators = new Map();
ComponentFactory.initialize();
