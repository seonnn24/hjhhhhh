gdjs._49836_54548Code = {};
gdjs._49836_54548Code.localVariables = [];
gdjs._49836_54548Code.idToCallbackMap = new Map();
gdjs._49836_54548Code.GDNewSpriteObjects1= [];
gdjs._49836_54548Code.GDNewSpriteObjects2= [];
gdjs._49836_54548Code.GD_9545208Objects1= [];
gdjs._49836_54548Code.GD_9545208Objects2= [];
gdjs._49836_54548Code.GD_9544592_95492562Objects1= [];
gdjs._49836_54548Code.GD_9544592_95492562Objects2= [];
gdjs._49836_54548Code.GD_958_9548516_9545432Objects1= [];
gdjs._49836_54548Code.GD_958_9548516_9545432Objects2= [];
gdjs._49836_54548Code.GD_9549836_9554548Objects1= [];
gdjs._49836_54548Code.GD_9549836_9554548Objects2= [];
gdjs._49836_54548Code.GD_9544048_9549324Objects1= [];
gdjs._49836_54548Code.GD_9544048_9549324Objects2= [];
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1= [];
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2= [];
gdjs._49836_54548Code.GDlaptop_9595openObjects1= [];
gdjs._49836_54548Code.GDlaptop_9595openObjects2= [];


gdjs._49836_54548Code.mapOfGDgdjs_9546_959549836_959554548Code_9546GDlaptop_95959595openObjects1Objects = Hashtable.newFrom({"laptop_open": gdjs._49836_54548Code.GDlaptop_9595openObjects1});
gdjs._49836_54548Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._49836_54548Code.GDlaptop_9595openObjects1);
gdjs.copyArray(runtimeScene.getObjects("슬픔"), gdjs._49836_54548Code.GD_9549836_9554548Objects1);
{for(var i = 0, len = gdjs._49836_54548Code.GD_9549836_9554548Objects1.length ;i < len;++i) {
    gdjs._49836_54548Code.GD_9549836_9554548Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._49836_54548Code.GDlaptop_9595openObjects1.length ;i < len;++i) {
    gdjs._49836_54548Code.GDlaptop_9595openObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._49836_54548Code.GDlaptop_9595openObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._49836_54548Code.mapOfGDgdjs_9546_959549836_959554548Code_9546GDlaptop_95959595openObjects1Objects, runtimeScene, false, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "end", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._49836_54548Code.GDlaptop_9595openObjects1);
gdjs.copyArray(runtimeScene.getObjects("슬픔"), gdjs._49836_54548Code.GD_9549836_9554548Objects1);
{for(var i = 0, len = gdjs._49836_54548Code.GD_9549836_9554548Objects1.length ;i < len;++i) {
    gdjs._49836_54548Code.GD_9549836_9554548Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._49836_54548Code.GDlaptop_9595openObjects1.length ;i < len;++i) {
    gdjs._49836_54548Code.GDlaptop_9595openObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs._49836_54548Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49836_54548Code.GDNewSpriteObjects1.length = 0;
gdjs._49836_54548Code.GDNewSpriteObjects2.length = 0;
gdjs._49836_54548Code.GD_9545208Objects1.length = 0;
gdjs._49836_54548Code.GD_9545208Objects2.length = 0;
gdjs._49836_54548Code.GD_9544592_95492562Objects1.length = 0;
gdjs._49836_54548Code.GD_9544592_95492562Objects2.length = 0;
gdjs._49836_54548Code.GD_958_9548516_9545432Objects1.length = 0;
gdjs._49836_54548Code.GD_958_9548516_9545432Objects2.length = 0;
gdjs._49836_54548Code.GD_9549836_9554548Objects1.length = 0;
gdjs._49836_54548Code.GD_9549836_9554548Objects2.length = 0;
gdjs._49836_54548Code.GD_9544048_9549324Objects1.length = 0;
gdjs._49836_54548Code.GD_9544048_9549324Objects2.length = 0;
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1.length = 0;
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2.length = 0;
gdjs._49836_54548Code.GDlaptop_9595openObjects1.length = 0;
gdjs._49836_54548Code.GDlaptop_9595openObjects2.length = 0;

gdjs._49836_54548Code.eventsList0(runtimeScene);
gdjs._49836_54548Code.GDNewSpriteObjects1.length = 0;
gdjs._49836_54548Code.GDNewSpriteObjects2.length = 0;
gdjs._49836_54548Code.GD_9545208Objects1.length = 0;
gdjs._49836_54548Code.GD_9545208Objects2.length = 0;
gdjs._49836_54548Code.GD_9544592_95492562Objects1.length = 0;
gdjs._49836_54548Code.GD_9544592_95492562Objects2.length = 0;
gdjs._49836_54548Code.GD_958_9548516_9545432Objects1.length = 0;
gdjs._49836_54548Code.GD_958_9548516_9545432Objects2.length = 0;
gdjs._49836_54548Code.GD_9549836_9554548Objects1.length = 0;
gdjs._49836_54548Code.GD_9549836_9554548Objects2.length = 0;
gdjs._49836_54548Code.GD_9544048_9549324Objects1.length = 0;
gdjs._49836_54548Code.GD_9544048_9549324Objects2.length = 0;
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1.length = 0;
gdjs._49836_54548Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2.length = 0;
gdjs._49836_54548Code.GDlaptop_9595openObjects1.length = 0;
gdjs._49836_54548Code.GDlaptop_9595openObjects2.length = 0;


return;

}

gdjs['_49836_54548Code'] = gdjs._49836_54548Code;
