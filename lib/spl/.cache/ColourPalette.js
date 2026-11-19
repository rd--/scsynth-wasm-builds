sl.addType(
  false,
  "ColourPalette",
  "ColourPalette",
  ["@Object", "@Store"],
  ["colourList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ColourPalette",
);

sl.copyTraitMethodsToType(
  "@Store",
  "ColourPalette",
);

sl.addMethodToExistingType(
  "ColourPalette",
  "ColourPalette",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_colourList_1(_self), _index);
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.colourList.at(index)\n\t}",
);

sl.addMethodToExistingType(
  "ColourPalette",
  "ColourPalette",
  "continuousColourGradient",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuousColourGradient_1(_colourList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.colourList.continuousColourGradient\n\t}",
);

sl.addMethodToExistingType(
  "ColourPalette",
  "ColourPalette",
  "discreteColourGradient",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discreteColourGradient_1(_colourList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.colourList.discreteColourGradient\n\t}",
);

sl.addMethodToExistingType(
  "ColourPalette",
  "ColourPalette",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_discreteColourGradient_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.discreteColourGradient.drawing\n\t}",
);

sl.addMethodToExistingType(
  "ColourPalette",
  "ColourPalette",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_colourList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.colourList.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourPalette",
  "namedColourPalette",
  ["collectionName", "paletteName"],
  sl.annotateFunction(function (_collectionName, _paletteName) {
    /* Statements */
    return _ColourPalette_1(
      _at_2(_at_2(_colourPalettes_1(_system), _collectionName), _paletteName),
    );
  }, ["collectionName", "paletteName"]),
  "{ :collectionName :paletteName |\n\t\tColourPalette(\n\t\t\tsystem\n\t\t\t.colourPalettes\n\t\t\t.at(collectionName)\n\t\t\t.at(paletteName)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "ColourPalette",
  "namedColourPalette",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, "/"),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, "/"), 2n);
        let _collectionName = _at_2(__SplVar1, 1n);
        let _paletteName = _at_2(__SplVar1, 2n);
        return _namedColourPalette_2(_collectionName, _paletteName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _do_2(
          _colourPalettes_1(_system),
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
                  "namedColourPalette: unknown colour palette",
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _ColourPalette_1(_at_2(_answer, 1n));
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "namedColourPalette: multiple matches");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.includes('/').if {\n\t\t\tlet [collectionName, paletteName] = self.splitOn('/');\n\t\t\tcollectionName.namedColourPalette(paletteName)\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\tsystem.colourPalettes.do { :each |\n\t\t\t\teach.keysAndValuesDo { :key :value |\n\t\t\t\t\t(key = self).ifTrue {\n\t\t\t\t\t\tanswer.add!(value)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.size.caseOf([\n\t\t\t\t0 -> { self.error('namedColourPalette: unknown colour palette') },\n\t\t\t\t1 -> { ColourPalette(answer[1]) }\n\t\t\t]) {\n\t\t\t\tself.error('namedColourPalette: multiple matches')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ColourPalette",
  "ColourPalette",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newColourPalette_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewColourPalette().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "ColourPalette",
  "colourPalettes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "ColourPalettes");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'ColourPalettes'\n\t\t)\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "ColourPalettes"],
      ["category", "Graphics/Colour"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/colour/ColourPalettes.json",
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
                  return _collect_2(
                    _j,
                    sl.annotateFunction(function (_k) {
                      /* Statements */
                      return _solidus_2(_List_1(_parseBase16_1(_k)), 255n);
                    }, ["k"]),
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
