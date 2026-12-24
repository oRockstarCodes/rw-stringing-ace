// Loop subdivision: splits every triangle into four and relaxes the points, which rounds off a
// low-polygon outline that smooth shading alone cannot. Only positions are kept, so it suits
// meshes with no texture or shape keys.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const subdivideOnce = (geometry: THREE.BufferGeometry) => {
  const position = geometry.getAttribute("position");
  const index = Array.from(geometry.getIndex()!.array as ArrayLike<number>);
  const points = Array.from({ length: position.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(position, i));

  // Each edge remembers the corners facing it: two inside the surface, one on an open rim.
  const edges = new Map<string, { a: number; b: number; facing: number[]; mid: number }>();
  const key = (a: number, b: number) => (a < b ? `${a}_${b}` : `${b}_${a}`);
  for (let i = 0; i < index.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = index[i + j];
      const b = index[i + ((j + 1) % 3)];
      const edge = edges.get(key(a, b)) ?? { a, b, facing: [], mid: -1 };
      edge.facing.push(index[i + ((j + 2) % 3)]);
      edges.set(key(a, b), edge);
    }
  }

  const around = points.map(() => new Set<number>());
  const rim = points.map(() => new Set<number>());
  const out: THREE.Vector3[] = [];

  for (const { a, b, facing } of edges.values()) {
    around[a].add(b);
    around[b].add(a);
    if (facing.length === 1) {
      rim[a].add(b);
      rim[b].add(a);
    }
  }

  // The original points, pulled towards their neighbours.
  points.forEach((p, i) => {
    const next = p.clone();
    const n = around[i].size;
    if (rim[i].size === 2) {
      next.multiplyScalar(0.75);
      rim[i].forEach((k) => next.addScaledVector(points[k], 0.125));
    } else if (rim[i].size === 0 && n > 2) {
      const beta = n === 3 ? 3 / 16 : 3 / (8 * n);
      next.multiplyScalar(1 - n * beta);
      around[i].forEach((k) => next.addScaledVector(points[k], beta));
    }
    out.push(next);
  });

  // A new point in the middle of every edge.
  for (const edge of edges.values()) {
    const { a, b, facing } = edge;
    const mid = points[a].clone().add(points[b]);
    if (facing.length === 2) {
      mid.multiplyScalar(3 / 8).addScaledVector(points[facing[0]], 1 / 8).addScaledVector(points[facing[1]], 1 / 8);
    } else {
      mid.multiplyScalar(0.5);
    }
    edge.mid = out.push(mid) - 1;
  }

  const faces: number[] = [];
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [index[i], index[i + 1], index[i + 2]];
    const ab = edges.get(key(a, b))!.mid;
    const bc = edges.get(key(b, c))!.mid;
    const ca = edges.get(key(c, a))!.mid;
    faces.push(a, ab, ca, b, bc, ab, c, ca, bc, ab, bc, ca);
  }

  return new THREE.BufferGeometry().setFromPoints(out).setIndex(faces);
};

export const subdivide = (geometry: THREE.BufferGeometry, times: number) => {
  // The file repeats points along its hard edges; join them so the surface is continuous.
  const bare = new THREE.BufferGeometry().setAttribute("position", geometry.getAttribute("position").clone());
  bare.setIndex(geometry.getIndex()?.clone() ?? null);
  let result = mergeVertices(bare);
  for (let i = 0; i < times; i++) result = subdivideOnce(result);
  result.computeVertexNormals();
  return result;
};
