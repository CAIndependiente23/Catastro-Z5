var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Sumideros_1 = new ol.format.GeoJSON();
var features_Sumideros_1 = format_Sumideros_1.readFeatures(json_Sumideros_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sumideros_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sumideros_1.addFeatures(features_Sumideros_1);
var lyr_Sumideros_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sumideros_1, 
                style: style_Sumideros_1,
                popuplayertitle: 'Sumideros',
                interactive: true,
                title: '<img src="styles/legend/Sumideros_1.png" /> Sumideros'
            });
var format_CI_2 = new ol.format.GeoJSON();
var features_CI_2 = format_CI_2.readFeatures(json_CI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CI_2.addFeatures(features_CI_2);
var lyr_CI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CI_2, 
                style: style_CI_2,
                popuplayertitle: 'CI',
                interactive: true,
                title: '<img src="styles/legend/CI_2.png" /> CI'
            });
var format_CC_3 = new ol.format.GeoJSON();
var features_CC_3 = format_CC_3.readFeatures(json_CC_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CC_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CC_3.addFeatures(features_CC_3);
var lyr_CC_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CC_3, 
                style: style_CC_3,
                popuplayertitle: 'CC',
                interactive: true,
                title: '<img src="styles/legend/CC_3.png" /> CC'
            });
var format_BR_4 = new ol.format.GeoJSON();
var features_BR_4 = format_BR_4.readFeatures(json_BR_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BR_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BR_4.addFeatures(features_BR_4);
var lyr_BR_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BR_4, 
                style: style_BR_4,
                popuplayertitle: 'BR',
                interactive: true,
                title: '<img src="styles/legend/BR_4.png" /> BR'
            });
var format_RP_5 = new ol.format.GeoJSON();
var features_RP_5 = format_RP_5.readFeatures(json_RP_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RP_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RP_5.addFeatures(features_RP_5);
var lyr_RP_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RP_5, 
                style: style_RP_5,
                popuplayertitle: 'RP',
                interactive: true,
                title: '<img src="styles/legend/RP_5.png" /> RP'
            });
var format_GrandesConductos_6 = new ol.format.GeoJSON();
var features_GrandesConductos_6 = format_GrandesConductos_6.readFeatures(json_GrandesConductos_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GrandesConductos_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GrandesConductos_6.addFeatures(features_GrandesConductos_6);
var lyr_GrandesConductos_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GrandesConductos_6, 
                style: style_GrandesConductos_6,
                popuplayertitle: 'Grandes Conductos',
                interactive: false,
                title: '<img src="styles/legend/GrandesConductos_6.png" /> Grandes Conductos'
            });
var format_Nexos_7 = new ol.format.GeoJSON();
var features_Nexos_7 = format_Nexos_7.readFeatures(json_Nexos_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nexos_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nexos_7.addFeatures(features_Nexos_7);
var lyr_Nexos_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nexos_7, 
                style: style_Nexos_7,
                popuplayertitle: 'Nexos',
                interactive: false,
                title: '<img src="styles/legend/Nexos_7.png" /> Nexos'
            });
var format_Conductos_8 = new ol.format.GeoJSON();
var features_Conductos_8 = format_Conductos_8.readFeatures(json_Conductos_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Conductos_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Conductos_8.addFeatures(features_Conductos_8);
var lyr_Conductos_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Conductos_8, 
                style: style_Conductos_8,
                popuplayertitle: 'Conductos',
                interactive: true,
                title: '<img src="styles/legend/Conductos_8.png" /> Conductos'
            });
var group_CAT_Z5 = new ol.layer.Group({
                                layers: [lyr_Sumideros_1,lyr_CI_2,lyr_CC_3,lyr_BR_4,lyr_RP_5,lyr_GrandesConductos_6,lyr_Nexos_7,lyr_Conductos_8,],
                                fold: 'open',
                                title: 'CAT_Z5'});

