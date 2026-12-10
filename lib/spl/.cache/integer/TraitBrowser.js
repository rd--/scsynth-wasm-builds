/*  Requires: ColumnBrowser SmallKansas  */

_declareMethodList_3(["SmallKansas"], "TraitBrowser", [[
  ["TraitBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRyYWl0TmFtZXMgPSBzeXN0ZW0udHJhaXREaWN0aW9uYXJ5LmluZGljZXNTb3J0ZWQ7CgkJbGV0IHNlbGVjdGVkTWV0aG9kID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcignVHJhaXQgQnJvd3NlcicsICd0ZXh0L3BsYWluJywgZmFsc2UsIHRydWUsIFsxLCAzXSwgbmlsKSB7IDphY2NlcHRlZCB8CgkJCXNlbGVjdGVkTWV0aG9kLmRlZmluaXRpb24gOj0gYWNjZXB0ZWQKCQl9IHsgOmJyb3dzZXIgOnBhdGggfAoJCQlwYXRoLnNpemUuY2FzZU9mKAoJCQkJWwoJCQkJCTAgLT4gewoJCQkJCQlicm93c2VyLnNldFN0YXR1cygnJyk7CgkJCQkJCXRyYWl0TmFtZXMKCQkJCQl9LAoJCQkJCTEgLT4gewoJCQkJCQlicm93c2VyLnNldFN0YXR1cyhzeXN0ZW0udHJhaXRUeXBlcyhwYXRoWzFdKS5jb21tYVNlcGFyYXRlZCk7CgkJCQkJCXN5c3RlbS50cmFpdERpY3Rpb25hcnlbcGF0aFsxXV0ubWV0aG9kRGljdGlvbmFyeS5pbmRpY2VzU29ydGVkCgkJCQkJfSwKCQkJCQkyIC0+IHsKCQkJCQkJc2VsZWN0ZWRNZXRob2QgOj0gc3lzdGVtLnRyYWl0RGljdGlvbmFyeVtwYXRoWzFdXS5tZXRob2REaWN0aW9uYXJ5W3BhdGhbMl1dOwoJCQkJCQlicm93c2VyLnNldFN0YXR1cyhzZWxlY3RlZE1ldGhvZC5wcm92ZW5hbmNlKTsKCQkJCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbgoJCQkJCX0KCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _traitNames = _indicesSorted_1(_traitDictionary_1(_system));
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Trait Browser",
      "text/plain",
      false,
      true,
      [1n, 3n],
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
              _setStatus_2(_browser, "");
              return _traitNames;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _commaSeparated_1(_traitTypes_2(_system, _at_2(_path, 1n))),
              );
              return _indicesSorted_1(
                _methodDictionary_1(
                  _at_2(_traitDictionary_1(_system), _at_2(_path, 1n)),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _selectedMethod = _at_2(
                _methodDictionary_1(
                  _at_2(_traitDictionary_1(_system), _at_2(_path, 1n)),
                ),
                _at_2(_path, 2n),
              );
              _setStatus_2(_browser, _provenance_1(_selectedMethod));
              return _definition_1(_selectedMethod);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self"]),
]]);
_declareType_6(
  "TraitBrowser",
  false,
  "TraitBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["TraitBrowser"], "TraitBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5UcmFpdEJyb3dzZXIsIGV2ZW50KQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _TraitBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
]]);
