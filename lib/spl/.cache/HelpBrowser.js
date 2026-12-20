/*  Requires: ColumnBrowser SmallKansas TextEditor  */

_declareMethodList_3(["SmallKansas"], "HelpBrowser", [[
  ["HelpBrowser"],
  ["self", "helpIndex"],
  "eyA6c2VsZiA6aGVscEluZGV4IHwKCQlzZWxmLkNvbHVtbkJyb3dzZXIoCgkJCSdIZWxwIEJyb3dzZXInLAoJCQkndGV4dC9tYXJrZG93bicsCgkJCWZhbHNlLAoJCQlmYWxzZSwKCQkJWzEsIDNdLAoJCQluaWwsCgkJCW5pbCwKCQkJeyA6YnJvd3NlciA6cGF0aCB8CgkJCQlwYXRoLnNpemUuY2FzZU9mKAoJCQkJCVsKCQkJCQkJMCAtPiB7CgkJCQkJCQloZWxwSW5kZXgua2luZAoJCQkJCQl9LAoJCQkJCQkxIC0+IHsKCQkJCQkJCWhlbHBJbmRleC5uYW1lcyhwYXRoWzFdKQoJCQkJCQl9LAoJCQkJCQkyIC0+IHsKCQkJCQkJCWhlbHBJbmRleC5mZXRjaChwYXRoKQoJCQkJCQl9CgkJCQkJXQoJCQkJKQoJCQl9CgkJKQoJfQ==",
  function (_self, _helpIndex) {
    return _ColumnBrowser_9(
      _self,
      "Help Browser",
      "text/markdown",
      false,
      false,
      [1n, 3n],
      null,
      null,
      function (_browser, _path) {
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(0n, function () {
            return _kind_1(_helpIndex);
          }),
          _hyphenMinusGreaterThanSign_2(1n, function () {
            return _names_2(_helpIndex, _at_2(_path, 1n));
          }),
          _hyphenMinusGreaterThanSign_2(2n, function () {
            return _fetch_2(_helpIndex, _path);
          }),
        ]);
      },
    );
  },
]]);
_declareType_6(
  "HelpBrowser",
  false,
  "HelpBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["HelpBrowser"], "HelpBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknSGVscEluZGV4JwoJCSkudGhlbiB7IDpoZWxwSW5kZXggfAoJCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJCXNtYWxsS2Fuc2FzLkhlbHBCcm93c2VyKGhlbHBJbmRleCksCgkJCQlldmVudAoJCQkpCgkJfQoJfQ==",
  function (_self, _smallKansas, _event) {
    return _then_2(
      _requestLibraryItem_2(_system, "HelpIndex"),
      function (_helpIndex) {
        return _addFrame_3(
          _smallKansas,
          _HelpBrowser_2(_smallKansas, _helpIndex),
          _event,
        );
      },
    );
  },
]]);
_declareType_6(
  "AboutSmallKansas",
  false,
  "HelpBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["AboutSmallKansas"], "HelpBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5oZWxwRm9yKCdTbWFsbCBLYW5zYXMnLCBldmVudCkKCX0=",
  function (_self, _smallKansas, _event) {
    return _helpFor_3(_smallKansas, "Small Kansas", _event);
  },
]]);
