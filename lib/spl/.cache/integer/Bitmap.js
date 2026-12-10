_declareType_6(
  "Bitmap",
  false,
  "Bitmap",
  ["@Object"],
  ["bitMatrix", "scale"],
  "List",
);
_declareMethodList_3(["Bitmap"], "Bitmap", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["encodePbm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGJpdE1hdHJpeCA9IHNlbGYuYml0TWF0cml4OwoJCWxldCBzY2FsZSA9IHNlbGYuc2NhbGU7CgkJbGV0IFtyb3dDb3VudCwgY29sdW1uQ291bnRdID0gYml0TWF0cml4LnNoYXBlOwoJCWxldCBoZWFkZXIgPSBbCgkJCSdQMScsCgkJCSclICUnLmZvcm1hdChbY29sdW1uQ291bnQgKiBzY2FsZSwgcm93Q291bnQgKiBzY2FsZV0pCgkJXTsKCQlsZXQgcm93cyA9IGJpdE1hdHJpeC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNvbGxlY3QgeyA6aXRlbSB8CgkJCQlMaXN0KHNjYWxlLCBpdGVtLmJvb2xlLmludGVnZXJTdHJpbmcpLnVud29yZHMKCQkJfS51bndvcmRzCgkJfTsKCQkoaGVhZGVyICsrIChyb3dzLnJlcGxpY2F0ZShzY2FsZSkpKS51bmxpbmVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _bitMatrix = _bitMatrix_1(_self);
    let _scale = _scale_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_bitMatrix), 2n);
    let _rowCount = _at_2(__SplVar1, 1n);
    let _columnCount = _at_2(__SplVar1, 2n);
    let _header = [
      "P1",
      _format_2("% %", [
        _asterisk_2(_columnCount, _scale),
        _asterisk_2(_rowCount, _scale),
      ]),
    ];
    let _rows = _collect_2(
      _bitMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _unwords_1(
          _collect_2(
            _each,
            sl.annotateFunction(function (_item) {
              /* Statements */
              return _unwords_1(
                _List_2(_scale, _integerString_1(_boole_1(_item))),
              );
            }, ["item"]),
          ),
        );
      }, ["each"]),
    );
    return _unlines_1(
      _plusSignPlusSign_2(_header, _replicate_2(_rows, _scale)),
    );
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaXRNYXRyaXguc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_bitMatrix_1(_self));
  }, ["self"]),
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBuZ0ZpbGVOYW1lID0gJy90bXAvYml0bWFwLnBuZyc7CgkJc2VsZi53cml0ZVBuZyhwbmdGaWxlTmFtZSk7CgkJc3lzdGVtLnN5c3RlbUNvbW1hbmQoJ2Nocm9taXVtJywgW3BuZ0ZpbGVOYW1lXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _pngFileName = "/tmp/bitmap.png";
    _writePng_2(_self, _pngFileName);
    return _systemCommand_3(_system, "chromium", [_pngFileName]);
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaXRNYXRyaXguZmlyc3Quc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_first_1(_bitMatrix_1(_self)));
  }, ["self"]),
], [
  ["writePbm"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXN5c3RlbS53cml0ZVRleHRGaWxlKAoJCQlmaWxlTmFtZSwKCQkJc2VsZi5lbmNvZGVQYm0KCQkpCgl9",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _encodePbm_1(_self));
  }, ["self", "fileName"]),
], [
  ["writePng"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCWxldCBwYm1GaWxlTmFtZSA9ICcvdG1wL2JpdG1hcC5wYm0nOwoJCXN5c3RlbS53cml0ZVRleHRGaWxlKAoJCQlwYm1GaWxlTmFtZSwKCQkJc2VsZi5lbmNvZGVQYm0KCQkpOwoJCXN5c3RlbS5zeXN0ZW1Db21tYW5kKAoJCQknY29udmVydCcsCgkJCVsKCQkJCXBibUZpbGVOYW1lLAoJCQkJJy10cmFuc3BhcmVudCcsCgkJCQknd2hpdGUnLAoJCQkJJy1zdHJpcCcsCgkJCQlmaWxlTmFtZQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    let _pbmFileName = "/tmp/bitmap.pbm";
    _writeTextFile_3(_system, _pbmFileName, _encodePbm_1(_self));
    return _systemCommand_3(_system, "convert", [
      _pbmFileName,
      "-transparent",
      "white",
      "-strip",
      _fileName,
    ]);
  }, ["self", "fileName"]),
]]);
_declareMethodList_3(["List"], "Bitmap", [[
  ["Bitmap"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXNlbGYuaXNNYXRyaXguaWYgewoJCQl1bmNoZWNrZWRCaXRtYXAoc2VsZiwgc2NhbGUpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0JpdG1hcDogbm90IG1hdHJpeCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedBitmap_2(_self, _scale);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Bitmap: not matrix");
      }, []),
    );
  }, ["self", "scale"]),
], [
  ["Bitmap"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0bWFwKHNlbGYsIDFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Bitmap_2(_self, 1n);
  }, ["self"]),
]]);
