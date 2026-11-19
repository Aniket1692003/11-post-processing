import { uv, vec4 } from 'three/tsl'
import * as THREE from 'three/webgpu'
import { voronoi } from './voronoi'

export class ShatterNode extends THREE.Node {
    static get type() {
        return 'ShatterNode'
    }
    constructor(textureNode) {
        super('vec4')
        this.textureNode = textureNode
    }
    setup() {

        // Voronoi
        const voronoiColor = voronoi(uv(), 3, 0)
        return vec4(voronoiColor.ggg, 1)
    }
}

export const shatter = (textureNode) => new ShatterNode(textureNode)