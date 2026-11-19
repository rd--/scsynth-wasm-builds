sl.addTrait("@Tuning", "Tuning");

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "cents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>cents");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>cents')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "integers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>integers");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>integers')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "isRational",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>isRational");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>isRational')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "isTuning",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "octave",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>octave");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>octave')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "primeLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_1(
      _collect_2(
        _integers_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_each, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _each;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _max_1(_primeFactors_1(_each));
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.integers.collect { :each |\n\t\t\t(each = 1).if {\n\t\t\t\teach\n\t\t\t} {\n\t\t\t\teach.primeFactors.max\n\t\t\t}\n\t\t}.max\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "ratios",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>ratios");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>ratios')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Tuning",
  "Tuning",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>size");
  }, ["self"]),
  "{ :self |\n\t\tself.typeResponsibility('@Tuning>>size')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Tuning",
  "isTuning",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "centsToRatio",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2n, _solidus_2(_self, 1200n));
  }, ["self"]),
  "{ :self |\n\t\t2 ^ (self / 1200)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "millioctavesToRatio",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _circumflexAccent_2(2n, _solidus_2(_n, 1000n));
  }, ["n"]),
  "{ :n |\n\t\t2 ^ (n / 1000)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "ratioToCents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_asterisk_2(12n, _log2_1(_self)), 100n);
  }, ["self"]),
  "{ :self |\n\t\t(12 * self.log2) * 100\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "ratioToMillioctaves",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_log_2(_n, 2n), 1000n);
  }, ["n"]),
  "{ :n |\n\t\tn.log(2) * 1000\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "ratioToSavarts",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_log_2(_n, 10n), 1000n);
  }, ["n"]),
  "{ :n |\n\t\tn.log(10) * 1000\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "savartsToCents",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_n, _solidus_2(1.2, _log_2(2n, 10n)));
  }, ["n"]),
  "{ :n |\n\t\tn * (1.2 / 2.log(10))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Tuning",
  "savartsToRatio",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _circumflexAccent_2(10n, _solidus_2(_n, 1000n));
  }, ["n"]),
  "{ :n |\n\t\t10 ^ (n / 1000)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Tuning",
  "centsToRatio",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _centsToRatio_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(centsToRatio/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Tuning",
  "ratioToCents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _ratioToCents_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(ratioToCents/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Tuning",
  "ratioToSavarts",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _ratioToSavarts_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(ratioToSavarts/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Tuning",
  "integerLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    return _max_2(_n, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.numerator;\n\t\tlet d = self.denominator;\n\t\tn.max(d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Tuning",
  "oddLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEven_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEven_1(_d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _d = _solidusSolidus_2(_d, 2n);
      }, []),
    );
    return _max_2(_n, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.numerator;\n\t\tlet d = self.denominator;\n\t\t{\n\t\t\tn.isEven\n\t\t}.whileTrue {\n\t\t\tn := n // 2\n\t\t};\n\t\t{ d.isEven }.whileTrue {\n\t\t\td := d // 2\n\t\t};\n\t\tn.max(d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Tuning",
  "oddLimitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _toBy_3(1n, _self, 2n);
    let _l = [];
    let _r = _tuplesDo_2(
      [_n, _n],
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(
          _l,
          _Fraction_2(_at_2(_each, 1n), _at_2(_each, 2n)),
        );
      }, ["each"]),
    );
    return _sortInPlace_1(_octaveReduce_1(_nub_2(_l, _equalsSign_2)));
  }, ["self"]),
  "{ :self |\n\t\tlet n = 1L.toBy(self, 2L);\n\t\tlet l = [];\n\t\tlet r = [n, n].tuplesDo { :each |\n\t\t\tl.add!(Fraction(each[1], each[2]))\n\t\t};\n\t\tl.nub(=).octaveReduce.sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Tuning",
  "oddLimitSet",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _toBy_3(1n, _self, 2n);
    let _l = [];
    let _r = _tuplesDo_2(
      [_n, _n],
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(
          _l,
          _Fraction_2(_at_2(_each, 1n), _at_2(_each, 2n)),
        );
      }, ["each"]),
    );
    return _sortInPlace_1(_octaveReduce_1(_nub_2(_l, _equalsSign_2)));
  }, ["self"]),
  "{ :self |\n\t\tlet n = 1L.toBy(self, 2L);\n\t\tlet l = [];\n\t\tlet r = [n, n].tuplesDo { :each |\n\t\t\tl.add!(Fraction(each[1], each[2]))\n\t\t};\n\t\tl.nub(=).octaveReduce.sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Tuning",
  "combinationProductSet",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _eulerFokkerGenus_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_size_1(_each), _anInteger);
      }, ["each"]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.eulerFokkerGenus { :each |\n\t\t\teach.size = anInteger\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Tuning",
  "eulerFokkerGenus",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _combinations = _subsets_2(_self, _aBlock_1);
    let _products = _collect_2(_combinations, _product_1);
    let _normalized = _Fraction_2(_products, _min_1(_products));
    let _reduced = _octaveReduce_1(_normalized);
    return _sortInPlace_1(_nub_2(_reduced, _equalsSign_2));
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet combinations = self.subsets(aBlock/1);\n\t\tlet products = combinations.collect(product/1);\n\t\tlet normalized = Fraction(products, products.min);\n\t\tlet reduced = normalized.octaveReduce;\n\t\treduced.nub(=).sort!\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Tuning",
  "eulerFokkerGenus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _eulerFokkerGenus_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return true;
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.eulerFokkerGenus { :each |\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Tuning",
  "kurenniemiNotation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _chordDegrees = _solidus_2(_ratioToCents_1(_self), 100n);
    let _upper = _plusSign_2(_max_1(_chordDegrees), 1n);
    let _lineDegrees = [2n, 5n, 9n, 12n, 16n, 19n, 23n];
    let _allLines = _takeWhile_2(
      _collectCatenate_2(
        _to_2(0n, 3n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_asterisk_2(_each, 24n), _lineDegrees);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _lessThanSignEqualsSign_2(_each, _upper);
      }, ["each"]),
    );
    let _staffLines = [19n, 23n, 26n, 29n, 33n, 40n, 43n, 47n, 50n, 53n];
    return _LineDrawing_2([
      _collect_2(
        _allLines,
        sl.annotateFunction(function (_y) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _if_3(
              _includes_2(_staffLines, _y),
              sl.annotateFunction(function () {
                /* Statements */
                return [0n, 15n];
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return [5n, 10n];
              }, []),
            ),
            2n,
          );
          let _x1 = _at_2(__SplVar1, 1n);
          let _x2 = _at_2(__SplVar1, 2n);
          return _Line_1([[_x1, _y], [_x2, _y]]);
        }, ["y"]),
      ),
      _collect_2(
        _chordDegrees,
        sl.annotateFunction(function (_y) {
          /* Statements */
          return _Ellipse_2([7.5, _y], [
            _solidus_2(4n, 5n),
            _solidus_2(2n, 3n),
          ]);
        }, ["y"]),
      ),
    ], _Record_1([["height", 300n]]));
  }, ["self"]),
  "{ :self |\n\t\tlet chordDegrees = self.ratioToCents / 100;\n\t\tlet upper = chordDegrees.max + 1;\n\t\tlet lineDegrees = [2 5 9 12 16 19 23];\n\t\tlet allLines = 0.to(3).collectCatenate { :each |\n\t\t\teach * 24 + lineDegrees\n\t\t}.takeWhile { :each |\n\t\t\teach <= upper\n\t\t};\n\t\tlet staffLines = [\n\t\t\t19 23 26 29 33\n\t\t\t40 43 47 50 53\n\t\t];\n\t\t[\n\t\t\tallLines.collect { :y |\n\t\t\t\tlet [x1, x2] = staffLines.includes(y).if {\n\t\t\t\t\t[0 15]\n\t\t\t\t} {\n\t\t\t\t\t[5 10]\n\t\t\t\t};\n\t\t\t\tLine([x1 y; x2 y])\n\t\t\t},\n\t\t\tchordDegrees.collect { :y |\n\t\t\t\tEllipse([7.5, y], [4 / 5, 2 / 3])\n\t\t\t}\n\t\t].LineDrawing(\n\t\t\t(\n\t\t\t\theight: 300\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Tuning",
  "masinaConsonanceData",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "MasinaConsonanceData");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem('MasinaConsonanceData')\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "MasinaConsonanceData"],
      ["category", "Music/Tuning"],
      [
        "url",
        "https://rohandrape.net/sw/hmt/data/json/masina-consonance-data.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _at_2(_libraryItem, "data"),
            sl.annotateFunction(function (_each) {
              /* Statements */
              let __SplVar2 = _assertIsOfSize_2(_each, 4n);
              let _f2 = _at_2(__SplVar2, 1n);
              let _f1 = _at_2(__SplVar2, 2n);
              let _m = _at_2(__SplVar2, 3n);
              let _sd = _at_2(__SplVar2, 4n);
              return [_Fraction_2(_f2, _f1), _m, _sd];
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
