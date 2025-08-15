var size = 0;
var placement = 'point';
function categories_Krundiinfo_5(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'Eraomand':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(51,120,58,0.494)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.6599999999999997}),fill: new ol.style.Fill({color: 'rgba(247,252,245,0.494)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Munitsipaalomand':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(51,120,58,0.494)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.6599999999999997}),fill: new ol.style.Fill({color: 'rgba(178,224,171,0.494)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Omandi ulatus selgitamisel':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(51,120,58,0.494)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 2.6599999999999997}),fill: new ol.style.Fill({color: 'rgba(61,167,90,0.494)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_Krundiinfo_5 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("omvorm");
    var labelFont = "5.2px \'Artifakt Element Medium\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#fafafa";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("l_aadress") !== null && resolution > 0 && resolution < 28) {
        labelText = String(feature.get("l_aadress"));
    }
    
    var style = categories_Krundiinfo_5(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
