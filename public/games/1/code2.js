gdjs.LoseCode = {};
gdjs.LoseCode.localVariables = [];
gdjs.LoseCode.GDbgrObjects1= [];
gdjs.LoseCode.GDbgrObjects2= [];
gdjs.LoseCode.GDMenu_9595ButtonObjects1= [];
gdjs.LoseCode.GDMenu_9595ButtonObjects2= [];
gdjs.LoseCode.GDRetry_9595ButtonObjects1= [];
gdjs.LoseCode.GDRetry_9595ButtonObjects2= [];
gdjs.LoseCode.GDTextLosegObjects1= [];
gdjs.LoseCode.GDTextLosegObjects2= [];
gdjs.LoseCode.GDBackgroundObjects1= [];
gdjs.LoseCode.GDBackgroundObjects2= [];
gdjs.LoseCode.GDMoonObjects1= [];
gdjs.LoseCode.GDMoonObjects2= [];
gdjs.LoseCode.GDGraveyardBackgroundObjects1= [];
gdjs.LoseCode.GDGraveyardBackgroundObjects2= [];
gdjs.LoseCode.GDNewTiledSpriteObjects1= [];
gdjs.LoseCode.GDNewTiledSpriteObjects2= [];
gdjs.LoseCode.GDRETRYObjects1= [];
gdjs.LoseCode.GDRETRYObjects2= [];
gdjs.LoseCode.GDMENUObjects1= [];
gdjs.LoseCode.GDMENUObjects2= [];
gdjs.LoseCode.GDQUITObjects1= [];
gdjs.LoseCode.GDQUITObjects2= [];


gdjs.LoseCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("RETRY"), gdjs.LoseCode.GDRETRYObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseCode.GDRETRYObjects1.length;i<l;++i) {
    if ( gdjs.LoseCode.GDRETRYObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseCode.GDRETRYObjects1[k] = gdjs.LoseCode.GDRETRYObjects1[i];
        ++k;
    }
}
gdjs.LoseCode.GDRETRYObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("MENU"), gdjs.LoseCode.GDMENUObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseCode.GDMENUObjects1.length;i<l;++i) {
    if ( gdjs.LoseCode.GDMENUObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseCode.GDMENUObjects1[k] = gdjs.LoseCode.GDMENUObjects1[i];
        ++k;
    }
}
gdjs.LoseCode.GDMENUObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Main Menu", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("QUIT"), gdjs.LoseCode.GDQUITObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseCode.GDQUITObjects1.length;i<l;++i) {
    if ( gdjs.LoseCode.GDQUITObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseCode.GDQUITObjects1[k] = gdjs.LoseCode.GDQUITObjects1[i];
        ++k;
    }
}
gdjs.LoseCode.GDQUITObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}}

}


};

gdjs.LoseCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoseCode.GDbgrObjects1.length = 0;
gdjs.LoseCode.GDbgrObjects2.length = 0;
gdjs.LoseCode.GDMenu_9595ButtonObjects1.length = 0;
gdjs.LoseCode.GDMenu_9595ButtonObjects2.length = 0;
gdjs.LoseCode.GDRetry_9595ButtonObjects1.length = 0;
gdjs.LoseCode.GDRetry_9595ButtonObjects2.length = 0;
gdjs.LoseCode.GDTextLosegObjects1.length = 0;
gdjs.LoseCode.GDTextLosegObjects2.length = 0;
gdjs.LoseCode.GDBackgroundObjects1.length = 0;
gdjs.LoseCode.GDBackgroundObjects2.length = 0;
gdjs.LoseCode.GDMoonObjects1.length = 0;
gdjs.LoseCode.GDMoonObjects2.length = 0;
gdjs.LoseCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.LoseCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LoseCode.GDRETRYObjects1.length = 0;
gdjs.LoseCode.GDRETRYObjects2.length = 0;
gdjs.LoseCode.GDMENUObjects1.length = 0;
gdjs.LoseCode.GDMENUObjects2.length = 0;
gdjs.LoseCode.GDQUITObjects1.length = 0;
gdjs.LoseCode.GDQUITObjects2.length = 0;

gdjs.LoseCode.eventsList0(runtimeScene);
gdjs.LoseCode.GDbgrObjects1.length = 0;
gdjs.LoseCode.GDbgrObjects2.length = 0;
gdjs.LoseCode.GDMenu_9595ButtonObjects1.length = 0;
gdjs.LoseCode.GDMenu_9595ButtonObjects2.length = 0;
gdjs.LoseCode.GDRetry_9595ButtonObjects1.length = 0;
gdjs.LoseCode.GDRetry_9595ButtonObjects2.length = 0;
gdjs.LoseCode.GDTextLosegObjects1.length = 0;
gdjs.LoseCode.GDTextLosegObjects2.length = 0;
gdjs.LoseCode.GDBackgroundObjects1.length = 0;
gdjs.LoseCode.GDBackgroundObjects2.length = 0;
gdjs.LoseCode.GDMoonObjects1.length = 0;
gdjs.LoseCode.GDMoonObjects2.length = 0;
gdjs.LoseCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.LoseCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LoseCode.GDRETRYObjects1.length = 0;
gdjs.LoseCode.GDRETRYObjects2.length = 0;
gdjs.LoseCode.GDMENUObjects1.length = 0;
gdjs.LoseCode.GDMENUObjects2.length = 0;
gdjs.LoseCode.GDQUITObjects1.length = 0;
gdjs.LoseCode.GDQUITObjects2.length = 0;


return;

}

gdjs['LoseCode'] = gdjs.LoseCode;
