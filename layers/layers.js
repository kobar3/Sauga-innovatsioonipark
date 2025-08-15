ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3301").setExtent([529387.711860, 6476968.836693, 529660.410220, 6477144.099688]);
var wms_layers = [];

var lyr_Ortofoto_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://kaart.maaamet.ee/wms/alus",
                              attributions: ' ',
                              params: {
                                "LAYERS": "of10000",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Ortofoto',
                            popuplayertitle: 'Ortofoto',
                            opacity: 0.720000,
                            
                            
                          });
              wms_layers.push([lyr_Ortofoto_0, 1]);
var format_Lombatee_1 = new ol.format.GeoJSON();
var features_Lombatee_1 = format_Lombatee_1.readFeatures(json_Lombatee_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_Lombatee_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lombatee_1.addFeatures(features_Lombatee_1);
var lyr_Lombatee_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lombatee_1, 
                style: style_Lombatee_1,
                popuplayertitle: 'Lomba tee',
                interactive: false,
                title: 'Lomba tee'
            });
var format_proj_kraav_2 = new ol.format.GeoJSON();
var features_proj_kraav_2 = format_proj_kraav_2.readFeatures(json_proj_kraav_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kraav_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kraav_2.addFeatures(features_proj_kraav_2);
var lyr_proj_kraav_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kraav_2,
maxResolution:0.7001116538065492,
 
                style: style_proj_kraav_2,
                popuplayertitle: 'proj_kraav',
                interactive: false,
                title: '<img src="styles/legend/proj_kraav_2.png" /> proj_kraav'
            });
var format_proj_tee_piirjooned_3 = new ol.format.GeoJSON();
var features_proj_tee_piirjooned_3 = format_proj_tee_piirjooned_3.readFeatures(json_proj_tee_piirjooned_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_tee_piirjooned_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_tee_piirjooned_3.addFeatures(features_proj_tee_piirjooned_3);
var lyr_proj_tee_piirjooned_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_tee_piirjooned_3,
maxResolution:0.7001116538065492,
 
                style: style_proj_tee_piirjooned_3,
                popuplayertitle: 'proj_tee_piirjooned',
                interactive: false,
                title: '<img src="styles/legend/proj_tee_piirjooned_3.png" /> proj_tee_piirjooned'
            });
var format_proj_tee_tahis_4 = new ol.format.GeoJSON();
var features_proj_tee_tahis_4 = format_proj_tee_tahis_4.readFeatures(json_proj_tee_tahis_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_tee_tahis_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_tee_tahis_4.addFeatures(features_proj_tee_tahis_4);
var lyr_proj_tee_tahis_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_tee_tahis_4, 
                style: style_proj_tee_tahis_4,
                popuplayertitle: 'proj_tee_tahis',
                interactive: false,
                title: '<img src="styles/legend/proj_tee_tahis_4.png" /> proj_tee_tahis'
            });
var format_Krundiinfo_5 = new ol.format.GeoJSON();
var features_Krundiinfo_5 = format_Krundiinfo_5.readFeatures(json_Krundiinfo_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_Krundiinfo_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Krundiinfo_5.addFeatures(features_Krundiinfo_5);
var lyr_Krundiinfo_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Krundiinfo_5, 
                style: style_Krundiinfo_5,
                popuplayertitle: 'Krundiinfo',
                interactive: true,
    title: 'Krundiinfo<br />\
    <img src="styles/legend/Krundiinfo_5_0.png" /> Eraomand<br />\
    <img src="styles/legend/Krundiinfo_5_1.png" /> Munitsipaalomand<br />\
    <img src="styles/legend/Krundiinfo_5_2.png" /> Omandi ulatus selgitamisel<br />' });
var format_DP_krundipiir_alavline_6 = new ol.format.GeoJSON();
var features_DP_krundipiir_alavline_6 = format_DP_krundipiir_alavline_6.readFeatures(json_DP_krundipiir_alavline_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_DP_krundipiir_alavline_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DP_krundipiir_alavline_6.addFeatures(features_DP_krundipiir_alavline_6);
var lyr_DP_krundipiir_alavline_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DP_krundipiir_alavline_6, 
                style: style_DP_krundipiir_alavline_6,
                popuplayertitle: 'DP_krundipiir_alaväline',
                interactive: false,
                title: '<img src="styles/legend/DP_krundipiir_alavline_6.png" /> DP_krundipiir_alaväline'
            });
var format_DP_hoonestusala_krunt_7 = new ol.format.GeoJSON();
var features_DP_hoonestusala_krunt_7 = format_DP_hoonestusala_krunt_7.readFeatures(json_DP_hoonestusala_krunt_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_DP_hoonestusala_krunt_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DP_hoonestusala_krunt_7.addFeatures(features_DP_hoonestusala_krunt_7);
var lyr_DP_hoonestusala_krunt_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DP_hoonestusala_krunt_7, 
                style: style_DP_hoonestusala_krunt_7,
                popuplayertitle: 'DP_hoonestusala_krunt',
                interactive: false,
                title: '<img src="styles/legend/DP_hoonestusala_krunt_7.png" /> DP_hoonestusala_krunt'
            });
var format_DP_hoonestusala_piir_8 = new ol.format.GeoJSON();
var features_DP_hoonestusala_piir_8 = format_DP_hoonestusala_piir_8.readFeatures(json_DP_hoonestusala_piir_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_DP_hoonestusala_piir_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DP_hoonestusala_piir_8.addFeatures(features_DP_hoonestusala_piir_8);
var lyr_DP_hoonestusala_piir_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DP_hoonestusala_piir_8, 
                style: style_DP_hoonestusala_piir_8,
                popuplayertitle: 'DP_hoonestusala_piir',
                interactive: false,
                title: '<img src="styles/legend/DP_hoonestusala_piir_8.png" /> DP_hoonestusala_piir'
            });
