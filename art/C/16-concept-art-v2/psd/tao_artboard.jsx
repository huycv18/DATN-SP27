// Mở <TEN>-nhap.psd, đổi mỗi nhóm ngoài cùng thành một artboard nền trong suốt, lưu ra <TEN>.psd
// Chạy: var TEN = "boi-canh-tach-nen"; $.evalFile("<đường dẫn file này>")   không đặt TEN thì làm nhân vật
#target photoshop
app.displayDialogs = DialogModes.NO;
app.preferences.rulerUnits = Units.PIXELS;
if (typeof TEN == "undefined") var TEN = "the-novent-nhan-vat";
var goc = File($.fileName).parent;
var doc = app.open(new File(goc + "/" + TEN + "-nhap.psd"));
var ten = [], i;
for (i = 0; i < doc.layerSets.length; i++) ten.push(doc.layerSets[i].name);
for (i = 0; i < ten.length; i++) {
    var n = doc.layerSets.getByName(ten[i]), b = n.layers[n.layers.length - 1].bounds; // lớp Nền là khung
    doc.activeLayer = n;
    var d = new ActionDescriptor(), r = new ActionReference(), f = new ActionReference(), k = new ActionDescriptor();
    r.putClass(stringIDToTypeID("artboardSection"));
    d.putReference(charIDToTypeID("null"), r);
    f.putEnumerated(charIDToTypeID("Lyr "), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
    d.putReference(charIDToTypeID("From"), f);
    var c = ["Top ", "Left", "Btom", "Rght"], v = [b[1], b[0], b[3], b[2]];
    for (var j = 0; j < 4; j++) k.putDouble(charIDToTypeID(c[j]), v[j].as("px"));
    d.putObject(stringIDToTypeID("artboardRect"), stringIDToTypeID("classFloatRect"), k);
    executeAction(charIDToTypeID("Mk  "), d, DialogModes.NO);
    doc.activeLayer.name = ten[i];
    d = new ActionDescriptor(); k = new ActionDescriptor(); r = new ActionReference();
    r.putEnumerated(charIDToTypeID("Lyr "), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
    d.putReference(charIDToTypeID("null"), r);
    k.putInteger(stringIDToTypeID("artboardBackgroundType"), 3); // 3 là trong suốt
    d.putObject(stringIDToTypeID("artboard"), stringIDToTypeID("artboard"), k);
    executeAction(stringIDToTypeID("editArtboardEvent"), d, DialogModes.NO);
}
while (doc.channels.length > 3) doc.channels[3].remove(); // kênh alpha thừa của bản nháp
var o = new PhotoshopSaveOptions();
o.layers = true; o.embedColorProfile = true;
doc.saveAs(new File(goc + "/" + TEN + ".psd"), o, false);
ten.join(", ") + " | " + doc.width + " x " + doc.height;
