_declareMethodList_3(["Integer"], "FibonacciNumbers", [[
  ["dualZeckendorfRepresentation"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQlbMExdCgkJfSB7CgkJCWxldCB6ID0gemVja2VuZG9yZlJlcHJlc2VudGF0aW9uKG4pOwoJCQlsZXQgaSA9IDFMOwoJCQl7CgkJCQlpIDw9ICh6LnNpemUgLSAyTCkKCQkJfS53aGlsZVRydWUgewoJCQkJKAoJCQkJCXpbaV0gPSAxTCAmIHsKCQkJCQkJeltpICsgMUxdID0gMEwgJiB7CgkJCQkJCQl6W2kgKyAyTF0gPSAwTAoJCQkJCQl9CgkJCQkJfQoJCQkJKS5pZlRydWUgewoJCQkJCXpbaV0gOj0gMEw7CgkJCQkJeltpICsgMUxdIDo9IDFMOwoJCQkJCXpbaSArIDJMXSA6PSAxTDsKCQkJCQkoaSA+IDJMKS5pZlRydWUgewoJCQkJCQlpIDo9IGkgLSAzTAoJCQkJCX0KCQkJCX07CgkJCQlpIDo9IGkgKyAxTAoJCQl9OwoJCQkoelsxTF0gPSAwTCkuaWZUcnVlIHsKCQkJCXoucmVtb3ZlRmlyc3QhCgkJCX07CgkJCXoKCQl9Cgl9",
  function (_n) {
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return [0n];
    }, function () {
      let _z = _zeckendorfRepresentation_1(_n);
      let _i = 1n;
      _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_i, _hyphenMinus_2(_size_1(_z), 2n));
      }, function () {
        _ifTrue_2(
          _ampersand_2(_equalsSign_2(_at_2(_z, _i), 1n), function () {
            return _ampersand_2(
              _equalsSign_2(_at_2(_z, _plusSign_2(_i, 1n)), 0n),
              function () {
                return _equalsSign_2(_at_2(_z, _plusSign_2(_i, 2n)), 0n);
              },
            );
          }),
          function () {
            _putInPlace_3(_z, _i, 0n);
            _putInPlace_3(_z, _plusSign_2(_i, 1n), 1n);
            _putInPlace_3(_z, _plusSign_2(_i, 2n), 1n);
            return _ifTrue_2(_greaterThanSign_2(_i, 2n), function () {
              return _i = _hyphenMinus_2(_i, 3n);
            });
          },
        );
        return _i = _plusSign_2(_i, 1n);
      });
      _ifTrue_2(_equalsSign_2(_at_2(_z, 1n), 0n), function () {
        return _removeFirstInPlace_1(_z);
      });
      return _z;
    });
  },
], [
  ["fibonacciSequenceUpTo"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFswTF07CgkJbGV0IG4gPSAxTDsKCQlsZXQgayA9IDFMOwoJCXsKCQkJbiA8PSBzZWxmCgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkIShuKTsKCQkJbiA6PSBuICsgYW5zd2VyW2tdOwoJCQlrIDo9IGsgKyAxTAoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [0n];
    let _n = 1n;
    let _k = 1n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_n, _self);
    }, function () {
      _addInPlace_2(_answer, _n);
      _n = _plusSign_2(_n, _at_2(_answer, _k));
      return _k = _plusSign_2(_k, 1n);
    });
    return _answer;
  },
], [
  ["zeckendorfRepresentation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPD0gMEwpLmlmIHsKCQkJWzBMXQoJCX0gewoJCQlsZXQgZiA9IHNlbGYuZmlib25hY2NpU2VxdWVuY2VVcFRvOwoJCQlsZXQgayA9IGYuc2l6ZSAtIDFMOwoJCQlsZXQgeiA9IFtdOwoJCQlmLnJlbW92ZUZpcnN0ITsKCQkJay50b0J5RG8oMkwsIC0xTCkgeyA6aSB8CgkJCQlsZXQgbiA9IGZbaV07CgkJCQl6LmFkZCEoCgkJCQkJKG4gPD0gc2VsZikuYm9vbGUKCQkJCSk7CgkJCQkobiA8PSBzZWxmKS5pZlRydWUgewoJCQkJCXNlbGYgOj0gc2VsZiAtIG4KCQkJCX0KCQkJfTsKCQkJegoJCX0KCX0=",
  function (_self) {
    return _if_3(_lessThanSignEqualsSign_2(_self, 0n), function () {
      return [0n];
    }, function () {
      let _f = _fibonacciSequenceUpTo_1(_self);
      let _k = _hyphenMinus_2(_size_1(_f), 1n);
      let _z = [];
      _removeFirstInPlace_1(_f);
      _toByDo_4(_k, 2n, -1n, function (_i) {
        let _n = _at_2(_f, _i);
        _addInPlace_2(_z, _boole_1(_lessThanSignEqualsSign_2(_n, _self)));
        return _ifTrue_2(_lessThanSignEqualsSign_2(_n, _self), function () {
          return _self = _hyphenMinus_2(_self, _n);
        });
      });
      return _z;
    });
  },
]]);
_declareMethodList_3(["Float", "Fraction", "Symbol"], "FibonacciNumbers", [[
  ["fibonacci", "fibonacciClosedForm"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJbGV0IGEgPSAoNC4wICsgeC5zcXVhcmUpLnNxcnQ7CgkJbGV0IGIgPSB4ICsgYTsKCQlsZXQgYyA9IDIuMCBeICgwLjAgLSBuKTsKCQlsZXQgZCA9IDIuMCBeIG47CgkJbGV0IGUgPSBiIF4gbjsKCQlsZXQgZiA9IGIgXiAoMC4wIC0gbik7CgkJbGV0IGcgPSBuLnBpLmNvczsKCQlsZXQgciA9ICgoYyAqIGUpIC0gKGQgKiBmICogZykpIC8gYTsKCQlyCgl9",
  function (_n, _x) {
    let _a = _sqrt_1(_plusSign_2(4.0, _square_1(_x)));
    let _b = _plusSign_2(_x, _a);
    let _c = _circumflexAccent_2(2.0, _hyphenMinus_2(0.0, _n));
    let _d = _circumflexAccent_2(2.0, _n);
    let _e = _circumflexAccent_2(_b, _n);
    let _f = _circumflexAccent_2(_b, _hyphenMinus_2(0.0, _n));
    let _g = _cos_1(_pi_1(_n));
    let _r = _solidus_2(
      _hyphenMinus_2(_asterisk_2(_c, _e), _asterisk_2(_asterisk_2(_d, _f), _g)),
      _a,
    );
    return _r;
  },
], [
  ["fibonacci", "fibonacciClosedForm"],
  ["n"],
  "eyA6biB8CgkJbGV0IHBoaSA9IDEuMC5nb2xkZW5SYXRpbzsKCQlsZXQgciA9ICgocGhpIF4gbikgLSAobi5waS5jb3MgKiAocGhpIF4gbi4tKSkpIC8gNS4wLnNxcnQ7CgkJcgoJfQ==",
  function (_n) {
    let _phi = _goldenRatio_1(1.0);
    let _r = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_phi, _n),
        _asterisk_2(
          _cos_1(_pi_1(_n)),
          _circumflexAccent_2(_phi, _hyphenMinus_1(_n)),
        ),
      ),
      _sqrt_1(5.0),
    );
    return _r;
  },
], [
  ["lucasL"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJbGV0IGEgPSAoeC5zcXVhcmUgKyA0LjApLnNxcnQ7CgkJKDIuMCBeIC1uKQoJCSoKCQkoCgkJCSgoeCAtIGEpIF4gbikKCQkJKwoJCQkoKHggKyBhKSBeIG4pCgkJKQoJfQ==",
  function (_n, _x) {
    let _a = _sqrt_1(_plusSign_2(_square_1(_x), 4.0));
    return _asterisk_2(
      _circumflexAccent_2(2.0, _negate_1(_n)),
      _plusSign_2(
        _circumflexAccent_2(_hyphenMinus_2(_x, _a), _n),
        _circumflexAccent_2(_plusSign_2(_x, _a), _n),
      ),
    );
  },
], [["lucasL"], ["n"], "eyA6biB8CgkJbi5sdWNhc0woMS4wKQoJfQ==", function (_n) {
  return _lucasL_2(_n, 1.0);
}], [
  ["lucasNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBoaSA9IDEuMC5nb2xkZW5SYXRpbzsKCQkocGhpIF4gc2VsZikgKyAoc2VsZi5waS5jb3MgKiAocGhpIF4gc2VsZi5uZWdhdGUpKQoJfQ==",
  function (_self) {
    let _phi = _goldenRatio_1(1.0);
    return _plusSign_2(
      _circumflexAccent_2(_phi, _self),
      _asterisk_2(
        _cos_1(_pi_1(_self)),
        _circumflexAccent_2(_phi, _negate_1(_self)),
      ),
    );
  },
], [
  ["pellNumber"],
  ["self"],
  "eyA6c2VsZiBGbG9hdCB8CgkJbGV0IHggPSAyLjAuc3FydDsKCQlsZXQgYSA9ICgxLjAgKyB4KSBeIHNlbGY7CgkJbGV0IGIgPSAoMS4wIC0geCkgXiBzZWxmOwoJCSgoYSAtIGIpIC8gKDIuMCAqIHgpKS5yZWFsCgl9",
  function (_self) {
    _self = _Float_1(_self);
    let _x = _sqrt_1(2.0);
    let _a = _circumflexAccent_2(_plusSign_2(1.0, _x), _self);
    let _b = _circumflexAccent_2(_hyphenMinus_2(1.0, _x), _self);
    return _real_1(_solidus_2(_hyphenMinus_2(_a, _b), _asterisk_2(2.0, _x)));
  },
]]);
_declareMethodList_3(["Integer"], "FibonacciNumbers", [[
  ["binetsFormula"],
  ["n"],
  "eyA6biB8CgkJbGV0IHogPSA1LjAuc3FydDsKCQkoKDEuMCArIHopIF4gbikgLSAoKDEuMCAtIHopIF4gbikgLyAoKDIuMCBeIG4pICogeikKCX0=",
  function (_n) {
    let _z = _sqrt_1(5.0);
    return _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_plusSign_2(1.0, _z), _n),
        _circumflexAccent_2(_hyphenMinus_2(1.0, _z), _n),
      ),
      _asterisk_2(_circumflexAccent_2(2.0, _n), _z),
    );
  },
], [
  ["fibonacci"],
  ["n"],
  "eyA6biB8CgkJKG4gPj0gMCkuaWYgewoJCQluLmZpYm9uYWNjaU51bWJlcgoJCX0gewoJCQlGbG9hdChuKS5maWJvbmFjY2lDbG9zZWRGb3JtCgkJfQoJfQ==",
  function (_n) {
    return _if_3(_greaterThanSignEqualsSign_2(_n, 0n), function () {
      return _fibonacciNumber_1(_n);
    }, function () {
      return _fibonacciClosedForm_1(_Float_1(_n));
    });
  },
], [
  ["fibonacciEntryPoint"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSAxTDsKCQl7CgkJCWsuZmlib25hY2NpICUgbiAhPSAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJayA6PSBrICsgMUwKCQl9OwoJCWsKCX0=",
  function (_n) {
    let _k = 1n;
    _whileTrue_2(function () {
      return _exclamationMarkEqualsSign_2(
        _percentSign_2(_fibonacci_1(_k), _n),
        0n,
      );
    }, function () {
      return _k = _plusSign_2(_k, 1n);
    });
    return _k;
  },
], [
  ["fibonacciNumber"],
  ["n"],
  "eyA6biB8CgkJbi5pc1plcm8uaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgbSA9IG4gKyAxTDsKCQkJc3lzdGVtCgkJCS5jYWNoZWRGaWJvbmFjY2lTZXF1ZW5jZUV4dGVuZGVkVG8obSkKCQkJLmF0KG0pCgkJfQoJfQ==",
  function (_n) {
    return _if_3(_isZero_1(_n), function () {
      return 0n;
    }, function () {
      let _m = _plusSign_2(_n, 1n);
      return _at_2(_cachedFibonacciSequenceExtendedTo_2(_system, _m), _m);
    });
  },
], [
  ["fibonacciPolynomial"],
  ["n"],
  "eyA6biB8CgkJKAoJCQluID0gMEwgfCB7CgkJCQluID0gMUwKCQkJfQoJCSkuaWYgewoJCQlVbml2YXJpYXRlUG9seW5vbWlhbChbbl0pCgkJfSB7CgkJCWxldCB4ID0gVW5pdmFyaWF0ZVBvbHlub21pYWwoWzBMIDFMXSk7CgkJCWxldCBhID0gZmlib25hY2NpUG9seW5vbWlhbChuIC0gMUwpOwoJCQlsZXQgYiA9IGZpYm9uYWNjaVBvbHlub21pYWwobiAtIDJMKTsKCQkJKHggKiBhKSArIGIKCQl9Cgl9",
  function (_n) {
    return _if_3(
      _verticalLine_2(_equalsSign_2(_n, 0n), function () {
        return _equalsSign_2(_n, 1n);
      }),
      function () {
        return _UnivariatePolynomial_1([_n]);
      },
      function () {
        let _x = _UnivariatePolynomial_1([0n, 1n]);
        let _a = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 1n));
        let _b = _fibonacciPolynomial_1(_hyphenMinus_2(_n, 2n));
        return _plusSign_2(_asterisk_2(_x, _a), _b);
      },
    );
  },
], [
  ["fibonacciSequence"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdGaWJvbmFjY2knIC0+IHsgbi5maWJvbmFjY2lTZXF1ZW5jZSB9LAoJCQkJJ1NlbWktRmlib25hY2NpJyAtPiB7IG4uc2VtaUZpYm9uYWNjaVNlcXVlbmNlIH0KCQkJXQoJCSkKCX0=",
  function (_n, _k) {
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2("Fibonacci", function () {
        return _fibonacciSequence_1(_n);
      }),
      _hyphenMinusGreaterThanSign_2("Semi-Fibonacci", function () {
        return _semiFibonacciSequence_1(_n);
      }),
    ]);
  },
], [
  ["fibonacciSequence"],
  ["n"],
  "eyA6biB8CgkJbi5sdWNhc1NlcXVlbmNlKCdVJywgMUwsIC0xTCkKCX0=",
  function (_n) {
    return _lucasSequence_4(_n, "U", 1n, -1n);
  },
], [
  ["fibonacciWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmdvbGRlblJhdGlvLmZsb29yOwoJCWxldCBiID0gKHNlbGYgKyAxTCkuZ29sZGVuUmF0aW8uZmxvb3I7CgkJMkwgKyBhIC0gYgoJfQ==",
  function (_self) {
    let _a = _floor_1(_goldenRatio_1(_self));
    let _b = _floor_1(_goldenRatio_1(_plusSign_2(_self, 1n)));
    return _hyphenMinus_2(_plusSign_2(2n, _a), _b);
  },
], [
  ["lucasInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAxTCkuaWYgewoJCQkxTAoJCX0gewoJCQlsZXQgcGhpID0gMS4wLmdvbGRlblJhdGlvOwoJCQkocGhpIF4gc2VsZikucm91bmQKCQl9Cgl9",
  function (_self) {
    return _if_3(_equalsSign_2(_self, 1n), function () {
      return 1n;
    }, function () {
      let _phi = _goldenRatio_1(1.0);
      return _round_1(_circumflexAccent_2(_phi, _self));
    });
  },
], [
  ["lucasSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzFMIDFMXS5saW5lYXJSZWN1cnJlbmNlKFsyTCAxTCAzTF0sIHNlbGYpCgl9",
  function (_self) {
    return _linearRecurrence_3([1n, 1n], [2n, 1n, 3n], _self);
  },
], [
  ["lucasSequence"],
  ["n", "p", "q", "a", "b"],
  "eyA6biA6cCA6cSA6YSA6YiB8CgkJbGV0IGFuc3dlciA9IFthXTsKCQlsZXQgaSA9IDFMOwoJCXsgaSA8IG4gfS53aGlsZVRydWUgewoJCQlsZXQgYyA9IGI7CgkJCWFuc3dlci5hZGQhKGIpOwoJCQliIDo9IChwICogYikgLSAocSAqIGEpOwoJCQlhIDo9IGM7CgkJCWkgOj0gaSArIDFMCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_n, _p, _q, _a, _b) {
    let _answer = [_a];
    let _i = 1n;
    _whileTrue_2(function () {
      return _lessThanSign_2(_i, _n);
    }, function () {
      let _c = _b;
      _addInPlace_2(_answer, _b);
      _b = _hyphenMinus_2(_asterisk_2(_p, _b), _asterisk_2(_q, _a));
      _a = _c;
      return _i = _plusSign_2(_i, 1n);
    });
    return _answer;
  },
], [
  ["lucasSequence"],
  ["n", "k", "p", "q"],
  "eyA6biA6ayA6cCA6cSB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdVJyAtPiB7IGx1Y2FzU2VxdWVuY2UobiwgcCwgcSwgMEwsIDFMKSB9LAoJCQkJJ1YnIC0+IHsgbHVjYXNTZXF1ZW5jZShuLCBwLCBxLCAyTCwgcCkgfQoJCQldCgkJKQoJfQ==",
  function (_n, _k, _p, _q) {
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2("U", function () {
        return _lucasSequence_5(_n, _p, _q, 0n, 1n);
      }),
      _hyphenMinusGreaterThanSign_2("V", function () {
        return _lucasSequence_5(_n, _p, _q, 2n, _p);
      }),
    ]);
  },
], [
  ["moduloFibonacciSequence"],
  ["n", "m", "i"],
  "eyA6biA6bSA6aSB8CgkJeyA6YSA6ayB8CgkJCShhW2sgLSAxTF0gKyBhW2sgLSAyTF0pICUgbQoJCX0ucmVjdXJyZW5jZVRhYmxlKGksIG4pCgl9",
  function (_n, _m, _i) {
    return _recurrenceTable_3(
      function (_a, _k) {
        return _percentSign_2(
          _plusSign_2(
            _at_2(_a, _hyphenMinus_2(_k, 1n)),
            _at_2(_a, _hyphenMinus_2(_k, 2n)),
          ),
          _m,
        );
      },
      _i,
      _n,
    );
  },
], [
  ["moduloFibonacciSequence"],
  ["n", "m"],
  "eyA6biA6bSB8CgkJbi5tb2R1bG9GaWJvbmFjY2lTZXF1ZW5jZShtLCBbMCwgMV0pCgl9",
  function (_n, _m) {
    return _moduloFibonacciSequence_3(_n, _m, [0n, 1n]);
  },
], [
  ["pellLucasSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzJMIDFMXS5saW5lYXJSZWN1cnJlbmNlKFsyTCAyTF0sIHNlbGYpCgl9",
  function (_self) {
    return _linearRecurrence_3([2n, 1n], [2n, 2n], _self);
  },
], [
  ["pellSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzJMIDFMXS5saW5lYXJSZWN1cnJlbmNlKFswTCAxTF0sIHNlbGYpCgl9",
  function (_self) {
    return _linearRecurrence_3([2n, 1n], [0n, 1n], _self);
  },
], [
  ["pellianArray"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKG4gPSAwKS5pZiB7CgkJCWsuaXNFdmVuLmlmIHsKCQkJCTAKCQkJfSB7CgkJCQkyIF4gKChrIC0gMSAvLyAyKSkKCQkJfQoJCX0gewoJCQkoayA9IDApLmlmIHsKCQkJCUZsb2F0KG4pLnBlbGxOdW1iZXIucm91bmQKCQkJfSB7CgkJCQlwZWxsaWFuQXJyYXkobiwgayAtIDEpICsgcGVsbGlhbkFycmF5KG4gLSAxLGsgLSAxKQoJCQl9CgkJfQoJfQ==",
  function (_n, _k) {
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return _if_3(_isEven_1(_k), function () {
        return 0n;
      }, function () {
        return _circumflexAccent_2(
          2n,
          _solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n),
        );
      });
    }, function () {
      return _if_3(_equalsSign_2(_k, 0n), function () {
        return _round_1(_pellNumber_1(_Float_1(_n)));
      }, function () {
        return _plusSign_2(
          _pellianArray_2(_n, _hyphenMinus_2(_k, 1n)),
          _pellianArray_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
        );
      });
    });
  },
], [
  ["semiFibonacciSequence"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGEgPSBNYXAgeyA6biB8CgkJCShuID0gMUwpLmlmIHsKCQkJCTFMCgkJCX0gewoJCQkJbi5pc0V2ZW4uaWYgewoJCQkJCWFbbiAvLyAyTF0KCQkJCX0gewoJCQkJCWFbbiAtIDFMXSArIGFbbiAtIDJMXQoJCQkJfQoJCQl9CgkJfTsKCQlhWzFMIC4uIG1dCgl9",
  function (_m) {
    let _a = _Map_1(function (_n) {
      return _if_3(_equalsSign_2(_n, 1n), function () {
        return 1n;
      }, function () {
        return _if_3(_isEven_1(_n), function () {
          return _at_2(_a, _solidusSolidus_2(_n, 2n));
        }, function () {
          return _plusSign_2(
            _at_2(_a, _hyphenMinus_2(_n, 1n)),
            _at_2(_a, _hyphenMinus_2(_n, 2n)),
          );
        });
      });
    });
    return _atAll_2(_a, _listRange_2(1n, _m));
  },
], [
  ["stolarskyArray"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IGMgPSBzeXN0ZW0uY2FjaGVkU3RvbGFyc2t5QXJyYXk7CgkJbGV0IGQgPSBjYXJ0ZXNpYW5JbmRleFRvRGlhZ29uYWxJbmRleChtLCBuKTsKCQljLmF0SWZBYnNlbnRQdXQhKGQpIHsKCQkJbGV0IHBoaSA9IDEuZ29sZGVuUmF0aW87CgkJCWxldCBnID0geyA6eCB8CgkJCQkoeCAqIHBoaSArIDAuNSkuZmxvb3IuTAoJCQl9OwoJCQkobiA9IDFMKS5pZiB7CgkJCQkobSA9IDFMKS5pZiB7CgkJCQkJMUwKCQkJCX0gewoJCQkJCWxldCB6ID0gc3RvbGFyc2t5QXJyYXkobSAtIDFMLCAxTCkgKyAxTDsKCQkJCQlsZXQgcm93Q29udGFpbnMgPSB7IDpyIDp4IHwKCQkJCQkJbGV0IGsgPSBzdG9sYXJza3lBcnJheShyLCAxTCk7CgkJCQkJCXsKCQkJCQkJCWsgPCB4CgkJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJCWsgOj0gZyhrKQoJCQkJCQl9OwoJCQkJCQlrID0geAoJCQkJCX07CgkJCQkJewoJCQkJCQkxTC50byhtIC0gMUwpLmFueVNhdGlzZnkgeyA6ciB8CgkJCQkJCQlyLnJvd0NvbnRhaW5zKHopCgkJCQkJCX0KCQkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJCXogOj0geiArIDFMCgkJCQkJfTsKCQkJCQl6CgkJCQl9CgkJCX0gewoJCQkJZyhzdG9sYXJza3lBcnJheShtLCBuIC0gMUwpKQoJCQl9CgkJfQoJfQ==",
  function (_m, _n) {
    let _c = _cachedStolarskyArray_1(_system);
    let _d = _cartesianIndexToDiagonalIndex_2(_m, _n);
    return _atIfAbsentPutInPlace_3(_c, _d, function () {
      let _phi = _goldenRatio_1(1n);
      let _g_1 = function (_x) {
        return _L_1(_floor_1(_plusSign_2(_asterisk_2(_x, _phi), 0.5)));
      };
      sl.splArityCheck(
        _g_1,
        1,
        "Initializer: _g_1",
      );
      return _if_3(_equalsSign_2(_n, 1n), function () {
        return _if_3(_equalsSign_2(_m, 1n), function () {
          return 1n;
        }, function () {
          let _z = _plusSign_2(
            _stolarskyArray_2(_hyphenMinus_2(_m, 1n), 1n),
            1n,
          );
          let _rowContains_2 = function (_r, _x) {
            let _k = _stolarskyArray_2(_r, 1n);
            _whileTrue_2(function () {
              return _lessThanSign_2(_k, _x);
            }, function () {
              return _k = _g_1(_k);
            });
            return _equalsSign_2(_k, _x);
          };
          sl.splArityCheck(
            _rowContains_2,
            2,
            "Initializer: _rowContains_2",
          );
          _whileTrue_2(function () {
            return _anySatisfy_2(
              _to_2(1n, _hyphenMinus_2(_m, 1n)),
              function (_r) {
                return _rowContains_2(_r, _z);
              },
            );
          }, function () {
            return _z = _plusSign_2(_z, 1n);
          });
          return _z;
        });
      }, function () {
        return _g_1(_stolarskyArray_2(_m, _hyphenMinus_2(_n, 1n)));
      });
    });
  },
], [
  ["stolarskyIndex"],
  ["n"],
  "eyA6biB8CgkJbi53eXRob2ZmSW5kZXgoCgkJCXN0b2xhcnNreUFycmF5LzIKCQkpCgl9",
  function (_n) {
    return _wythoffIndex_2(_n, _stolarskyArray_2);
  },
], [
  ["tribonacciNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSAoMTkgKyAoMyAqIDMzLnNxcnQpKS5jdWJlUm9vdDsKCQlsZXQgYiA9ICg1ODYgKyAoMTAyICogMzMuc3FydCkpLmN1YmVSb290OwoJCWxldCBjID0gKDE5IC0gKDMgKiAzMy5zcXJ0KSkuY3ViZVJvb3Q7CgkJbGV0IGQgPSAoKDEgLyAzKSAqIChhICsgYyArIDEpKSBeIChuIC0gMSk7CgkJbGV0IGUgPSBiLnNxdWFyZSAtICgyICogYikgKyA0OwoJCSgoMyAqIGIpICogKGQgLyBlKSkucm91bmQKCX0=",
  function (_n) {
    let _a = _cubeRoot_1(_plusSign_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _b = _cubeRoot_1(_plusSign_2(586n, _asterisk_2(102n, _sqrt_1(33n))));
    let _c = _cubeRoot_1(_hyphenMinus_2(19n, _asterisk_2(3n, _sqrt_1(33n))));
    let _d = _circumflexAccent_2(
      _asterisk_2(_solidus_2(1n, 3n), _plusSign_2(_plusSign_2(_a, _c), 1n)),
      _hyphenMinus_2(_n, 1n),
    );
    let _e = _plusSign_2(
      _hyphenMinus_2(_square_1(_b), _asterisk_2(2n, _b)),
      4n,
    );
    return _round_1(_asterisk_2(_asterisk_2(3n, _b), _solidus_2(_d, _e)));
  },
], [
  ["tribonacciPisanoPeriod"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBbMCAxIDFdOwoJCWxldCBrID0gMDsKCQl7CgkJCWEgOj0gW2FbMl0sIGFbM10sIGEuc3VtICUgbl07CgkJCWsgOj0gayArIDEKCQl9LmRvV2hpbGVUcnVlIHsKCQkJYSAhPSBbMCAxIDFdCgkJfTsKCQlrCgl9",
  function (_n) {
    let _a = [0n, 1n, 1n];
    let _k = 0n;
    _doWhileTrue_2(function () {
      _a = [_at_2(_a, 2n), _at_2(_a, 3n), _percentSign_2(_sum_1(_a), _n)];
      return _k = _plusSign_2(_k, 1n);
    }, function () {
      return _exclamationMarkEqualsSign_2(_a, [0n, 1n, 1n]);
    });
    return _k;
  },
], [
  ["tribonacciWord"],
  ["n"],
  "eyA6biB8CgkJKG4gKyAxKS50cmlib25hY2NpV29yZHMuYXQobiArIDEpCgl9",
  function (_n) {
    return _at_2(_tribonacciWords_1(_plusSign_2(_n, 1n)), _plusSign_2(_n, 1n));
  },
], [
  ["tribonacciWords"],
  ["n"],
  "eyA6biB8CgkJbGV0IHQgPSBbMTsgMSAyOyAxIDIgMSAzXTsKCQk0LnRvRG8obikgeyA6aSB8CgkJCXQuYWRkISh0W2kgLSAxXSArKyB0W2kgLSAyXSArKyB0W2kgLSAzXSkKCQl9OwoJCXQKCX0=",
  function (_n) {
    let _t = [[1n], [1n, 2n], [1n, 2n, 1n, 3n]];
    _toDo_3(4n, _n, function (_i) {
      return _addInPlace_2(
        _t,
        _plusSignPlusSign_2(
          _plusSignPlusSign_2(
            _at_2(_t, _hyphenMinus_2(_i, 1n)),
            _at_2(_t, _hyphenMinus_2(_i, 2n)),
          ),
          _at_2(_t, _hyphenMinus_2(_i, 3n)),
        ),
      );
    });
    return _t;
  },
], [
  ["wythoffArray"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IHBoaSA9IDEuZ29sZGVuUmF0aW87CgkJKG4gPSAxKS5pZiB7CgkJCSgobSAqIHBoaSkuZmxvb3IgKiBwaGkpLmZsb29yCgkJfSB7CgkJCShuID0gMikuaWYgewoJCQkJKChtICogcGhpKS5mbG9vciAqIHBoaS5zcXVhcmUpLmZsb29yCgkJCX0gewoJCQkJbS53eXRob2ZmQXJyYXkobiAtIDIpICsgbS53eXRob2ZmQXJyYXkobiAtIDEpCgkJCX0KCQl9Cgl9",
  function (_m, _n) {
    let _phi = _goldenRatio_1(1n);
    return _if_3(_equalsSign_2(_n, 1n), function () {
      return _floor_1(_asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _phi));
    }, function () {
      return _if_3(_equalsSign_2(_n, 2n), function () {
        return _floor_1(
          _asterisk_2(_floor_1(_asterisk_2(_m, _phi)), _square_1(_phi)),
        );
      }, function () {
        return _plusSign_2(
          _wythoffArray_2(_m, _hyphenMinus_2(_n, 2n)),
          _wythoffArray_2(_m, _hyphenMinus_2(_n, 1n)),
        );
      });
    });
  },
], [
  ["wythoffIndex"],
  ["n", "array/2"],
  "eyA6biA6YXJyYXkvMiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCByID0gMTsKCQkJbGV0IG0gPSAxOwoJCQl7IG0gPCBuIH0ud2hpbGVUcnVlIHsKCQkJCWxldCBjID0gMTsKCQkJCXsgbSA8IG4gfS53aGlsZVRydWUgewoJCQkJCWMgOj0gYyArIDE7CgkJCQkJbSA6PSBhcnJheShyLCBjKQoJCQkJfTsKCQkJCShtID0gbikuaWYgewoJCQkJCVtyLCBjXS5yZXR1cm4KCQkJCX0gewoJCQkJCXIgOj0gciArIDE7CgkJCQkJbSA6PSBhcnJheShyLCAxKQoJCQkJfQoJCQl9OwoJCQlbciwgMV0KCQl9Cgl9",
  function (_n, _array_2) {
    sl.splArityCheck(
      _array_2,
      2,
      "Function definition: _n, _array_2",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _r = 1n;
      let _m = 1n;
      _whileTrue_2(function () {
        return _lessThanSign_2(_m, _n);
      }, function () {
        let _c = 1n;
        _whileTrue_2(function () {
          return _lessThanSign_2(_m, _n);
        }, function () {
          _c = _plusSign_2(_c, 1n);
          return _m = _array_2(_r, _c);
        });
        return _if_3(_equalsSign_2(_m, _n), function () {
          return _return_1([_r, _c]);
        }, function () {
          _r = _plusSign_2(_r, 1n);
          return _m = _array_2(_r, 1n);
        });
      });
      return [_r, 1n];
    });
  },
], [
  ["wythoffIndex"],
  ["n"],
  "eyA6biB8CgkJbi53eXRob2ZmSW5kZXgod3l0aG9mZkFycmF5LzIpCgl9",
  function (_n) {
    return _wythoffIndex_2(_n, _wythoffArray_2);
  },
], [
  ["wythoffLower"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjAuZ29sZGVuUmF0aW8pLmZsb29yCgl9",
  function (_self) {
    return _floor_1(_asterisk_2(_self, _goldenRatio_1(1.0)));
  },
], [
  ["wythoffPair"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBoaSA9IDEuMC5nb2xkZW5SYXRpbzsKCQlbKHNlbGYgKiBwaGkpLmZsb29yLCAoc2VsZiAqIHBoaS5zcXVhcmUpLmZsb29yXQoJfQ==",
  function (_self) {
    let _phi = _goldenRatio_1(1.0);
    return [
      _floor_1(_asterisk_2(_self, _phi)),
      _floor_1(_asterisk_2(_self, _square_1(_phi))),
    ];
  },
], [
  ["wythoffUpper"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxLjAuZ29sZGVuUmF0aW8uc3F1YXJlKS5mbG9vcgoJfQ==",
  function (_self) {
    return _floor_1(_asterisk_2(_self, _square_1(_goldenRatio_1(1.0))));
  },
]]);
_declareMethodList_3(["Integer"], "FibonacciNumbers", [[
  ["pisanoPeriod"],
  ["n"],
  "eyA6biB8CgkJbi5pc1ByaW1lLmlmIHsKCQkJbi5waXNhbm9QZXJpb2REaXJlY3RGb3JtCgkJfSB7CgkJCW4uZmFjdG9ySW50ZWdlci5jb2xsZWN0IHsgOmYgfAoJCQkJcGlzYW5vUGVyaW9kUHJpbWVQb3dlcihmWzFdLCBmWzJdKQoJCQl9LmxjbQoJCX0KCX0=",
  function (_n) {
    return _if_3(_isPrime_1(_n), function () {
      return _pisanoPeriodDirectForm_1(_n);
    }, function () {
      return _lcm_1(_collect_2(_factorInteger_1(_n), function (_f) {
        return _pisanoPeriodPrimePower_2(_at_2(_f, 1n), _at_2(_f, 2n));
      }));
    });
  },
], [
  ["pisanoPeriodDirectForm"],
  ["n"],
  "eyA6biB8CgkJKG4gPD0gMUwpLmlmIHsKCQkJMUwKCQl9IHsKCQkJbGV0IGEgPSAwTDsKCQkJbGV0IGIgPSAxTDsKCQkJbGV0IGsgPSAwTDsKCQkJewoJCQkJW2EsIGJdIDo9IFtiLCAoYSArIGIpICUgbl07CgkJCQlrIDo9IGsgKyAxTAoJCQl9LmRvV2hpbGVGYWxzZSB7CgkJCQlhID0gMEwgJiB7CgkJCQkJYiA9IDFMCgkJCQl9CgkJCX07CgkJCWsKCQl9Cgl9",
  function (_n) {
    return _if_3(_lessThanSignEqualsSign_2(_n, 1n), function () {
      return 1n;
    }, function () {
      let _a = 0n;
      let _b = 1n;
      let _k = 0n;
      _doWhileFalse_2(function () {
        _nullaryApply_1(function () {
          let __SplVar1 = [_b, _percentSign_2(_plusSign_2(_a, _b), _n)];
          _a = _at_2(__SplVar1, 1n);
          return _b = _at_2(__SplVar1, 2n);
        });
        return _k = _plusSign_2(_k, 1n);
      }, function () {
        return _ampersand_2(_equalsSign_2(_a, 0n), function () {
          return _equalsSign_2(_b, 1n);
        });
      });
      return _k;
    });
  },
], [
  ["pisanoPeriodPrimePower"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKG4gXiAoayAtIDFMKSkgKiBwaXNhbm9QZXJpb2REaXJlY3RGb3JtKG4pCgl9",
  function (_n, _k) {
    return _asterisk_2(
      _circumflexAccent_2(_n, _hyphenMinus_2(_k, 1n)),
      _pisanoPeriodDirectForm_1(_n),
    );
  },
]]);
_declareMethodList_3(["List"], "FibonacciNumbers", [[
  ["fromZeckendorfRepresentation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLnJldmVyc2UuaW5kaWNlc09mKDEpOwoJCShpICsgMSkuZmlib25hY2NpTnVtYmVyLnN1bQoJfQ==",
  function (_self) {
    let _i = _indicesOf_2(_reverse_1(_self), 1n);
    return _sum_1(_fibonacciNumber_1(_plusSign_2(_i, 1n)));
  },
]]);
_declareMethodList_3(["System"], "FibonacciNumbers", [[
  ["cachedFibonacciSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2ZpYm9uYWNjaVNlcXVlbmNlJykgewoJCQkyMDBMLmZpYm9uYWNjaVNlcXVlbmNlCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "fibonacciSequence", function () {
      return _fibonacciSequence_1(200n);
    });
  },
], [
  ["cachedFibonacciSequenceExtendedTo"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gc2VsZi5jYWNoZWRGaWJvbmFjY2lTZXF1ZW5jZTsKCQkoYW5JbnRlZ2VyID4gYW5zd2VyLnNpemUpLmlmVHJ1ZSB7CgkJCWFuc3dlciA6PSBhbkludGVnZXIuZmlib25hY2NpU2VxdWVuY2U7CgkJCXNlbGYuY2FjaGUucHV0ISgnZmlib25hY2NpU2VxdWVuY2UnLCBhbnN3ZXIpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _anInteger) {
    let _answer = _cachedFibonacciSequence_1(_self);
    _ifTrue_2(_greaterThanSign_2(_anInteger, _size_1(_answer)), function () {
      _answer = _fibonacciSequence_1(_anInteger);
      return _putInPlace_3(_cache_1(_self), "fibonacciSequence", _answer);
    });
    return _answer;
  },
], [
  ["cachedStolarskyArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3N0b2xhcnNreUFycmF5JykgewoJCQlNYXAoKQoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "stolarskyArray", function () {
      return _Map_0();
    });
  },
]]);