var format_DP_planala_9 = new ol.format.GeoJSON();
var features_DP_planala_9 = format_DP_planala_9.readFeatures(json_DP_planala_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_DP_planala_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DP_planala_9.addFeatures(features_DP_planala_9);
var lyr_DP_planala_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DP_planala_9, 
                style: style_DP_planala_9,
                popuplayertitle: 'DP_planala',
                interactive: false,
                title: '<img src="styles/legend/DP_planala_9.png" /> DP_planala'
            });
var format_DP_juurdepaaskrunt_10 = new ol.format.GeoJSON();
var features_DP_juurdepaaskrunt_10 = format_DP_juurdepaaskrunt_10.readFeatures(json_DP_juurdepaaskrunt_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_DP_juurdepaaskrunt_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DP_juurdepaaskrunt_10.addFeatures(features_DP_juurdepaaskrunt_10);
var lyr_DP_juurdepaaskrunt_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DP_juurdepaaskrunt_10,
maxResolution:1.4002233076130983,
 
                style: style_DP_juurdepaaskrunt_10,
                popuplayertitle: 'DP_juurdepaaskrunt',
                interactive: false,
                title: '<img src="styles/legend/DP_juurdepaaskrunt_10.png" /> DP_juurdepaaskrunt'
            });
var format_proj_side_multitoru_11 = new ol.format.GeoJSON();
var features_proj_side_multitoru_11 = format_proj_side_multitoru_11.readFeatures(json_proj_side_multitoru_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_side_multitoru_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_side_multitoru_11.addFeatures(features_proj_side_multitoru_11);
var lyr_proj_side_multitoru_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_side_multitoru_11,
maxResolution:0.28004466152261964,
 
                style: style_proj_side_multitoru_11,
                popuplayertitle: 'proj_side_multitoru',
                interactive: false,
                title: '<img src="styles/legend/proj_side_multitoru_11.png" /> proj_side_multitoru'
            });
var format_proj_side_lp_12 = new ol.format.GeoJSON();
var features_proj_side_lp_12 = format_proj_side_lp_12.readFeatures(json_proj_side_lp_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_side_lp_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_side_lp_12.addFeatures(features_proj_side_lp_12);
var lyr_proj_side_lp_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_side_lp_12,
maxResolution:0.7001116538065492,
 
                style: style_proj_side_lp_12,
                popuplayertitle: 'proj_side_lp',
                interactive: false,
                title: '<img src="styles/legend/proj_side_lp_12.png" /> proj_side_lp'
            });
var format_proj_kanal_survepumpla_13 = new ol.format.GeoJSON();
var features_proj_kanal_survepumpla_13 = format_proj_kanal_survepumpla_13.readFeatures(json_proj_kanal_survepumpla_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kanal_survepumpla_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kanal_survepumpla_13.addFeatures(features_proj_kanal_survepumpla_13);
var lyr_proj_kanal_survepumpla_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kanal_survepumpla_13,
maxResolution:0.7001116538065492,
 
                style: style_proj_kanal_survepumpla_13,
                popuplayertitle: 'proj_kanal_survepumpla',
                interactive: false,
                title: '<img src="styles/legend/proj_kanal_survepumpla_13.png" /> proj_kanal_survepumpla'
            });
var format_proj_kanal_pumplakuja_14 = new ol.format.GeoJSON();
var features_proj_kanal_pumplakuja_14 = format_proj_kanal_pumplakuja_14.readFeatures(json_proj_kanal_pumplakuja_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kanal_pumplakuja_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kanal_pumplakuja_14.addFeatures(features_proj_kanal_pumplakuja_14);
var lyr_proj_kanal_pumplakuja_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kanal_pumplakuja_14,
maxResolution:0.7001116538065492,
 
                style: style_proj_kanal_pumplakuja_14,
                popuplayertitle: 'proj_kanal_pumplakuja',
                interactive: false,
                title: '<img src="styles/legend/proj_kanal_pumplakuja_14.png" /> proj_kanal_pumplakuja'
            });
var format_proj_kanal_survetrass_15 = new ol.format.GeoJSON();
var features_proj_kanal_survetrass_15 = format_proj_kanal_survetrass_15.readFeatures(json_proj_kanal_survetrass_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kanal_survetrass_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kanal_survetrass_15.addFeatures(features_proj_kanal_survetrass_15);
var lyr_proj_kanal_survetrass_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kanal_survetrass_15,
maxResolution:0.28004466152261964,
 
                style: style_proj_kanal_survetrass_15,
                popuplayertitle: 'proj_kanal_survetrass',
                interactive: false,
                title: '<img src="styles/legend/proj_kanal_survetrass_15.png" /> proj_kanal_survetrass'
            });
var format_proj_kanal_isevoolne_16 = new ol.format.GeoJSON();
var features_proj_kanal_isevoolne_16 = format_proj_kanal_isevoolne_16.readFeatures(json_proj_kanal_isevoolne_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kanal_isevoolne_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kanal_isevoolne_16.addFeatures(features_proj_kanal_isevoolne_16);
var lyr_proj_kanal_isevoolne_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kanal_isevoolne_16,
maxResolution:0.28004466152261964,
 
                style: style_proj_kanal_isevoolne_16,
                popuplayertitle: 'proj_kanal_isevoolne',
                interactive: false,
                title: '<img src="styles/legend/proj_kanal_isevoolne_16.png" /> proj_kanal_isevoolne'
            });
