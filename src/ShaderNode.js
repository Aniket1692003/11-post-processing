import { vec4 } from 'three/tsl'
import * as THREE from 'three/webgpu'

export class ShatterNode extends THREE.Node {
    static get type() {
        return 'ShatterNode'
    }
    constructor(textureNode) {
        super('vec4')
        this.textureNode = textureNode
    }
    setup() {
        return this.textureNode
    }
}

export const shatter = (textureNode) => new ShatterNode(textureNode)