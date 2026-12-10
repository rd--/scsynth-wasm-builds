_declareType_6(
  "ColourGrid",
  false,
  "ColourGrid",
  ["@Object"],
  ["colourMatrix"],
  "List",
);
_declareMethodList_3(["ColourGrid"], "ColourGrid", [[
  ["LineDrawing", "colourGridToLineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hdHJpeCA9IHNlbGYuY29sb3VyTWF0cml4OwoJCWxldCBbaGVpZ2h0LCB3aWR0aF0gPSBzZWxmLnNoYXBlOwoJCWxldCBjZWxsU2l6ZSA9IHNlbGYuY2VsbFNpemU7CgkJbGV0IHlNYXggPSBoZWlnaHQgKiBjZWxsU2l6ZTsKCQlBbm5vdGF0ZWRHZW9tZXRyeSgKCQkJeyA6eCA6eSB8CgkJCQlsZXQgY29sb3VyID0gQ29sb3VyKG1hdHJpeFt5XVt4XSk7CgkJCQljb2xvdXIuaXNUcmFuc3BhcmVudC5pZiB7CgkJCQkJbmlsCgkJCQl9IHsKCQkJCQlsZXQgeDAgPSAoeCAtIDEpICogY2VsbFNpemU7CgkJCQkJbGV0IHkwID0geU1heCAtICgoeSAtIDEpICogY2VsbFNpemUpOwoJCQkJCUFubm90YXRlZEdlb21ldHJ5KAoJCQkJCQlSZWN0YW5nbGUoCgkJCQkJCQlbeDAsIHkwXSwKCQkJCQkJCVt4MCArIGNlbGxTaXplLCB5MCArIGNlbGxTaXplXQoJCQkJCQkpLAoJCQkJCQkoCgkJCQkJCQlmaWxsQ29sb3VyOiBjb2xvdXIKCQkJCQkJKQoJCQkJCSkKCQkJCX0KCQkJfS50YWJsZSgKCQkJCTEudG8od2lkdGgpLAoJCQkJMS50byhoZWlnaHQpCgkJCSkuY29sbGVjdChkZWxldGVNaXNzaW5nLzEpLkdlb21ldHJ5Q29sbGVjdGlvbiwKCQkJKAoJCQkJc3Ryb2tlQ29sb3VyOiBuaWwsCgkJCQlzdHJva2VXaWR0aDogbmlsCgkJCSkKCQkpLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _matrix = _colourMatrix_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _height = _at_2(__SplVar1, 1n);
    let _width = _at_2(__SplVar1, 2n);
    let _cellSize = _cellSize_1(_self);
    let _yMax = _asterisk_2(_height, _cellSize);
    return _LineDrawing_1(
      _AnnotatedGeometry_2(
        _GeometryCollection_1(
          _collect_2(
            _table_3(
              sl.annotateFunction(function (_x, _y) {
                /* Statements */
                let _colour = _Colour_1(_at_2(_at_2(_matrix, _y), _x));
                return _if_3(
                  _isTransparent_1(_colour),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return null;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _x0 = _asterisk_2(_hyphenMinus_2(_x, 1n), _cellSize);
                    let _y0 = _hyphenMinus_2(
                      _yMax,
                      _asterisk_2(_hyphenMinus_2(_y, 1n), _cellSize),
                    );
                    return _AnnotatedGeometry_2(
                      _Rectangle_2([_x0, _y0], [
                        _plusSign_2(_x0, _cellSize),
                        _plusSign_2(_y0, _cellSize),
                      ]),
                      _Record_1([["fillColour", _colour]]),
                    );
                  }, []),
                );
              }, ["x", "y"]),
              _to_2(1n, _width),
              _to_2(1n, _height),
            ),
            _deleteMissing_1,
          ),
        ),
        _Record_1([["strokeColour", null], ["strokeWidth", null]]),
      ),
    );
  }, ["self"]),
], [
  ["cellSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKDEwMCAvIG0ubWF4KG4gLyAxLmdvbGRlblJhdGlvKSkucm91bmQubWF4KDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _max_2(
      _round_1(
        _solidus_2(100n, _max_2(_m, _solidus_2(_n, _goldenRatio_1(1n)))),
      ),
      1n,
    );
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogU2ltcGxlciBmb3JtIGZvciBkaXJlY3QgZHJhd2luZyBvZiBtYXRyaWNlcyAmZXRjLiAqLwoJCWxldCBtYXRyaXggPSBzZWxmLmNvbG91ck1hdHJpeDsKCQlsZXQgW2hlaWdodCwgd2lkdGhdID0gc2VsZi5zaGFwZTsKCQlsZXQgY2VsbFNpemUgPSBzZWxmLmNlbGxTaXplOwoJCWxldCBpdGVtcyA9IHsgOnggOnkgfAoJCQlsZXQgY29sb3VyID0gQ29sb3VyKG1hdHJpeFt5XVt4XSk7CgkJCWNvbG91ci5pc1RyYW5zcGFyZW50LmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCSc8cmVjdCB4PSIlIiB5PSIlIiB3aWR0aD0iJSIgaGVpZ2h0PSIlIiBmaWxsPSIlIi8+Jy5mb3JtYXQoCgkJCQkJWwoJCQkJCQkoeCAtIDEgKiBjZWxsU2l6ZSksCgkJCQkJCSh5IC0gMSAqIGNlbGxTaXplKSwKCQkJCQkJY2VsbFNpemUsCgkJCQkJCWNlbGxTaXplLAoJCQkJCQljb2xvdXIucmdiU3RyaW5nCgkJCQkJXQoJCQkJKQoJCQl9CgkJfS50YWJsZSgKCQkJMS50byh3aWR0aCksCgkJCTEudG8oaGVpZ2h0KQoJCSkuY29sbGVjdChkZWxldGVNaXNzaW5nLzEpOwoJCVsKCQkJJzxzdmcgeG1sbnM9IiUiIHdpZHRoPSIlIiBoZWlnaHQ9IiUiIHZpZXdCb3g9IiUiPicuZm9ybWF0KAoJCQkJWwoJCQkJCSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycsCgkJCQkJd2lkdGggKiBjZWxsU2l6ZSwKCQkJCQloZWlnaHQgKiBjZWxsU2l6ZSwKCQkJCQlzZWxmLnZpZXdCb3guYXNTdmdWaWV3Qm94KAoJCQkJCQkoCgkJCQkJCQltYXJnaW46IDAsCgkJCQkJCQlwcmVjaXNpb246IDAKCQkJCQkJKQoJCQkJCSkKCQkJCV0KCQkJKSwKCQkJaXRlbXMsCgkJCSc8L3N2Zz4nCgkJXS5qb2luU3ZnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _matrix = _colourMatrix_1(_self);
    let __SplVar3 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _height = _at_2(__SplVar3, 1n);
    let _width = _at_2(__SplVar3, 2n);
    let _cellSize = _cellSize_1(_self);
    let _items = _collect_2(
      _table_3(
        sl.annotateFunction(function (_x, _y) {
          /* Statements */
          let _colour = _Colour_1(_at_2(_at_2(_matrix, _y), _x));
          return _if_3(
            _isTransparent_1(_colour),
            sl.annotateFunction(function () {
              /* Statements */
              return null;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _format_2(
                '<rect x="%" y="%" width="%" height="%" fill="%"/>',
                [
                  _asterisk_2(_hyphenMinus_2(_x, 1n), _cellSize),
                  _asterisk_2(_hyphenMinus_2(_y, 1n), _cellSize),
                  _cellSize,
                  _cellSize,
                  _rgbString_1(_colour),
                ],
              );
            }, []),
          );
        }, ["x", "y"]),
        _to_2(1n, _width),
        _to_2(1n, _height),
      ),
      _deleteMissing_1,
    );
    return _joinSvg_1([
      _format_2('<svg xmlns="%" width="%" height="%" viewBox="%">', [
        "http://www.w3.org/2000/svg",
        _asterisk_2(_width, _cellSize),
        _asterisk_2(_height, _cellSize),
        _asSvgViewBox_2(
          _viewBox_1(_self),
          _Record_1([["margin", 0n], ["precision", 0n]]),
        ),
      ]),
      _items,
      "</svg>",
    ]);
  }, ["self"]),
], [
  ["shape"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xvdXJNYXRyaXguZGltZW5zaW9ucygyKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dimensions_2(_colourMatrix_1(_self), 2n);
  }, ["self"]),
], [
  ["viewBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVjdGFuZ2xlKFswLCAwXSwgc2VsZi5zaGFwZS5yZXZlcnNlICogc2VsZi5jZWxsU2l6ZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Rectangle_2(
      [0n, 0n],
      _asterisk_2(_reverse_1(_shape_1(_self)), _cellSize_1(_self)),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ColourGrid", [[
  ["ColourGrid"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29sb3VyR3JpZChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedColourGrid_1(_self);
  }, ["self"]),
]]);
