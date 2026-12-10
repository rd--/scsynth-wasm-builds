/*  Requires: ColumnBrowser SmallKansas TextEditor  */

_declareMethodList_3(["SmallKansas"], "HelpBrowser", [[
  ["HelpBrowser"],
  ["self", "helpIndex"],
  "eyA6c2VsZiA6aGVscEluZGV4IHwKCQlzZWxmLkNvbHVtbkJyb3dzZXIoCgkJCSdIZWxwIEJyb3dzZXInLAoJCQkndGV4dC9tYXJrZG93bicsCgkJCWZhbHNlLAoJCQlmYWxzZSwKCQkJWzEsIDNdLAoJCQluaWwsCgkJCW5pbCwKCQkJeyA6YnJvd3NlciA6cGF0aCB8CgkJCQlwYXRoLnNpemUuY2FzZU9mKAoJCQkJCVsKCQkJCQkJMCAtPiB7CgkJCQkJCQloZWxwSW5kZXgua2luZAoJCQkJCQl9LAoJCQkJCQkxIC0+IHsKCQkJCQkJCWhlbHBJbmRleC5uYW1lcyhwYXRoWzFdKQoJCQkJCQl9LAoJCQkJCQkyIC0+IHsKCQkJCQkJCWhlbHBJbmRleC5mZXRjaChwYXRoKQoJCQkJCQl9CgkJCQkJXQoJCQkJKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _helpIndex) {
    /* Statements */
    return _ColumnBrowser_9(
      _self,
      "Help Browser",
      "text/markdown",
      false,
      false,
      [1n, 3n],
      null,
      null,
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _kind_1(_helpIndex);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _names_2(_helpIndex, _at_2(_path, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _fetch_2(_helpIndex, _path);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self", "helpIndex"]),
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
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _then_2(
      _requestLibraryItem_2(_system, "HelpIndex"),
      sl.annotateFunction(function (_helpIndex) {
        /* Statements */
        return _addFrame_3(
          _smallKansas,
          _HelpBrowser_2(_smallKansas, _helpIndex),
          _event,
        );
      }, ["helpIndex"]),
    );
  }, ["self", "smallKansas", "event"]),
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
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _helpFor_3(_smallKansas, "Small Kansas", _event);
  }, ["self", "smallKansas", "event"]),
]]);
