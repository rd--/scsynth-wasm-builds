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
  "eyA6c2VsZiB8CgkJbGV0IHcgPSAzMDBMOwoJCWxldCBoID0gNTBMOwoJCWxldCBwcmUgPSBbCgkJCSc8c3ZnJywKCQkJJwl3aWR0aD0iJSIgaGVpZ2h0PSIlIicuZm9ybWF0KFt3LCBoXSksCgkJCScJdmlld0JveD0iMCAwICUgJSInLmZvcm1hdChbdywgaF0pLAoJCQknCXhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyInLAoJCQknCXhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIicsCgkJCSc+JywKCQkJJzxkZWZzPicsCgkJCScJPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCI+JwoJCV07CgkJbGV0IHN0b3BzID0geyA6YyA6cCB8CgkJCScJCTxzdG9wIG9mZnNldD0iJSIgc3RvcC1jb2xvcj0iJSIgLz4nLmZvcm1hdCgKCQkJCVsKCQkJCQlwLmRlY2ltYWxTdHJpbmdUb1NjYWxlKDNMKSwKCQkJCQlDb2xvdXIoYykucmdiU3RyaW5nCgkJCQldCgkJCSkKCQl9LnppcFdpdGgoc2VsZi5jb2xvdXJMaXN0LCBzZWxmLnBvc2l0aW9uTGlzdCk7CgkJbGV0IHBvc3QgPSBbCgkJCScJPC9saW5lYXJHcmFkaWVudD4nLAoJCQknPC9kZWZzPicsCgkJCSc8cmVjdCB3aWR0aD0iJSIgaGVpZ2h0PSIlIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIgLz4nLmZvcm1hdChbdywgaF0pLAoJCQknPC9zdmc+JwoJCV07CgkJW3ByZSwgc3RvcHMsIHBvc3RdLmpvaW5TdmcKCX0=",
  function (_self) {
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
      function (_c, _p) {
        return _format_2('		<stop offset="%" stop-color="%" />', [
          _decimalStringToScale_2(_p, 3n),
          _rgbString_1(_Colour_1(_c)),
        ]);
      },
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
  },
], [
  ["isEquallySpaced"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnBvc2l0aW9uTGlzdDsKCQlwLmlzQXJpdGhtZXRpY1Byb2dyZXNzaW9uKHBbMkxdIC0gcFsxTF0sIH4pCgl9",
  function (_self) {
    let _p = _positionList_1(_self);
    return _isArithmeticProgression_3(
      _p,
      _hyphenMinus_2(_at_2(_p, 2n), _at_2(_p, 1n)),
      _tilde_2,
    );
  },
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuY29sb3VyTGlzdC5zaGFwZTsKCQluID0gM0wgJiB7CgkJCXNlbGYucG9zaXRpb25MaXN0LnNpemUgPSBtCgkJfQoJfQ==",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_colourList_1(_self)), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _ampersand_2(_equalsSign_2(_n, 3n), function () {
      return _equalsSign_2(_size_1(_positionList_1(_self)), _m);
    });
  },
], [
  ["resample"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcCA9ICgwLjAgLS0gMS4wKS5kaXNjcmV0aXplKGFuSW50ZWdlcik7CgkJQ29sb3VyR3JhZGllbnQoCgkJCXAuY29sbGVjdChzZWxmLnVuYXJ5RnVuY3Rpb24pLAoJCQlwCgkJKQoJfQ==",
  function (_self, _anInteger) {
    let _p = _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _anInteger);
    return _ColourGradient_2(_collect_2(_p, _unaryFunction_1(_self)), _p);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZhbGlkLmlmIHsKCQkJc2VsZi5jb2xvdXJMaXN0LnNpemUKCQl9IHsKCQkJc2VsZi5lcnJvcignc2l6ZTogaW52YWxpZCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isValid_1(_self), function () {
      return _size_1(_colourList_1(_self));
    }, function () {
      return _error_2(_self, "size: invalid");
    });
  },
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvbkxpc3QubGluZWFySW50ZXJwb2xhdG9yKAoJCQlzZWxmLmNvbG91ckxpc3QKCQkpCgl9",
  function (_self) {
    return _linearInterpolator_2(_positionList_1(_self), _colourList_1(_self));
  },
]]);
_declareMethodList_3(["List"], "ColourGradient", [[
  ["ColourGradient"],
  ["colourList", "positionList"],
  "eyA6Y29sb3VyTGlzdCA6cG9zaXRpb25MaXN0IHwKCQl1bmNoZWNrZWRDb2xvdXJHcmFkaWVudCgKCQkJY29sb3VyTGlzdCwKCQkJcG9zaXRpb25MaXN0CgkJKQoJfQ==",
  function (_colourList, _positionList) {
    return _uncheckedColourGradient_2(_colourList, _positionList);
  },
], [
  ["continuousColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29sb3VyR3JhZGllbnQoCgkJCXNlbGYsCgkJCSgwLjAgLS0gMS4wKS5kaXNjcmV0aXplKAoJCQkJc2VsZi5zaXplCgkJCSkKCQkpCgl9",
  function (_self) {
    return _ColourGradient_2(
      _self,
      _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _size_1(_self)),
    );
  },
], [
  ["discreteColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBbXTsKCQlsZXQgcCA9IFtdOwoJCWxldCB4ID0gMC4wOwoJCWxldCB6ID0gMS4wIC8gc2VsZi5zaXplOwoJCTFMLnRvRG8oc2VsZi5zaXplKSB7IDppIHwKCQkJYy5hZGQhKHNlbGZbaV0pOwoJCQlwLmFkZCEoeCk7CgkJCWMuYWRkIShzZWxmW2ldKTsKCQkJcC5hZGQhKCh4ICsgeikubWluKDEuMCkpOwoJCQl4IDo9IHggKyB6CgkJfTsKCQlDb2xvdXJHcmFkaWVudChjLCBwKQoJfQ==",
  function (_self) {
    let _c = [];
    let _p = [];
    let _x = 0.0;
    let _z = _solidus_2(1.0, _size_1(_self));
    _toDo_3(1n, _size_1(_self), function (_i) {
      _addInPlace_2(_c, _at_2(_self, _i));
      _addInPlace_2(_p, _x);
      _addInPlace_2(_c, _at_2(_self, _i));
      _addInPlace_2(_p, _min_2(_plusSign_2(_x, _z), 1.0));
      return _x = _plusSign_2(_x, _z);
    });
    return _ColourGradient_2(_c, _p);
  },
]]);
_declareMethodList_3(["String"], "ColourGradient", [[
  ["namedColourFunction"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQluYW1lZENvbG91ckdyYWRpZW50KGNvbGxlY3Rpb25OYW1lLCBwYWxldHRlTmFtZSkudW5hcnlGdW5jdGlvbgoJfQ==",
  function (_collectionName, _paletteName) {
    return _unaryFunction_1(
      _namedColourGradient_2(_collectionName, _paletteName),
    );
  },
], [
  ["namedColourFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uYW1lZENvbG91ckdyYWRpZW50LnVuYXJ5RnVuY3Rpb24KCX0=",
  function (_self) {
    return _unaryFunction_1(_namedColourGradient_1(_self));
  },
], [
  ["namedColourGradient"],
  ["collectionName", "paletteName"],
  "eyA6Y29sbGVjdGlvbk5hbWUgOnBhbGV0dGVOYW1lIHwKCQlzeXN0ZW0KCQkuY29sb3VyR3JhZGllbnRzCgkJLmF0KGNvbGxlY3Rpb25OYW1lKQoJCS5hdChwYWxldHRlTmFtZSkKCX0=",
  function (_collectionName, _paletteName) {
    return _at_2(
      _at_2(_colourGradients_1(_system), _collectionName),
      _paletteName,
    );
  },
], [
  ["namedColourGradient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlcygnLycpLmlmIHsKCQkJbGV0IFtjb2xsZWN0aW9uTmFtZSwgZ3JhZGllbnROYW1lXSA9IHNlbGYuc3BsaXRPbignLycpOwoJCQljb2xsZWN0aW9uTmFtZS5uYW1lZENvbG91ckdyYWRpZW50KGdyYWRpZW50TmFtZSkKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQlzeXN0ZW0uY29sb3VyR3JhZGllbnRzLmRvIHsgOmVhY2ggfAoJCQkJZWFjaC5rZXlzQW5kVmFsdWVzRG8geyA6a2V5IDp2YWx1ZSB8CgkJCQkJKGtleSA9IHNlbGYpLmlmVHJ1ZSB7CgkJCQkJCWFuc3dlci5hZGQhKHZhbHVlKQoJCQkJCX0KCQkJCX0KCQkJfTsKCQkJYW5zd2VyLnNpemUuY2FzZU9mKAoJCQkJWwoJCQkJCTBMIC0+IHsgc2VsZi5lcnJvcignbmFtZWRDb2xvdXJHcmFkaWVudDogdW5rbm93biBjb2xvdXIgZ3JhZGllbnQnKSB9LAoJCQkJCTFMIC0+IHsgYW5zd2VyWzFMXSB9CgkJCQldCgkJCSkgewoJCQkJc2VsZi5lcnJvcignbmFtZWRDb2xvdXJHcmFkaWVudDogbXVsdGlwbGUgbWF0Y2hlcycpCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_includes_2(_self, "/"), function () {
      let __SplVar2 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
      let _collectionName = _at_2(__SplVar2, 1n);
      let _gradientName = _at_2(__SplVar2, 2n);
      return _namedColourGradient_2(_collectionName, _gradientName);
    }, function () {
      let _answer = [];
      _do_2(_colourGradients_1(_system), function (_each) {
        return _keysAndValuesDo_2(_each, function (_key, _value) {
          return _ifTrue_2(_equalsSign_2(_key, _self), function () {
            return _addInPlace_2(_answer, _value);
          });
        });
      });
      return _caseOf_3(_size_1(_answer), [
        _hyphenMinusGreaterThanSign_2(0n, function () {
          return _error_2(
            _self,
            "namedColourGradient: unknown colour gradient",
          );
        }),
        _hyphenMinusGreaterThanSign_2(1n, function () {
          return _at_2(_answer, 1n);
        }),
      ], function () {
        return _error_2(_self, "namedColourGradient: multiple matches");
      });
    });
  },
]]);
_declareMethodList_3(["Integer"], "ColourGradient", [[
  ["parula"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLmNvbG91ckdyYWRpZW50c1snTWF0aHdvcmtzJ11bJ1BhcnVsYSddCgkJLnJlc2FtcGxlKHNlbGYpCgkJLmNvbG91ckxpc3QKCX0=",
  function (_self) {
    return _colourList_1(
      _resample_2(
        _at_2(_at_2(_colourGradients_1(_system), "Mathworks"), "Parula"),
        _self,
      ),
    );
  },
]]);
_declareMethodList_3(["System"], "ColourGradient", [[
  ["colourGradients"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdDb2xvdXJHcmFkaWVudHMnCgkJKQoJfQ==",
  function (_self) {
    return _requireLibraryItem_2(_self, "ColourGradients");
  },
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
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, function (_i) {
          return _collect_2(_i, function (_j) {
            return _if_3(_isList_1(_j), function () {
              let _c = _collect_2(_j, function (_k) {
                return _solidus_2(_List_1(_parseBase16_1(_k)), 255.0);
              });
              let _p = _discretize_2(
                _hyphenMinusHyphenMinus_2(0.0, 1.0),
                _size_1(_c),
              );
              return _ColourGradient_2(_c, _p);
            }, function () {
              return _ColourGradient_2(
                _collect_2(_at_2(_j, "c"), function (_k) {
                  return _solidus_2(_List_1(_parseBase16_1(_k)), 255.0);
                }),
                _at_2(_j, "p"),
              );
            });
          });
        });
      }],
    ]),
  ),
);