lyr_OSMStandard_0.setVisible(true);lyr_Sumideros_1.setVisible(true);lyr_CI_2.setVisible(true);lyr_CC_3.setVisible(true);lyr_BR_4.setVisible(true);lyr_RP_5.setVisible(true);lyr_GrandesConductos_6.setVisible(true);lyr_Nexos_7.setVisible(true);lyr_Conductos_8.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_CAT_Z5];
lyr_Sumideros_1.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', 'Tipo Elemento': 'Tipo Elemento', 'Fecha relevamiento': 'Fecha relevamiento', 'Comuna': 'Comuna', 'Sector': 'Sector', 'Calle': 'Calle', 'Altura': 'Altura', 'Interseccion': 'Interseccion', 'Reja Vertical (sumidero) (2)': 'Reja Vertical (sumidero) (2)', 'Reja Horizontal 1 (sumidero)': 'Reja Horizontal 1 (sumidero)', 'field_11': 'field_11', 'Reja Horizontal 2 (sumidero)': 'Reja Horizontal 2 (sumidero)', 'field_13': 'field_13', 'Estado Superficial': 'Estado Superficial', 'field_15': 'field_15', 'Tiene elemento antivandálico': 'Tiene elemento antivandálico', 'CUBA / BR / CI': 'CUBA / BR / CI', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', 'Nexo / Conducto (Aguas abajo elemento inicio)': 'Nexo / Conducto (Aguas abajo elemento inicio)', 'field_23': 'field_23', 'field_24': 'field_24', 'field_25': 'field_25', 'field_26': 'field_26', 'field_27': 'field_27', 'field_28': 'field_28', 'field_29': 'field_29', 'field_30': 'field_30', });
lyr_CI_2.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', });
lyr_CC_3.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', });
lyr_BR_4.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', });
lyr_RP_5.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', });
lyr_GrandesConductos_6.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_Nexos_7.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', });
lyr_Conductos_8.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'fid_2': 'fid_2', 'layer_2': 'layer_2', 'text': 'text', 'DIÁMETRO': 'DIÁMETRO', 'MATERIA': 'MATERIA', 'LONGITUD': 'LONGITUD', 'TI': 'TI', 'TF': 'TF', 'E. INICIO': 'E. INICIO', 'E. FIN': 'E. FIN', });
lyr_Sumideros_1.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'fid_2': 'TextEdit', 'layer_2': 'TextEdit', 'text': 'TextEdit', 'Tipo Elemento': 'TextEdit', 'Fecha relevamiento': 'TextEdit', 'Comuna': 'TextEdit', 'Sector': 'TextEdit', 'Calle': 'TextEdit', 'Altura': 'TextEdit', 'Interseccion': 'TextEdit', 'Reja Vertical (sumidero) (2)': 'TextEdit', 'Reja Horizontal 1 (sumidero)': 'TextEdit', 'field_11': 'TextEdit', 'Reja Horizontal 2 (sumidero)': 'TextEdit', 'field_13': 'TextEdit', 'Estado Superficial': 'TextEdit', 'field_15': 'TextEdit', 'Tiene elemento antivandálico': 'TextEdit', 'CUBA / BR / CI': 'TextEdit', 'field_19': 'TextEdit', 'field_20': 'TextEdit', 'field_21': 'TextEdit', 'Nexo / Conducto (Aguas abajo elemento inicio)': 'TextEdit', 'field_23': 'TextEdit', 'field_24': 'TextEdit', 'field_25': 'TextEdit', 'field_26': 'TextEdit', 'field_27': 'TextEdit', 'field_28': 'TextEdit', 'field_29': 'TextEdit', 'field_30': 'TextEdit', });
lyr_CI_2.set('fieldImages', {'fid': '', 'layer': '', 'fid_2': '', 'layer_2': '', 'text': '', });
lyr_CC_3.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'fid_2': 'TextEdit', 'layer_2': 'TextEdit', 'text': 'TextEdit', });
lyr_BR_4.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'fid_2': 'TextEdit', 'layer_2': 'TextEdit', 'text': 'TextEdit', });
lyr_RP_5.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'fid_2': 'TextEdit', 'layer_2': 'TextEdit', 'text': 'TextEdit', });
lyr_GrandesConductos_6.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', });
lyr_Nexos_7.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', });
lyr_Conductos_8.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'fid_2': 'TextEdit', 'layer_2': 'TextEdit', 'text': 'TextEdit', 'DIÁMETRO': 'TextEdit', 'MATERIA': 'TextEdit', 'LONGITUD': 'TextEdit', 'TI': 'TextEdit', 'TF': 'TextEdit', 'E. INICIO': 'TextEdit', 'E. FIN': 'TextEdit', });
lyr_Sumideros_1.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', 'Tipo Elemento': 'hidden field', 'Fecha relevamiento': 'hidden field', 'Comuna': 'hidden field', 'Sector': 'hidden field', 'Calle': 'hidden field', 'Altura': 'hidden field', 'Interseccion': 'hidden field', 'Reja Vertical (sumidero) (2)': 'hidden field', 'Reja Horizontal 1 (sumidero)': 'hidden field', 'field_11': 'hidden field', 'Reja Horizontal 2 (sumidero)': 'hidden field', 'field_13': 'hidden field', 'Estado Superficial': 'hidden field', 'field_15': 'hidden field', 'Tiene elemento antivandálico': 'hidden field', 'CUBA / BR / CI': 'hidden field', 'field_19': 'hidden field', 'field_20': 'hidden field', 'field_21': 'hidden field', 'Nexo / Conducto (Aguas abajo elemento inicio)': 'hidden field', 'field_23': 'hidden field', 'field_24': 'hidden field', 'field_25': 'hidden field', 'field_26': 'hidden field', 'field_27': 'hidden field', 'field_28': 'hidden field', 'field_29': 'hidden field', 'field_30': 'hidden field', });
lyr_CI_2.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', });
lyr_CC_3.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', });
lyr_BR_4.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', });
lyr_RP_5.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', });
lyr_GrandesConductos_6.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', });
lyr_Nexos_7.set('fieldLabels', {'fid': 'no label', 'layer': 'no label', });
lyr_Conductos_8.set('fieldLabels', {'fid': 'hidden field', 'layer': 'hidden field', 'fid_2': 'hidden field', 'layer_2': 'hidden field', 'text': 'inline label - always visible', 'DIÁMETRO': 'inline label - always visible', 'MATERIA': 'hidden field', 'LONGITUD': 'inline label - always visible', 'TI': 'hidden field', 'TF': 'hidden field', 'E. INICIO': 'hidden field', 'E. FIN': 'hidden field', });
lyr_Conductos_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});