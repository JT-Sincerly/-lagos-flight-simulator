import * as Cesium from "cesium";

const fixWebGL = (WebGLType) => {
if (!WebGLType) return;

const original = WebGLType.prototype.getParameter;
WebGLType.prototype.getParameter = function (parameter) {
    const result = original.call(this, parameter);
    if (parameter === 0x846E &&
        (!result || result.length < 2)) {
        return new Float32Array([1, 1]);
    }
    return result;
};

};

fixWebGL(window.WebGLRenderingContext);
fixWebGL(window.WebGL2RenderingContext);

async function startSimulator() {

const viewer = new Cesium.Viewer("cesiumContainer", {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    baseLayer: Cesium.ImageryLayer.fromWorldImagery(),
    animation: false,
    timeline: false,
    sceneModePicker: true,
    baseLayerPicker: true
});
const buildings = await Cesium.createOsmBuildingsAsync();
viewer.scene.primitives.add(buildings);
const longitude = 3.3212;
const latitude = 6.5774;
viewer.entities.add({
    position: Cesium.Cartesian3.fromDegrees(
        longitude, latitude, 100
    ),
    point: {
        pixelSize: 12,
        color: Cesium.Color.RED,
        outlineColor: Cesium.Color.WHITE,
        outlineWidth: 3
    },
    label: {
        text: "MURTALA MUHAMMED AIRPORT",
        font: "16px sans-serif",
        fillColor: Cesium.Color.WHITE,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 3,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE
    }
});
viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        3000
    ),
    orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-35),
        roll: 0
    },
    duration: 5
});

}

startSimulator().catch(error => {
console.error("Flight simulator failed:", error);
});
