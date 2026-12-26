# Arreglo del zoom en el visor

*[English below](#english)*

**El problema:** en el Galaxy S22, al hacer zoom con el teleobjetivo, el número cambia pero el visor no se acerca. La foto sí sale recortada. Con el lente principal y la gran angular el visor se mueve, pero muestra un encuadre distinto al de la foto.

**La causa:** con los lentes abiertos como `0-5`, `0-2` y `0-6`, el S22 aplica `CONTROL_ZOOM_RATIO` en la escala del conjunto de cámaras. PhotonCamera envía el zoom propio de cada lente. No se corrige con ajustes.

**El arreglo:** el visor recorta la imagen con el mismo cálculo que usa la foto. El toque para enfocar, el blanco al tocar y la obturación automática siguen ese zoom.

## Resultado

Tamaño del encuadre del visor respecto de la foto final (1,00 = iguales):

| Lente | Zoom probado | Con el arreglo |
|---|---|---|
| Teleobjetivo | 3,6x y 6,4x | 1,00 |
| Principal | 1,4x | 1,00 |
| Gran angular | 0,6x y 0,8x | 1,00 |
| Frontal (no usa el recorte nuevo) | 1x y 2,2x | 1,00 |

Sin el arreglo, el teleobjetivo no se acercaba nada al pasar de 2,9x a 6,1x. La gran angular se veía unas 1,4 veces más cerrada que la foto.

## Archivos

Los dos parches son para la etiqueta `v0.9827674` de [PhotonCamera](https://github.com/eszdman/PhotonCamera):

- `visor-zoom-v0.98-27674.patch`: el arreglo. También agrega la lista de cámaras del S22, así que no hace falta `DeviceSpecific.txt`.
- `compilar-app-aparte.patch` (opcional): cambia el nombre a "PhotonCamera Zoom" para instalarla junto a la oficial. Además evita compilar la parte nativa: hay que copiar los `.so` de `lib/arm64-v8a` del APK oficial de la misma versión, menos `libarchive-jni.so`, en `app/src/main/jniLibs/arm64-v8a/`.

```
git clone --branch v0.9827674 --depth 1 https://github.com/eszdman/PhotonCamera.git
cd PhotonCamera
git apply visor-zoom-v0.98-27674.patch
```

Una app compilada por ti lleva otra firma, así que no se puede instalar como actualización de la oficial.

## Límites

- Probado en un solo S22 (SM-S901E, Android 16).
- El modo Video sigue como en la app original. No se probó grabar en RAW Video.
- Con mucho zoom, el visor puede verse menos nítido que la foto.

**Licencia:** estos parches modifican PhotonCamera, así que se publican bajo su misma licencia, GPL-3.0. El resto del repositorio sigue bajo MIT.

---

## English

**Problem:** on the Galaxy S22, zooming with the telephoto changes the number but the viewfinder does not zoom in. The saved photo is cropped. The main and ultrawide viewfinders do zoom, but their framing does not match the photo.

**Cause:** with lenses opened as `0-5`, `0-2` and `0-6`, the S22 applies `CONTROL_ZOOM_RATIO` on the logical camera's scale, while PhotonCamera sends each lens's own zoom. No setting fixes it.

**Fix:** the viewfinder crops the image with the same math used for the photo. Tap to focus, tap white balance and auto shutter follow the same zoom.

**Result:** viewfinder framing divided by photo framing is 1.00 on the telephoto (3.6x, 6.4x), main (1.4x) and ultrawide (0.6x, 0.8x). The front camera does not use the new crop and also measured 1.00 (1x, 2.2x). Before the fix, the telephoto viewfinder did not move from 2.9x to 6.1x, and the ultrawide looked about 1.4 times tighter than the photo.

**Files** (both for PhotonCamera tag `v0.9827674`)

- `visor-zoom-v0.98-27674.patch`: the fix. It also adds the S22 camera list, so `DeviceSpecific.txt` is not needed.
- `compilar-app-aparte.patch` (optional): renames the app to "PhotonCamera Zoom" so it installs next to the official one. It also skips the native build: copy the `.so` files from `lib/arm64-v8a` in the official APK of the same version, except `libarchive-jni.so`, to `app/src/main/jniLibs/arm64-v8a/`.

A self-built app has a different signature, so it cannot be installed as an update to the official one.

**Limits:** tested on one S22 (SM-S901E, Android 16). Video mode is unchanged, and recording in RAW Video was not tested. At high zoom the viewfinder can look softer than the photo.

**License:** these patches modify PhotonCamera, so they are released under its license, GPL-3.0. The rest of this repository stays under MIT.
