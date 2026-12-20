/*  Requires: ColumnBrowser SmallKansas  */

_declareMethodList_3(["SmallKansas"], "SuperColliderProgramBrowser", [[
  ["SuperColliderProgramBrowser"],
  ["self", "index", "path"],
  "eyA6c2VsZiA6aW5kZXggOnBhdGggfAoJCXNlbGYuQ29sdW1uQnJvd3NlcigKCQkJJ1N1cGVyQ29sbGlkZXIgUHJvZ3JhbSBCcm93c2VyJywKCQkJJ3RleHQvcGxhaW4nLAoJCQlmYWxzZSwKCQkJZmFsc2UsCgkJCVsxLCAxLCAzXSwKCQkJbmlsLAoJCQluaWwsCgkJCXsgOmJyb3dzZXIgOnBhdGggfAoJCQkJcGF0aC5zaXplLmNhc2VPZihbCgkJCQkJMCAtPiB7CgkJCQkJCWluZGV4LmNhdGVnb3JpZXMKCQkJCQl9LAoJCQkJCTEgLT4gewoJCQkJCQlpbmRleC5hdXRob3JzKHBhdGhbMV0pCgkJCQkJfSwKCQkJCQkyIC0+IHsKCQkJCQkJaW5kZXgubmFtZXMocGF0aFsxXSwgcGF0aFsyXSkKCQkJCQl9LAoJCQkJCTMgLT4gewoJCQkJCQlsZXQgW2NhdGVnb3J5LCBhdXRob3IsIG5hbWVdID0gcGF0aC5hdEFsbChbMSwgMiwgM10pOwoJCQkJCQlsZXQgdXJsID0gJy4vbGliL3NwbC9Qcm9ncmFtL1N1cGVyQ29sbGlkZXIvJS8lIC0gJS5zcCcuZm9ybWF0KFsKCQkJCQkJCWNhdGVnb3J5LAoJCQkJCQkJYXV0aG9yLAoJCQkJCQkJbmFtZQoJCQkJCQldKTsKCQkJCQkJdXJsLmZldGNoVGV4dFdpdGhEZWZhdWx0KCcqRmV0Y2ggZmFpbGVkKicpCgkJCQkJfQoJCQkJXSkKCQkJfQoJCSkuc2V0UGF0aChwYXRoKQoJfQ==",
  function (_self, _index, _path) {
    return _setPath_2(
      _ColumnBrowser_9(
        _self,
        "SuperCollider Program Browser",
        "text/plain",
        false,
        false,
        [1n, 1n, 3n],
        null,
        null,
        function (_browser, _path) {
          return _caseOf_2(_size_1(_path), [
            _hyphenMinusGreaterThanSign_2(0n, function () {
              return _categories_1(_index);
            }),
            _hyphenMinusGreaterThanSign_2(1n, function () {
              return _authors_2(_index, _at_2(_path, 1n));
            }),
            _hyphenMinusGreaterThanSign_2(2n, function () {
              return _names_3(_index, _at_2(_path, 1n), _at_2(_path, 2n));
            }),
            _hyphenMinusGreaterThanSign_2(3n, function () {
              let __SplVar1 = _assertIsOfSize_2(
                _atAll_2(_path, [1n, 2n, 3n]),
                3n,
              );
              let _category = _at_2(__SplVar1, 1n);
              let _author = _at_2(__SplVar1, 2n);
              let _name = _at_2(__SplVar1, 3n);
              let _url = _format_2(
                "./lib/spl/Program/SuperCollider/%/% - %.sp",
                [_category, _author, _name],
              );
              return _fetchTextWithDefault_2(_url, "*Fetch failed*");
            }),
          ]);
        },
      ),
      _path,
    );
  },
], [
  ["SuperColliderProgramBrowser"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuU3VwZXJDb2xsaWRlclByb2dyYW1Ccm93c2VyKGluZGV4LCBbXSkKCX0=",
  function (_self, _index) {
    return _SuperColliderProgramBrowser_3(_self, _index, []);
  },
]]);
_declareType_6(
  "SuperColliderProgramBrowser",
  false,
  "SuperColliderProgramBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(
  ["SuperColliderProgramBrowser"],
  "SuperColliderProgramBrowser",
  [[
    ["openIn"],
    ["self", "smallKansas", "event"],
    "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknU3VwZXJDb2xsaWRlclByb2dyYW1JbmRleCcKCQkpLnRoZW4geyA6c3VwZXJDb2xsaWRlclByb2dyYW1JbmRleCB8CgkJCXNtYWxsS2Fuc2FzLmFkZEZyYW1lKAoJCQkJc21hbGxLYW5zYXMuU3VwZXJDb2xsaWRlclByb2dyYW1Ccm93c2VyKAoJCQkJCXN1cGVyQ29sbGlkZXJQcm9ncmFtSW5kZXgKCQkJCSksCgkJCQlldmVudAoJCQkpCgkJfQoJfQ==",
    function (_self, _smallKansas, _event) {
      return _then_2(
        _requestLibraryItem_2(_system, "SuperColliderProgramIndex"),
        function (_superColliderProgramIndex) {
          return _addFrame_3(
            _smallKansas,
            _SuperColliderProgramBrowser_2(
              _smallKansas,
              _superColliderProgramIndex,
            ),
            _event,
          );
        },
      );
    },
  ]],
);
