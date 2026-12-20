/*  Requires: ColumnBrowser SmallKansas  */

_declareMethodList_3(["SmallKansas"], "ScalaJiMetaBrowser", [[
  ["ScalaJiMetaBrowser"],
  ["self", "meta"],
  "eyA6c2VsZiA6bWV0YSB8CgkJc2VsZi5Db2x1bW5Ccm93c2VyKAoJCQknU2NhbGEgSmkgTWV0YSBCcm93c2VyJywKCQkJJ3RleHQvaHRtbCcsCgkJCWZhbHNlLCBmYWxzZSwgWzEsIDRdLCBuaWwsIG5pbAoJCSkgeyA6YnJvd3NlciA6cGF0aCB8CgkJCXBhdGguc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7CgkJCQkJbWV0YS5rZXlzCgkJCQl9LAoJCQkJMSAtPiB7CgkJCQkJbWV0YVtwYXRoWzFdXS5jb2xsZWN0KGRlc2NyaXB0aW9uLzEpCgkJCQl9LAoJCQkJMiAtPiB7CgkJCQkJbWV0YVtwYXRoWzFdXS5kZXRlY3QgeyA6ZWFjaCB8CgkJCQkJCWVhY2guZGVzY3JpcHRpb24gPSBwYXRoWzJdCgkJCQkJfS5odG1sVmlldy5vdXRlckh0bWwKCQkJCX0KCQkJXSkKCQl9Cgl9",
  function (_self, _meta) {
    return _ColumnBrowser_9(
      _self,
      "Scala Ji Meta Browser",
      "text/html",
      false,
      false,
      [1n, 4n],
      null,
      null,
      function (_browser, _path) {
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(0n, function () {
            return _keys_1(_meta);
          }),
          _hyphenMinusGreaterThanSign_2(1n, function () {
            return _collect_2(_at_2(_meta, _at_2(_path, 1n)), _description_1);
          }),
          _hyphenMinusGreaterThanSign_2(2n, function () {
            return _outerHtml_1(
              _htmlView_1(
                _detect_2(_at_2(_meta, _at_2(_path, 1n)), function (_each) {
                  return _equalsSign_2(_description_1(_each), _at_2(_path, 2n));
                }),
              ),
            );
          }),
        ]);
      },
    );
  },
]]);
_declareType_6(
  "ScalaJiMetaBrowser",
  false,
  "ScalaJiMetaBrowser",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(["ScalaJiMetaBrowser"], "ScalaJiMetaBrowser", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0uYXdhaXRMaWJyYXJ5SXRlbXMoWwoJCQknU2NhbGFUdW5pbmdBcmNoaXZlJywKCQkJJ1NjYWxhVHVuaW5nTWV0YUFyY2hpdmUnCgkJXSkgewoJCQlsZXQgbWV0YSA9IHN5c3RlbS5zY2FsYVR1bmluZ01ldGFBcmNoaXZlOwoJCQlsZXQgYXJjaGl2ZSA9IHN5c3RlbS5zY2FsYVJhdGlvbmFsVHVuaW5nQXJjaGl2ZTsKCQkJc21hbGxLYW5zYXMuYWRkRnJhbWUoCgkJCQlzbWFsbEthbnNhcy5TY2FsYUppTWV0YUJyb3dzZXIoCgkJCQkJbWV0YS5jb2xsZWN0IHsgOmF1dGhvciB8CgkJCQkJCWF1dGhvci5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQkJYXJjaGl2ZVtlYWNoXQoJCQkJCQl9CgkJCQkJfQoJCQkJKSwKCQkJCWV2ZW50CgkJCSkKCQl9Cgl9",
  function (_self, _smallKansas, _event) {
    return _awaitLibraryItems_3(_system, [
      "ScalaTuningArchive",
      "ScalaTuningMetaArchive",
    ], function () {
      let _meta = _scalaTuningMetaArchive_1(_system);
      let _archive = _scalaRationalTuningArchive_1(_system);
      return _addFrame_3(
        _smallKansas,
        _ScalaJiMetaBrowser_2(
          _smallKansas,
          _collect_2(_meta, function (_author) {
            return _collect_2(_author, function (_each) {
              return _at_2(_archive, _each);
            });
          }),
        ),
        _event,
      );
    });
  },
]]);
