_declareType_6(
  "SuperColliderSynthesiserStatusMonitor",
  false,
  "SuperColliderSynthesiserStatusMonitor",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(
  ["SuperColliderSynthesiserStatusMonitor"],
  "SuperColliderSynthesiserStatusMonitor",
  [[
    ["openIn"],
    ["self", "smallKansas", "event"],
    "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlsZXQgdGV4dEVkaXRvciA9IHNtYWxsS2Fuc2FzLlRleHRFZGl0b3IoCgkJCXNlbGYudGl0bGUsCgkJCSd0ZXh0L2h0bWwnLAoJCQknLS0tJwoJCSk7CgkJbGV0IGZyYW1lID0gc21hbGxLYW5zYXMuYWRkRnJhbWVXaXRoQW5pbWF0b3IodGV4dEVkaXRvciwgZXZlbnQsIDEpIHsKCQkJdGV4dEVkaXRvci5zZXRFZGl0b3JUZXh0KAoJCQkJc3lzdGVtLnNjU3ludGguaXNDb25uZWN0ZWQuaWYgewoJCQkJCVRhYmxlKAoJCQkJCQlzeXN0ZW0uc2NTeW50aC5zdGF0dXMuYXNzb2NpYXRpb25zLmNvbGxlY3QoCgkJCQkJCQlrZXlBbmRWYWx1ZS8xCgkJCQkJCSkKCQkJCQkpLmh0bWxTdHJpbmcKCQkJCX0gewoJCQkJCSctLS0nCgkJCQl9CgkJCSkKCQl9OwoJCXRleHRFZGl0b3IuZWRpdGFibGUgOj0gZmFsc2U7CgkJZnJhbWUub3V0ZXJFbGVtZW50LnN0eWxlLnNldFByb3BlcnRpZXMoKGhlaWdodDogJzE0ZW0nLCB3aWR0aDogJzE4ZW0nKSk7CgkJZnJhbWUKCX0=",
    sl.annotateFunction(function (_self, _smallKansas, _event) {
      /* Statements */
      let _textEditor = _TextEditor_4(
        _smallKansas,
        _title_1(_self),
        "text/html",
        "---",
      );
      let _frame = _addFrameWithAnimator_5(
        _smallKansas,
        _textEditor,
        _event,
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _setEditorText_2(
            _textEditor,
            _if_3(
              _isConnected_1(_scSynth_1(_system)),
              sl.annotateFunction(function () {
                /* Statements */
                return _htmlString_1(
                  _Table_1(
                    _collect_2(
                      _associations_1(_status_1(_scSynth_1(_system))),
                      _keyAndValue_1,
                    ),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return "---";
              }, []),
            ),
          );
        }, []),
      );
      _editableMutateInPlace_2(_textEditor, false);
      _setProperties_2(
        _style_1(_outerElement_1(_frame)),
        _Record_1([["height", "14em"], ["width", "18em"]]),
      );
      return _frame;
    }, ["self", "smallKansas", "event"]),
  ], [
    ["title"],
    ["self"],
    "eyA6c2VsZiB8CgkJJ1N1cGVyQ29sbGlkZXIgU3ludGhlc2lzZXIgU3RhdHVzIE1vbml0b3InCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return "SuperCollider Synthesiser Status Monitor";
    }, ["self"]),
  ]],
);
