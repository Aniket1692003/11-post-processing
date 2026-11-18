import { vec4 } from 'three/tsl'
import * as THREE from 'three/webgpu'

export class ShatterNode extends THREE.Node {
    static get type() {
        return 'ShatterNode'
    }
    constructor(){
        super('vec4')
    }
    setup() {
        return vec4(1, 0, 0, 1)
    }
}

export const shatter = () => new ShatterNode()