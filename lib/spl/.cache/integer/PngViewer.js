/*  Requires: ImageViewer SmallKansas  */

_declareMethodList_3(["SmallKansas"], "PngViewer", [[
  ["PngViewer"],
  ["self", "title", "pngData"],
  "eyA6c2VsZiA6dGl0bGUgOnBuZ0RhdGEgfAoJCWxldCB1cmwgPSBwbmdEYXRhLmNyZWF0ZU9iamVjdFVybDsKCQlzZWxmLmFkZEZyYW1lKEltYWdlVmlld2VyKHRpdGxlLCB1cmwpLCBuaWwpLm9uQ2xvc2UgeyA6dW51c2VkIHwKCQkJdXJsLnJldm9rZU9iamVjdFVybAoJCX0KCX0=",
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
]]);
