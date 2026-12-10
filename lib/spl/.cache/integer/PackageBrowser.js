/*  Requires: ColumnBrowser SmallKansas Trait  */

_declareMethodList_3(["SmallKansas"], "PackageBrowser", [[
  ["PackageBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhY2thZ2VzID0gc3lzdGVtLnBhY2thZ2VEaWN0aW9uYXJ5LnZhbHVlcy5zZWxlY3QoaXNMb2FkZWQvMSk7CgkJbGV0IHBhY2thZ2VDYXRlZ29yaWVzID0gcGFja2FnZXMuY29sbGVjdChjYXRlZ29yeS8xKS5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzLnNvcnQ7CgkJbGV0IG1ldGhvZHMgPSBuaWw7CgkJbGV0IHNlbGVjdGVkTWV0aG9kID0gbmlsOwoJCXNlbGYuQ29sdW1uQnJvd3NlcignUGFja2FnZSBCcm93c2VyJywgJ3RleHQvcGxhaW4nLCBmYWxzZSwgdHJ1ZSwgWzEsIDEsIDEsIDNdLCBuaWwpIHsgOmFjY2VwdGVkIHwKCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbiA6PSBhY2NlcHRlZAoJCX0geyA6YnJvd3NlciA6cGF0aCB8CgkJCXBhdGguc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCXBhY2thZ2VDYXRlZ29yaWVzCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCXBhY2thZ2VzLnNlbGVjdFRoZW5Db2xsZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLmNhdGVnb3J5ID0gcGF0aFsxXQoJCQkJCX0geyA6ZWFjaCB8CgkJCQkJCWVhY2gubmFtZQoJCQkJCX0uc29ydAoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCWxldCB0cmFpdHMgPSBzeXN0ZW0ucGFja2FnZVRyYWl0cyhwYXRoWzJdKTsKCQkJCQlsZXQgdHlwZXMgPSBzeXN0ZW0ucGFja2FnZVR5cGVzKHBhdGhbMl0pOwoJCQkJCWxldCBpbXBsZW1lbnRzID0gKHRyYWl0cyArKyB0eXBlcykuY29sbGVjdChuYW1lLzEpOwoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKGltcGxlbWVudHMuY29tbWFTZXBhcmF0ZWQpOwoJCQkJCW1ldGhvZHMgOj0gc3lzdGVtLnBhY2thZ2VNZXRob2RzKHBhdGhbMl0pOwoJCQkJCW1ldGhvZHMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJZWFjaC5vcmlnaW4ubmFtZQoJCQkJCX0uY29weVdpdGhvdXRJZGVudGljYWxFbGVtZW50cy5zb3J0CgkJCQl9LAoJCQkJMyAtPiB7CgkJCQkJc3lzdGVtLmlzVHlwZU5hbWUocGF0aFszXSkuaWYgewoJCQkJCQlicm93c2VyLnNldFN0YXR1cyhzeXN0ZW0udHlwZVRyYWl0cyhwYXRoWzNdKS5jb21tYVNlcGFyYXRlZCkKCQkJCQl9IHsKCQkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpCgkJCQkJfTsKCQkJCQltZXRob2RzLnNlbGVjdFRoZW5Db2xsZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLm9yaWdpbi5uYW1lID0gcGF0aFszXQoJCQkJCX0geyA6ZWFjaCB8CgkJCQkJCWVhY2gucXVhbGlmaWVkTmFtZQoJCQkJCX0uc29ydAoJCQkJfSwKCQkJCTQgLT4gewoJCQkJCXNlbGVjdGVkTWV0aG9kIDo9IG1ldGhvZHMuZGV0ZWN0IHsgOmVhY2ggfAoJCQkJCQllYWNoLm9yaWdpbi5uYW1lID0gcGF0aFszXSAmIHsKCQkJCQkJCWVhY2gucXVhbGlmaWVkTmFtZSA9IHBhdGhbNF0KCQkJCQkJfQoJCQkJCX07CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoc2VsZWN0ZWRNZXRob2QucHJvdmVuYW5jZSk7CgkJCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbgoJCQkJfQoJCQldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _packages = _select_2(
      _values_1(_packageDictionary_1(_system)),
      _isLoaded_1,
    );
    let _packageCategories = _sort_1(
      _copyWithoutIdenticalElements_1(_collect_2(_packages, _category_1)),
    );
    let _methods = null;
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Package Browser",
      "text/plain",
      false,
      true,
      [1n, 1n, 1n, 3n],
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
              return _packageCategories;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "");
              return _sort_1(
                _selectThenCollect_3(
                  _packages,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(_category_1(_each), _at_2(_path, 1n));
                  }, ["each"]),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _name_1(_each);
                  }, ["each"]),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              let _traits = _packageTraits_2(_system, _at_2(_path, 2n));
              let _types = _packageTypes_2(_system, _at_2(_path, 2n));
              let _implements = _collect_2(
                _plusSignPlusSign_2(_traits, _types),
                _name_1,
              );
              _setStatus_2(_browser, _commaSeparated_1(_implements));
              _methods = _packageMethods_2(_system, _at_2(_path, 2n));
              return _sort_1(
                _copyWithoutIdenticalElements_1(
                  _collect_2(
                    _methods,
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _name_1(_origin_1(_each));
                    }, ["each"]),
                  ),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              _if_3(
                _isTypeName_2(_system, _at_2(_path, 3n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _setStatus_2(
                    _browser,
                    _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 3n))),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _setStatus_2(_browser, "");
                }, []),
              );
              return _sort_1(
                _selectThenCollect_3(
                  _methods,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(
                      _name_1(_origin_1(_each)),
                      _at_2(_path, 3n),
                    );
                  }, ["each"]),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _qualifiedName_1(_each);
                  }, ["each"]),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              _selectedMethod = _detect_2(
                _methods,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_name_1(_origin_1(_each)), _at_2(_path, 3n)),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(
                        _qualifiedName_1(_each),
                        _at_2(_path, 4n),
                      );
                    }, []),
                  );
                }, ["each"]),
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
  "PackageBrowser",
  false,
  "PackageBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["PackageBrowser"], "PackageBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5QYWNrYWdlQnJvd3NlciwgZXZlbnQpCgl9",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _PackageBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
]]);
