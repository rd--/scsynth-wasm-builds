/*  Requires: ColumnBrowser Method SmallKansas  */

_declareType_6(
  "CategoryBrowser",
  false,
  "CategoryBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["CategoryBrowser"], "CategoryBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5DYXRlZ29yeUJyb3dzZXIsIGV2ZW50KQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _CategoryBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
]]);
_declareMethodList_3(["SmallKansas"], "CategoryBrowser", [[
  ["CategoryBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHR5cGVOYW1lcyA9IHN5c3RlbS50eXBlRGljdGlvbmFyeS5pbmRpY2VzU29ydGVkOwoJCWxldCB0eXBlQ2F0ZWdvcnlEaWN0aW9uYXJ5ID0gc3lzdGVtLmNhdGVnb3J5RGljdGlvbmFyeS5kb21haW4oJ3R5cGUnKTsKCQlsZXQgdHlwZUNhdGVnb3J5TmFtZXMgPSB0eXBlQ2F0ZWdvcnlEaWN0aW9uYXJ5LmluZGljZXNTb3J0ZWQ7CgkJbGV0IG1ldGhvZENhdGVnb3J5RGljdGlvbmFyeSA9IHN5c3RlbS5jYXRlZ29yeURpY3Rpb25hcnkuZG9tYWluKCdtZXRob2QnKTsKCQlsZXQgY29tcGxldGVNZXRob2RTZXQgPSBuaWw7CgkJbGV0IG1ldGhvZFNldCA9IG5pbDsKCQlsZXQgc2VsZWN0ZWRNZXRob2QgPSBuaWw7CgkJc2VsZi5Db2x1bW5Ccm93c2VyKCdDYXRlZ29yeSBCcm93c2VyJywgJ3RleHQvcGxhaW4nLCBmYWxzZSwgdHJ1ZSwgWzEsIDEsIDEsIDNdLCBuaWwpIHsgOmFjY2VwdGVkIHwKCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbiA6PSBhY2NlcHRlZAoJCX0geyA6YnJvd3NlciA6cGF0aCB8CgkJCXBhdGguc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCXR5cGVDYXRlZ29yeU5hbWVzCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCXR5cGVDYXRlZ29yeURpY3Rpb25hcnlbcGF0aFsxXV0uc2VsZWN0IHsgOmVhY2ggfAoJCQkJCQlzeXN0ZW0uaXNUeXBlTmFtZShlYWNoKQoJCQkJCX0uTGlzdC5zb3J0IQoJCQkJfSwKCQkJCTIgLT4gewoJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKHN5c3RlbS50eXBlVHJhaXRzKHBhdGhbMl0pLmNvbW1hU2VwYXJhdGVkKTsKCQkJCQljb21wbGV0ZU1ldGhvZFNldCA6PSBzeXN0ZW0udHlwZU1ldGhvZERpY3Rpb25hcnkocGF0aFsyXSkudmFsdWVzLnNlbGVjdCB7IDplYWNoIHwKCQkJCQkJZWFjaC5vcmlnaW4ubmFtZSAhPSAnT2JqZWN0JwoJCQkJCX07CgkJCQkJY29tcGxldGVNZXRob2RTZXQuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJc3lzdGVtLmNhdGVnb3J5RGljdGlvbmFyeS5jYXRlZ29yeU9mKCdtZXRob2QnLCBlYWNoLm5hbWUpCgkJCQkJfS5jb3B5V2l0aG91dElkZW50aWNhbEVsZW1lbnRzLnNvcnQKCQkJCX0sCgkJCQkzIC0+IHsKCQkJCQlicm93c2VyLnNldFN0YXR1cygnJyk7CgkJCQkJbWV0aG9kU2V0IDo9IGNvbXBsZXRlTWV0aG9kU2V0LnNlbGVjdCB7IDplYWNoIHwKCQkJCQkJc3lzdGVtLmNhdGVnb3J5RGljdGlvbmFyeS5jYXRlZ29yeU9mKCdtZXRob2QnLCBlYWNoLm5hbWUpID0gcGF0aFszXQoJCQkJCX07CgkJCQkJbWV0aG9kU2V0LmNvbGxlY3QocXVhbGlmaWVkTmFtZS8xKS5MaXN0LnNvcnQhCgkJCQl9LAoJCQkJNCAtPiB7CgkJCQkJc2VsZWN0ZWRNZXRob2QgOj0gbWV0aG9kU2V0LmRldGVjdCB7IDplYWNoIHwKCQkJCQkJZWFjaC5xdWFsaWZpZWROYW1lID0gcGF0aFs0XQoJCQkJCX07CgkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoc2VsZWN0ZWRNZXRob2QucHJvdmVuYW5jZSk7CgkJCQkJc2VsZWN0ZWRNZXRob2QuZGVmaW5pdGlvbgoJCQkJfQoJCQldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _typeNames = _indicesSorted_1(_typeDictionary_1(_system));
    let _typeCategoryDictionary = _domain_2(
      _categoryDictionary_1(_system),
      "type",
    );
    let _typeCategoryNames = _indicesSorted_1(_typeCategoryDictionary);
    let _methodCategoryDictionary = _domain_2(
      _categoryDictionary_1(_system),
      "method",
    );
    let _completeMethodSet = null;
    let _methodSet = null;
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Category Browser",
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
              return _typeCategoryNames;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "");
              return _sortInPlace_1(
                _List_1(
                  _select_2(
                    _at_2(_typeCategoryDictionary, _at_2(_path, 1n)),
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _isTypeName_2(_system, _each);
                    }, ["each"]),
                  ),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 2n))),
              );
              _completeMethodSet = _select_2(
                _values_1(_typeMethodDictionary_2(_system, _at_2(_path, 2n))),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(
                    _name_1(_origin_1(_each)),
                    "Object",
                  );
                }, ["each"]),
              );
              return _sort_1(
                _copyWithoutIdenticalElements_1(
                  _collect_2(
                    _completeMethodSet,
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _categoryOf_3(
                        _categoryDictionary_1(_system),
                        "method",
                        _name_1(_each),
                      );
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
              _setStatus_2(_browser, "");
              _methodSet = _select_2(
                _completeMethodSet,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _equalsSign_2(
                    _categoryOf_3(
                      _categoryDictionary_1(_system),
                      "method",
                      _name_1(_each),
                    ),
                    _at_2(_path, 3n),
                  );
                }, ["each"]),
              );
              return _sortInPlace_1(
                _List_1(_collect_2(_methodSet, _qualifiedName_1)),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              _selectedMethod = _detect_2(
                _methodSet,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _equalsSign_2(
                    _qualifiedName_1(_each),
                    _at_2(_path, 4n),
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
