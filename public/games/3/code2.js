gdjs.LoseCode = {};
gdjs.LoseCode.localVariables = [];
gdjs.LoseCode.GDNewBitmapTextObjects1= [];
gdjs.LoseCode.GDNewBitmapTextObjects2= [];
gdjs.LoseCode.GDNewTiledSpriteObjects1= [];
gdjs.LoseCode.GDNewTiledSpriteObjects2= [];
gdjs.LoseCode.GDNewBBTextObjects1= [];
gdjs.LoseCode.GDNewBBTextObjects2= [];
gdjs.LoseCode.GDNewTextObjects1= [];
gdjs.LoseCode.GDNewTextObjects2= [];
gdjs.LoseCode.GDIconBackgroundObjects1= [];
gdjs.LoseCode.GDIconBackgroundObjects2= [];
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1= [];
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects2= [];
gdjs.LoseCode.GDLeaves9patchObjects1= [];
gdjs.LoseCode.GDLeaves9patchObjects2= [];


gdjs.LoseCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("FloatingOutButtonDarkBlue"), gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1.length;i<l;++i) {
    if ( gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1[k] = gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1[i];
        ++k;
    }
}
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("IconBackground"), gdjs.LoseCode.GDIconBackgroundObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.LoseCode.GDNewTextObjects1);
{for(var i = 0, len = gdjs.LoseCode.GDIconBackgroundObjects1.length ;i < len;++i) {
    gdjs.LoseCode.GDIconBackgroundObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.LoseCode.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.LoseCode.GDNewTextObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "FullSokobanGame", false);
}}

}


};

gdjs.LoseCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoseCode.GDNewBitmapTextObjects1.length = 0;
gdjs.LoseCode.GDNewBitmapTextObjects2.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LoseCode.GDNewBBTextObjects1.length = 0;
gdjs.LoseCode.GDNewBBTextObjects2.length = 0;
gdjs.LoseCode.GDNewTextObjects1.length = 0;
gdjs.LoseCode.GDNewTextObjects2.length = 0;
gdjs.LoseCode.GDIconBackgroundObjects1.length = 0;
gdjs.LoseCode.GDIconBackgroundObjects2.length = 0;
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1.length = 0;
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects2.length = 0;
gdjs.LoseCode.GDLeaves9patchObjects1.length = 0;
gdjs.LoseCode.GDLeaves9patchObjects2.length = 0;

gdjs.LoseCode.eventsList0(runtimeScene);
gdjs.LoseCode.GDNewBitmapTextObjects1.length = 0;
gdjs.LoseCode.GDNewBitmapTextObjects2.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LoseCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LoseCode.GDNewBBTextObjects1.length = 0;
gdjs.LoseCode.GDNewBBTextObjects2.length = 0;
gdjs.LoseCode.GDNewTextObjects1.length = 0;
gdjs.LoseCode.GDNewTextObjects2.length = 0;
gdjs.LoseCode.GDIconBackgroundObjects1.length = 0;
gdjs.LoseCode.GDIconBackgroundObjects2.length = 0;
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects1.length = 0;
gdjs.LoseCode.GDFloatingOutButtonDarkBlueObjects2.length = 0;
gdjs.LoseCode.GDLeaves9patchObjects1.length = 0;
gdjs.LoseCode.GDLeaves9patchObjects2.length = 0;


return;

}

gdjs['LoseCode'] = gdjs.LoseCode;
