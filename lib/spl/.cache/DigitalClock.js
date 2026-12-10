/*  Requires: SmallKansas  */

_declareType_6(
  "DigitalClock",
  false,
  "DigitalClock",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["DigitalClock"], "DigitalClock", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlsZXQgZ2V0VGltZSA9IHsKCQkJc3lzdGVtLm5vdy5EYXRlQW5kVGltZS5sb2NhbGVUaW1lU3RyaW5nKCdlbi1VUycpCgkJfTsKCQlsZXQgdGV4dEVkaXRvciA9IHNtYWxsS2Fuc2FzLlRleHRFZGl0b3IoCgkJCSdEaWdpdGFsIENsb2NrJywKCQkJJ3RleHQvcGxhaW4nLAoJCQlnZXRUaW1lKCkKCQkpOwoJCWxldCBmcmFtZSA9IHNtYWxsS2Fuc2FzLmFkZEZyYW1lV2l0aEFuaW1hdG9yKHRleHRFZGl0b3IsIGV2ZW50LCAxKSB7CgkJCXRleHRFZGl0b3Iuc2V0RWRpdG9yVGV4dChnZXRUaW1lKCkpCgkJfTsKCQl0ZXh0RWRpdG9yLmVkaXRhYmxlIDo9IGZhbHNlOwoJCWZyYW1lLm91dGVyRWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0aWVzKAoJCQkoCgkJCQloZWlnaHQ6ICcxZW0nLAoJCQkJd2lkdGg6ICcxOGVtJwoJCQkpCgkJKTsKCQlmcmFtZQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    let _getTime_0 = sl.annotateFunction(function () {
      /* Statements */
      return _localeTimeString_2(_DateAndTime_1(_now_1(_system)), "en-US");
    }, []);
    sl.splArityCheck(_getTime_0, 0, "Initializer: _getTime_0");
    let _textEditor = _TextEditor_4(
      _smallKansas,
      "Digital Clock",
      "text/plain",
      _getTime_0(),
    );
    let _frame = _addFrameWithAnimator_5(
      _smallKansas,
      _textEditor,
      _event,
      1n,
      sl.annotateFunction(function () {
        /* Statements */
        return _setEditorText_2(_textEditor, _getTime_0());
      }, []),
    );
    _editableMutateInPlace_2(_textEditor, false);
    _setProperties_2(
      _style_1(_outerElement_1(_frame)),
      _Record_1([["height", "1em"], ["width", "18em"]]),
    );
    return _frame;
  }, ["self", "smallKansas", "event"]),
]]);
_declareMethodList_3(["Void"], "DigitalClock", [[
  ["DigitalClock"],
  [],
  "ewoJCW5ld0RpZ2l0YWxDbG9jaygpCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _newDigitalClock_0();
  }, []),
]]);
