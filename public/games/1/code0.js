gdjs.Main_32MenuCode = {};
gdjs.Main_32MenuCode.localVariables = [];
gdjs.Main_32MenuCode.GDPlayButtonObjects1= [];
gdjs.Main_32MenuCode.GDPlayButtonObjects2= [];
gdjs.Main_32MenuCode.GDQuitButtonObjects1= [];
gdjs.Main_32MenuCode.GDQuitButtonObjects2= [];
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects1= [];
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects2= [];
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects1= [];
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects2= [];
gdjs.Main_32MenuCode.GDHouseObjects1= [];
gdjs.Main_32MenuCode.GDHouseObjects2= [];
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects1= [];
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects2= [];
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects1= [];
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects2= [];
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects1= [];
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects2= [];
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects1= [];
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects2= [];
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects1= [];
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects2= [];
gdjs.Main_32MenuCode.GDPlatformObjects1= [];
gdjs.Main_32MenuCode.GDPlatformObjects2= [];
gdjs.Main_32MenuCode.GDNewTextObjects1= [];
gdjs.Main_32MenuCode.GDNewTextObjects2= [];
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects1= [];
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects2= [];
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects1= [];
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects2= [];
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects1= [];
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects2= [];
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1= [];
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects2= [];
gdjs.Main_32MenuCode.GDNewBBTextObjects1= [];
gdjs.Main_32MenuCode.GDNewBBTextObjects2= [];
gdjs.Main_32MenuCode.GDNewText2Objects1= [];
gdjs.Main_32MenuCode.GDNewText2Objects2= [];
gdjs.Main_32MenuCode.GDNewText3Objects1= [];
gdjs.Main_32MenuCode.GDNewText3Objects2= [];
gdjs.Main_32MenuCode.GDNewText4Objects1= [];
gdjs.Main_32MenuCode.GDNewText4Objects2= [];


gdjs.Main_32MenuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("OrangeButtonWithStoneFrame"), gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1[k] = gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("QuitButton"), gdjs.Main_32MenuCode.GDQuitButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32MenuCode.GDQuitButtonObjects1.length;i<l;++i) {
    if ( gdjs.Main_32MenuCode.GDQuitButtonObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32MenuCode.GDQuitButtonObjects1[k] = gdjs.Main_32MenuCode.GDQuitButtonObjects1[i];
        ++k;
    }
}
gdjs.Main_32MenuCode.GDQuitButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}}

}


};

gdjs.Main_32MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_32MenuCode.GDPlayButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDPlayButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDQuitButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDQuitButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects2.length = 0;
gdjs.Main_32MenuCode.GDPlatformObjects1.length = 0;
gdjs.Main_32MenuCode.GDPlatformObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTextObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewTextObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1.length = 0;
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewBBTextObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewBBTextObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewText2Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText2Objects2.length = 0;
gdjs.Main_32MenuCode.GDNewText3Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText3Objects2.length = 0;
gdjs.Main_32MenuCode.GDNewText4Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText4Objects2.length = 0;

gdjs.Main_32MenuCode.eventsList0(runtimeScene);
gdjs.Main_32MenuCode.GDPlayButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDPlayButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDQuitButtonObjects1.length = 0;
gdjs.Main_32MenuCode.GDQuitButtonObjects2.length = 0;
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDSaloonBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseTallBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseObjects2.length = 0;
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDHouseTallForegroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomLeftCornerRedwoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerWoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutoutObjects2.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects1.length = 0;
gdjs.Main_32MenuCode.GDBottomRightCornerRedwoodBackgroundCutout2Objects2.length = 0;
gdjs.Main_32MenuCode.GDPlatformObjects1.length = 0;
gdjs.Main_32MenuCode.GDPlatformObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTextObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewTextObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects1.length = 0;
gdjs.Main_32MenuCode.GDGraveyardBackgroundObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects1.length = 0;
gdjs.Main_32MenuCode.GDOrangeButtonWithStoneFrameObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewBBTextObjects1.length = 0;
gdjs.Main_32MenuCode.GDNewBBTextObjects2.length = 0;
gdjs.Main_32MenuCode.GDNewText2Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText2Objects2.length = 0;
gdjs.Main_32MenuCode.GDNewText3Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText3Objects2.length = 0;
gdjs.Main_32MenuCode.GDNewText4Objects1.length = 0;
gdjs.Main_32MenuCode.GDNewText4Objects2.length = 0;


return;

}

gdjs['Main_32MenuCode'] = gdjs.Main_32MenuCode;
