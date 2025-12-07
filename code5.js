gdjs._44048_49324Code = {};
gdjs._44048_49324Code.localVariables = [];
gdjs._44048_49324Code.idToCallbackMap = new Map();
gdjs._44048_49324Code.GDNewSpriteObjects1= [];
gdjs._44048_49324Code.GDNewSpriteObjects2= [];
gdjs._44048_49324Code.GD_9545208Objects1= [];
gdjs._44048_49324Code.GD_9545208Objects2= [];
gdjs._44048_49324Code.GD_9544592_95492562Objects1= [];
gdjs._44048_49324Code.GD_9544592_95492562Objects2= [];
gdjs._44048_49324Code.GD_958_9548516_9545432Objects1= [];
gdjs._44048_49324Code.GD_958_9548516_9545432Objects2= [];
gdjs._44048_49324Code.GD_9549836_9554548Objects1= [];
gdjs._44048_49324Code.GD_9549836_9554548Objects2= [];
gdjs._44048_49324Code.GD_9544048_9549324Objects1= [];
gdjs._44048_49324Code.GD_9544048_9549324Objects2= [];
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1= [];
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2= [];
gdjs._44048_49324Code.GDlaptop_9595openObjects1= [];
gdjs._44048_49324Code.GDlaptop_9595openObjects2= [];


gdjs._44048_49324Code.mapOfGDgdjs_9546_959544048_959549324Code_9546GDlaptop_95959595openObjects1Objects = Hashtable.newFrom({"laptop_open": gdjs._44048_49324Code.GDlaptop_9595openObjects1});
gdjs._44048_49324Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._44048_49324Code.GDlaptop_9595openObjects1);
gdjs.copyArray(runtimeScene.getObjects("감사"), gdjs._44048_49324Code.GD_9544048_9549324Objects1);
{for(var i = 0, len = gdjs._44048_49324Code.GD_9544048_9549324Objects1.length ;i < len;++i) {
    gdjs._44048_49324Code.GD_9544048_9549324Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs._44048_49324Code.GDlaptop_9595openObjects1.length ;i < len;++i) {
    gdjs._44048_49324Code.GDlaptop_9595openObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._44048_49324Code.GDlaptop_9595openObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._44048_49324Code.mapOfGDgdjs_9546_959544048_959549324Code_9546GDlaptop_95959595openObjects1Objects, runtimeScene, false, false);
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
gdjs.copyArray(runtimeScene.getObjects("laptop_open"), gdjs._44048_49324Code.GDlaptop_9595openObjects1);
gdjs.copyArray(runtimeScene.getObjects("감사"), gdjs._44048_49324Code.GD_9544048_9549324Objects1);
{for(var i = 0, len = gdjs._44048_49324Code.GD_9544048_9549324Objects1.length ;i < len;++i) {
    gdjs._44048_49324Code.GD_9544048_9549324Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs._44048_49324Code.GDlaptop_9595openObjects1.length ;i < len;++i) {
    gdjs._44048_49324Code.GDlaptop_9595openObjects1[i].hide(false);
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

gdjs._44048_49324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._44048_49324Code.GDNewSpriteObjects1.length = 0;
gdjs._44048_49324Code.GDNewSpriteObjects2.length = 0;
gdjs._44048_49324Code.GD_9545208Objects1.length = 0;
gdjs._44048_49324Code.GD_9545208Objects2.length = 0;
gdjs._44048_49324Code.GD_9544592_95492562Objects1.length = 0;
gdjs._44048_49324Code.GD_9544592_95492562Objects2.length = 0;
gdjs._44048_49324Code.GD_958_9548516_9545432Objects1.length = 0;
gdjs._44048_49324Code.GD_958_9548516_9545432Objects2.length = 0;
gdjs._44048_49324Code.GD_9549836_9554548Objects1.length = 0;
gdjs._44048_49324Code.GD_9549836_9554548Objects2.length = 0;
gdjs._44048_49324Code.GD_9544048_9549324Objects1.length = 0;
gdjs._44048_49324Code.GD_9544048_9549324Objects2.length = 0;
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1.length = 0;
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2.length = 0;
gdjs._44048_49324Code.GDlaptop_9595openObjects1.length = 0;
gdjs._44048_49324Code.GDlaptop_9595openObjects2.length = 0;

gdjs._44048_49324Code.eventsList0(runtimeScene);
gdjs._44048_49324Code.GDNewSpriteObjects1.length = 0;
gdjs._44048_49324Code.GDNewSpriteObjects2.length = 0;
gdjs._44048_49324Code.GD_9545208Objects1.length = 0;
gdjs._44048_49324Code.GD_9545208Objects2.length = 0;
gdjs._44048_49324Code.GD_9544592_95492562Objects1.length = 0;
gdjs._44048_49324Code.GD_9544592_95492562Objects2.length = 0;
gdjs._44048_49324Code.GD_958_9548516_9545432Objects1.length = 0;
gdjs._44048_49324Code.GD_958_9548516_9545432Objects2.length = 0;
gdjs._44048_49324Code.GD_9549836_9554548Objects1.length = 0;
gdjs._44048_49324Code.GD_9549836_9554548Objects2.length = 0;
gdjs._44048_49324Code.GD_9544048_9549324Objects1.length = 0;
gdjs._44048_49324Code.GD_9544048_9549324Objects2.length = 0;
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects1.length = 0;
gdjs._44048_49324Code.GD_9550500_9547924_9547111_9551648_9550506_9551020Objects2.length = 0;
gdjs._44048_49324Code.GDlaptop_9595openObjects1.length = 0;
gdjs._44048_49324Code.GDlaptop_9595openObjects2.length = 0;


return;

}

gdjs['_44048_49324Code'] = gdjs._44048_49324Code;
