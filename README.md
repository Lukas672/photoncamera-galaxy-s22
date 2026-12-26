# PhotonCamera para Galaxy S22 (Snapdragon)

*[English below](#english)*

Configuración de [PhotonCamera](https://github.com/eszdman/PhotonCamera) ajustada y medida en un Galaxy S22. Proyecto personal, sin relación oficial con PhotonCamera ni con Samsung.

![Carta de colores: antes y después](images/carta-antes-despues.jpg)

## Qué corrige

- **Color:** quita el tinte verdoso de los grises y acerca los naranjos y azules a su tono real.
- **Cámara frontal, apertura:** en mi teléfono no abría; con `DeviceSpecific.txt` funciona.
- **Cámara frontal, tono morado:** las selfies con poca luz salían con un velo morado. El negro real de ese sensor sube con el ISO y la app usaba un valor fijo (64). Negro 65 y un límite de ISO de 800 lo reducen mucho.
- **Teleobjetivo:** reduce el tono morado con poca luz.
- **Zoom en el visor:** con el teleobjetivo, el visor no se acercaba aunque la foto sí. Este arreglo modifica el código de la app y hay que compilarla: ver [`zoom-fix/`](zoom-fix/).

Error promedio de tono con una carta de 24 colores en un monitor: de 7,7° a 4,2° en 1x, y de 7,4° a 4,2° en 0.6x.

## Para qué teléfono

Probado solo en **SM-S901E** (Snapdragon, Android 16) con **PhotonCamera 0.98 (27674)**. En el S22 Exynos, el S22+ o el Ultra podría no funcionar.

## Valores por cámara

| Cámara | ID | Nivel de negro | Límite de ISO |
|---|---|---|---|
| Principal (1x) | 0-5 | automático | sin cambio |
| Gran angular (0.6x) | 0-2 | automático | sin cambio |
| Teleobjetivo (3x) | 0-6 | 65 | sin cambio |
| Frontal | 1 | 65 | 800 |

Están en Ajustes > Avanzado > **Sensor Configurations**. La corrección de color se aplica a todas.

## Instalación

1. En PhotonCamera, **respalda tus ajustes** actuales. Los pasos 3 y 4 los reemplazan.
2. Copia `config/DeviceSpecific.txt` en `DCIM/PhotonCamera/Tuning/`.
3. En Ajustes, usa **Reset All** para que la app lea ese archivo.
4. Copia `config/S22_FINAL_COLOR.json` en `DCIM/PhotonCamera/` y elígelo en Ajustes > **Restore**.

Para volver atrás, borra `DeviceSpecific.txt`, usa **Reset All** y restaura tu respaldo.

## Consejo para luz amarilla

Mantén el dedo en la pantalla sobre algo blanco: la app lo toma como referencia. Para volver a automático, cierra la app y ábrela de nuevo.

## Límites

- Medido en un solo teléfono y con un monitor común, sin equipo profesional.
- La frontal se comparó con la app de Samsung en interior y con luz de ventana, no con la carta de colores. El tono de piel quedó muy parecido, con menos grano y algo menos de textura.
- En la frontal, las sombras más oscuras pueden verse un poco verdosas.
- El límite de ISO 800 no se probó con muy poca luz.
- No hay pruebas al aire libre.
- Si abres la app directo en la frontal, el visor puede salir girado: cambia de cámara dos veces.

`color/` tiene la tabla de color y el script de Node.js que la genera. Los parches de `zoom-fix/` usan la licencia GPL-3.0 de PhotonCamera; el resto, MIT.

---

## English

[PhotonCamera](https://github.com/eszdman/PhotonCamera) settings tuned and measured on a Galaxy S22. Personal project, not affiliated with PhotonCamera or Samsung.

**What it fixes**

- **Color:** removes a slight green tint from grays and brings oranges and blues closer to their real hue.
- **Front camera, opening:** it did not open on my phone; `DeviceSpecific.txt` makes it work.
- **Front camera, purple cast:** low-light selfies had a purple haze. That sensor's real black level rises with ISO, while the app used a fixed value (64). Black level 65 and an ISO limit of 800 greatly reduce it.
- **Telephoto:** reduces the purple cast in low light.
- **Viewfinder zoom:** the telephoto viewfinder did not zoom in, although the photo did. This fix changes the app's code, so you need to build it: see [`zoom-fix/`](zoom-fix/).

Average hue error with a 24-patch chart shown on a monitor: 7.7° to 4.2° at 1x, and 7.4° to 4.2° at 0.6x.

**Tested only on** the **SM-S901E** (Snapdragon, Android 16) with **PhotonCamera 0.98 (27674)**. It may not work on the Exynos S22, the S22+ or the Ultra.

**Values per camera** (Settings > Advanced > Sensor Configurations)

| Camera | ID | Black level | ISO limit |
|---|---|---|---|
| Main (1x) | 0-5 | auto | unchanged |
| Ultrawide (0.6x) | 0-2 | auto | unchanged |
| Telephoto (3x) | 0-6 | 65 | unchanged |
| Front | 1 | 65 | 800 |

**Install**

1. In PhotonCamera, **back up your current settings**. Steps 3 and 4 replace them.
2. Copy `config/DeviceSpecific.txt` to `DCIM/PhotonCamera/Tuning/`.
3. In Settings, use **Reset All** so the app reads that file.
4. Copy `config/S22_FINAL_COLOR.json` to `DCIM/PhotonCamera/` and pick it in Settings > **Restore**.

To undo it, delete `DeviceSpecific.txt`, use **Reset All** and restore your backup.

**Tip for warm light:** long-press something white in the viewfinder to use it as the white reference. Restart the app to return to auto.

**Limits**

- Measured on one phone with a regular monitor.
- The front camera was compared with Samsung's app indoors and with window light, not with the color chart. Skin tone was very close, with less grain and slightly less texture.
- The darkest front camera shadows can look slightly green.
- The ISO 800 limit was not tested in very low light, and there are no outdoor tests.
- If the app opens directly on the front camera, the viewfinder may be upside down: switch cameras twice.