var format_proj_kanal_lp_17 = new ol.format.GeoJSON();
var features_proj_kanal_lp_17 = format_proj_kanal_lp_17.readFeatures(json_proj_kanal_lp_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kanal_lp_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kanal_lp_17.addFeatures(features_proj_kanal_lp_17);
var lyr_proj_kanal_lp_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kanal_lp_17,
maxResolution:0.7001116538065492,
 
                style: style_proj_kanal_lp_17,
                popuplayertitle: 'proj_kanal_lp',
                interactive: false,
                title: '<img src="styles/legend/proj_kanal_lp_17.png" /> proj_kanal_lp'
            });
var format_proj_vesi_trass_18 = new ol.format.GeoJSON();
var features_proj_vesi_trass_18 = format_proj_vesi_trass_18.readFeatures(json_proj_vesi_trass_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_vesi_trass_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_vesi_trass_18.addFeatures(features_proj_vesi_trass_18);
var lyr_proj_vesi_trass_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_vesi_trass_18,
maxResolution:0.28004466152261964,
 
                style: style_proj_vesi_trass_18,
                popuplayertitle: 'proj_vesi_trass',
                interactive: false,
                title: '<img src="styles/legend/proj_vesi_trass_18.png" /> proj_vesi_trass'
            });
var format_proj_vesi_lp_19 = new ol.format.GeoJSON();
var features_proj_vesi_lp_19 = format_proj_vesi_lp_19.readFeatures(json_proj_vesi_lp_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_vesi_lp_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_vesi_lp_19.addFeatures(features_proj_vesi_lp_19);
var lyr_proj_vesi_lp_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_vesi_lp_19,
maxResolution:0.7001116538065492,
 
                style: style_proj_vesi_lp_19,
                popuplayertitle: 'proj_vesi_lp',
                interactive: false,
                title: '<img src="styles/legend/proj_vesi_lp_19.png" /> proj_vesi_lp'
            });
var format_proj_vesi_hydr200_20 = new ol.format.GeoJSON();
var features_proj_vesi_hydr200_20 = format_proj_vesi_hydr200_20.readFeatures(json_proj_vesi_hydr200_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_vesi_hydr200_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_vesi_hydr200_20.addFeatures(features_proj_vesi_hydr200_20);
var lyr_proj_vesi_hydr200_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_vesi_hydr200_20,
maxResolution:0.7001116538065492,
 
                style: style_proj_vesi_hydr200_20,
                popuplayertitle: 'proj_vesi_hydr200',
                interactive: false,
                title: '<img src="styles/legend/proj_vesi_hydr200_20.png" /> proj_vesi_hydr200'
            });
var format_proj_vesi_hydrant_21 = new ol.format.GeoJSON();
var features_proj_vesi_hydrant_21 = format_proj_vesi_hydrant_21.readFeatures(json_proj_vesi_hydrant_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_vesi_hydrant_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_vesi_hydrant_21.addFeatures(features_proj_vesi_hydrant_21);
var lyr_proj_vesi_hydrant_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_vesi_hydrant_21,
maxResolution:0.7001116538065492,
 
                style: style_proj_vesi_hydrant_21,
                popuplayertitle: 'proj_vesi_hydrant',
                interactive: false,
                title: '<img src="styles/legend/proj_vesi_hydrant_21.png" /> proj_vesi_hydrant'
            });
var format_proj_mp_mk_22 = new ol.format.GeoJSON();
var features_proj_mp_mk_22 = format_proj_mp_mk_22.readFeatures(json_proj_mp_mk_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_mp_mk_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_mp_mk_22.addFeatures(features_proj_mp_mk_22);
var lyr_proj_mp_mk_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_mp_mk_22,
maxResolution:0.28004466152261964,
 
                style: style_proj_mp_mk_22,
                popuplayertitle: 'proj_mp_mk',
                interactive: false,
                title: '<img src="styles/legend/proj_mp_mk_22.png" /> proj_mp_mk'
            });
var format_proj_mp_kaev_23 = new ol.format.GeoJSON();
var features_proj_mp_kaev_23 = format_proj_mp_kaev_23.readFeatures(json_proj_mp_kaev_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_mp_kaev_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_mp_kaev_23.addFeatures(features_proj_mp_kaev_23);
var lyr_proj_mp_kaev_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_mp_kaev_23,
maxResolution:0.28004466152261964,
 
                style: style_proj_mp_kaev_23,
                popuplayertitle: 'proj_mp_kaev',
                interactive: false,
                title: '<img src="styles/legend/proj_mp_kaev_23.png" /> proj_mp_kaev'
            });
var format_proj_mp_rt_24 = new ol.format.GeoJSON();
var features_proj_mp_rt_24 = format_proj_mp_rt_24.readFeatures(json_proj_mp_rt_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_mp_rt_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_mp_rt_24.addFeatures(features_proj_mp_rt_24);
var lyr_proj_mp_rt_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_mp_rt_24,
maxResolution:0.28004466152261964,
 
                style: style_proj_mp_rt_24,
                popuplayertitle: 'proj_mp_rt',
                interactive: false,
                title: '<img src="styles/legend/proj_mp_rt_24.png" /> proj_mp_rt'
            });
