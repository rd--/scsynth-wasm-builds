/*  Requires: ColumnBrowser SmallKansas  */

_declareMethodList_3(["SmallKansas"], "SystemBrowser", [[
  ["SystemBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHR5cGVOYW1lcyA9IHN5c3RlbS50eXBlRGljdGlvbmFyeS5pbmRpY2VzU29ydGVkOwoJCWxldCBtZXRob2RTZXQgPSBuaWw7CgkJbGV0IHNlbGVjdGVkTWV0aG9kID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcignU3lzdGVtIEJyb3dzZXInLCAndGV4dC9wbGFpbicsIGZhbHNlLCB0cnVlLCBbMSwgM10sIG5pbCkgeyA6YWNjZXB0ZWQgfAoJCQlzZWxlY3RlZE1ldGhvZC5kZWZpbml0aW9uIDo9IGFjY2VwdGVkCgkJfSB7IDpicm93c2VyIDpwYXRoIHwKCQkJcGF0aC5zaXplLmNhc2VPZigKCQkJCVsKCQkJCQkwIC0+IHsKCQkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCQl0eXBlTmFtZXMKCQkJCQl9LAoJCQkJCTEgLT4gewoJCQkJCQlicm93c2VyLnNldFN0YXR1cyhzeXN0ZW0udHlwZVRyYWl0cyhwYXRoWzFdKS5jb21tYVNlcGFyYXRlZCk7CgkJCQkJCW1ldGhvZFNldCA6PSBzeXN0ZW0udHlwZU1ldGhvZERpY3Rpb25hcnkocGF0aFsxXSkudmFsdWVzLnNlbGVjdCB7IDplYWNoIHwKCQkJCQkJCWVhY2gub3JpZ2luLm5hbWUgIT0gJ0BPYmplY3QnCgkJCQkJCX07CgkJCQkJCW1ldGhvZFNldC5jb2xsZWN0KHF1YWxpZmllZE5hbWUvMSkuTGlzdC5zb3J0IQoJCQkJCX0sCgkJCQkJMiAtPiB7CgkJCQkJCXNlbGVjdGVkTWV0aG9kIDo9IG1ldGhvZFNldC5kZXRlY3QgeyA6ZWFjaCB8CgkJCQkJCQllYWNoLnF1YWxpZmllZE5hbWUgPSBwYXRoWzJdCgkJCQkJCX07CgkJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKHNlbGVjdGVkTWV0aG9kLnByb3ZlbmFuY2UpOwoJCQkJCQlzZWxlY3RlZE1ldGhvZC5kZWZpbml0aW9uCgkJCQkJfQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  function (_self) {
    let _typeNames = _indicesSorted_1(_typeDictionary_1(_system));
    let _methodSet = null;
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "System Browser",
      "text/plain",
      false,
      true,
      [1n, 3n],
      null,
      function (_accepted) {
        return _definitionMutateInPlace_2(_selectedMethod, _accepted);
      },
      function (_browser, _path) {
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(0n, function () {
            _setStatus_2(_browser, "");
            return _typeNames;
          }),
          _hyphenMinusGreaterThanSign_2(1n, function () {
            _setStatus_2(
              _browser,
              _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 1n))),
            );
            _methodSet = _select_2(
              _values_1(_typeMethodDictionary_2(_system, _at_2(_path, 1n))),
              function (_each) {
                return _exclamationMarkEqualsSign_2(
                  _name_1(_origin_1(_each)),
                  "@Object",
                );
              },
            );
            return _sortInPlace_1(
              _List_1(_collect_2(_methodSet, _qualifiedName_1)),
            );
          }),
          _hyphenMinusGreaterThanSign_2(2n, function () {
            _selectedMethod = _detect_2(_methodSet, function (_each) {
              return _equalsSign_2(_qualifiedName_1(_each), _at_2(_path, 2n));
            });
            _setStatus_2(_browser, _provenance_1(_selectedMethod));
            return _definition_1(_selectedMethod);
          }),
        ]);
      },
    );
  },
]]);
_declareType_6(
  "SystemBrowser",
  false,
  "SystemBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["SystemBrowser"], "SystemBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5TeXN0ZW1Ccm93c2VyLCBldmVudCkKCX0=",
  function (_self, _smallKansas, _event) {
    return _addFrame_3(_smallKansas, _SystemBrowser_1(_smallKansas), _event);
  },
]]);
