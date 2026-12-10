/*  Requires: SmallKansas TextEditor  */

_declareMethodList_3(["SmallKansas"], "HelpTextViewer", [[
  ["helpTextFor"],
  ["self", "topic", "event"],
  "eyA6c2VsZiA6dG9waWMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknSGVscEluZGV4JwoJCSkudGhlbiB7IDpoZWxwSW5kZXggfAoJCQloZWxwSW5kZXguZmV0Y2hGb3IodG9waWMpLnRoZW4geyA6YVN0cmluZyB8CgkJCQlhU3RyaW5nLmlmTm90TmlsIHsKCQkJCQlzZWxmLmhlbHBUZXh0Vmlld2VyKGV2ZW50KS5zdWJqZWN0LnNldEVkaXRvclRleHQoYVN0cmluZykKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _topic, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "HelpIndex"),
      sl.annotateFunction(function (_helpIndex) {
        /* Statements */
        return _then_2(
          _fetchFor_2(_helpIndex, _topic),
          sl.annotateFunction(function (_aString) {
            /* Statements */
            return _ifNotNil_2(
              _aString,
              sl.annotateFunction(function () {
                /* Statements */
                return _setEditorText_2(
                  _subject_1(_helpTextViewer_2(_self, _event)),
                  _aString,
                );
              }, []),
            );
          }, ["aString"]),
        );
      }, ["helpIndex"]),
    );
  }, ["self", "topic", "event"]),
], [
  ["helpTextViewer"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCXNlbGYuZnJhbWVTZXQuZGV0ZWN0SWZOb25lIHsgOmVhY2ggfAoJCQllYWNoLnRpdGxlID0gJ0hlbHAgVGV4dCBWaWV3ZXInCgkJfSB7CgkJCWxldCBlZGl0b3IgPSBzZWxmLlRleHRFZGl0b3IoJ0hlbHAgVGV4dCBWaWV3ZXInLCAndGV4dC9tYXJrZG93bicsICcnKTsKCQkJc2VsZi5hZGRGcmFtZShlZGl0b3IsIGV2ZW50KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    return _detectIfNone_3(
      _frameSet_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_title_1(_each), "Help Text Viewer");
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        let _editor = _TextEditor_4(
          _self,
          "Help Text Viewer",
          "text/markdown",
          "",
        );
        return _addFrame_3(_self, _editor, _event);
      }, []),
    );
  }, ["self", "event"]),
]]);