var format_proj_mp_lp_25 = new ol.format.GeoJSON();
var features_proj_mp_lp_25 = format_proj_mp_lp_25.readFeatures(json_proj_mp_lp_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_mp_lp_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_mp_lp_25.addFeatures(features_proj_mp_lp_25);
var lyr_proj_mp_lp_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_mp_lp_25,
maxResolution:0.7001116538065492,
 
                style: style_proj_mp_lp_25,
                popuplayertitle: 'proj_mp_lp',
                interactive: false,
                title: '<img src="styles/legend/proj_mp_lp_25.png" /> proj_mp_lp'
            });
var format_proj_mp_lpreserv_26 = new ol.format.GeoJSON();
var features_proj_mp_lpreserv_26 = format_proj_mp_lpreserv_26.readFeatures(json_proj_mp_lpreserv_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_mp_lpreserv_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_mp_lpreserv_26.addFeatures(features_proj_mp_lpreserv_26);
var lyr_proj_mp_lpreserv_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_mp_lpreserv_26,
maxResolution:0.7001116538065492,
 
                style: style_proj_mp_lpreserv_26,
                popuplayertitle: 'proj_mp_lpreserv',
                interactive: false,
                title: '<img src="styles/legend/proj_mp_lpreserv_26.png" /> proj_mp_lpreserv'
            });
var format_proj_kpmaakaabel_2_27 = new ol.format.GeoJSON();
var features_proj_kpmaakaabel_2_27 = format_proj_kpmaakaabel_2_27.readFeatures(json_proj_kpmaakaabel_2_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_kpmaakaabel_2_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_kpmaakaabel_2_27.addFeatures(features_proj_kpmaakaabel_2_27);
var lyr_proj_kpmaakaabel_2_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_kpmaakaabel_2_27,
maxResolution:0.28004466152261964,
 
                style: style_proj_kpmaakaabel_2_27,
                popuplayertitle: 'proj_kpmaakaabel_2',
                interactive: false,
                title: '<img src="styles/legend/proj_kpmaakaabel_2_27.png" /> proj_kpmaakaabel_2'
            });
var format_proj_alajaam_28 = new ol.format.GeoJSON();
var features_proj_alajaam_28 = format_proj_alajaam_28.readFeatures(json_proj_alajaam_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_alajaam_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_alajaam_28.addFeatures(features_proj_alajaam_28);
var lyr_proj_alajaam_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_alajaam_28,
maxResolution:0.7001116538065492,
 
                style: style_proj_alajaam_28,
                popuplayertitle: 'proj_alajaam',
                interactive: false,
                title: '<img src="styles/legend/proj_alajaam_28.png" /> proj_alajaam'
            });
var format_proj_tv_lk_29 = new ol.format.GeoJSON();
var features_proj_tv_lk_29 = format_proj_tv_lk_29.readFeatures(json_proj_tv_lk_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_tv_lk_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_tv_lk_29.addFeatures(features_proj_tv_lk_29);
var lyr_proj_tv_lk_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_tv_lk_29,
maxResolution:0.7001116538065492,
 
                style: style_proj_tv_lk_29,
                popuplayertitle: 'proj_tv_lk',
                interactive: false,
                title: '<img src="styles/legend/proj_tv_lk_29.png" /> proj_tv_lk'
            });
var format_proj_tv_mast_30 = new ol.format.GeoJSON();
var features_proj_tv_mast_30 = format_proj_tv_mast_30.readFeatures(json_proj_tv_mast_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_tv_mast_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_tv_mast_30.addFeatures(features_proj_tv_mast_30);
var lyr_proj_tv_mast_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_tv_mast_30,
maxResolution:0.28004466152261964,
 
                style: style_proj_tv_mast_30,
                popuplayertitle: 'proj_tv_mast',
                interactive: false,
                title: '<img src="styles/legend/proj_tv_mast_30.png" /> proj_tv_mast'
            });
var format_proj_tv_mk_31 = new ol.format.GeoJSON();
var features_proj_tv_mk_31 = format_proj_tv_mk_31.readFeatures(json_proj_tv_mk_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_proj_tv_mk_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proj_tv_mk_31.addFeatures(features_proj_tv_mk_31);
var lyr_proj_tv_mk_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proj_tv_mk_31,
maxResolution:0.28004466152261964,
 
                style: style_proj_tv_mk_31,
                popuplayertitle: 'proj_tv_mk',
                interactive: false,
                title: '<img src="styles/legend/proj_tv_mk_31.png" /> proj_tv_mk'
            });
var format_projektiala_piir_32 = new ol.format.GeoJSON();
var features_projektiala_piir_32 = format_projektiala_piir_32.readFeatures(json_projektiala_piir_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3301'});
var jsonSource_projektiala_piir_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_projektiala_piir_32.addFeatures(features_projektiala_piir_32);
var lyr_projektiala_piir_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_projektiala_piir_32, 
                style: style_projektiala_piir_32,
                popuplayertitle: 'projektiala_piir',
                interactive: false,
                title: '<img src="styles/legend/projektiala_piir_32.png" /> projektiala_piir'
            });
var group_Tnavavalgustus = new ol.layer.Group({
                                layers: [lyr_proj_tv_lk_29,lyr_proj_tv_mast_30,lyr_proj_tv_mk_31,],
                                fold: 'close',
                                title: 'Tänavavalgustus'});
var group_Krgepinge = new ol.layer.Group({
                                layers: [lyr_proj_kpmaakaabel_2_27,lyr_proj_alajaam_28,],
                                fold: 'close',
                                title: 'Kõrgepinge'});
var group_Madalpinge = new ol.layer.Group({
                                layers: [lyr_proj_mp_mk_22,lyr_proj_mp_kaev_23,lyr_proj_mp_rt_24,lyr_proj_mp_lp_25,lyr_proj_mp_lpreserv_26,],
                                fold: 'close',
                                title: 'Madalpinge'});
