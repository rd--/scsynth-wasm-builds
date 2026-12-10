_declareMethodList_3(["Float"], "SignalProcessing", [[
  ["aWeightingCurve"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSAoeCBeIDQuMCkgKiAoMTIxOTQuMCBeIDIuMCk7CgkJbGV0IGIgPSAoeCBeIDIuMCkgKyAoMjAuNiBeIDIuMCk7CgkJbGV0IGMgPSAoeCBeIDIuMCkgKyAoMTA3LjcgXiAyLjApOwoJCWxldCBkID0gKHggXiAyLjApICsgKDczNy45IF4gMi4wKTsKCQlsZXQgZSA9ICh4IF4gMi4wKSArICgxMjE5NC4wIF4gMi4wKTsKCQlhIC8gKGIgKiAoYyAqIGQpLnNxcnQgKiBlKQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = _asterisk_2(
      _circumflexAccent_2(_x, 4.0),
      _circumflexAccent_2(12194.0, 2.0),
    );
    let _b = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(20.6, 2.0),
    );
    let _c = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(107.7, 2.0),
    );
    let _d = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(737.9, 2.0),
    );
    let _e = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(12194.0, 2.0),
    );
    return _solidus_2(
      _a,
      _asterisk_2(_asterisk_2(_b, _sqrt_1(_asterisk_2(_c, _d))), _e),
    );
  }, ["x"]),
], [
  ["bWeightingCurve"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSAoeCBeIDMuMCkgKiAoMTIxOTQuMCBeIDIuMCk7CgkJbGV0IGIgPSAoeCBeIDIuMCkgKyAoMjAuNiBeIDIuMCk7CgkJbGV0IGMgPSAoeCBeIDIuMCkgKyAoMTU4LjUgXiAyLjApOwoJCWxldCBkID0gKHggXiAyLjApICsgKDEyMTk0LjAgXiAyLjApOwoJCWEgLyAoYiAqIGMuc3FydCAqIGQpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = _asterisk_2(
      _circumflexAccent_2(_x, 3.0),
      _circumflexAccent_2(12194.0, 2.0),
    );
    let _b = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(20.6, 2.0),
    );
    let _c = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(158.5, 2.0),
    );
    let _d = _plusSign_2(
      _circumflexAccent_2(_x, 2.0),
      _circumflexAccent_2(12194.0, 2.0),
    );
    return _solidus_2(_a, _asterisk_2(_asterisk_2(_b, _sqrt_1(_c)), _d));
  }, ["x"]),
]]);
_declareMethodList_3(["List"], "SignalProcessing", [[
  ["recurrenceFilter"],
  ["c", "x", "y0"],
  "eyA6YyA6eCA6eTAgfAoJCWxldCBbYSwgYl0gPSBjOwoJCWxldCBbbiwgbV0gPSBbYS5zaXplLCBiLnNpemVdOwoJCWxldCB5ID0gTGlzdCh4LnNpemUsIDApOwoJCTEudG9Ebyh4LnNpemUpIHsgOmkgfAoJCQlsZXQgcCA9IDAudG8obSAtIDEpLmNvbGxlY3QgeyA6aiB8CgkJCQliLmF0KGogKyAxKSAqIHguYXRJZkFic2VudChpIC0gaikgeyAwIH0KCQkJfS5zdW07CgkJCWxldCBxID0gMC50byhuIC0gMSkuY29sbGVjdCB7IDpqIHwKCQkJCWEuYXQoaiArIDEpICogeS5hdElmQWJzZW50KGkgLSBqKSB7IHkwLmF0KDEgLSAoaSAtIGopKSB9CgkJCX0uc3VtOwoJCQl5W2ldIDo9IHAgLSBxCgkJfTsKCQl5Cgl9",
  sl.annotateFunction(function (_c, _x, _y0) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_c, 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2([_size_1(_a), _size_1(_b)], 2n);
    let _n = _at_2(__SplVar2, 1n);
    let _m = _at_2(__SplVar2, 2n);
    let _y = _List_2(_size_1(_x), 0n);
    _toDo_3(
      1n,
      _size_1(_x),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _sum_1(
          _collect_2(
            _to_2(0n, _hyphenMinus_2(_m, 1n)),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _asterisk_2(
                _at_2(_b, _plusSign_2(_j, 1n)),
                _atIfAbsent_3(
                  _x,
                  _hyphenMinus_2(_i, _j),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
              );
            }, ["j"]),
          ),
        );
        let _q = _sum_1(
          _collect_2(
            _to_2(0n, _hyphenMinus_2(_n, 1n)),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _asterisk_2(
                _at_2(_a, _plusSign_2(_j, 1n)),
                _atIfAbsent_3(
                  _y,
                  _hyphenMinus_2(_i, _j),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _at_2(
                      _y0,
                      _hyphenMinus_2(1n, _hyphenMinus_2(_i, _j)),
                    );
                  }, []),
                ),
              );
            }, ["j"]),
          ),
        );
        return _putInPlace_3(_y, _i, _hyphenMinus_2(_p, _q));
      }, ["i"]),
    );
    return _y;
  }, ["c", "x", "y0"]),
], [
  ["recurrenceFilter"],
  ["c", "x"],
  "eyA6YyA6eCB8CgkJbGV0IGsgPSBjLmF0KDEpLnNpemUgLSAxOwoJCWMucmVjdXJyZW5jZUZpbHRlcih4LCBMaXN0KGssIDApKQoJfQ==",
  sl.annotateFunction(function (_c, _x) {
    /* Statements */
    let _k = _hyphenMinus_2(_size_1(_at_2(_c, 1n)), 1n);
    return _recurrenceFilter_3(_c, _x, _List_2(_k, 0n));
  }, ["c", "x"]),
], [
  ["unwrapPhase"],
  ["self", "period"],
  "eyA6c2VsZiA6cGVyaW9kIHwKCQlsZXQgZGlzY29udGludWl0eSA9IHBlcmlvZCAvIDI7CgkJbGV0IGhpZ2ggPSBwZXJpb2QgLyAyOwoJCWxldCBsb3cgPSAwIC0gaGlnaDsKCQlsZXQgZGQgPSBzZWxmLmRpZmZlcmVuY2VzOwoJCWxldCBwaCA9IGRkLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCShlYWNoLmFicyA8IGRpc2NvbnRpbnVpdHkpLmlmIHsKCQkJCTAKCQkJfSB7CgkJCQlsZXQgYSA9ICgoZWFjaCAtIGxvdykgJSBwZXJpb2QpICsgbG93OwoJCQkJKGEgPSBsb3cgJiB7IGVhY2ggPiAwIH0pLmlmIHsKCQkJCQloaWdoIC0gZWFjaAoJCQkJfSB7CgkJCQkJYSAtIGVhY2gKCQkJCX0KCQkJfQoJCX07CgkJc2VsZiArIChbMF0gKysgcGgucHJlZml4U3VtKQoJfQ==",
  sl.annotateFunction(function (_self, _period) {
    /* Statements */
    let _discontinuity = _solidus_2(_period, 2n);
    let _high = _solidus_2(_period, 2n);
    let _low = _hyphenMinus_2(0n, _high);
    let _dd = _differences_1(_self);
    let _ph = _collect_2(
      _dd,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_abs_1(_each), _discontinuity),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _plusSign_2(
              _percentSign_2(_hyphenMinus_2(_each, _low), _period),
              _low,
            );
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_a, _low),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSign_2(_each, 0n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_high, _each);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_a, _each);
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
    return _plusSign_2(_self, _plusSignPlusSign_2([0n], _prefixSum_1(_ph)));
  }, ["self", "period"]),
]]);
_declareMethodList_3(["Function"], "SignalProcessing", [[
  ["recurrenceTable"],
  ["self/2", "i", "n"],
  "eyA6c2VsZi8yIDppIDpuIHwKCQlsZXQgciA9IGkuY29weTsKCQkoaS5zaXplICsgMUwpLnRvRG8obikgeyA6bSB8CgkJCWxldCB6ID0gc2VsZihyLCBtKTsKCQkJci5hZGQhKHopCgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_self_2, _i, _n) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _i, _n",
    ); /* Statements */
    let _r = _copy_1(_i);
    _toDo_3(
      _plusSign_2(_size_1(_i), 1n),
      _n,
      sl.annotateFunction(function (_m) {
        /* Statements */
        let _z = _self_2(_r, _m);
        return _addInPlace_2(_r, _z);
      }, ["m"]),
    );
    return _r;
  }, ["self/2", "i", "n"]),
]]);
