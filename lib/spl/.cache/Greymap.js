_declareType_6(
  "Greymap",
  false,
  "Greymap",
  ["@Object"],
  ["greyMatrix"],
  "List",
);
_declareMethodList_3(["Greymap"], "Greymap", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["encodePgm"],
  ["self", "maxDepth"],
  "eyA6c2VsZiA6bWF4RGVwdGggfAoJCWxldCBbcm93Q291bnQsIGNvbHVtbkNvdW50XSA9IHNlbGYuZ3JleU1hdHJpeC5zaGFwZTsKCQlsZXQgaGVhZGVyID0gWwoJCQknUDInLAoJCQknJSAlJy5mb3JtYXQoW2NvbHVtbkNvdW50LCByb3dDb3VudF0pLAoJCQltYXhEZXB0aC5pbnRlZ2VyU3RyaW5nCgkJXTsKCQlsZXQgcm93cyA9IHNlbGYuZ3JleU1hdHJpeC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNvbGxlY3QgeyA6bGV2ZWwgfAoJCQkJbGV2ZWwuaXNCZXR3ZWVuKDAuMCwgMS4wKS5pZiB7CgkJCQkJKGxldmVsICogbWF4RGVwdGgpLnJvdW5kLmludGVnZXJTdHJpbmcKCQkJCX0gewoJCQkJCXNlbGYuZXJyb3IoJ2VuY29kZVBnbTogbm90ICgwLDEpIG1hdHJpeCcpCgkJCQl9CgkJCX0udW53b3JkcwoJCX07CgkJKGhlYWRlciArKyByb3dzKS51bmxpbmVzCgl9",
  function (_self, _maxDepth) {
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_greyMatrix_1(_self)), 2n);
    let _rowCount = _at_2(__SplVar1, 1n);
    let _columnCount = _at_2(__SplVar1, 2n);
    let _header = [
      "P2",
      _format_2("% %", [_columnCount, _rowCount]),
      _integerString_1(_maxDepth),
    ];
    let _rows = _collect_2(_greyMatrix_1(_self), function (_each) {
      return _unwords_1(_collect_2(_each, function (_level) {
        return _if_3(_isBetween_3(_level, 0.0, 1.0), function () {
          return _integerString_1(_round_1(_asterisk_2(_level, _maxDepth)));
        }, function () {
          return _error_2(_self, "encodePgm: not (0,1) matrix");
        });
      }));
    });
    return _unlines_1(_plusSignPlusSign_2(_header, _rows));
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmV5TWF0cml4Lm51bWJlck9mUm93cwoJfQ==",
  function (_self) {
    return _numberOfRows_1(_greyMatrix_1(_self));
  },
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBuZ0ZpbGVOYW1lID0gJy90bXAvZ3JleW1hcC5wbmcnOwoJCXNlbGYud3JpdGVQbmcocG5nRmlsZU5hbWUpOwoJCXN5c3RlbS5zeXN0ZW1Db21tYW5kKCdjaHJvbWl1bScsIFtwbmdGaWxlTmFtZV0pCgl9",
  function (_self) {
    let _pngFileName = "/tmp/greymap.png";
    _writePng_2(_self, _pngFileName);
    return _systemCommand_3(_system, "chromium", [_pngFileName]);
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmV5TWF0cml4Lm51bWJlck9mQ29sdW1ucwoJfQ==",
  function (_self) {
    return _numberOfColumns_1(_greyMatrix_1(_self));
  },
], [
  ["writePgm"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXN5c3RlbS53cml0ZVRleHRGaWxlKAoJCQlmaWxlTmFtZSwKCQkJc2VsZi5lbmNvZGVQZ20oMjU1TCkKCQkpCgl9",
  function (_self, _fileName) {
    return _writeTextFile_3(_system, _fileName, _encodePgm_2(_self, 255n));
  },
], [
  ["writePng"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCWxldCBwZ21GaWxlTmFtZSA9ICcvdG1wL2dyZXltYXAucGdtJzsKCQlzZWxmLndyaXRlUGdtKHBnbUZpbGVOYW1lKTsKCQlzeXN0ZW0uc3lzdGVtQ29tbWFuZCgnY29udmVydCcsIFtwZ21GaWxlTmFtZSwgJy10cmFuc3BhcmVudCcsICd3aGl0ZScsICctc3RyaXAnLCBmaWxlTmFtZV0pCgl9",
  function (_self, _fileName) {
    let _pgmFileName = "/tmp/greymap.pgm";
    _writePgm_2(_self, _pgmFileName);
    return _systemCommand_3(_system, "convert", [
      _pgmFileName,
      "-transparent",
      "white",
      "-strip",
      _fileName,
    ]);
  },
]]);
_declareMethodList_3(["List"], "Greymap", [[
  ["Greymap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCXVuY2hlY2tlZEdyZXltYXAoc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignR3JleW1hcDogbm90IG1hdHJpeCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isMatrix_1(_self), function () {
      return _uncheckedGreymap_1(_self);
    }, function () {
      return _error_2(_self, "Greymap: not matrix");
    });
  },
]]);