var group_proj_vesi_hydrandid = new ol.layer.Group({
                                layers: [lyr_proj_vesi_hydr200_20,lyr_proj_vesi_hydrant_21,],
                                fold: 'close',
                                title: 'proj_vesi_hydrandid'});
var group_Veevarustus = new ol.layer.Group({
                                layers: [lyr_proj_vesi_trass_18,lyr_proj_vesi_lp_19,],
                                fold: 'close',
                                title: 'Veevarustus'});
var group_Kanalisatsioon = new ol.layer.Group({
                                layers: [lyr_proj_kanal_survetrass_15,lyr_proj_kanal_isevoolne_16,lyr_proj_kanal_lp_17,],
                                fold: 'close',
                                title: 'Kanalisatsioon'});
var group_proj_kanal_pumpla = new ol.layer.Group({
                                layers: [lyr_proj_kanal_survepumpla_13,lyr_proj_kanal_pumplakuja_14,],
                                fold: 'close',
                                title: 'proj_kanal_pumpla'});
var group_Sidevarustus = new ol.layer.Group({
                                layers: [lyr_proj_side_multitoru_11,lyr_proj_side_lp_12,],
                                fold: 'close',
                                title: 'Sidevarustus'});
var group_teed_shape = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'teed_shape'});
var group_Detailplaneering = new ol.layer.Group({
                                layers: [lyr_DP_hoonestusala_krunt_7,lyr_DP_hoonestusala_piir_8,lyr_DP_planala_9,lyr_DP_juurdepaaskrunt_10,],
                                fold: 'close',
                                title: 'Detailplaneering'});
var group_DP_krundipiir = new ol.layer.Group({
                                layers: [lyr_DP_krundipiir_alavline_6,],
                                fold: 'close',
                                title: 'DP_krundipiir'});
var group_Kataster = new ol.layer.Group({
                                layers: [lyr_Krundiinfo_5,],
                                fold: 'open',
                                title: 'Kataster'});
var group_Projekteeritudteed = new ol.layer.Group({
                                layers: [lyr_proj_kraav_2,lyr_proj_tee_piirjooned_3,lyr_proj_tee_tahis_4,],
                                fold: 'close',
                                title: 'Projekteeritud teed'});
var group_teeduus = new ol.layer.Group({
                                layers: [lyr_Lombatee_1,],
                                fold: 'close',
                                title: 'teed uus'});

