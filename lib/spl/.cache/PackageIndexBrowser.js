/*  Requires: ColumnBrowser SmallKansas Trait  */

_declareMethodList_3(["SmallKansas"], "PackageIndexBrowser", [[
  ["PackageIndexBrowser"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhY2thZ2VzID0gc3lzdGVtLnBhY2thZ2VEaWN0aW9uYXJ5LnZhbHVlczsKCQlsZXQgcGFja2FnZUNhdGVnb3JpZXMgPSBwYWNrYWdlcy5jb2xsZWN0KGNhdGVnb3J5LzEpLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMuc29ydDsKCQlzZWxmLkNvbHVtbkJyb3dzZXIoCgkJCSdQYWNrYWdlIEluZGV4IEJyb3dzZXInLAoJCQkndGV4dC9wbGFpbicsIGZhbHNlLCB0cnVlLCBbMSwgM10sIG5pbCwgbmlsCgkJKSB7IDpicm93c2VyIDpwYXRoIHwKCQkJcGF0aC5zaXplLmNhc2VPZigKCQkJCVsKCQkJCQkwIC0+IHsKCQkJCQkJYnJvd3Nlci5zZXRTdGF0dXMoJycpOwoJCQkJCQlwYWNrYWdlQ2F0ZWdvcmllcwoJCQkJCX0sCgkJCQkJMSAtPiB7CgkJCQkJCWJyb3dzZXIuc2V0U3RhdHVzKCcnKTsKCQkJCQkJcGFja2FnZXMuc2VsZWN0VGhlbkNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCQllYWNoLmNhdGVnb3J5ID0gcGF0aFsxXQoJCQkJCQl9IHsgOmVhY2ggfAoJCQkJCQkJZWFjaC5uYW1lCgkJCQkJCX0uc29ydAoJCQkJCX0sCgkJCQkJMiAtPiB7CgkJCQkJCWxldCBwYWNrYWdlID0gc3lzdGVtLnBhY2thZ2VEaWN0aW9uYXJ5W3BhdGhbMl1dOwoJCQkJCQlicm93c2VyLnNldFN0YXR1cygnTG9hZGVkOiAnICsrIHBhY2thZ2UuaXNMb2FkZWQuZGlzcGxheVN0cmluZyk7CgkJCQkJCXBhY2thZ2UudGV4dAoJCQkJCX0KCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _packages = _values_1(_packageDictionary_1(_system));
    let _packageCategories = _sort_1(
      _copyWithoutIdenticalElements_1(_collect_2(_packages, _category_1)),
    );
    return _ColumnBrowser_9(
      _self,
      "Package Index Browser",
      "text/plain",
      false,
      true,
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
              let _package = _at_2(
                _packageDictionary_1(_system),
                _at_2(_path, 2n),
              );
              _setStatus_2(
                _browser,
                _plusSignPlusSign_2(
                  "Loaded: ",
                  _displayString_1(_isLoaded_1(_package)),
                ),
              );
              return _text_1(_package);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self"]),
]]);
_declareType_6(
  "PackageIndexBrowser",
  false,
  "PackageIndexBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["PackageIndexBrowser"], "PackageIndexBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZShzbWFsbEthbnNhcy5QYWNrYWdlSW5kZXhCcm93c2VyLCBldmVudCkKCX0=",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(
      _smallKansas,
      _PackageIndexBrowser_1(_smallKansas),
      _event,
    );
  }, ["self", "smallKansas", "event"]),
]]);
