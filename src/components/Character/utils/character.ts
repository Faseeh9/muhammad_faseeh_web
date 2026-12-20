import * as THREE from "three";
import { DRACOLoader, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";

const loadCharacter = async (isDisposed: () => boolean) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc?v=2",
          "MyCharacter12"
        );
    if (isDisposed()) return;
    const gltf = await loader.parseAsync(encryptedBlob, "/models/");
    const character = gltf.scene;
    character.traverse((mesh) => {
      if (!(mesh instanceof THREE.Mesh)) return;
      const color = mesh.name === "BODY.SHIRT" ? "#8B4513" : mesh.name === "Pant" ? "#000000" : null;
      if (color && mesh.material instanceof THREE.MeshStandardMaterial) {
        const material = mesh.material.clone();
        material.color.set(color);
        mesh.material = material;
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = true;
    });
    character.getObjectByName("footR")!.position.y = 3.36;
    character.getObjectByName("footL")!.position.y = 3.36;
    return gltf;
  } finally {
    dracoLoader.dispose();
  }
};

export default loadCharacter;
