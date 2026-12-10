/*  Requires: LibraryItem  */

_declareTrait_2("@Tuning", "Tuning");
_declareMethodList_3(["@Tuning"], "Tuning", [[
  ["cents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmNlbnRzJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>cents");
  }, ["self"]),
], [
  ["integers"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmludGVnZXJzJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>integers");
  }, ["self"]),
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmlzUmF0aW9uYWwnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>isRational");
  }, ["self"]),
], [
  ["isTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["octave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+Pm9jdGF2ZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>octave");
  }, ["self"]),
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2Vycy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IDEpLmlmIHsKCQkJCWVhY2gKCQkJfSB7CgkJCQllYWNoLnByaW1lRmFjdG9ycy5tYXgKCQkJfQoJCX0ubWF4Cgl9",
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
], [
  ["ratios"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PnJhdGlvcycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>ratios");
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PnNpemUnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Tuning>>size");
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Tuning", [[
  ["isTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Tuning", [[
  ["centsToRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJMiBeIChzZWxmIC8gMTIwMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2n, _solidus_2(_self, 1200n));
  }, ["self"]),
], [
  ["millioctavesToRatio"],
  ["n"],
  "eyA6biB8CgkJMiBeIChuIC8gMTAwMCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _circumflexAccent_2(2n, _solidus_2(_n, 1000n));
  }, ["n"]),
], [
  ["ratioToCents"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEyICogc2VsZi5sb2cyKSAqIDEwMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_asterisk_2(12n, _log2_1(_self)), 100n);
  }, ["self"]),
], [
  ["ratioToMillioctaves"],
  ["n"],
  "eyA6biB8CgkJbi5sb2coMikgKiAxMDAwCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_log_2(_n, 2n), 1000n);
  }, ["n"]),
], [
  ["ratioToSavarts"],
  ["n"],
  "eyA6biB8CgkJbi5sb2coMTApICogMTAwMAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_log_2(_n, 10n), 1000n);
  }, ["n"]),
], [
  ["savartsToCents"],
  ["n"],
  "eyA6biB8CgkJbiAqICgxLjIgLyAyLmxvZygxMCkpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_n, _solidus_2(1.2, _log_2(2n, 10n)));
  }, ["n"]),
], [
  ["savartsToRatio"],
  ["n"],
  "eyA6biB8CgkJMTAgXiAobiAvIDEwMDApCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _circumflexAccent_2(10n, _solidus_2(_n, 1000n));
  }, ["n"]),
]]);
_declareMethodList_3(["@Collection"], "Tuning", [[
  ["centsToRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNlbnRzVG9SYXRpby8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _centsToRatio_1);
  }, ["self"]),
], [
  ["ratioToCents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJhdGlvVG9DZW50cy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _ratioToCents_1);
  }, ["self"]),
], [
  ["ratioToSavarts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJhdGlvVG9TYXZhcnRzLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _ratioToSavarts_1);
  }, ["self"]),
]]);
_declareMethodList_3(["Fraction"], "Tuning", [[
  ["integerLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJbi5tYXgoZCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    return _max_2(_n, _d);
  }, ["self"]),
], [
  ["oddLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJewoJCQluLmlzRXZlbgoJCX0ud2hpbGVUcnVlIHsKCQkJbiA6PSBuIC8vIDIKCQl9OwoJCXsgZC5pc0V2ZW4gfS53aGlsZVRydWUgewoJCQlkIDo9IGQgLy8gMgoJCX07CgkJbi5tYXgoZCkKCX0=",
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
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Tuning", [[
  ["oddLimitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSAxTC50b0J5KHNlbGYsIDJMKTsKCQlsZXQgbCA9IFtdOwoJCWxldCByID0gW24sIG5dLnR1cGxlc0RvIHsgOmVhY2ggfAoJCQlsLmFkZCEoRnJhY3Rpb24oZWFjaFsxXSwgZWFjaFsyXSkpCgkJfTsKCQlsLm51Yig9KS5vY3RhdmVSZWR1Y2Uuc29ydCEKCX0=",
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
]]);
_declareMethodList_3(["List"], "Tuning", [[
  ["combinationProductSet"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmV1bGVyRm9ra2VyR2VudXMgeyA6ZWFjaCB8CgkJCWVhY2guc2l6ZSA9IGFuSW50ZWdlcgoJCX0KCX0=",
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
], [
  ["eulerFokkerGenus"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBjb21iaW5hdGlvbnMgPSBzZWxmLnN1YnNldHMoYUZ1bmN0aW9uLzEpOwoJCWxldCBwcm9kdWN0cyA9IGNvbWJpbmF0aW9ucy5jb2xsZWN0KHByb2R1Y3QvMSk7CgkJbGV0IG5vcm1hbGl6ZWQgPSBGcmFjdGlvbihwcm9kdWN0cywgcHJvZHVjdHMubWluKTsKCQlsZXQgcmVkdWNlZCA9IG5vcm1hbGl6ZWQub2N0YXZlUmVkdWNlOwoJCXJlZHVjZWQubnViKD0pLnNvcnQhCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _combinations = _subsets_2(_self, _aFunction_1);
    let _products = _collect_2(_combinations, _product_1);
    let _normalized = _Fraction_2(_products, _min_1(_products));
    let _reduced = _octaveReduce_1(_normalized);
    return _sortInPlace_1(_nub_2(_reduced, _equalsSign_2));
  }, ["self", "aFunction/1"]),
], [
  ["eulerFokkerGenus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldWxlckZva2tlckdlbnVzIHsgOmVhY2ggfAoJCQl0cnVlCgkJfQoJfQ==",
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
], [
  ["kurenniemiNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpbmVEZWdyZWVzID0gWzIgNSA5IDEyIDE2IDE5IDIzXTsKCQlsZXQgc3RhZmZMaW5lcyA9IFsKCQkJMTkgMjMgMjYgMjkgMzMKCQkJNDAgNDMgNDcgNTAgNTMKCQldOwoJCWxldCBhbGxMaW5lcyA9IDAudG8oMykuY29sbGVjdENhdGVuYXRlIHsgOmVhY2ggfAoJCQllYWNoICogMjQgKyBsaW5lRGVncmVlcwoJCX07CgkJc2VsZi53aXRoSW5kZXhDb2xsZWN0IHsgOmNob3JkUmF0aW9zIDppbmRleCB8CgkJCWxldCBjaG9yZERlZ3JlZXMgPSBjaG9yZFJhdGlvcy5yYXRpb1RvQ2VudHMgLyAxMDAuMDsKCQkJbGV0IG1pbkRlZ3JlZSA9IGNob3JkRGVncmVlcy5taW4gLSAxLjA7CgkJCWxldCBtYXhEZWdyZWUgPSBjaG9yZERlZ3JlZXMubWF4ICsgMS4wOwoJCQlsZXQgbG93ZXIgPSBtaW5EZWdyZWUubWluKDUzKTsKCQkJbGV0IHVwcGVyID0gbWF4RGVncmVlLm1heCgxOSk7CgkJCWxldCBpblJhbmdlTGluZXMgPSBhbGxMaW5lcy5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoIDw9IHVwcGVyICYgewoJCQkJCWVhY2ggPj0gbG93ZXIKCQkJCX0KCQkJfTsKCQkJbGV0IGxpbmVzVG9EcmF3ID0gKHN0YWZmTGluZXMgKysgaW5SYW5nZUxpbmVzKS51bmlxdWUoPT0pOwoJCQlsZXQgeExlZnQgPSAoaW5kZXggLSAxKSAqIDE1OwoJCQlbCgkJCQlsaW5lc1RvRHJhdy5jb2xsZWN0IHsgOnkgfAoJCQkJCWxldCBbeDEsIHgyXSA9IHN0YWZmTGluZXMuaW5jbHVkZXMoeSkuaWYgewoJCQkJCQlbMCAxNV0KCQkJCQl9IHsKCQkJCQkJWzUgMTBdCgkJCQkJfSArIHhMZWZ0OwoJCQkJCUxpbmUoW3gxIHk7IHgyIHldKQoJCQkJfSwKCQkJCWNob3JkRGVncmVlcy5jb2xsZWN0IHsgOnkgfAoJCQkJCUVsbGlwc2UoCgkJCQkJCVt4TGVmdCArIDcuNSwgeV0sCgkJCQkJCVs0LjAgLyA1LjAsIDIuMCAvIDMuMF0KCQkJCQkpCgkJCQl9CgkJCV0KCQl9LkxpbmVEcmF3aW5nKAoJCQkoCgkJCQloZWlnaHQ6IDMwMAoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _lineDegrees = [2n, 5n, 9n, 12n, 16n, 19n, 23n];
    let _staffLines = [19n, 23n, 26n, 29n, 33n, 40n, 43n, 47n, 50n, 53n];
    let _allLines = _collectCatenate_2(
      _to_2(0n, 3n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _plusSign_2(_asterisk_2(_each, 24n), _lineDegrees);
      }, ["each"]),
    );
    return _LineDrawing_2(
      _withIndexCollect_2(
        _self,
        sl.annotateFunction(function (_chordRatios, _index) {
          /* Statements */
          let _chordDegrees = _solidus_2(_ratioToCents_1(_chordRatios), 100.0);
          let _minDegree = _hyphenMinus_2(_min_1(_chordDegrees), 1.0);
          let _maxDegree = _plusSign_2(_max_1(_chordDegrees), 1.0);
          let _lower = _min_2(_minDegree, 53n);
          let _upper = _max_2(_maxDegree, 19n);
          let _inRangeLines = _select_2(
            _allLines,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _ampersand_2(
                _lessThanSignEqualsSign_2(_each, _upper),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSignEqualsSign_2(_each, _lower);
                }, []),
              );
            }, ["each"]),
          );
          let _linesToDraw = _unique_2(
            _plusSignPlusSign_2(_staffLines, _inRangeLines),
            _equalsSignEqualsSign_2,
          );
          let _xLeft = _asterisk_2(_hyphenMinus_2(_index, 1n), 15n);
          return [
            _collect_2(
              _linesToDraw,
              sl.annotateFunction(function (_y) {
                /* Statements */
                let __SplVar1 = _assertIsOfSize_2(
                  _plusSign_2(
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
                    _xLeft,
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
                return _Ellipse_2([_plusSign_2(_xLeft, 7.5), _y], [
                  _solidus_2(4.0, 5.0),
                  _solidus_2(2.0, 3.0),
                ]);
              }, ["y"]),
            ),
          ];
        }, ["chordRatios", "index"]),
      ),
      _Record_1([["height", 300n]]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Tuning", [[
  ["masinaConsonanceData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ01hc2luYUNvbnNvbmFuY2VEYXRhJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "MasinaConsonanceData");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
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
