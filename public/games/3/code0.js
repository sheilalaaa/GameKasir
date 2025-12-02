gdjs.Settings_32GameCode = {};
gdjs.Settings_32GameCode.localVariables = [];
gdjs.Settings_32GameCode.GDSettings_9595GameObjects1= [];
gdjs.Settings_32GameCode.GDSettings_9595GameObjects2= [];
gdjs.Settings_32GameCode.GDcara_9595mainObjects1= [];
gdjs.Settings_32GameCode.GDcara_9595mainObjects2= [];
gdjs.Settings_32GameCode.GDPlayObjects1= [];
gdjs.Settings_32GameCode.GDPlayObjects2= [];
gdjs.Settings_32GameCode.GDWood9patchObjects1= [];
gdjs.Settings_32GameCode.GDWood9patchObjects2= [];


gdjs.Settings_32GameCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Settings_32GameCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Settings_32GameCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.Settings_32GameCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.Settings_32GameCode.GDPlayObjects1[k] = gdjs.Settings_32GameCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.Settings_32GameCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Settings_32GameCode.GDPlayObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Settings_Game"), gdjs.Settings_32GameCode.GDSettings_9595GameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Wood9patch"), gdjs.Settings_32GameCode.GDWood9patchObjects1);
gdjs.copyArray(runtimeScene.getObjects("cara_main"), gdjs.Settings_32GameCode.GDcara_9595mainObjects1);
{for(var i = 0, len = gdjs.Settings_32GameCode.GDWood9patchObjects1.length ;i < len;++i) {
    gdjs.Settings_32GameCode.GDWood9patchObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.Settings_32GameCode.GDSettings_9595GameObjects1.length ;i < len;++i) {
    gdjs.Settings_32GameCode.GDSettings_9595GameObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.Settings_32GameCode.GDcara_9595mainObjects1.length ;i < len;++i) {
    gdjs.Settings_32GameCode.GDcara_9595mainObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.Settings_32GameCode.GDPlayObjects1.length ;i < len;++i) {
    gdjs.Settings_32GameCode.GDPlayObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelSelect", false);
}}

}


};

gdjs.Settings_32GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Settings_32GameCode.GDSettings_9595GameObjects1.length = 0;
gdjs.Settings_32GameCode.GDSettings_9595GameObjects2.length = 0;
gdjs.Settings_32GameCode.GDcara_9595mainObjects1.length = 0;
gdjs.Settings_32GameCode.GDcara_9595mainObjects2.length = 0;
gdjs.Settings_32GameCode.GDPlayObjects1.length = 0;
gdjs.Settings_32GameCode.GDPlayObjects2.length = 0;
gdjs.Settings_32GameCode.GDWood9patchObjects1.length = 0;
gdjs.Settings_32GameCode.GDWood9patchObjects2.length = 0;

gdjs.Settings_32GameCode.eventsList0(runtimeScene);
gdjs.Settings_32GameCode.GDSettings_9595GameObjects1.length = 0;
gdjs.Settings_32GameCode.GDSettings_9595GameObjects2.length = 0;
gdjs.Settings_32GameCode.GDcara_9595mainObjects1.length = 0;
gdjs.Settings_32GameCode.GDcara_9595mainObjects2.length = 0;
gdjs.Settings_32GameCode.GDPlayObjects1.length = 0;
gdjs.Settings_32GameCode.GDPlayObjects2.length = 0;
gdjs.Settings_32GameCode.GDWood9patchObjects1.length = 0;
gdjs.Settings_32GameCode.GDWood9patchObjects2.length = 0;


return;

}

gdjs['Settings_32GameCode'] = gdjs.Settings_32GameCode;
