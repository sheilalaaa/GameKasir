gdjs.WinGameCode = {};
gdjs.WinGameCode.localVariables = [];
gdjs.WinGameCode.GDWinObjects1= [];
gdjs.WinGameCode.GDWinObjects2= [];
gdjs.WinGameCode.GDbackObjects1= [];
gdjs.WinGameCode.GDbackObjects2= [];
gdjs.WinGameCode.GDNewTiledSpriteObjects1= [];
gdjs.WinGameCode.GDNewTiledSpriteObjects2= [];


gdjs.WinGameCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.WinGameCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinGameCode.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.WinGameCode.GDbackObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.WinGameCode.GDbackObjects1[k] = gdjs.WinGameCode.GDbackObjects1[i];
        ++k;
    }
}
gdjs.WinGameCode.GDbackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Settings Game", false);
}}

}


};

gdjs.WinGameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WinGameCode.GDWinObjects1.length = 0;
gdjs.WinGameCode.GDWinObjects2.length = 0;
gdjs.WinGameCode.GDbackObjects1.length = 0;
gdjs.WinGameCode.GDbackObjects2.length = 0;
gdjs.WinGameCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinGameCode.GDNewTiledSpriteObjects2.length = 0;

gdjs.WinGameCode.eventsList0(runtimeScene);
gdjs.WinGameCode.GDWinObjects1.length = 0;
gdjs.WinGameCode.GDWinObjects2.length = 0;
gdjs.WinGameCode.GDbackObjects1.length = 0;
gdjs.WinGameCode.GDbackObjects2.length = 0;
gdjs.WinGameCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinGameCode.GDNewTiledSpriteObjects2.length = 0;


return;

}

gdjs['WinGameCode'] = gdjs.WinGameCode;
