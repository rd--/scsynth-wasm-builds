_declareMethodList_3(["SmallKansas"], "MethodSignatureBrowser", [[
  ["MethodSignatureBrowser"],
  ["self", "methods", "withFilter"],
  "eyA6c2VsZiA6bWV0aG9kcyA6d2l0aEZpbHRlciB8CgkJbGV0IHNlbGVjdGVkTWV0aG9kID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcignTWV0aG9kIFNpZ25hdHVyZSBCcm93c2VyJywgJ3RleHQvcGxhaW4nLCB3aXRoRmlsdGVyLCB0cnVlLCBbMV0sIG5pbCkgeyA6YWNjZXB0ZWQgfAoJCQlzZWxlY3RlZE1ldGhvZC5kZWZpbml0aW9uIDo9IGFjY2VwdGVkCgkJfSB7IDpicm93c2VyIDpwYXRoIHwKCQkJcGF0aC5zaXplLmNhc2VPZihbCgkJCQkwIC0+IHsKCQkJCQltZXRob2RzCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJc2VsZWN0ZWRNZXRob2QgOj0gc3lzdGVtLm1ldGhvZExvb2t1cEF0U2lnbmF0dXJlKHBhdGhbMV0pOwoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKHNlbGVjdGVkTWV0aG9kLnByb3ZlbmFuY2UpOwoJCQkJCXNlbGVjdGVkTWV0aG9kLmRlZmluaXRpb24KCQkJCX0KCQkJXSkKCQl9Cgl9",
  function (_self, _methods, _withFilter) {
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Method Signature Browser",
      "text/plain",
      _withFilter,
      true,
      [1n],
      null,
      function (_accepted) {
        return _definitionMutateInPlace_2(_selectedMethod, _accepted);
      },
      function (_browser, _path) {
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(0n, function () {
            return _methods;
          }),
          _hyphenMinusGreaterThanSign_2(1n, function () {
            _selectedMethod = _methodLookupAtSignature_2(
              _system,
              _at_2(_path, 1n),
            );
            _setStatus_2(_browser, _provenance_1(_selectedMethod));
            return _definition_1(_selectedMethod);
          }),
        ]);
      },
    );
  },
], [
  ["MethodSignatureBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5NZXRob2RTaWduYXR1cmVCcm93c2VyKAoJCQlzeXN0ZW0uYWxsTWV0aG9kcy5jb2xsZWN0KHNpZ25hdHVyZS8xKS5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzLnNvcnQsCgkJCXRydWUKCQkpCgl9",
  function (_self) {
    return _MethodSignatureBrowser_3(
      _self,
      _sort_1(
        _copyWithoutIdenticalElements_1(
          _collect_2(_allMethods_1(_system), _signature_1),
        ),
      ),
      true,
    );
  },
]]);
_declareType_6(
  "MethodSignatureBrowser",
  false,
  "MethodSignatureBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["MethodSignatureBrowser"], "MethodSignatureBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5NZXRob2RTaWduYXR1cmVCcm93c2VyLCBldmVudCkKCX0=",
  function (_self, _smallKansas, _event) {
    return _addFrame_3(
      _smallKansas,
      _MethodSignatureBrowser_1(_smallKansas),
      _event,
    );
  },
]]);
