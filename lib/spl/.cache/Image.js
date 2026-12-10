_declareType_6("Image", false, "Image", ["@Object"], ["imageArray"], "List");
_declareMethodList_3(["Image"], "Image", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["encodePpm"],
  ["self", "maxDepth"],
  "eyA6c2VsZiA6bWF4RGVwdGggfAoJCWxldCBbcm93Q291bnQsIGNvbHVtbkNvdW50LCBwaXhlbENvdW50XSA9IHNlbGYuaW1hZ2VBcnJheS5zaGFwZTsKCQlsZXQgaGVhZGVyID0gWwoJCQknUDMnLAoJCQknJSAlJy5mb3JtYXQoW2NvbHVtbkNvdW50LCByb3dDb3VudF0pLAoJCQltYXhEZXB0aC5pbnRlZ2VyU3RyaW5nCgkJXTsKCQlsZXQgcm93cyA9IHNlbGYuaW1hZ2VBcnJheS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNvbGxlY3QgeyA6cGl4ZWwgfAoJCQkJbGV0IHBpeGVsRGF0YSA9IHBpeGVsLmlzVmFsaWRSZ2IuaWYgewoJCQkJCShwaXhlbC5maXJzdCgzKSAqIG1heERlcHRoKS5yb3VuZAoJCQkJfSB7CgkJCQkJW21heERlcHRoLCBtYXhEZXB0aCwgbWF4RGVwdGhdCgkJCQl9OwoJCQkJcGl4ZWxEYXRhLmNvbGxlY3QoY29uY2lzZVByaW50U3RyaW5nLzEpLnVud29yZHMKCQkJfS51bndvcmRzCgkJfTsKCQkoaGVhZGVyICsrIHJvd3MpLnVubGluZXMKCX0=",
  sl.annotateFunction(function (_self, _maxDepth) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_imageArray_1(_self)), 3n);
    let _rowCount = _at_2(__SplVar1, 1n);
    let _columnCount = _at_2(__SplVar1, 2n);
    let _pixelCount = _at_2(__SplVar1, 3n);
    let _header = [
      "P3",
      _format_2("% %", [_columnCount, _rowCount]),
      _integerString_1(_maxDepth),
    ];
    let _rows = _collect_2(
      _imageArray_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _unwords_1(
          _collect_2(
            _each,
            sl.annotateFunction(function (_pixel) {
              /* Statements */
              let _pixelData = _if_3(
                _isValidRgb_1(_pixel),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _round_1(_asterisk_2(_first_2(_pixel, 3n), _maxDepth));
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_maxDepth, _maxDepth, _maxDepth];
                }, []),
              );
              return _unwords_1(_collect_2(_pixelData, _concisePrintString_1));
            }, ["pixel"]),
          ),
        );
      }, ["each"]),
    );
    return _unlines_1(_plusSignPlusSign_2(_header, _rows));
  }, ["self", "maxDepth"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbWFnZUFycmF5LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_imageArray_1(_self));
  }, ["self"]),
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBuZ0ZpbGVOYW1lID0gJy90bXAvaW1hZ2UucG5nJzsKCQlzZWxmLndyaXRlUG5nKHBuZ0ZpbGVOYW1lKTsKCQlzeXN0ZW0uc3lzdGVtQ29tbWFuZCgnY2hyb21pdW0nLCBbcG5nRmlsZU5hbWVdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _pngFileName = "/tmp/image.png";
    _writePng_2(_self, _pngFileName);
    return _systemCommand_3(_system, "chromium", [_pngFileName]);
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbWFnZUFycmF5LmFueU9uZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_imageArray_1(_self)));
  }, ["self"]),
], [
  ["writePng"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCWxldCBwcG1GaWxlTmFtZSA9ICcvdG1wL2ltYWdlLnBwbSc7CgkJc2VsZi53cml0ZVBwbShwcG1GaWxlTmFtZSk7CgkJc3lzdGVtLnN5c3RlbUNvbW1hbmQoJ2NvbnZlcnQnLCBbcHBtRmlsZU5hbWUsICctdHJhbnNwYXJlbnQnLCAnd2hpdGUnLCAnLXN0cmlwJywgZmlsZU5hbWVdKQoJfQ==",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    let _ppmFileName = "/tmp/image.ppm";
    _writePpm_2(_self, _ppmFileName);
    return _systemCommand_3(_system, "convert", [
      _ppmFileName,
      "-transparent",
      "white",
      "-strip",
      _fileName,
    ]);
  }, ["self", "fileName"]),
], [
  ["writePpm"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXN5c3RlbS53cml0ZVRleHRGaWxlKAoJCQlmaWxlTmFtZSwKCQkJc2VsZi5lbmNvZGVQcG0oMjU1KQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _encodePpm_2(_self, 255n));
  }, ["self", "fileName"]),
]]);
_declareMethodList_3(["List"], "Image", [[
  ["Image"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5LmlmIHsKCQkJdW5jaGVja2VkSW1hZ2Uoc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignSW1hZ2U6IG5vdCBhcnJheScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isArray_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedImage_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Image: not array");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Image", [[
  ["constantImage"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNoYXBlLmNvbnN0YW50QXJyYXkoCgkJCVtzZWxmLCBzZWxmLCBzZWxmXQoJCSkuSW1hZ2UKCX0=",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _Image_1(_constantArray_2(_shape, [_self, _self, _self]));
  }, ["self", "shape"]),
]]);
_declareMethodList_3(["List"], "Image", [[
  ["constantImage"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNoYXBlLmNvbnN0YW50QXJyYXkoCgkJCXNlbGYKCQkpLkltYWdlCgl9",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _Image_1(_constantArray_2(_shape, _self));
  }, ["self", "shape"]),
]]);
_declareMethodList_3(["RgbColour"], "Image", [[
  ["constantImage"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCXNlbGYucmdiLmNvbnN0YW50SW1hZ2Uoc2hhcGUpCgl9",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _constantImage_2(_rgb_1(_self), _shape);
  }, ["self", "shape"]),
]]);
