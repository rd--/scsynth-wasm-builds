/*  Requires: LibraryItem  */

_declareTrait_2("@Tuning", "Tuning");
_declareMethodList_3(["@Tuning"], "Tuning", [[
  ["cents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmNlbnRzJykKCX0=",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>cents");
  },
], [
  ["integers"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmludGVnZXJzJykKCX0=",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>integers");
  },
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PmlzUmF0aW9uYWwnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>isRational");
  },
], [["isTuning"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["octave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+Pm9jdGF2ZScpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>octave");
  },
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2Vycy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IDEpLmlmIHsKCQkJCWVhY2gKCQkJfSB7CgkJCQllYWNoLnByaW1lRmFjdG9ycy5tYXgKCQkJfQoJCX0ubWF4Cgl9",
  function (_self) {
    return _max_1(_collect_2(_integers_1(_self), function (_each) {
      return _if_3(_equalsSign_2(_each, 1n), function () {
        return _each;
      }, function () {
        return _max_1(_primeFactors_1(_each));
      });
    }));
  },
], [
  ["ratios"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PnJhdGlvcycpCgl9",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>ratios");
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BUdW5pbmc+PnNpemUnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Tuning>>size");
  },
]]);
_declareMethodList_3(["@Object"], "Tuning", [[
  ["isTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
_declareMethodList_3(["@Number"], "Tuning", [[
  ["centsToRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJMiBeIChzZWxmIC8gMTIwMCkKCX0=",
  function (_self) {
    return _circumflexAccent_2(2n, _solidus_2(_self, 1200n));
  },
], [
  ["millioctavesToRatio"],
  ["n"],
  "eyA6biB8CgkJMiBeIChuIC8gMTAwMCkKCX0=",
  function (_n) {
    return _circumflexAccent_2(2n, _solidus_2(_n, 1000n));
  },
], [
  ["ratioToCents"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEyICogc2VsZi5sb2cyKSAqIDEwMAoJfQ==",
  function (_self) {
    return _asterisk_2(_asterisk_2(12n, _log2_1(_self)), 100n);
  },
], [
  ["ratioToMillioctaves"],
  ["n"],
  "eyA6biB8CgkJbi5sb2coMikgKiAxMDAwCgl9",
  function (_n) {
    return _asterisk_2(_log_2(_n, 2n), 1000n);
  },
], [
  ["ratioToSavarts"],
  ["n"],
  "eyA6biB8CgkJbi5sb2coMTApICogMTAwMAoJfQ==",
  function (_n) {
    return _asterisk_2(_log_2(_n, 10n), 1000n);
  },
], [
  ["savartsToCents"],
  ["n"],
  "eyA6biB8CgkJbiAqICgxLjIgLyAyLmxvZygxMCkpCgl9",
  function (_n) {
    return _asterisk_2(_n, _solidus_2(1.2, _log_2(2n, 10n)));
  },
], [
  ["savartsToRatio"],
  ["n"],
  "eyA6biB8CgkJMTAgXiAobiAvIDEwMDApCgl9",
  function (_n) {
    return _circumflexAccent_2(10n, _solidus_2(_n, 1000n));
  },
]]);
_declareMethodList_3(["@Collection"], "Tuning", [[
  ["centsToRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNlbnRzVG9SYXRpby8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _centsToRatio_1);
  },
], [
  ["ratioToCents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJhdGlvVG9DZW50cy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _ratioToCents_1);
  },
], [
  ["ratioToSavarts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJhdGlvVG9TYXZhcnRzLzEpCgl9",
  function (_self) {
    return _collect_2(_self, _ratioToSavarts_1);
  },
]]);
_declareMethodList_3(["Fraction"], "Tuning", [[
  ["integerLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJbi5tYXgoZCkKCX0=",
  function (_self) {
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    return _max_2(_n, _d);
  },
], [
  ["oddLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJewoJCQluLmlzRXZlbgoJCX0ud2hpbGVUcnVlIHsKCQkJbiA6PSBuIC8vIDIKCQl9OwoJCXsgZC5pc0V2ZW4gfS53aGlsZVRydWUgewoJCQlkIDo9IGQgLy8gMgoJCX07CgkJbi5tYXgoZCkKCX0=",
  function (_self) {
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    _whileTrue_2(function () {
      return _isEven_1(_n);
    }, function () {
      return _n = _solidusSolidus_2(_n, 2n);
    });
    _whileTrue_2(function () {
      return _isEven_1(_d);
    }, function () {
      return _d = _solidusSolidus_2(_d, 2n);
    });
    return _max_2(_n, _d);
  },
]]);
_declareMethodList_3(["Integer"], "Tuning", [[
  ["oddLimitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSAxTC50b0J5KHNlbGYsIDJMKTsKCQlsZXQgbCA9IFtdOwoJCWxldCByID0gW24sIG5dLnR1cGxlc0RvIHsgOmVhY2ggfAoJCQlsLmFkZCEoRnJhY3Rpb24oZWFjaFsxXSwgZWFjaFsyXSkpCgkJfTsKCQlsLm51Yig9KS5vY3RhdmVSZWR1Y2Uuc29ydCEKCX0=",
  function (_self) {
    let _n = _toBy_3(1n, _self, 2n);
    let _l = [];
    let _r = _tuplesDo_2([_n, _n], function (_each) {
      return _addInPlace_2(_l, _Fraction_2(_at_2(_each, 1n), _at_2(_each, 2n)));
    });
    return _sortInPlace_1(_octaveReduce_1(_nub_2(_l, _equalsSign_2)));
  },
]]);
_declareMethodList_3(["List"], "Tuning", [[
  ["combinationProductSet"],
  ["self", "anInteger", "octave"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDpvY3RhdmUgfAoJCXNlbGYuZXVsZXJGb2trZXJHZW51cyhvY3RhdmUpIHsgOmVhY2ggfAoJCQllYWNoLnNpemUgPSBhbkludGVnZXIKCQl9Cgl9",
  function (_self, _anInteger, _octave) {
    return _eulerFokkerGenus_3(_self, _octave, function (_each) {
      return _equalsSign_2(_size_1(_each), _anInteger);
    });
  },
], [
  ["combinationProductSet"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbWJpbmF0aW9uUHJvZHVjdFNldChhbkludGVnZXIsIDIvMSkKCX0=",
  function (_self, _anInteger) {
    return _combinationProductSet_3(_self, _anInteger, _Fraction_2(2n, 1n));
  },
], [
  ["eulerFokkerGenus"],
  ["self", "octave", "aFunction/1"],
  "eyA6c2VsZiA6b2N0YXZlIDphRnVuY3Rpb24vMSB8CgkJbGV0IGNvbWJpbmF0aW9ucyA9IHNlbGYuc3Vic2V0cyhhRnVuY3Rpb24vMSk7CgkJbGV0IHByb2R1Y3RzID0gY29tYmluYXRpb25zLmNvbGxlY3QocHJvZHVjdC8xKTsKCQlsZXQgbm9ybWFsaXplZCA9IEZyYWN0aW9uKHByb2R1Y3RzLCBwcm9kdWN0cy5taW4pOwoJCWxldCByZWR1Y2VkID0gbm9ybWFsaXplZC5vY3RhdmVSZWR1Y2Uob2N0YXZlKTsKCQlyZWR1Y2VkLm51Yig9KS5zb3J0IQoJfQ==",
  function (_self, _octave, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _octave, _aFunction_1",
    );

    let _combinations = _subsets_2(_self, _aFunction_1);
    let _products = _collect_2(_combinations, _product_1);
    let _normalized = _Fraction_2(_products, _min_1(_products));
    let _reduced = _octaveReduce_2(_normalized, _octave);
    return _sortInPlace_1(_nub_2(_reduced, _equalsSign_2));
  },
], [
  ["eulerFokkerGenus"],
  ["self", "octave"],
  "eyA6c2VsZiA6b2N0YXZlIHwKCQlzZWxmLmV1bGVyRm9ra2VyR2VudXMob2N0YXZlKSB7IDplYWNoIHwKCQkJdHJ1ZQoJCX0KCX0=",
  function (_self, _octave) {
    return _eulerFokkerGenus_3(_self, _octave, function (_each) {
      return true;
    });
  },
], [
  ["eulerFokkerGenus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ldWxlckZva2tlckdlbnVzKDIvMSkKCX0=",
  function (_self) {
    return _eulerFokkerGenus_2(_self, _Fraction_2(2n, 1n));
  },
], [
  ["kurenniemiNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpbmVEZWdyZWVzID0gWzIgNSA5IDEyIDE2IDE5IDIzXTsKCQlsZXQgc3RhZmZMaW5lcyA9IFsKCQkJMTkgMjMgMjYgMjkgMzMKCQkJNDAgNDMgNDcgNTAgNTMKCQldOwoJCWxldCBhbGxMaW5lcyA9IDAudG8oMykuY29sbGVjdENhdGVuYXRlIHsgOmVhY2ggfAoJCQllYWNoICogMjQgKyBsaW5lRGVncmVlcwoJCX07CgkJc2VsZi53aXRoSW5kZXhDb2xsZWN0IHsgOmNob3JkUmF0aW9zIDppbmRleCB8CgkJCWxldCBjaG9yZERlZ3JlZXMgPSBjaG9yZFJhdGlvcy5yYXRpb1RvQ2VudHMgLyAxMDAuMDsKCQkJbGV0IG1pbkRlZ3JlZSA9IGNob3JkRGVncmVlcy5taW4gLSAxLjA7CgkJCWxldCBtYXhEZWdyZWUgPSBjaG9yZERlZ3JlZXMubWF4ICsgMS4wOwoJCQlsZXQgbG93ZXIgPSBtaW5EZWdyZWUubWluKDUzKTsKCQkJbGV0IHVwcGVyID0gbWF4RGVncmVlLm1heCgxOSk7CgkJCWxldCBpblJhbmdlTGluZXMgPSBhbGxMaW5lcy5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoIDw9IHVwcGVyICYgewoJCQkJCWVhY2ggPj0gbG93ZXIKCQkJCX0KCQkJfTsKCQkJbGV0IGxpbmVzVG9EcmF3ID0gKHN0YWZmTGluZXMgKysgaW5SYW5nZUxpbmVzKS51bmlxdWUoPT0pOwoJCQlsZXQgeExlZnQgPSAoaW5kZXggLSAxKSAqIDE1OwoJCQlbCgkJCQlsaW5lc1RvRHJhdy5jb2xsZWN0IHsgOnkgfAoJCQkJCWxldCBbeDEsIHgyXSA9IHN0YWZmTGluZXMuaW5jbHVkZXMoeSkuaWYgewoJCQkJCQlbMCAxNV0KCQkJCQl9IHsKCQkJCQkJWzUgMTBdCgkJCQkJfSArIHhMZWZ0OwoJCQkJCUxpbmUoW3gxIHk7IHgyIHldKQoJCQkJfSwKCQkJCWNob3JkRGVncmVlcy5jb2xsZWN0IHsgOnkgfAoJCQkJCUVsbGlwc2UoCgkJCQkJCVt4TGVmdCArIDcuNSwgeV0sCgkJCQkJCVs0LjAgLyA1LjAsIDIuMCAvIDMuMF0KCQkJCQkpCgkJCQl9CgkJCV0KCQl9LkxpbmVEcmF3aW5nKAoJCQkoCgkJCQloZWlnaHQ6IDMwMAoJCQkpCgkJKQoJfQ==",
  function (_self) {
    let _lineDegrees = [2n, 5n, 9n, 12n, 16n, 19n, 23n];
    let _staffLines = [19n, 23n, 26n, 29n, 33n, 40n, 43n, 47n, 50n, 53n];
    let _allLines = _collectCatenate_2(_to_2(0n, 3n), function (_each) {
      return _plusSign_2(_asterisk_2(_each, 24n), _lineDegrees);
    });
    return _LineDrawing_2(
      _withIndexCollect_2(_self, function (_chordRatios, _index) {
        let _chordDegrees = _solidus_2(_ratioToCents_1(_chordRatios), 100.0);
        let _minDegree = _hyphenMinus_2(_min_1(_chordDegrees), 1.0);
        let _maxDegree = _plusSign_2(_max_1(_chordDegrees), 1.0);
        let _lower = _min_2(_minDegree, 53n);
        let _upper = _max_2(_maxDegree, 19n);
        let _inRangeLines = _select_2(_allLines, function (_each) {
          return _ampersand_2(
            _lessThanSignEqualsSign_2(_each, _upper),
            function () {
              return _greaterThanSignEqualsSign_2(_each, _lower);
            },
          );
        });
        let _linesToDraw = _unique_2(
          _plusSignPlusSign_2(_staffLines, _inRangeLines),
          _equalsSignEqualsSign_2,
        );
        let _xLeft = _asterisk_2(_hyphenMinus_2(_index, 1n), 15n);
        return [
          _collect_2(_linesToDraw, function (_y) {
            let __SplVar1 = _assertIsOfSize_2(
              _plusSign_2(
                _if_3(_includes_2(_staffLines, _y), function () {
                  return [0n, 15n];
                }, function () {
                  return [5n, 10n];
                }),
                _xLeft,
              ),
              2n,
            );
            let _x1 = _at_2(__SplVar1, 1n);
            let _x2 = _at_2(__SplVar1, 2n);
            return _Line_1([[_x1, _y], [_x2, _y]]);
          }),
          _collect_2(_chordDegrees, function (_y) {
            return _Ellipse_2([_plusSign_2(_xLeft, 7.5), _y], [
              _solidus_2(4.0, 5.0),
              _solidus_2(2.0, 3.0),
            ]);
          }),
        ];
      }),
      _Record_1([["height", 300n]]),
    );
  },
]]);
_declareMethodList_3(["System"], "Tuning", [[
  ["masinaConsonanceData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ01hc2luYUNvbnNvbmFuY2VEYXRhJykKCX0=",
  function (_self) {
    return _requireLibraryItem_2(_self, "MasinaConsonanceData");
  },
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
      ["parser", function (_libraryItem) {
        return _collect_2(_at_2(_libraryItem, "data"), function (_each) {
          let __SplVar2 = _assertIsOfSize_2(_each, 4n);
          let _f2 = _at_2(__SplVar2, 1n);
          let _f1 = _at_2(__SplVar2, 2n);
          let _m = _at_2(__SplVar2, 3n);
          let _sd = _at_2(__SplVar2, 4n);
          return [_Fraction_2(_f2, _f1), _m, _sd];
        });
      }],
    ]),
  ),
);
