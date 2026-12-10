/*  Requires: ColumnBrowser SmallKansas  */

_declareType_6(
  "TypeBrowser",
  false,
  "TypeBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["TypeBrowser"], "TypeBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5UeXBlQnJvd3NlciwgZXZlbnQpCgl9",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _TypeBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
]]);
_declareMethodList_3(["SmallKansas"], "TypeBrowser", [[
  ["TypeBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHR5cGVOYW1lcyA9IHN5c3RlbS50eXBlRGljdGlvbmFyeS5pbmRpY2VzU29ydGVkOwoJCWxldCBzZWxlY3RlZE1ldGhvZCA9IG5pbDsKCQlzZWxmLkNvbHVtbkJyb3dzZXIoJ1R5cGUgQnJvd3NlcicsICd0ZXh0L3BsYWluJywgZmFsc2UsIHRydWUsIFsxLCAzXSwgbmlsKSB7IDphY2NlcHRlZCB8CgkJCXNlbGVjdGVkTWV0aG9kLmRlZmluaXRpb24gOj0gYWNjZXB0ZWQKCQl9IHsgOmJyb3dzZXIgOnBhdGggfAoJCQlwYXRoLnNpemUuY2FzZU9mKFsKCQkJCTAgLT4gewoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKCcnKTsKCQkJCQl0eXBlTmFtZXMKCQkJCX0sCgkJCQkxIC0+IHsKCQkJCQlicm93c2VyLnNldFN0YXR1cyhzeXN0ZW0udHlwZVRyYWl0cyhwYXRoWzFdKS5jb21tYVNlcGFyYXRlZCk7CgkJCQkJc3lzdGVtLnR5cGVEaWN0aW9uYXJ5W3BhdGhbMV1dLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlc1NvcnRlZAoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCXNlbGVjdGVkTWV0aG9kIDo9IHN5c3RlbS50eXBlRGljdGlvbmFyeVtwYXRoWzFdXS5tZXRob2REaWN0aW9uYXJ5W3BhdGhbMl1dOwoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKHNlbGVjdGVkTWV0aG9kLnByb3ZlbmFuY2UpOwoJCQkJCXNlbGVjdGVkTWV0aG9kLmRlZmluaXRpb24KCQkJCX0KCQkJXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _typeNames = _indicesSorted_1(_typeDictionary_1(_system));
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Type Browser",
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
              return _typeNames;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 1n))),
              );
              return _indicesSorted_1(
                _methodDictionary_1(
                  _at_2(_typeDictionary_1(_system), _at_2(_path, 1n)),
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
                  _at_2(_typeDictionary_1(_system), _at_2(_path, 1n)),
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
