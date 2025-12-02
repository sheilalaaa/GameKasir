gdjs.LevelSelectCode = {};
gdjs.LevelSelectCode.localVariables = [];
gdjs.LevelSelectCode.forEachIndex2 = 0;

gdjs.LevelSelectCode.forEachObjects2 = [];

gdjs.LevelSelectCode.forEachTemporary2 = null;

gdjs.LevelSelectCode.forEachTotalCount2 = 0;

gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1= [];
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2= [];
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3= [];
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects4= [];
gdjs.LevelSelectCode.GDNewTiledSpriteObjects1= [];
gdjs.LevelSelectCode.GDNewTiledSpriteObjects2= [];
gdjs.LevelSelectCode.GDNewTiledSpriteObjects3= [];
gdjs.LevelSelectCode.GDNewTiledSpriteObjects4= [];


gdjs.LevelSelectCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2, gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getChild(((gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3[0].getVariables()).getFromIndex(0).getAsNumber()).getAsNumber() == 0);
}
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3[i].deleteFromScene(runtimeScene);
}
}}

}


};gdjs.LevelSelectCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("OrangeBubbleButton"), gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1);

for (gdjs.LevelSelectCode.forEachIndex2 = 0;gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length;++gdjs.LevelSelectCode.forEachIndex2) {
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2.length = 0;


gdjs.LevelSelectCode.forEachTemporary2 = gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1[gdjs.LevelSelectCode.forEachIndex2];
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2.push(gdjs.LevelSelectCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2[i].SetLabelText(gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2[i].getVariables().getFromIndex(0).getAsString(), (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}
}
{ //Subevents: 
gdjs.LevelSelectCode.eventsList0(runtimeScene);} //Subevents end.
}
}

}


};gdjs.LevelSelectCode.eventsList2 = function(runtimeScene) {

};gdjs.LevelSelectCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OrangeBubbleButton"), gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length;i<l;++i) {
    if ( gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1[k] = gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1[i];
        ++k;
    }
}
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(((gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1[0].getVariables()).getFromIndex(0).getAsNumber());
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "FullSokobanGame", false);
}}

}


{


gdjs.LevelSelectCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.LevelSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects4.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects4.length = 0;

gdjs.LevelSelectCode.eventsList3(runtimeScene);
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects1.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects2.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects3.length = 0;
gdjs.LevelSelectCode.GDOrangeBubbleButtonObjects4.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.LevelSelectCode.GDNewTiledSpriteObjects4.length = 0;


return;

}

gdjs['LevelSelectCode'] = gdjs.LevelSelectCode;
