_declareType_6(
  "PlotSet",
  false,
  "PlotSet",
  ["@Object"],
  ["plotMatrix"],
  "List",
);
_declareMethodList_3(["PlotSet"], "PlotSet", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBsb3RNYXRyaXggPSBzZWxmLnBsb3RNYXRyaXg7CgkJbGV0IHJvd0hlaWdodCA9IHNlbGYucm93SGVpZ2h0OwoJCWxldCBjb2x1bW5XaWR0aCA9IHJvd0hlaWdodDsKCQlsZXQgW20sIG5dID0gcGxvdE1hdHJpeC5zaGFwZTsKCQlbCgkJCSc8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IiUiIGhlaWdodD0iJSI+Jy5mb3JtYXQoCgkJCQlbCgkJCQkJbiAqIChjb2x1bW5XaWR0aCAqIDEuMjUpLAoJCQkJCW0gKiAocm93SGVpZ2h0ICogMS4yNSkKCQkJCV0KCQkJKSwKCQkJeyA6aSA6aiB8CgkJCQlsZXQgcCA9IHBsb3RNYXRyaXhbaV1bal07CgkJCQlwLmlzTm90TmlsLmlmIHsKCQkJCQlsZXQgZCA9IHAuTGluZURyYXdpbmc7CgkJCQkJZC5oZWlnaHQhKHJvd0hlaWdodCk7CgkJCQkJWwoJCQkJCQknPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoJSwgJSkiPicuZm9ybWF0KAoJCQkJCQkJWwoJCQkJCQkJCShqIC0gMSkgKiAoY29sdW1uV2lkdGggKiAxLjI1KSwKCQkJCQkJCQkoaSAtIDEpICogKHJvd0hlaWdodCAqIDEuMjUpCgkJCQkJCQldCgkJCQkJCSksCgkJCQkJCWQuZHJhd2luZy5zdmdTdHJpbmcud2l0aG91dFRyYWlsaW5nQmxhbmtzLAoJCQkJCQknPC9nPicKCQkJCQldCgkJCQl9IHsKCQkJCQknJwoJCQkJfQoJCQl9LnRhYmxlKFsxIC4uIG1dLCBbMSAuLiBuXSksCgkJCSc8L3N2Zz4nCgkJXS5qb2luU3ZnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _plotMatrix = _plotMatrix_1(_self);
    let _rowHeight = _rowHeight_1(_self);
    let _columnWidth = _rowHeight;
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_plotMatrix), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _joinSvg_1([
      _format_2(
        '<svg xmlns="http://www.w3.org/2000/svg" width="%" height="%">',
        [
          _asterisk_2(_n, _asterisk_2(_columnWidth, 1.25)),
          _asterisk_2(_m, _asterisk_2(_rowHeight, 1.25)),
        ],
      ),
      _table_3(
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          let _p = _at_2(_at_2(_plotMatrix, _i), _j);
          return _if_3(
            _isNotNil_1(_p),
            sl.annotateFunction(function () {
              /* Statements */
              let _d = _LineDrawing_1(_p);
              _heightInPlace_2(_d, _rowHeight);
              return [
                _format_2('<g transform="translate(%, %)">', [
                  _asterisk_2(
                    _hyphenMinus_2(_j, 1n),
                    _asterisk_2(_columnWidth, 1.25),
                  ),
                  _asterisk_2(
                    _hyphenMinus_2(_i, 1n),
                    _asterisk_2(_rowHeight, 1.25),
                  ),
                ]),
                _withoutTrailingBlanks_1(_svgString_1(_drawing_1(_d))),
                "</g>",
              ];
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return "";
            }, []),
          );
        }, ["i", "j"]),
        _listRange_2(1n, _m),
        _listRange_2(1n, _n),
      ),
      "</svg>",
    ]);
  }, ["self"]),
], [
  ["rowHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYucGxvdE1hdHJpeC5zaGFwZTsKCQkobiA9IDEpLmlmIHsKCQkJMTAwCgkJfSB7CgkJCTQ1CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_plotMatrix_1(_self)), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 100n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 45n;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "PlotSet", [[
  ["PlotSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkUGxvdFNldChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedPlotSet_1(_self);
  }, ["self"]),
], [
  ["PlotSet"],
  ["self", "shape"],
  "eyA6c2VsZiA6c2hhcGUgfAoJCVBsb3RTZXQoCgkJCXNlbGYuYXJyYXlSZXNoYXBlKHNoYXBlLCBuaWwpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _shape) {
    /* Statements */
    return _PlotSet_1(_arrayReshape_3(_self, _shape, null));
  }, ["self", "shape"]),
]]);
