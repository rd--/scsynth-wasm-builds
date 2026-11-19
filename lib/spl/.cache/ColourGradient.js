sl.addType(
  false,
  "ColourGradient",
  "ColourGradient",
  ["@Object", "@Store"],
  ["colourList", "positionListOrNil"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ColourGradient",
);

sl.copyTraitMethodsToType(
  "@Store",
  "ColourGradient",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "drawing",
  ["self"],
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
  "{ :self |\n\t\tlet w = 300;\n\t\tlet h = 50;\n\t\tlet pre = [\n\t\t\t'<svg',\n\t\t\t'\twidth=\"%\" height=\"%\"'.format([w, h]),\n\t\t\t'\tviewBox=\"0 0 % %\"'.format([w, h]),\n\t\t\t'\txmlns=\"http://www.w3.org/2000/svg\"',\n\t\t\t'\txmlns:xlink=\"http://www.w3.org/1999/xlink\"',\n\t\t\t'>',\n\t\t\t'<defs>',\n\t\t\t'\t<linearGradient id=\"gradient\">'\n\t\t];\n\t\tlet stops = { :c :p |\n\t\t\t'\t\t<stop offset=\"%\" stop-color=\"%\" />'.format(\n\t\t\t\t[\n\t\t\t\t\tp.decimalStringToScale(3),\n\t\t\t\t\tc.Colour.rgbString\n\t\t\t\t]\n\t\t\t)\n\t\t}.zipWith(self.colourList, self.positionList);\n\t\tlet post = [\n\t\t\t'\t</linearGradient>',\n\t\t\t'</defs>',\n\t\t\t'<rect width=\"%\" height=\"%\" fill=\"url(#gradient)\" />'.format([w, h]),\n\t\t\t'</svg>'\n\t\t];\n\t\t[pre, stops, post].joinSvg\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "isEquallySpaced",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isNil_1(_positionListOrNil_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _positionList_1(_self);
        return _isArithmeticProgression_3(
          _p,
          _hyphenMinus_2(_at_2(_p, 2n), _at_2(_p, 1n)),
          _tilde_2,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.positionListOrNil.isNil | {\n\t\t\tlet p = self.positionList;\n\t\t\tp.isArithmeticProgression(p[2] - p[1], ~)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "isValid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_colourList_1(_self)), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _ampersand_2(
      _equalsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifNil_3(
          _positionListOrNil_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function (_p) {
            /* Statements */
            return _equalsSign_2(_size_1(_p), _m);
          }, ["p"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [m, n] = self.colourList.shape;\n\t\t(n = 3) & {\n\t\t\tself.positionListOrNil.ifNil {\n\t\t\t\ttrue\n\t\t\t} { :p |\n\t\t\t\tp.size = m\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "positionList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _positionListOrNil_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _discretize_2(
          _hyphenMinusHyphenMinus_2(0.0, 1.0),
          _size_1(_colourList_1(_self)),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.positionListOrNil.ifNil {\n\t\t\t(0.0 -- 1.0).discretize(\n\t\t\t\tself.colourList.size\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "resample",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _anInteger);
    return _ColourGradient_2(_collect_2(_p, _unaryBlock_1(_self)), null);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet p = (0.0 -- 1.0).discretize(anInteger);\n\t\tColourGradient(\n\t\t\tp.collect(self.unaryBlock),\n\t\t\tnil\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "size",
  ["self"],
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
  "{ :self |\n\t\tself.isValid.if {\n\t\t\tself.colourList.size\n\t\t} {\n\t\t\tself.error('size: invalid')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "ColourGradient",
  "ColourGradient",
  "unaryBlock",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearInterpolator_2(_positionList_1(_self), _colourList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.positionList.linearInterpolator(\n\t\t\tself.colourList\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ColourGradient",
  "ColourGradient",
  ["self", "aList"],
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _initializeSlots_3(_newColourGradient_0(), _self, _aList);
  }, ["self", "aList"]),
  "{ :self :aList |\n\t\tnewColourGradient().initializeSlots(self, aList)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ColourGradient",
  "ColourGradient",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_self, 2n);
    let _c = _at_2(__SplVar2, 1n);
    let _p = _at_2(__SplVar2, 2n);
    return _ColourGradient_2(_c, _p);
  }, ["self"]),
  "{ :self |\n\t\tlet [c, p] = self;\n\t\tColourGradient(c, p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ColourGradient",
  "continuousColourGradient",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ColourGradient_2(
      _self,
      _List_1(
        _discretize_2(_hyphenMinusHyphenMinus_2(0.0, 1.0), _size_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tColourGradient(\n\t\t\tself,\n\t\t\t(0.0 -- 1.0).discretize(\n\t\t\t\tself.size\n\t\t\t).List\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ColourGradient",
  "discreteColourGradient",
  ["self"],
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
  "{ :self |\n\t\tlet c = [];\n\t\tlet p = [];\n\t\tlet x = 0;\n\t\tlet z = 1 / self.size;\n\t\t1.toDo(self.size) { :i |\n\t\t\tc.add!(self[i]);\n\t\t\tp.add!(x);\n\t\t\tc.add!(self[i]);\n\t\t\tp.add!((x + z).min(1));\n\t\t\tx := x + z\n\t\t};\n\t\tColourGradient(c, p)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourGradient",
  "namedColourFunction",
  ["collectionName", "paletteName"],
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _unaryBlock_1(_namedColourGradient_2(_collectionName, _paletteName));
  }, ["collectionName", "paletteName"]),
  "{ :collectionName :paletteName |\n\t\tnamedColourGradient(collectionName, paletteName).unaryBlock\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourGradient",
  "namedColourFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _unaryBlock_1(_namedColourGradient_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.namedColourGradient.unaryBlock\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourGradient",
  "namedColourGradient",
  ["collectionName", "paletteName"],
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _ColourGradient_1(
      _at_2(_at_2(_colourGradients_1(_system), _collectionName), _paletteName),
    );
  }, ["collectionName", "paletteName"]),
  "{ :collectionName :paletteName |\n\t\tsystem\n\t\t.colourGradients\n\t\t.at(collectionName)\n\t\t.at(paletteName)\n\t\t.ColourGradient\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourGradient",
  "namedColourGradient",
  ["self"],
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
  "{ :self |\n\t\tself.includes('/').if {\n\t\t\tlet [collectionName, gradientName] = self.splitOn('/');\n\t\t\tcollectionName.namedColourGradient(gradientName)\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\tsystem.colourGradients.do { :each |\n\t\t\t\teach.keysAndValuesDo { :key :value |\n\t\t\t\t\t(key = self).ifTrue {\n\t\t\t\t\t\tanswer.add!(value)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.size.caseOf([\n\t\t\t\t0 -> { self.error('namedColourGradient: unknown colour gradient') },\n\t\t\t\t1 -> { answer[1].ColourGradient }\n\t\t\t]) {\n\t\t\t\tself.error('namedColourGradient: multiple matches')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ColourGradient",
  "parula",
  ["self"],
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
  "{ :self |\n\t\tsystem\n\t\t.colourGradients['Mathworks']['Parula']\n\t\t.ColourGradient\n\t\t.resample(self)\n\t\t.colourList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ColourGradient",
  "parula",
  ["self"],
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
  "{ :self |\n\t\tsystem\n\t\t.colourGradients['Mathworks']['Parula']\n\t\t.ColourGradient\n\t\t.resample(self)\n\t\t.colourList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "ColourGradient",
  "colourGradients",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ColourGradients");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'ColourGradients'\n\t\t)\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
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
