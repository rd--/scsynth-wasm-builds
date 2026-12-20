/*  Requires: SmallKansas  */

_declareType_6("ColumnBrowser", false, "ColumnBrowser", ["@Object", "@View"], [
  "smallKansas",
  "browserPane",
  "columnsPane",
  "previewPane",
  "textEditor",
  "numberOfColumns",
  "columnLists",
  "statusPane",
  "statusText",
  "title",
], null);
_declareMethodList_3(["ColumnBrowser"], "ColumnBrowser", [[
  ["addKeyBindings"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudGV4dEVkaXRvci5hZGRLZXlCaW5kaW5ncyhzZWxmLnRleHRFZGl0b3IuYUZ1bmN0aW9uKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _addKeyBindings_2(
      _textEditor_1(_self),
      _aFunction_1(_textEditor_1(_self)),
    );
  },
], [
  ["columnEdited"],
  ["self", "index", "onChange/2"],
  "eyA6c2VsZiA6aW5kZXggOm9uQ2hhbmdlLzIgfAoJCWxldCBuZXh0ID0gc2VsZi5vbkNoYW5nZShzZWxmLnBhdGhVcFRvKGluZGV4KSk7CgkJKGluZGV4ID0gc2VsZi5udW1iZXJPZkNvbHVtbnMpLmlmIHsKCQkJbmV4dC50aGVuIHsgOnZpZXcgfAoJCQkJc2VsZi50ZXh0RWRpdG9yLnNldEVkaXRvclRleHQodmlldy5kaXNwbGF5U3RyaW5nKQoJCQl9CgkJfSB7CgkJCXNlbGYudGV4dEVkaXRvci5zZXRFZGl0b3JUZXh0KCcnKTsKCQkJMS50b0RvKHNlbGYubnVtYmVyT2ZDb2x1bW5zIC0gaW5kZXggLSAxKSB7IDplYWNoIHwKCQkJCXNlbGYuY29sdW1uTGlzdHNbaW5kZXggKyBlYWNoICsgMV0uc2VsZWN0LnJlbW92ZUFsbCEKCQkJfTsKCQkJc2VsZi5zZXRDb2x1bW5FbnRyaWVzKGluZGV4ICsgMSwgbmV4dCkKCQl9Cgl9",
  function (_self, _index, _onChange_2) {
    sl.splArityCheck(
      _onChange_2,
      2,
      "Function definition: _self, _index, _onChange_2",
    );

    let _next = _onChange_2(_self, _pathUpTo_2(_self, _index));
    return _if_3(_equalsSign_2(_index, _numberOfColumns_1(_self)), function () {
      return _then_2(_next, function (_view) {
        return _setEditorText_2(_textEditor_1(_self), _displayString_1(_view));
      });
    }, function () {
      _setEditorText_2(_textEditor_1(_self), "");
      _toDo_3(
        1n,
        _hyphenMinus_2(_hyphenMinus_2(_numberOfColumns_1(_self), _index), 1n),
        function (_each) {
          return _removeAllInPlace_1(
            _select_1(
              _at_2(
                _columnLists_1(_self),
                _plusSign_2(_plusSign_2(_index, _each), 1n),
              ),
            ),
          );
        },
      );
      return _setColumnEntries_3(_self, _plusSign_2(_index, 1n), _next);
    });
  },
], [
  ["createElements"],
  [
    "self",
    "mimeType",
    "withFilter",
    "withStatus",
    "columnProportions",
    "listSize",
  ],
  "eyA6c2VsZiA6bWltZVR5cGUgOndpdGhGaWx0ZXIgOndpdGhTdGF0dXMgOmNvbHVtblByb3BvcnRpb25zIDpsaXN0U2l6ZSB8CgkJc2VsZi5icm93c2VyUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2Jyb3dzZXJQYW5lJwoJCQkpCgkJKTsKCQlzZWxmLmNvbHVtbnNQYW5lIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnY29sdW1uc1BhbmUnCgkJCSkKCQkpOwoJCXNlbGYucHJldmlld1BhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdwcmV2aWV3UGFuZScKCQkJKQoJCSk7CgkJc2VsZi50ZXh0RWRpdG9yIDo9IHNlbGYuc21hbGxLYW5zYXMuVGV4dEVkaXRvcigKCQkJJ0NvbHVtbkJyb3dzZXJUZXh0RWRpdG9yJywgbWltZVR5cGUsICcnCgkJKTsKCQlzZWxmLmNvbHVtbkxpc3RzIDo9IDEudG9Db2xsZWN0KHNlbGYubnVtYmVyT2ZDb2x1bW5zKSB7IDppbmRleCB8CgkJCUxpc3RDaG9vc2VyKAoJCQkJd2l0aEZpbHRlciAmIHsgaW5kZXggPSAxIH0sCgkJCQluaWwsCgkJCQlsaXN0U2l6ZQoJCQkpCgkJfTsKCQkxLnRvRG8oY29sdW1uUHJvcG9ydGlvbnMuc2l6ZSkgeyA6aW5kZXggfAoJCQlsZXQgbGlzdCA9IHNlbGYuY29sdW1uTGlzdHNbaW5kZXhdLmxpc3RDaG9vc2VyUGFuZTsKCQkJbGlzdC5zdHlsZS5zZXRQcm9wZXJ0aWVzKAoJCQkJKAoJCQkJCSdmbGV4JzogY29sdW1uUHJvcG9ydGlvbnNbaW5kZXhdLnByaW50U3RyaW5nICsrICcgMSAxNmVtJwoJCQkJKQoJCQkpCgkJfTsKCQlzZWxmLmNvbHVtbnNQYW5lLmFwcGVuZENoaWxkcmVuKHNlbGYuY29sdW1uTGlzdHMuY29sbGVjdChsaXN0Q2hvb3NlclBhbmUvMSkpOwoJCXNlbGYucHJldmlld1BhbmUuYXBwZW5kQ2hpbGQoc2VsZi50ZXh0RWRpdG9yLm91dGVyRWxlbWVudCk7CgkJc2VsZi5icm93c2VyUGFuZS5hcHBlbmRDaGlsZHJlbigKCQkJWwoJCQkJc2VsZi5jb2x1bW5zUGFuZSwKCQkJCXNlbGYucHJldmlld1BhbmUKCQkJXQoJCSk7CgkJd2l0aFN0YXR1cy5pZlRydWUgewoJCQlzZWxmLnN0YXR1c1BhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJCSgKCQkJCQljbGFzczogJ3N0YXR1c1BhbmUnCgkJCQkpCgkJCSk7CgkJCXNlbGYuc3RhdHVzVGV4dCA6PSAnc3BhbicuY3JlYXRlRWxlbWVudCgKCQkJCSgKCQkJCQljbGFzczogJ3N0YXR1c1RleHQnCgkJCQkpCgkJCSk7CgkJCXNlbGYuc3RhdHVzUGFuZS5hcHBlbmRDaGlsZChzZWxmLnN0YXR1c1RleHQpOwoJCQlzZWxmLmJyb3dzZXJQYW5lLmFwcGVuZENoaWxkKHNlbGYuc3RhdHVzUGFuZSkKCQl9Cgl9",
  function (
    _self,
    _mimeType,
    _withFilter,
    _withStatus,
    _columnProportions,
    _listSize,
  ) {
    _browserPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "browserPane"]])),
    );
    _columnsPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "columnsPane"]])),
    );
    _previewPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "previewPane"]])),
    );
    _textEditorMutateInPlace_2(
      _self,
      _TextEditor_4(
        _smallKansas_1(_self),
        "ColumnBrowserTextEditor",
        _mimeType,
        "",
      ),
    );
    _columnListsMutateInPlace_2(
      _self,
      _toCollect_3(1n, _numberOfColumns_1(_self), function (_index) {
        return _ListChooser_3(
          _ampersand_2(_withFilter, function () {
            return _equalsSign_2(_index, 1n);
          }),
          null,
          _listSize,
        );
      }),
    );
    _toDo_3(1n, _size_1(_columnProportions), function (_index) {
      let _list = _listChooserPane_1(_at_2(_columnLists_1(_self), _index));
      return _setProperties_2(
        _style_1(_list),
        _Record_1([[
          "flex",
          _plusSignPlusSign_2(
            _printString_1(_at_2(_columnProportions, _index)),
            " 1 16em",
          ),
        ]]),
      );
    });
    _appendChildren_2(
      _columnsPane_1(_self),
      _collect_2(_columnLists_1(_self), _listChooserPane_1),
    );
    _appendChild_2(
      _previewPane_1(_self),
      _outerElement_1(_textEditor_1(_self)),
    );
    _appendChildren_2(_browserPane_1(_self), [
      _columnsPane_1(_self),
      _previewPane_1(_self),
    ]);
    return _ifTrue_2(_withStatus, function () {
      _statusPaneMutateInPlace_2(
        _self,
        _createElement_2("div", _Record_1([["class", "statusPane"]])),
      );
      _statusTextMutateInPlace_2(
        _self,
        _createElement_2("span", _Record_1([["class", "statusText"]])),
      );
      _appendChild_2(_statusPane_1(_self), _statusText_1(_self));
      return _appendChild_2(_browserPane_1(_self), _statusPane_1(_self));
    });
  },
], [
  ["initializeInPlace"],
  [
    "self",
    "smallKansas",
    "title",
    "mimeType",
    "withFilter",
    "withStatus",
    "columnProportions",
    "clientKeyBindings",
    "onAccept/1",
    "onChange/2",
  ],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOnRpdGxlIDptaW1lVHlwZSA6d2l0aEZpbHRlciA6d2l0aFN0YXR1cyA6Y29sdW1uUHJvcG9ydGlvbnMgOmNsaWVudEtleUJpbmRpbmdzIDpvbkFjY2VwdC8xIDpvbkNoYW5nZS8yIHwKCQlzZWxmLnNtYWxsS2Fuc2FzIDo9IHNtYWxsS2Fuc2FzOwoJCXNlbGYudGl0bGUgOj0gdGl0bGU7CgkJc2VsZi5udW1iZXJPZkNvbHVtbnMgOj0gY29sdW1uUHJvcG9ydGlvbnMuc2l6ZTsKCQlzZWxmLmNyZWF0ZUVsZW1lbnRzKG1pbWVUeXBlLCB3aXRoRmlsdGVyLCB3aXRoU3RhdHVzLCBjb2x1bW5Qcm9wb3J0aW9ucywgNik7CgkJc2VsZi5zZXRDb2x1bW5FbnRyaWVzKDEsIHNlbGYub25DaGFuZ2UoW10pKTsKCQlzZWxmLnNldEV2ZW50SGFuZGxlcnMob25DaGFuZ2UvMik7CgkJY2xpZW50S2V5QmluZGluZ3MuaXNGdW5jdGlvbi5pZlRydWUgewoJCQlzZWxmLmFkZEtleUJpbmRpbmdzKGNsaWVudEtleUJpbmRpbmdzKQoJCX07CgkJb25BY2NlcHQvMS5pc0Z1bmN0aW9uLmlmVHJ1ZSB7CgkJCXNlbGYudGV4dEVkaXRvci5hZGRFdmVudExpc3RlbmVyKCdhY2NlcHQnKSB7IDpldmVudCB8CgkJCQlldmVudC5kZXRhaWwub25BY2NlcHQKCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (
    _self,
    _smallKansas,
    _title,
    _mimeType,
    _withFilter,
    _withStatus,
    _columnProportions,
    _clientKeyBindings,
    _onAccept_1,
    _onChange_2,
  ) {
    sl.splArityCheck(
      _onAccept_1,
      1,
      "Function definition: _self, _smallKansas, _title, _mimeType, _withFilter, _withStatus, _columnProportions, _clientKeyBindings, _onAccept_1, _onChange_2",
    );
    sl.splArityCheck(
      _onChange_2,
      2,
      "Function definition: _self, _smallKansas, _title, _mimeType, _withFilter, _withStatus, _columnProportions, _clientKeyBindings, _onAccept_1, _onChange_2",
    );

    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _titleMutateInPlace_2(_self, _title);
    _numberOfColumnsMutateInPlace_2(_self, _size_1(_columnProportions));
    _createElements_6(
      _self,
      _mimeType,
      _withFilter,
      _withStatus,
      _columnProportions,
      6n,
    );
    _setColumnEntries_3(_self, 1n, _onChange_2(_self, []));
    _setEventHandlers_2(_self, _onChange_2);
    _ifTrue_2(_isFunction_1(_clientKeyBindings), function () {
      return _addKeyBindings_2(_self, _clientKeyBindings);
    });
    _ifTrue_2(_isFunction_1(_onAccept_1), function () {
      return _addEventListener_3(
        _textEditor_1(_self),
        "accept",
        function (_event) {
          return _onAccept_1(_detail_1(_event));
        },
      );
    });
    return _self;
  },
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5icm93c2VyUGFuZQoJfQ==",
  function (_self) {
    return _browserPane_1(_self);
  },
], [
  ["pathUpTo"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJMS50b0NvbGxlY3Qoc2l6ZSkgeyA6ZWFjaCB8CgkJCXNlbGYuY29sdW1uTGlzdHNbZWFjaF0uc2VsZWN0LnZhbHVlCgkJfQoJfQ==",
  function (_self, _size) {
    return _toCollect_3(1n, _size, function (_each) {
      return _value_1(_select_1(_at_2(_columnLists_1(_self), _each)));
    });
  },
], [
  ["setColumnEntries"],
  ["self", "index", "entries"],
  "eyA6c2VsZiA6aW5kZXggOmVudHJpZXMgfAoJCXNlbGYuY29sdW1uTGlzdHNbaW5kZXhdLnNldEVudHJpZXMoZW50cmllcykKCX0=",
  function (_self, _index, _entries) {
    return _setEntries_2(_at_2(_columnLists_1(_self), _index), _entries);
  },
], [
  ["setColumnValue"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlsZXQgc2VsZWN0ID0gc2VsZi5jb2x1bW5MaXN0c1tpbmRleF0uc2VsZWN0OwoJCXNlbGVjdC5zZWxlY3QodmFsdWUpOwoJCXNlbGVjdC5kaXNwYXRjaEV2ZW50KEV2ZW50KCdjaGFuZ2UnKSkKCX0=",
  function (_self, _index, _value) {
    let _select = _select_1(_at_2(_columnLists_1(_self), _index));
    _select_2(_select, _value);
    return _dispatchEvent_2(_select, _Event_1("change"));
  },
], [
  ["setEventHandlers"],
  ["self", "onChange/2"],
  "eyA6c2VsZiA6b25DaGFuZ2UvMiB8CgkJMS50b0RvKHNlbGYubnVtYmVyT2ZDb2x1bW5zKSB7IDppbmRleCB8CgkJCXNlbGYuY29sdW1uTGlzdHNbaW5kZXhdLnNlbGVjdC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnKSB7IDpldmVudCB8CgkJCQlzZWxmLmNvbHVtbkVkaXRlZChpbmRleCwgb25DaGFuZ2UvMikKCQkJfQoJCX0KCX0=",
  function (_self, _onChange_2) {
    sl.splArityCheck(
      _onChange_2,
      2,
      "Function definition: _self, _onChange_2",
    );

    return _toDo_3(1n, _numberOfColumns_1(_self), function (_index) {
      return _addEventListener_3(
        _select_1(_at_2(_columnLists_1(_self), _index)),
        "change",
        function (_event) {
          return _columnEdited_3(_self, _index, _onChange_2);
        },
      );
    });
  },
], [
  ["setPath"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJcGF0aC5pbmRpY2VzRG8geyA6aW5kZXggfAoJCQlzZWxmLnNldENvbHVtblZhbHVlKGluZGV4LCBwYXRoW2luZGV4XSkKCQl9OwoJCXNlbGYKCX0=",
  function (_self, _path) {
    _indicesDo_2(_path, function (_index) {
      return _setColumnValue_3(_self, _index, _at_2(_path, _index));
    });
    return _self;
  },
], [
  ["setStatus"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5zdGF0dXNUZXh0LmlmTm90TmlsIHsKCQkJc2VsZi5zdGF0dXNUZXh0LnRleHRDb250ZW50IDo9IGFTdHJpbmcKCQl9Cgl9",
  function (_self, _aString) {
    return _ifNotNil_2(_statusText_1(_self), function () {
      return _textContentMutateInPlace_2(_statusText_1(_self), _aString);
    });
  },
]]);
_declareMethodList_3(["SmallKansas"], "ColumnBrowser", [[
  ["ColumnBrowser"],
  [
    "self",
    "title",
    "mimeType",
    "withFilter",
    "withStatus",
    "columnProportions",
    "clientKeyBindings",
    "onAccept/1",
    "onChange/2",
  ],
  "eyA6c2VsZiA6dGl0bGUgOm1pbWVUeXBlIDp3aXRoRmlsdGVyIDp3aXRoU3RhdHVzIDpjb2x1bW5Qcm9wb3J0aW9ucyA6Y2xpZW50S2V5QmluZGluZ3MgOm9uQWNjZXB0LzEgOm9uQ2hhbmdlLzIgfAoJCW5ld0NvbHVtbkJyb3dzZXIoKS5pbml0aWFsaXplISgKCQkJc2VsZiwKCQkJdGl0bGUsCgkJCW1pbWVUeXBlLAoJCQl3aXRoRmlsdGVyLAoJCQl3aXRoU3RhdHVzLAoJCQljb2x1bW5Qcm9wb3J0aW9ucywKCQkJY2xpZW50S2V5QmluZGluZ3MsCgkJCW9uQWNjZXB0LzEsCgkJCW9uQ2hhbmdlLzIKCQkpCgl9",
  function (
    _self,
    _title,
    _mimeType,
    _withFilter,
    _withStatus,
    _columnProportions,
    _clientKeyBindings,
    _onAccept_1,
    _onChange_2,
  ) {
    sl.splArityCheck(
      _onAccept_1,
      1,
      "Function definition: _self, _title, _mimeType, _withFilter, _withStatus, _columnProportions, _clientKeyBindings, _onAccept_1, _onChange_2",
    );
    sl.splArityCheck(
      _onChange_2,
      2,
      "Function definition: _self, _title, _mimeType, _withFilter, _withStatus, _columnProportions, _clientKeyBindings, _onAccept_1, _onChange_2",
    );

    return _initializeInPlace_10(
      _newColumnBrowser_0(),
      _self,
      _title,
      _mimeType,
      _withFilter,
      _withStatus,
      _columnProportions,
      _clientKeyBindings,
      _onAccept_1,
      _onChange_2,
    );
  },
]]);
