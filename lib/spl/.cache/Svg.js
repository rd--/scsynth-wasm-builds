/*  Requires: Rectangle  */

_declareType_6("Svg", false, "Svg", ["@Object"], ["svgString"], "String");
_declareMethodList_3(["Svg"], "Svg", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGZpbGVOYW1lID0gJy90bXAvc3ZnSW1hZ2Uuc3ZnJzsKCQlzZWxmLndyaXRlU3ZnKGZpbGVOYW1lKTsKCQlzeXN0ZW0uc3lzdGVtQ29tbWFuZCgnY2hyb21pdW0nLCBbZmlsZU5hbWVdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _fileName = "/tmp/svgImage.svg";
    _writeSvg_2(_self, _fileName);
    return _systemCommand_3(_system, "chromium", [_fileName]);
  }, ["self"]),
], [
  ["writeSvg"],
  ["self", "fileName"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgfAoJCXN5c3RlbS53cml0ZVRleHRGaWxlKAoJCQlmaWxlTmFtZSwKCQkJc2VsZi5zdmdTdHJpbmcKCQkpCgl9",
  sl.annotateFunction(function (_self, _fileName) {
    /* Statements */
    return _writeTextFile_3(_system, _fileName, _svgString_1(_self));
  }, ["self", "fileName"]),
]]);
_declareMethodList_3(["String"], "Svg", [[
  ["Svg"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkU3ZnKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedSvg_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Svg", [[
  ["asSvgPointList"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IFt4LCB5XSA9IGVhY2g7CgkJCSclLCUnLmZvcm1hdCgKCQkJCVsKCQkJCQl4LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQkJeS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJCQldCgkJCSkKCQl9LnVud29yZHMKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    return _unwords_1(_collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        return _format_2("%,%", [
          _decimalStringToScale_2(_x, _precision),
          _decimalStringToScale_2(_y, _precision),
        ]);
      }, ["each"]),
    ));
  }, ["self", "options"]),
], [
  ["joinSvg"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0cmluZ0xpc3QgPSBzZWxmLmZsYXR0ZW47CgkJc3RyaW5nTGlzdC5hbnlTYXRpc2Z5IHsgOnggfAoJCQl4LmlzU3RyaW5nLm5vdAoJCX0uaWYgewoJCQlzZWxmLmVycm9yKCdpbnZhbGlkIGlucHV0JykKCQl9IHsKCQkJbGV0IG5vbkVtcHR5U3RyaW5nTGlzdCA9IHN0cmluZ0xpc3QucmVqZWN0KGlzRW1wdHkvMSk7CgkJCW5vbkVtcHR5U3RyaW5nTGlzdC51bmxpbmVzLlN2ZwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _stringList = _flatten_1(_self);
    return _if_3(
      _anySatisfy_2(
        _stringList,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _not_1(_isString_1(_x));
        }, ["x"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "invalid input");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nonEmptyStringList = _reject_2(_stringList, _isEmpty_1);
        return _Svg_1(_unlines_1(_nonEmptyStringList));
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Rectangle"], "Svg", [[
  ["asSvgViewBox"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBtYXJnaW4gPSBvcHRpb25zWydtYXJnaW4nXTsKCQlbCgkJCXNlbGYubG93ZXJMZWZ0WzFdIC0gbWFyZ2luLAoJCQlzZWxmLmxvd2VyTGVmdFsyXSAtIG1hcmdpbiwKCQkJc2VsZi53aWR0aCArIChtYXJnaW4gKiAyKSwKCQkJc2VsZi5oZWlnaHQgKyAobWFyZ2luICogMikKCQldLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKQoJCX0udW53b3JkcwoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let _margin = _at_2(_options, "margin");
    return _unwords_1(
      _collect_2(
        [
          _hyphenMinus_2(_at_2(_lowerLeft_1(_self), 1n), _margin),
          _hyphenMinus_2(_at_2(_lowerLeft_1(_self), 2n), _margin),
          _plusSign_2(_width_1(_self), _asterisk_2(_margin, 2n)),
          _plusSign_2(_height_1(_self), _asterisk_2(_margin, 2n)),
        ],
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _decimalStringToScale_2(_each, _precision);
        }, ["each"]),
      ),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["Function"], "Svg", [[
  ["scaledSvgFragments"],
  ["self/1", "height", "boundingCoordinates"],
  "eyA6c2VsZi8xIDpoZWlnaHQgOmJvdW5kaW5nQ29vcmRpbmF0ZXMgfAoJCWxldCBhY3R1YWxCb3VuZGluZ0JveCA9IGJvdW5kaW5nQ29vcmRpbmF0ZXMuUmVjdGFuZ2xlOwoJCWxldCBib3VuZGluZ0JveCA9IGFjdHVhbEJvdW5kaW5nQm94LmhlaWdodC5pc1plcm8uaWYgewoJCQlSZWN0YW5nbGUoCgkJCQlhY3R1YWxCb3VuZGluZ0JveC5sb3dlckxlZnQsCgkJCQlbYWN0dWFsQm91bmRpbmdCb3gucmlnaHQsIGFjdHVhbEJvdW5kaW5nQm94Lmxvd2VyICsgMV0KCQkJKQoJCX0gewoJCQlhY3R1YWxCb3VuZGluZ0JveAoJCX07CgkJbGV0IHlSYW5nZSA9IGJvdW5kaW5nQm94LmhlaWdodDsKCQlsZXQgcHJlY2lzaW9uID0gKDMgLSB5UmFuZ2UubG9nMTAucm91bmQpLm1heCgwKTsKCQlsZXQgc2NhbGVGYWN0b3IgPSAoaGVpZ2h0IC8gYm91bmRpbmdCb3guaGVpZ2h0KTsKCQlsZXQgc2NhbGVkQm91bmRpbmdCb3ggPSBSZWN0YW5nbGUoCgkJCWJvdW5kaW5nQm94Lmxvd2VyTGVmdCAqIHNjYWxlRmFjdG9yLAoJCQlib3VuZGluZ0JveC51cHBlclJpZ2h0ICogc2NhbGVGYWN0b3IKCQkpOyAvKiA/ICovCgkJbGV0IG9wdGlvbnMgPSAocHJlY2lzaW9uOiBwcmVjaXNpb24sIHNjYWxlRmFjdG9yOiBzY2FsZUZhY3Rvcik7CgkJbGV0IHN0cm9rZVdpdGggPSAoMC41IC8gc2NhbGVGYWN0b3IpOwoJCWxldCB5VHJhbnNsYXRpb24gPSBzY2FsZWRCb3VuZGluZ0JveC5oZWlnaHQgKyAoMiAqIHNjYWxlZEJvdW5kaW5nQm94Lmxvd2VyTGVmdFsyXSk7CgkJWwoJCQknPHN2ZyB4bWxucz0iJSIgd2lkdGg9IiUiIGhlaWdodD0iJSIgdmlld0JveD0iJSI+Jy5mb3JtYXQoCgkJCQlbCgkJCQkJJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJywKCQkJCQlzY2FsZWRCb3VuZGluZ0JveC53aWR0aC5kZWNpbWFsU3RyaW5nVG9TY2FsZSgxKSwKCQkJCQlzY2FsZWRCb3VuZGluZ0JveC5oZWlnaHQuZGVjaW1hbFN0cmluZ1RvU2NhbGUoMSksCgkJCQkJc2NhbGVkQm91bmRpbmdCb3guYXNTdmdWaWV3Qm94KAoJCQkJCQkoCgkJCQkJCQltYXJnaW46IDUsCgkJCQkJCQlwcmVjaXNpb246IHByZWNpc2lvbgoJCQkJCQkpCgkJCQkJKQoJCQkJXQoJCQkpLAoJCQknPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIlJSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCwgJSkgc2NhbGUoJSwgJSkiPicuZm9ybWF0KAoJCQkJWwoJCQkJCXN0cm9rZVdpdGguZGVjaW1hbFN0cmluZ1RvU2NhbGUoNCksICclJywKCQkJCQl5VHJhbnNsYXRpb24uZGVjaW1hbFN0cmluZ1RvU2NhbGUoNCksCgkJCQkJc2NhbGVGYWN0b3IuZGVjaW1hbFN0cmluZ1RvU2NhbGUoNCksCgkJCQkJc2NhbGVGYWN0b3IubmVnYXRlLmRlY2ltYWxTdHJpbmdUb1NjYWxlKDQpCgkJCQldCgkJCSksCgkJCXNlbGYob3B0aW9ucyksCgkJCSc8L2c+JywKCQkJJzwvc3ZnPicKCQldLmpvaW5TdmcKCX0=",
  sl.annotateFunction(function (_self_1, _height, _boundingCoordinates) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _height, _boundingCoordinates",
    ); /* Statements */
    let _actualBoundingBox = _Rectangle_1(_boundingCoordinates);
    let _boundingBox = _if_3(
      _isZero_1(_height_1(_actualBoundingBox)),
      sl.annotateFunction(function () {
        /* Statements */
        return _Rectangle_2(_lowerLeft_1(_actualBoundingBox), [
          _right_1(_actualBoundingBox),
          _plusSign_2(_lower_1(_actualBoundingBox), 1n),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _actualBoundingBox;
      }, []),
    );
    let _yRange = _height_1(_boundingBox);
    let _precision = _max_2(
      _hyphenMinus_2(3n, _round_1(_log10_1(_yRange))),
      0n,
    );
    let _scaleFactor = _solidus_2(_height, _height_1(_boundingBox));
    let _scaledBoundingBox = _Rectangle_2(
      _asterisk_2(_lowerLeft_1(_boundingBox), _scaleFactor),
      _asterisk_2(_upperRight_1(_boundingBox), _scaleFactor),
    );
    let _options = _Record_1([["precision", _precision], [
      "scaleFactor",
      _scaleFactor,
    ]]);
    let _strokeWith = _solidus_2(0.5, _scaleFactor);
    let _yTranslation = _plusSign_2(
      _height_1(_scaledBoundingBox),
      _asterisk_2(2n, _at_2(_lowerLeft_1(_scaledBoundingBox), 2n)),
    );
    return _joinSvg_1([
      _format_2('<svg xmlns="%" width="%" height="%" viewBox="%">', [
        "http://www.w3.org/2000/svg",
        _decimalStringToScale_2(_width_1(_scaledBoundingBox), 1n),
        _decimalStringToScale_2(_height_1(_scaledBoundingBox), 1n),
        _asSvgViewBox_2(
          _scaledBoundingBox,
          _Record_1([["margin", 5n], ["precision", _precision]]),
        ),
      ]),
      _format_2(
        '<g fill="none" stroke="black" stroke-width="%%" transform="translate(0, %) scale(%, %)">',
        [
          _decimalStringToScale_2(_strokeWith, 4n),
          "%",
          _decimalStringToScale_2(_yTranslation, 4n),
          _decimalStringToScale_2(_scaleFactor, 4n),
          _decimalStringToScale_2(_negate_1(_scaleFactor), 4n),
        ],
      ),
      _self_1(_options),
      "</g>",
      "</svg>",
    ]);
  }, ["self/1", "height", "boundingCoordinates"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Svg", [[
  ["svgArcTo"],
  [
    "rx",
    "ry",
    "xAxisRotation",
    "largeArcFlag",
    "sweepFlag",
    "x",
    "y",
    "precision",
  ],
  "eyA6cnggOnJ5IDp4QXhpc1JvdGF0aW9uIDpsYXJnZUFyY0ZsYWcgOnN3ZWVwRmxhZyA6eCA6eSA6cHJlY2lzaW9uIHwKCQknQSAlICUgJSAlICUgJSwlJy5mb3JtYXQoCgkJCVsKCQkJCXJ4LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlyeS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJeEF4aXNSb3RhdGlvbi5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJbGFyZ2VBcmNGbGFnLmJvb2xlLmludGVnZXJTdHJpbmcsCgkJCQlzd2VlcEZsYWcuYm9vbGUuaW50ZWdlclN0cmluZywKCQkJCXguZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXkuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(
    function (
      _rx,
      _ry,
      _xAxisRotation,
      _largeArcFlag,
      _sweepFlag,
      _x,
      _y,
      _precision,
    ) {
      /* Statements */
      return _format_2("A % % % % % %,%", [
        _decimalStringToScale_2(_rx, _precision),
        _decimalStringToScale_2(_ry, _precision),
        _decimalStringToScale_2(_xAxisRotation, _precision),
        _integerString_1(_boole_1(_largeArcFlag)),
        _integerString_1(_boole_1(_sweepFlag)),
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
      ]);
    },
    [
      "rx",
      "ry",
      "xAxisRotation",
      "largeArcFlag",
      "sweepFlag",
      "x",
      "y",
      "precision",
    ],
  ),
]]);
