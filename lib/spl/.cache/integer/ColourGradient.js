/*  Requires: LibraryItem  */

_declareType_6(
  "ColourGradient",
  false,
  "ColourGradient",
  ["@Object", "@Store"],
  ["colourList", "positionList"],
  "List",
);
_declareMethodList_3(["ColourGradient"], "ColourGradient", [[
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHcgPSAzMDA7CgkJbGV0IGggPSA1MDsKCQlsZXQgcHJlID0gWwoJCQknPHN2ZycsCgkJCScJd2lkdGg9IiUiIGhlaWdodD0iJSInLmZvcm1hdChbdywgaF0pLAoJCQknCXZpZXdCb3g9IjAgMCAlICUiJy5mb3JtYXQoW3csIGhdKSwKCQkJJwl4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciJywKCQkJJwl4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayInLAoJCQknPicsCgkJCSc8ZGVmcz4nLAoJCQknCTxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGllbnQiPicKCQldOwoJCWxldCBzdG9wcyA9IHsgOmMgOnAgfAoJCQknCQk8c3RvcCBvZmZzZXQ9IiUiIHN0b3AtY29sb3I9IiUiIC8+Jy5mb3JtYXQoCgkJCQlbCgkJCQkJcC5kZWNpbWFsU3RyaW5nVG9TY2FsZSgzKSwKCQkJCQljLkNvbG91ci5yZ2JTdHJpbmcKCQkJCV0KCQkJKQoJCX0uemlwV2l0aChzZWxmLmNvbG91ckxpc3QsIHNlbGYucG9zaXRpb25MaXN0KTsKCQlsZXQgcG9zdCA9IFsKCQkJJwk8L2xpbmVhckdyYWRpZW50PicsCgkJCSc8L2RlZnM+JywKCQkJJzxyZWN0IHdpZHRoPSIlIiBoZWlnaHQ9IiUiIGZpbGw9InVybCgjZ3JhZGllbnQpIiAvPicuZm9ybWF0KFt3LCBoXSksCgkJCSc8L3N2Zz4nCgkJXTsKCQlbcHJlLCBzdG9wcywgcG9zdF0uam9pblN2ZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _w = 300n;
    let _h = 50n;
    let _pre = [
      "<svg",
      _format_2('	width="%" height="%"', [_w, _h]),
      _format_2('	viewBox="0 0 % %"', [_w, _h]),
      '	xmlns="http://www.w3.org/2000/svg"',
      '	xmlns:xlink="http://www.w3.org/1999/xlink"',
      ">",
      "<defs>",
      '	<linearGradient id="gradient">',
    ];
    let _stops = _zipWith_3(
      sl.annotateFunction(function (_c, _p) {
        /* Statements */
        return _format_2('		<stop offset="%" stop-color="%" />', [
          _decimalStringToScale_2(_p, 3n),
          _rgbString_1(_Colour_1(_c)),
        ]);
      }, ["c", "p"]),
      _colourList_1(_self),
      _positionList_1(_self),
    );
    let _post = [
      "	</linearGradient>",
      "</defs>",
      _format_2('<rect width="%" height="%" fill="url(#gradient)" />', [
        _w,
        _h,
      ]),
      "</svg>",
    ];
    return _joinSvg_1([_pre, _stops, _post]);
  }, ["self"]),
], [
  ["isEquallySpaced"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnBvc2l0aW9uTGlzdDsKCQlwLmlzQXJpdGhtZXRpY1Byb2dyZXNzaW9uKHBbMl0gLSBwWzFdLCB+KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _positionList_1(_self);
    return _isArithmeticProgression_3(
      _p,
      _hyphenMinus_2(_at_2(_p, 2n), _at_2(_p, 1n)),
      _tilde_2,
    );
  }, ["self"]),
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuY29sb3VyTGlzdC5zaGFwZTsKCQluID0gMyAmIHsKCQkJc2VsZi5wb3NpdGlvbkxpc3Quc2l6ZSA9IG0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_colourList_1(_self)), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _ampersand_2(
      _equalsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_size_1(_positionList_1(_self)), _m);
      }, []),
    );
  }, ["self"]),
], [
  ["resample"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcCA9ICgwLjAgLS0gMS4wKS5kaXNjcmV0aXplKGFuSW50ZWdlcik7CgkJQ29sb3VyR3JhZGllbnQoCgkJCXAuY29sbGVjdChzZWxmLnVuYXJ5RnVuY3Rpb24pLAoJCQluaWwKCQkpCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _anInteger);
    return _ColourGradient_2(_collect_2(_p, _unaryFunction_1(_self)), null);
  }, ["self", "anInteger"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZhbGlkLmlmIHsKCQkJc2VsZi5jb2xvdXJMaXN0LnNpemUKCQl9IHsKCQkJc2VsZi5lcnJvcignc2l6ZTogaW52YWxpZCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isValid_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_colourList_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "size: invalid");
      }, []),
    );
  }, ["self"]),
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbkxpc3QubGluZWFySW50ZXJwb2xhdG9yKAoJCQlzZWxmLmNvbG91ckxpc3QKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearInterpolator_2(_positionList_1(_self), _colourList_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ColourGradient", [[
  ["ColourGradient"],
  ["self", "positionListOrNil"],
  "eyA6c2VsZiA6cG9zaXRpb25MaXN0T3JOaWwgfAoJCXVuY2hlY2tlZENvbG91ckdyYWRpZW50KAoJCQlzZWxmLAoJCQlwb3NpdGlvbkxpc3RPck5pbC5pZk5pbCB7CgkJCQkoMC4wIC0tIDEuMCkuZGlzY3JldGl6ZSgKCQkJCQlzZWxmLnNpemUKCQkJCSkKCQkJfQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _positionListOrNil) {
    /* Statements */
    return _uncheckedColourGradient_2(
      _self,
      _ifNil_2(
        _positionListOrNil,
        sl.annotateFunction(function () {
          /* Statements */
          return _discretize_2(
            _hyphenMinusHyphenMinus_2(0.0, 1.0),
            _size_1(_self),
          );
        }, []),
      ),
    );
  }, ["self", "positionListOrNil"]),
], [
  ["ColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBwXSA9IHNlbGY7CgkJQ29sb3VyR3JhZGllbnQoYywgcCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_self, 2n);
    let _c = _at_2(__SplVar2, 1n);
    let _p = _at_2(__SplVar2, 2n);
    return _ColourGradient_2(_c, _p);
  }, ["self"]),
], [
  ["continuousColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyR3JhZGllbnQoCgkJCXNlbGYsCgkJCSgwLjAgLS0gMS4wKS5kaXNjcmV0aXplKAoJCQkJc2VsZi5zaXplCgkJCSkuTGlzdAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ColourGradient_2(
      _self,
      _List_1(
        _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _size_1(_self)),
      ),
    );
  }, ["self"]),
], [
  ["discreteColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBbXTsKCQlsZXQgcCA9IFtdOwoJCWxldCB4ID0gMDsKCQlsZXQgeiA9IDEgLyBzZWxmLnNpemU7CgkJMS50b0RvKHNlbGYuc2l6ZSkgeyA6aSB8CgkJCWMuYWRkIShzZWxmW2ldKTsKCQkJcC5hZGQhKHgpOwoJCQljLmFkZCEoc2VsZltpXSk7CgkJCXAuYWRkISgoeCArIHopLm1pbigxKSk7CgkJCXggOj0geCArIHoKCQl9OwoJCUNvbG91ckdyYWRpZW50KGMsIHApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = [];
    let _p = [];
    let _x = 0n;
    let _z = _solidus_2(1n, _size_1(_self));
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        _addInPlace_2(_c, _at_2(_self, _i));
        _addInPlace_2(_p, _x);
        _addInPlace_2(_c, _at_2(_self, _i));
        _addInPlace_2(_p, _min_2(_plusSign_2(_x, _z), 1n));
        return _x = _plusSign_2(_x, _z);
      }, ["i"]),
    );
    return _ColourGradient_2(_c, _p);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ColourGradient", [[
  ["namedColourFunction"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQluYW1lZENvbG91ckdyYWRpZW50KGNvbGxlY3Rpb25OYW1lLCBwYWxldHRlTmFtZSkudW5hcnlGdW5jdGlvbgoJfQ==",
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _unaryFunction_1(
      _namedColourGradient_2(_collectionName, _paletteName),
    );
  }, ["collectionName", "paletteName"]),
], [
  ["namedColourFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lZENvbG91ckdyYWRpZW50LnVuYXJ5RnVuY3Rpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _unaryFunction_1(_namedColourGradient_1(_self));
  }, ["self"]),
], [
  ["namedColourGradient"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQlzeXN0ZW0KCQkuY29sb3VyR3JhZGllbnRzCgkJLmF0KGNvbGxlY3Rpb25OYW1lKQoJCS5hdChwYWxldHRlTmFtZSkKCQkuQ29sb3VyR3JhZGllbnQKCX0=",
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _ColourGradient_1(
      _at_2(_at_2(_colourGradients_1(_system), _collectionName), _paletteName),
    );
  }, ["collectionName", "paletteName"]),
], [
  ["namedColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygnLycpLmlmIHsKCQkJbGV0IFtjb2xsZWN0aW9uTmFtZSwgZ3JhZGllbnROYW1lXSA9IHNlbGYuc3BsaXRPbignLycpOwoJCQljb2xsZWN0aW9uTmFtZS5uYW1lZENvbG91ckdyYWRpZW50KGdyYWRpZW50TmFtZSkKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzeXN0ZW0uY29sb3VyR3JhZGllbnRzLmRvIHsgOmVhY2ggfAoJCQkJZWFjaC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCQkJKGtleSA9IHNlbGYpLmlmVHJ1ZSB7CgkJCQkJCWFuc3dlci5hZGQhKHZhbHVlKQoJCQkJCX0KCQkJCX0KCQkJfTsKCQkJYW5zd2VyLnNpemUuY2FzZU9mKFsKCQkJCTAgLT4geyBzZWxmLmVycm9yKCduYW1lZENvbG91ckdyYWRpZW50OiB1bmtub3duIGNvbG91ciBncmFkaWVudCcpIH0sCgkJCQkxIC0+IHsgYW5zd2VyWzFdLkNvbG91ckdyYWRpZW50IH0KCQkJXSkgewoJCQkJc2VsZi5lcnJvcignbmFtZWRDb2xvdXJHcmFkaWVudDogbXVsdGlwbGUgbWF0Y2hlcycpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, "/"),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
        let _collectionName = _at_2(__SplVar3, 1n);
        let _gradientName = _at_2(__SplVar3, 2n);
        return _namedColourGradient_2(_collectionName, _gradientName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _do_2(
          _colourGradients_1(_system),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _keysAndValuesDo_2(
              _each,
              sl.annotateFunction(function (_key, _value) {
                /* Statements */
                return _ifTrue_2(
                  _equalsSign_2(_key, _self),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_answer, _value);
                  }, []),
                );
              }, ["key", "value"]),
            );
          }, ["each"]),
        );
        return _caseOf_3(
          _size_1(_answer),
          [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "namedColourGradient: unknown colour gradient",
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _ColourGradient_1(_at_2(_answer, 1n));
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "namedColourGradient: multiple matches");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ColourGradient", [[
  ["parula"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLmNvbG91ckdyYWRpZW50c1snTWF0aHdvcmtzJ11bJ1BhcnVsYSddCgkJLkNvbG91ckdyYWRpZW50CgkJLnJlc2FtcGxlKHNlbGYpCgkJLmNvbG91ckxpc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _colourList_1(
      _resample_2(
        _ColourGradient_1(
          _at_2(_at_2(_colourGradients_1(_system), "Mathworks"), "Parula"),
        ),
        _self,
      ),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "ColourGradient", [[
  ["colourGradients"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDb2xvdXJHcmFkaWVudHMnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ColourGradients");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ColourGradients"],
      ["category", "Graphics/Colour"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/colour/ColourGradients.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _collect_2(
                _i,
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _if_3(
                    _isList_1(_j),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return [
                        _collect_2(
                          _j,
                          sl.annotateFunction(function (_k) {
                            /* Statements */
                            return _solidus_2(
                              _List_1(_parseBase16_1(_k)),
                              255n,
                            );
                          }, ["k"]),
                        ),
                        null,
                      ];
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return [
                        _collect_2(
                          _at_2(_j, "c"),
                          sl.annotateFunction(function (_k) {
                            /* Statements */
                            return _solidus_2(
                              _List_1(_parseBase16_1(_k)),
                              255n,
                            );
                          }, ["k"]),
                        ),
                        _at_2(_j, "p"),
                      ];
                    }, []),
                  );
                }, ["j"]),
              );
            }, ["i"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
