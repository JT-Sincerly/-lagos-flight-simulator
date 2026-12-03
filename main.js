import * as Cesium from "cesium";
// CESIUM ION TOKEN
Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6IlV0em1tNzBNd3N5ZThVZ00iLCJqdGkiOiI3YWY5MDVlZC05YjZhLTQzYWQtYjYyYS00MGQ2N2FjNWEyNTkiLCJpZCI6NTYxNDQxLCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3OTYyMzY4NTN9.IwLXvuGAW8en2Ahrl42_DxhvWc2XEEgQYFUU_86TvB8";
// LAGOS AIRPORT COORDINATES
const longitude = 3.3212;
const latitude = 6.5774;
// START SIMULATOR
async function startSimulator() {
    // CREATE CESIUM VIEWER
    const viewer = new Cesium.Viewer("cesiumContainer", {
        terrain: Cesium.Terrain.fromWorldTerrain(),
        baseLayer: Cesium.ImageryLayer.fromWorldImagery(),
        animation: false,
        timeline: false,
        sceneModePicker: true,
        baseLayerPicker: true,
        geocoder: false,
        homeButton: true,
        navigationHelpButton: true
    });
    // ADD 3D BUILDINGS
    try {
        const buildings = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(buildings);
        console.log("3D buildings loaded.");
    } catch (error) {
        console.error("Building loading error:", error);
    }
    // AIRPORT MARKER
    viewer.entities.add({
        name: "Murtala Muhammed International Airport",
        position: Cesium.Cartesian3.fromDegrees(
            longitude,
            latitude,
            100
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
    // BOEING 737-100 POSITION
    const aircraftPosition = Cesium.Cartesian3.fromDegrees(
        longitude,
        latitude,
        100
    );
    // AIRCRAFT ORIENTATION
    const headingPitchRoll = new Cesium.HeadingPitchRoll(
        Cesium.Math.toRadians(0),
        0,
        0
    );
    const aircraftMatrix =
        Cesium.Transforms.headingPitchRollToFixedFrame(
            aircraftPosition,
            headingPitchRoll
        );
    // LOAD BOEING 737-100
    try {
        console.log("Loading Boeing 737-100...");
        const aircraft = await Cesium.Model.fromGltfAsync({
            url: "/aircraft/boeing737-100.glb",
            modelMatrix: aircraftMatrix,
            scale: 1,
            minimumPixelSize: 64
        });
        viewer.scene.primitives.add(aircraft);
        console.log("BOEING 737-100 LOADED SUCCESSFULLY!");
    } catch (error) {
        console.error("BOEING AIRCRAFT LOADING FAILED:", error);
    }
    // CAMERA POSITION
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
    console.log("LAGOS FLIGHT SIMULATOR READY!");
}
// RUN SIMULATOR
startSimulator().catch(error => {
    console.error("Simulator failed:", error);
});
