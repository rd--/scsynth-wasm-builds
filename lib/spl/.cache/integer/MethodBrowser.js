/*  Requires: ColumnBrowser SmallKansas  */

_declareMethodList_3(["SmallKansas"], "MethodBrowser", [[
  ["MethodBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1ldGhvZE5hbWVzID0gc3lzdGVtLmFsbE1ldGhvZHMuY29sbGVjdChxdWFsaWZpZWROYW1lLzEpLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMuc29ydDsKCQlsZXQgc2VsZWN0ZWRNZXRob2QgPSBuaWw7CgkJc2VsZi5Db2x1bW5Ccm93c2VyKCdNZXRob2QgQnJvd3NlcicsICd0ZXh0L3BsYWluJywgdHJ1ZSwgdHJ1ZSwgWzMsIDFdLCBuaWwpIHsgOmFjY2VwdGVkIHwKCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbiA6PSBhY2NlcHRlZAoJCX0geyA6YnJvd3NlciA6cGF0aCB8CgkJCXBhdGguc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7CgkJCQkJbWV0aG9kTmFtZXMKCQkJCX0sCgkJCQkxIC0+IHsKCQkJCQlzeXN0ZW0ubWV0aG9kVHJhaXRzKHBhdGhbMV0pICsrIHN5c3RlbS5tZXRob2RUeXBlcyhwYXRoWzFdKQoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKAoJCQkJCQlzeXN0ZW0uaXNUeXBlTmFtZShwYXRoWzJdKS5pZiB7CgkJCQkJCQknVHlwZScKCQkJCQkJfSB7CgkJCQkJCQknVHJhaXQnCgkJCQkJCX0KCQkJCQkpOwoJCQkJCXNlbGVjdGVkTWV0aG9kIDo9IHN5c3RlbS50cmFpdE9yVHlwZShwYXRoWzJdKS5tZXRob2REaWN0aW9uYXJ5W3BhdGhbMV1dOwoJCQkJCXNlbGVjdGVkTWV0aG9kLmRlZmluaXRpb24KCQkJCX0KCQkJXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _methodNames = _sort_1(
      _copyWithoutIdenticalElements_1(
        _collect_2(_allMethods_1(_system), _qualifiedName_1),
      ),
    );
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Method Browser",
      "text/plain",
      true,
      true,
      [3n, 1n],
      null,
      sl.annotateFunction(function (_accepted) {
        /* Statements */
        return _definitionMutateInPlace_2(_selectedMethod, _accepted);
      }, ["accepted"]),
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              return _methodNames;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSignPlusSign_2(
                _methodTraits_2(_system, _at_2(_path, 1n)),
                _methodTypes_2(_system, _at_2(_path, 1n)),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _if_3(
                  _isTypeName_2(_system, _at_2(_path, 2n)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return "Type";
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return "Trait";
                  }, []),
                ),
              );
              _selectedMethod = _at_2(
                _methodDictionary_1(_traitOrType_2(_system, _at_2(_path, 2n))),
                _at_2(_path, 1n),
              );
              return _definition_1(_selectedMethod);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self"]),
]]);
_declareType_6(
  "MethodBrowser",
  false,
  "MethodBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["MethodBrowser"], "MethodBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5NZXRob2RCcm93c2VyLCBldmVudCkKCX0=",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _MethodBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
]]);
