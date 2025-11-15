var wms_layers = [];

var format_dep_ancash_0 = new ol.format.GeoJSON();
var features_dep_ancash_0 = format_dep_ancash_0.readFeatures(json_dep_ancash_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dep_ancash_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dep_ancash_0.addFeatures(features_dep_ancash_0);
var lyr_dep_ancash_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dep_ancash_0, 
                style: style_dep_ancash_0,
                popuplayertitle: 'dep_ancash',
                interactive: true,
                title: '<img src="styles/legend/dep_ancash_0.png" /> dep_ancash'
            });
var format_prov_ancash_1 = new ol.format.GeoJSON();
var features_prov_ancash_1 = format_prov_ancash_1.readFeatures(json_prov_ancash_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_prov_ancash_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_prov_ancash_1.addFeatures(features_prov_ancash_1);
var lyr_prov_ancash_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_prov_ancash_1, 
                style: style_prov_ancash_1,
                popuplayertitle: 'prov_ancash',
                interactive: true,
                title: '<img src="styles/legend/prov_ancash_1.png" /> prov_ancash'
            });
var format_ANCASH_PROVINCIA_2 = new ol.format.GeoJSON();
var features_ANCASH_PROVINCIA_2 = format_ANCASH_PROVINCIA_2.readFeatures(json_ANCASH_PROVINCIA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ANCASH_PROVINCIA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ANCASH_PROVINCIA_2.addFeatures(features_ANCASH_PROVINCIA_2);
var lyr_ANCASH_PROVINCIA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ANCASH_PROVINCIA_2, 
                style: style_ANCASH_PROVINCIA_2,
                popuplayertitle: 'ANCASH_PROVINCIA',
                interactive: true,
    title: 'ANCASH_PROVINCIA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_0.png" /> AIJA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_1.png" /> ANTONIO RAYMONDI<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_2.png" /> ASUNCION<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_3.png" /> BOLOGNESI<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_4.png" /> CARHUAZ<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_5.png" /> CARLOS FERMIN FITZCARRALD<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_6.png" /> CASMA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_7.png" /> CORONGO<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_8.png" /> HUARAZ<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_9.png" /> HUARI<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_10.png" /> HUARMEY<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_11.png" /> HUAYLAS<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_12.png" /> MARISCAL LUZURIAGA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_13.png" /> OCROS<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_14.png" /> PALLASCA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_15.png" /> POMABAMBA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_16.png" /> RECUAY<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_17.png" /> SANTA<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_18.png" /> SIHUAS<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_19.png" /> YUNGAY<br />\
    <img src="styles/legend/ANCASH_PROVINCIA_2_20.png" /> <br />' });
var format_iiee_ANCASH_3 = new ol.format.GeoJSON();
var features_iiee_ANCASH_3 = format_iiee_ANCASH_3.readFeatures(json_iiee_ANCASH_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_ANCASH_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_ANCASH_3.addFeatures(features_iiee_ANCASH_3);
var lyr_iiee_ANCASH_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_ANCASH_3, 
                style: style_iiee_ANCASH_3,
                popuplayertitle: 'iiee_ANCASH',
                interactive: true,
                title: '<img src="styles/legend/iiee_ANCASH_3.png" /> iiee_ANCASH'
            });
var format_RIOS_ANCAH_4 = new ol.format.GeoJSON();
var features_RIOS_ANCAH_4 = format_RIOS_ANCAH_4.readFeatures(json_RIOS_ANCAH_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RIOS_ANCAH_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIOS_ANCAH_4.addFeatures(features_RIOS_ANCAH_4);
var lyr_RIOS_ANCAH_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIOS_ANCAH_4, 
                style: style_RIOS_ANCAH_4,
                popuplayertitle: 'RIOS_ANCAH',
                interactive: true,
                title: '<img src="styles/legend/RIOS_ANCAH_4.png" /> RIOS_ANCAH'
            });
var format_rutas_ancash_5 = new ol.format.GeoJSON();
var features_rutas_ancash_5 = format_rutas_ancash_5.readFeatures(json_rutas_ancash_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rutas_ancash_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rutas_ancash_5.addFeatures(features_rutas_ancash_5);
var lyr_rutas_ancash_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rutas_ancash_5, 
                style: style_rutas_ancash_5,
                popuplayertitle: 'rutas_ancash',
                interactive: true,
                title: '<img src="styles/legend/rutas_ancash_5.png" /> rutas_ancash'
            });

lyr_dep_ancash_0.setVisible(true);lyr_prov_ancash_1.setVisible(true);lyr_ANCASH_PROVINCIA_2.setVisible(true);lyr_iiee_ANCASH_3.setVisible(true);lyr_RIOS_ANCAH_4.setVisible(true);lyr_rutas_ancash_5.setVisible(true);
var layersList = [lyr_dep_ancash_0,lyr_prov_ancash_1,lyr_ANCASH_PROVINCIA_2,lyr_iiee_ANCASH_3,lyr_RIOS_ANCAH_4,lyr_rutas_ancash_5];
lyr_dep_ancash_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_prov_ancash_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_ANCASH_PROVINCIA_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_web': 'hiper_web', 'hiper_ubi': 'hiper_ubi', });
lyr_iiee_ANCASH_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_RIOS_ANCAH_4.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_rutas_ancash_5.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_dep_ancash_0.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_prov_ancash_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_ANCASH_PROVINCIA_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'hiper_web': 'TextEdit', 'hiper_ubi': 'TextEdit', });
lyr_iiee_ANCASH_3.set('fieldImages', {'fid': '', 'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_RIOS_ANCAH_4.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_rutas_ancash_5.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_dep_ancash_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_prov_ancash_1.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_ANCASH_PROVINCIA_2.set('fieldLabels', {'fid': 'no label', 'COUNT': 'inline label - always visible', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', 'hiper_web': 'no label', 'hiper_ubi': 'no label', });
lyr_iiee_ANCASH_3.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_RIOS_ANCAH_4.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_rutas_ancash_5.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_rutas_ancash_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});