gdjs.WinCode = {};
gdjs.WinCode.localVariables = [];
gdjs.WinCode.GDbgObjects1= [];
gdjs.WinCode.GDbgObjects2= [];
gdjs.WinCode.GDtextWinObjects1= [];
gdjs.WinCode.GDtextWinObjects2= [];
gdjs.WinCode.GDBackgroundObjects1= [];
gdjs.WinCode.GDBackgroundObjects2= [];
gdjs.WinCode.GDCloudsObjects1= [];
gdjs.WinCode.GDCloudsObjects2= [];
gdjs.WinCode.GDGraveyardBackgroundObjects1= [];
gdjs.WinCode.GDGraveyardBackgroundObjects2= [];
gdjs.WinCode.GDNewTiledSpriteObjects1= [];
gdjs.WinCode.GDNewTiledSpriteObjects2= [];
gdjs.WinCode.GDretryObjects1= [];
gdjs.WinCode.GDretryObjects2= [];
gdjs.WinCode.GDMENUObjects1= [];
gdjs.WinCode.GDMENUObjects2= [];
gdjs.WinCode.GDQUITObjects1= [];
gdjs.WinCode.GDQUITObjects2= [];


gdjs.WinCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("retry"), gdjs.WinCode.GDretryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinCode.GDretryObjects1.length;i<l;++i) {
    if ( gdjs.WinCode.GDretryObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.WinCode.GDretryObjects1[k] = gdjs.WinCode.GDretryObjects1[i];
        ++k;
    }
}
gdjs.WinCode.GDretryObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENU"), gdjs.WinCode.GDMENUObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinCode.GDMENUObjects1.length;i<l;++i) {
    if ( gdjs.WinCode.GDMENUObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.WinCode.GDMENUObjects1[k] = gdjs.WinCode.GDMENUObjects1[i];
        ++k;
    }
}
gdjs.WinCode.GDMENUObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main Menu", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("QUIT"), gdjs.WinCode.GDQUITObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinCode.GDQUITObjects1.length;i<l;++i) {
    if ( gdjs.WinCode.GDQUITObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.WinCode.GDQUITObjects1[k] = gdjs.WinCode.GDQUITObjects1[i];
        ++k;
    }
}
gdjs.WinCode.GDQUITObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}}

}


};

gdjs.WinCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WinCode.GDbgObjects1.length = 0;
gdjs.WinCode.GDbgObjects2.length = 0;
gdjs.WinCode.GDtextWinObjects1.length = 0;
gdjs.WinCode.GDtextWinObjects2.length = 0;
gdjs.WinCode.GDBackgroundObjects1.length = 0;
gdjs.WinCode.GDBackgroundObjects2.length = 0;
gdjs.WinCode.GDCloudsObjects1.length = 0;
gdjs.WinCode.GDCloudsObjects2.length = 0;
gdjs.WinCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.WinCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.WinCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.WinCode.GDretryObjects1.length = 0;
gdjs.WinCode.GDretryObjects2.length = 0;
gdjs.WinCode.GDMENUObjects1.length = 0;
gdjs.WinCode.GDMENUObjects2.length = 0;
gdjs.WinCode.GDQUITObjects1.length = 0;
gdjs.WinCode.GDQUITObjects2.length = 0;

gdjs.WinCode.eventsList0(runtimeScene);
gdjs.WinCode.GDbgObjects1.length = 0;
gdjs.WinCode.GDbgObjects2.length = 0;
gdjs.WinCode.GDtextWinObjects1.length = 0;
gdjs.WinCode.GDtextWinObjects2.length = 0;
gdjs.WinCode.GDBackgroundObjects1.length = 0;
gdjs.WinCode.GDBackgroundObjects2.length = 0;
gdjs.WinCode.GDCloudsObjects1.length = 0;
gdjs.WinCode.GDCloudsObjects2.length = 0;
gdjs.WinCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.WinCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.WinCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.WinCode.GDretryObjects1.length = 0;
gdjs.WinCode.GDretryObjects2.length = 0;
gdjs.WinCode.GDMENUObjects1.length = 0;
gdjs.WinCode.GDMENUObjects2.length = 0;
gdjs.WinCode.GDQUITObjects1.length = 0;
gdjs.WinCode.GDQUITObjects2.length = 0;


return;

}

gdjs['WinCode'] = gdjs.WinCode;