lyr_Ortofoto_0.setVisible(true);lyr_Lombatee_1.setVisible(true);lyr_proj_kraav_2.setVisible(true);lyr_proj_tee_piirjooned_3.setVisible(true);lyr_proj_tee_tahis_4.setVisible(true);lyr_Krundiinfo_5.setVisible(true);lyr_DP_krundipiir_alavline_6.setVisible(true);lyr_DP_hoonestusala_krunt_7.setVisible(true);lyr_DP_hoonestusala_piir_8.setVisible(true);lyr_DP_planala_9.setVisible(true);lyr_DP_juurdepaaskrunt_10.setVisible(true);lyr_proj_side_multitoru_11.setVisible(true);lyr_proj_side_lp_12.setVisible(true);lyr_proj_kanal_survepumpla_13.setVisible(true);lyr_proj_kanal_pumplakuja_14.setVisible(true);lyr_proj_kanal_survetrass_15.setVisible(true);lyr_proj_kanal_isevoolne_16.setVisible(true);lyr_proj_kanal_lp_17.setVisible(true);lyr_proj_vesi_trass_18.setVisible(true);lyr_proj_vesi_lp_19.setVisible(true);lyr_proj_vesi_hydr200_20.setVisible(true);lyr_proj_vesi_hydrant_21.setVisible(true);lyr_proj_mp_mk_22.setVisible(true);lyr_proj_mp_kaev_23.setVisible(true);lyr_proj_mp_rt_24.setVisible(true);lyr_proj_mp_lp_25.setVisible(true);lyr_proj_mp_lpreserv_26.setVisible(true);lyr_proj_kpmaakaabel_2_27.setVisible(true);lyr_proj_alajaam_28.setVisible(true);lyr_proj_tv_lk_29.setVisible(true);lyr_proj_tv_mast_30.setVisible(true);lyr_proj_tv_mk_31.setVisible(true);lyr_projektiala_piir_32.setVisible(true);
var layersList = [lyr_Ortofoto_0,group_teeduus,group_Projekteeritudteed,group_Kataster,group_DP_krundipiir,group_Detailplaneering,group_Sidevarustus,group_proj_kanal_pumpla,group_Kanalisatsioon,group_Veevarustus,group_proj_vesi_hydrandid,group_Madalpinge,group_Krgepinge,group_Tnavavalgustus,lyr_projektiala_piir_32];
lyr_Lombatee_1.set('fieldAliases', {'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHand': 'EntityHand', 'Text': 'Text', });
lyr_proj_kraav_2.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_tee_piirjooned_3.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_tee_tahis_4.set('fieldAliases', {'Layer': 'Layer', 'path': 'path', });
lyr_Krundiinfo_5.set('fieldAliases', {'fid': 'fid', 'tunnus': 'tunnus', 'hkood': 'hkood', 'mk_nimi': 'mk_nimi', 'ov_nimi': 'ov_nimi', 'ay_nimi': 'ay_nimi', 'l_aadress': 'l_aadress', 'registr': 'registr', 'muudet': 'muudet', 'siht1': 'siht1', 'siht2': 'siht2', 'siht3': 'siht3', 'so_prts1': 'so_prts1', 'so_prts2': 'so_prts2', 'so_prts3': 'so_prts3', 'pindala': 'pindala', 'haritav': 'haritav', 'rohumaa': 'rohumaa', 'mets': 'mets', 'ouemaa': 'ouemaa', 'muumaa': 'muumaa', 'kinnistu': 'kinnistu', 'muutpohjus': 'muutpohjus', 'omvorm': 'omvorm', 'maks_hind': 'maks_hind', 'marked': 'marked', 'ads_oid': 'ads_oid', 'adob_id': 'adob_id', 'oiguslik_a': 'oiguslik_a', 'eksport': 'eksport', 'id': 'id', 'oiguslik_alus': 'oiguslik_alus', 'omanik': 'omanik', 'hoon6': 'hoon6', 'sundv': 'sundv', 'sundv_vid': 'sundv_vid', 'layer': 'layer', 'path': 'path', });
lyr_DP_krundipiir_alavline_6.set('fieldAliases', {'Layer': 'Layer', });
lyr_DP_hoonestusala_krunt_7.set('fieldAliases', {'fid': 'fid', 'tunnus': 'tunnus', 'hkood': 'hkood', 'mk_nimi': 'mk_nimi', 'ov_nimi': 'ov_nimi', 'ay_nimi': 'ay_nimi', 'l_aadress': 'l_aadress', 'registr': 'registr', 'muudet': 'muudet', 'siht1': 'siht1', 'siht2': 'siht2', 'siht3': 'siht3', 'so_prts1': 'so_prts1', 'so_prts2': 'so_prts2', 'so_prts3': 'so_prts3', 'pindala': 'pindala', 'haritav': 'haritav', 'rohumaa': 'rohumaa', 'mets': 'mets', 'ouemaa': 'ouemaa', 'muumaa': 'muumaa', 'kinnistu': 'kinnistu', 'muutpohjus': 'muutpohjus', 'omvorm': 'omvorm', 'maks_hind': 'maks_hind', 'marked': 'marked', 'ads_oid': 'ads_oid', 'adob_id': 'adob_id', 'oiguslik_a': 'oiguslik_a', 'eksport': 'eksport', 'id': 'id', 'oiguslik¬': 'oiguslik¬', 'omanik': 'omanik', 'hoon6': 'hoon6', 'sundv': 'sundv', 'sundv_vid': 'sundv_vid', 'layer': 'layer', 'path': 'path', 'Layer_2': 'Layer_2', });
lyr_DP_hoonestusala_piir_8.set('fieldAliases', {'Layer': 'Layer', });
lyr_DP_planala_9.set('fieldAliases', {'Layer': 'Layer', });
lyr_DP_juurdepaaskrunt_10.set('fieldAliases', {'id': 'id', });
lyr_proj_side_multitoru_11.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_side_lp_12.set('fieldAliases', {'id': 'id', });
lyr_proj_kanal_survepumpla_13.set('fieldAliases', {'id': 'id', });
lyr_proj_kanal_pumplakuja_14.set('fieldAliases', {'id': 'id', });
lyr_proj_kanal_survetrass_15.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_kanal_isevoolne_16.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_kanal_lp_17.set('fieldAliases', {'id': 'id', });
lyr_proj_vesi_trass_18.set('fieldAliases', {'Layer': 'Layer', 'EntityHand': 'EntityHand', });
lyr_proj_vesi_lp_19.set('fieldAliases', {'id': 'id', });
lyr_proj_vesi_hydr200_20.set('fieldAliases', {'id': 'id', });
lyr_proj_vesi_hydrant_21.set('fieldAliases', {'id': 'id', });
lyr_proj_mp_mk_22.set('fieldAliases', {'Layer': 'Layer', 'path': 'path', });
lyr_proj_mp_kaev_23.set('fieldAliases', {'TYYP': 'TYYP', 'NIMETUS': 'NIMETUS', 'ID': 'ID', });
lyr_proj_mp_rt_24.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_mp_lp_25.set('fieldAliases', {'id': 'id', });
lyr_proj_mp_lpreserv_26.set('fieldAliases', {'id': 'id', });
lyr_proj_kpmaakaabel_2_27.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_alajaam_28.set('fieldAliases', {'id': 'id', });
lyr_proj_tv_lk_29.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_tv_mast_30.set('fieldAliases', {'Layer': 'Layer', });
lyr_proj_tv_mk_31.set('fieldAliases', {'Layer': 'Layer', });
lyr_projektiala_piir_32.set('fieldAliases', {'fid': 'fid', 'tunnus': 'tunnus', 'hkood': 'hkood', 'mk_nimi': 'mk_nimi', 'ov_nimi': 'ov_nimi', 'ay_nimi': 'ay_nimi', 'l_aadress': 'l_aadress', 'registr': 'registr', 'muudet': 'muudet', 'siht1': 'siht1', 'siht2': 'siht2', 'siht3': 'siht3', 'so_prts1': 'so_prts1', 'so_prts2': 'so_prts2', 'so_prts3': 'so_prts3', 'pindala': 'pindala', 'haritav': 'haritav', 'rohumaa': 'rohumaa', 'mets': 'mets', 'ouemaa': 'ouemaa', 'muumaa': 'muumaa', 'kinnistu': 'kinnistu', 'muutpohjus': 'muutpohjus', 'omvorm': 'omvorm', 'maks_hind': 'maks_hind', 'marked': 'marked', 'ads_oid': 'ads_oid', 'adob_id': 'adob_id', 'oiguslik_a': 'oiguslik_a', 'eksport': 'eksport', 'id': 'id', 'oiguslik¬': 'oiguslik¬', 'omanik': 'omanik', 'hoon6': 'hoon6', 'sundv': 'sundv', 'sundv_vid': 'sundv_vid', 'layer': 'layer', 'path': 'path', });
lyr_Lombatee_1.set('fieldImages', {'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHand': '', 'Text': '', });
lyr_proj_kraav_2.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_tee_piirjooned_3.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_tee_tahis_4.set('fieldImages', {'Layer': '', 'path': '', });
lyr_Krundiinfo_5.set('fieldImages', {'fid': '', 'tunnus': '', 'hkood': '', 'mk_nimi': '', 'ov_nimi': '', 'ay_nimi': '', 'l_aadress': '', 'registr': '', 'muudet': '', 'siht1': '', 'siht2': '', 'siht3': '', 'so_prts1': '', 'so_prts2': '', 'so_prts3': '', 'pindala': '', 'haritav': '', 'rohumaa': '', 'mets': '', 'ouemaa': '', 'muumaa': '', 'kinnistu': '', 'muutpohjus': '', 'omvorm': '', 'maks_hind': '', 'marked': '', 'ads_oid': '', 'adob_id': '', 'oiguslik_a': '', 'eksport': '', 'id': '', 'oiguslik_alus': '', 'omanik': '', 'hoon6': '', 'sundv': '', 'sundv_vid': '', 'layer': '', 'path': '', });
lyr_DP_krundipiir_alavline_6.set('fieldImages', {'Layer': '', });
lyr_DP_hoonestusala_krunt_7.set('fieldImages', {'fid': '', 'tunnus': '', 'hkood': '', 'mk_nimi': '', 'ov_nimi': '', 'ay_nimi': '', 'l_aadress': '', 'registr': '', 'muudet': '', 'siht1': '', 'siht2': '', 'siht3': '', 'so_prts1': '', 'so_prts2': '', 'so_prts3': '', 'pindala': '', 'haritav': '', 'rohumaa': '', 'mets': '', 'ouemaa': '', 'muumaa': '', 'kinnistu': '', 'muutpohjus': '', 'omvorm': '', 'maks_hind': '', 'marked': '', 'ads_oid': '', 'adob_id': '', 'oiguslik_a': '', 'eksport': '', 'id': '', 'oiguslik¬': '', 'omanik': '', 'hoon6': '', 'sundv': '', 'sundv_vid': '', 'layer': '', 'path': '', 'Layer_2': '', });
lyr_DP_hoonestusala_piir_8.set('fieldImages', {'Layer': '', });
lyr_DP_planala_9.set('fieldImages', {'Layer': '', });
lyr_DP_juurdepaaskrunt_10.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_side_multitoru_11.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_side_lp_12.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_kanal_survepumpla_13.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_kanal_pumplakuja_14.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_kanal_survetrass_15.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_kanal_isevoolne_16.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_kanal_lp_17.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_vesi_trass_18.set('fieldImages', {'Layer': 'TextEdit', 'EntityHand': 'TextEdit', });
lyr_proj_vesi_lp_19.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_vesi_hydr200_20.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_vesi_hydrant_21.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_mp_mk_22.set('fieldImages', {'Layer': 'TextEdit', 'path': 'TextEdit', });
lyr_proj_mp_kaev_23.set('fieldImages', {'TYYP': 'TextEdit', 'NIMETUS': 'TextEdit', 'ID': 'TextEdit', });
lyr_proj_mp_rt_24.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_mp_lp_25.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_mp_lpreserv_26.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_kpmaakaabel_2_27.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_alajaam_28.set('fieldImages', {'id': 'TextEdit', });
lyr_proj_tv_lk_29.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_tv_mast_30.set('fieldImages', {'Layer': 'TextEdit', });
lyr_proj_tv_mk_31.set('fieldImages', {'Layer': 'TextEdit', });
lyr_projektiala_piir_32.set('fieldImages', {'fid': '', 'tunnus': '', 'hkood': '', 'mk_nimi': '', 'ov_nimi': '', 'ay_nimi': '', 'l_aadress': '', 'registr': '', 'muudet': '', 'siht1': '', 'siht2': '', 'siht3': '', 'so_prts1': '', 'so_prts2': '', 'so_prts3': '', 'pindala': '', 'haritav': '', 'rohumaa': '', 'mets': '', 'ouemaa': '', 'muumaa': '', 'kinnistu': '', 'muutpohjus': '', 'omvorm': '', 'maks_hind': '', 'marked': '', 'ads_oid': '', 'adob_id': '', 'oiguslik_a': '', 'eksport': '', 'id': '', 'oiguslik¬': '', 'omanik': '', 'hoon6': '', 'sundv': '', 'sundv_vid': '', 'layer': '', 'path': '', });
lyr_Lombatee_1.set('fieldLabels', {'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHand': 'no label', 'Text': 'no label', });
lyr_proj_kraav_2.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_tee_piirjooned_3.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_tee_tahis_4.set('fieldLabels', {'Layer': 'no label', 'path': 'no label', });
lyr_Krundiinfo_5.set('fieldLabels', {'fid': 'hidden field', 'tunnus': 'inline label - visible with data', 'hkood': 'hidden field', 'mk_nimi': 'hidden field', 'ov_nimi': 'hidden field', 'ay_nimi': 'hidden field', 'l_aadress': 'inline label - visible with data', 'registr': 'hidden field', 'muudet': 'hidden field', 'siht1': 'inline label - visible with data', 'siht2': 'inline label - visible with data', 'siht3': 'hidden field', 'so_prts1': 'inline label - visible with data', 'so_prts2': 'inline label - visible with data', 'so_prts3': 'header label - visible with data', 'pindala': 'inline label - visible with data', 'haritav': 'hidden field', 'rohumaa': 'hidden field', 'mets': 'hidden field', 'ouemaa': 'hidden field', 'muumaa': 'hidden field', 'kinnistu': 'hidden field', 'muutpohjus': 'hidden field', 'omvorm': 'inline label - visible with data', 'maks_hind': 'hidden field', 'marked': 'hidden field', 'ads_oid': 'hidden field', 'adob_id': 'hidden field', 'oiguslik_a': 'hidden field', 'eksport': 'hidden field', 'id': 'hidden field', 'oiguslik_alus': 'hidden field', 'omanik': 'hidden field', 'hoon6': 'hidden field', 'sundv': 'hidden field', 'sundv_vid': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_DP_krundipiir_alavline_6.set('fieldLabels', {'Layer': 'no label', });
lyr_DP_hoonestusala_krunt_7.set('fieldLabels', {'fid': 'no label', 'tunnus': 'no label', 'hkood': 'no label', 'mk_nimi': 'no label', 'ov_nimi': 'no label', 'ay_nimi': 'no label', 'l_aadress': 'no label', 'registr': 'no label', 'muudet': 'no label', 'siht1': 'no label', 'siht2': 'no label', 'siht3': 'no label', 'so_prts1': 'no label', 'so_prts2': 'no label', 'so_prts3': 'no label', 'pindala': 'no label', 'haritav': 'no label', 'rohumaa': 'no label', 'mets': 'no label', 'ouemaa': 'no label', 'muumaa': 'no label', 'kinnistu': 'no label', 'muutpohjus': 'no label', 'omvorm': 'no label', 'maks_hind': 'no label', 'marked': 'no label', 'ads_oid': 'no label', 'adob_id': 'no label', 'oiguslik_a': 'no label', 'eksport': 'no label', 'id': 'no label', 'oiguslik¬': 'no label', 'omanik': 'no label', 'hoon6': 'no label', 'sundv': 'no label', 'sundv_vid': 'no label', 'layer': 'no label', 'path': 'no label', 'Layer_2': 'no label', });
lyr_DP_hoonestusala_piir_8.set('fieldLabels', {'Layer': 'no label', });
lyr_DP_planala_9.set('fieldLabels', {'Layer': 'no label', });
lyr_DP_juurdepaaskrunt_10.set('fieldLabels', {'id': 'no label', });
lyr_proj_side_multitoru_11.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_side_lp_12.set('fieldLabels', {'id': 'no label', });
lyr_proj_kanal_survepumpla_13.set('fieldLabels', {'id': 'no label', });
lyr_proj_kanal_pumplakuja_14.set('fieldLabels', {'id': 'no label', });
lyr_proj_kanal_survetrass_15.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_kanal_isevoolne_16.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_kanal_lp_17.set('fieldLabels', {'id': 'no label', });
lyr_proj_vesi_trass_18.set('fieldLabels', {'Layer': 'no label', 'EntityHand': 'no label', });
lyr_proj_vesi_lp_19.set('fieldLabels', {'id': 'no label', });
lyr_proj_vesi_hydr200_20.set('fieldLabels', {'id': 'no label', });
lyr_proj_vesi_hydrant_21.set('fieldLabels', {'id': 'no label', });
lyr_proj_mp_mk_22.set('fieldLabels', {'Layer': 'no label', 'path': 'no label', });
lyr_proj_mp_kaev_23.set('fieldLabels', {'TYYP': 'no label', 'NIMETUS': 'no label', 'ID': 'no label', });
lyr_proj_mp_rt_24.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_mp_lp_25.set('fieldLabels', {'id': 'no label', });
lyr_proj_mp_lpreserv_26.set('fieldLabels', {'id': 'no label', });
lyr_proj_kpmaakaabel_2_27.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_alajaam_28.set('fieldLabels', {'id': 'no label', });
lyr_proj_tv_lk_29.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_tv_mast_30.set('fieldLabels', {'Layer': 'no label', });
lyr_proj_tv_mk_31.set('fieldLabels', {'Layer': 'no label', });
lyr_projektiala_piir_32.set('fieldLabels', {'fid': 'no label', 'tunnus': 'no label', 'hkood': 'no label', 'mk_nimi': 'no label', 'ov_nimi': 'no label', 'ay_nimi': 'no label', 'l_aadress': 'no label', 'registr': 'no label', 'muudet': 'no label', 'siht1': 'no label', 'siht2': 'no label', 'siht3': 'no label', 'so_prts1': 'no label', 'so_prts2': 'no label', 'so_prts3': 'no label', 'pindala': 'no label', 'haritav': 'no label', 'rohumaa': 'no label', 'mets': 'no label', 'ouemaa': 'no label', 'muumaa': 'no label', 'kinnistu': 'no label', 'muutpohjus': 'no label', 'omvorm': 'no label', 'maks_hind': 'no label', 'marked': 'no label', 'ads_oid': 'no label', 'adob_id': 'no label', 'oiguslik_a': 'no label', 'eksport': 'no label', 'id': 'no label', 'oiguslik¬': 'no label', 'omanik': 'no label', 'hoon6': 'no label', 'sundv': 'no label', 'sundv_vid': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_projektiala_piir_32.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});