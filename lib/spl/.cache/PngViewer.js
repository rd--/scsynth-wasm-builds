/*  Requires: ImageViewer SmallKansas  */

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "PngViewer",
  "PngViewer",
  ["self", "title", "pngData"],
  sl.annotateFunction(function (_self, _title, _pngData) {
    /* Statements */
    let _url = _createObjectUrl_1(_pngData);
    return _onClose_2(
      _addFrame_3(_self, _ImageViewer_2(_title, _url), null),
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _revokeObjectUrl_1(_url);
      }, ["unused"]),
    );
  }, ["self", "title", "pngData"]),
  "{ :self :title :pngData |\n\t\tlet url = pngData.createObjectUrl;\n\t\tself.addFrame(ImageViewer(title, url), nil).onClose { :unused |\n\t\t\turl.revokeObjectUrl\n\t\t}\n\t}",
);
