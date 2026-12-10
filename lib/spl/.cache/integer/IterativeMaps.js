_declareMethodList_3(["Float"], "IterativeMaps", [[
  ["bakersMap"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IGFscGhhID0gMC41OwoJCWxldCBiZXRhID0gMS4wIC0gYWxwaGE7CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQkoeSA8IGFscGhhKS5pZiB7CgkJCQlbYSAqIHgsIHkgLyBhbHBoYV0gJSAxLjAKCQkJfSB7CgkJCQlbKDEuMCAtIGIpICsgKGIgKiB4KSwgKHkgLSBhbHBoYSkgLyBiZXRhXSAlIDEuMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _alpha = 0.5;
    let _beta = _hyphenMinus_2(1.0, _alpha);
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar1, 1n);
      let _y = _at_2(__SplVar1, 2n);
      return _if_3(
        _lessThanSign_2(_y, _alpha),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2(
            [_asterisk_2(_a, _x), _solidus_2(_y, _alpha)],
            1.0,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _percentSign_2([
            _plusSign_2(_hyphenMinus_2(1.0, _b), _asterisk_2(_b, _x)),
            _solidus_2(_hyphenMinus_2(_y, _alpha), _beta),
          ], 1.0);
        }, []),
      );
    }, ["v"]);
  }, ["a", "b"]),
], [
  ["bakersMap"],
  ["c"],
  "eyA6YyB8CgkJYmFrZXJzTWFwKGMsIGMpCgl9",
  sl.annotateFunction(function (_c) {
    /* Statements */
    return _bakersMap_2(_c, _c);
  }, ["c"]),
], [
  ["circleMap"],
  ["k", "omega"],
  "eyA6ayA6b21lZ2EgfAoJCWxldCBhID0gayAvIDIuMC5waTsKCQl7IDp0aGV0YSB8CgkJCSh0aGV0YSArIG9tZWdhIC0gKGEgKiAoMi4wLnBpICogdGhldGEpLnNpbikpICUgMS4wCgkJfQoJfQ==",
  sl.annotateFunction(function (_k, _omega) {
    /* Statements */
    let _a = _solidus_2(_k, _pi_1(2.0));
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return _percentSign_2(
        _hyphenMinus_2(
          _plusSign_2(_theta, _omega),
          _asterisk_2(_a, _sin_1(_asterisk_2(_pi_1(2.0), _theta))),
        ),
        1.0,
      );
    }, ["theta"]);
  }, ["k", "omega"]),
], [
  ["cuspMap"],
  ["x"],
  "eyA6eCB8CgkJMS4wIC0gKDIuMCAqIHguYWJzLnNxcnQpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _hyphenMinus_2(1.0, _asterisk_2(2.0, _sqrt_1(_abs_1(_x))));
  }, ["x"]),
], [
  ["deJongMap"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQkoYSAqIHkpLnNpbiAtIChiICogeCkuY29zLAoJCQkJKGMgKiB4KS5zaW4gLSAoZCAqIHkpLmNvcwoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar2 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar2, 1n);
      let _y = _at_2(__SplVar2, 2n);
      return [
        _hyphenMinus_2(
          _sin_1(_asterisk_2(_a, _y)),
          _cos_1(_asterisk_2(_b, _x)),
        ),
        _hyphenMinus_2(
          _sin_1(_asterisk_2(_c, _x)),
          _cos_1(_asterisk_2(_d, _y)),
        ),
      ];
    }, ["v"]);
  }, ["a", "b", "c", "d"]),
], [
  ["duffingMap"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQl5LAoJCQkJKGEgKiB5KSAtIChiICogeCkgLSAoeSAqIHkgKiB5KQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar3 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar3, 1n);
      let _y = _at_2(__SplVar3, 2n);
      return [
        _y,
        _hyphenMinus_2(
          _hyphenMinus_2(_asterisk_2(_a, _y), _asterisk_2(_b, _x)),
          _asterisk_2(_asterisk_2(_y, _y), _y),
        ),
      ];
    }, ["v"]);
  }, ["a", "b"]),
], [
  ["dyadicMap"],
  ["beta"],
  "eyA6YmV0YSB8CgkJeyA6eCB8CgkJCShiZXRhICogeCkgJSAxLjAKCQl9Cgl9",
  sl.annotateFunction(function (_beta) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _percentSign_2(_asterisk_2(_beta, _x), 1.0);
    }, ["x"]);
  }, ["beta"]),
], [
  ["gaussIteratedMap"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCXsgOnggfAoJCQkoLWFscGhhICogeC5zcXVhcmUpLmV4cCArIGJldGEKCQl9Cgl9",
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(
        _exp_1(_asterisk_2(_negate_1(_alpha), _square_1(_x))),
        _beta,
      );
    }, ["x"]);
  }, ["alpha", "beta"]),
], [
  ["henonAreaPreservingMap"],
  ["a"],
  "eyA6YSB8CgkJbGV0IHMgPSBhLnNpbjsKCQlsZXQgYyA9IGEuY29zOwoJCXsgOnYgfAoJCQlsZXQgW3gsIHldID0gdjsKCQkJbGV0IG0gPSB5IC0gKHggKiB4KTsKCQkJWwoJCQkJKHggKiBjKSAtIChtICogcyksCgkJCQkoeCAqIHMpICsgKG0gKiBjKQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _s = _sin_1(_a);
    let _c = _cos_1(_a);
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar4 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar4, 1n);
      let _y = _at_2(__SplVar4, 2n);
      let _m = _hyphenMinus_2(_y, _asterisk_2(_x, _x));
      return [
        _hyphenMinus_2(_asterisk_2(_x, _c), _asterisk_2(_m, _s)),
        _plusSign_2(_asterisk_2(_x, _s), _asterisk_2(_m, _c)),
      ];
    }, ["v"]);
  }, ["a"]),
], [
  ["henonMap"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQl5ICsgMS4wIC0gKGEgKiB4ICogeCksCgkJCQliICogeAoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar5 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar5, 1n);
      let _y = _at_2(__SplVar5, 2n);
      return [
        _hyphenMinus_2(
          _plusSign_2(_y, 1.0),
          _asterisk_2(_asterisk_2(_a, _x), _x),
        ),
        _asterisk_2(_b, _x),
      ];
    }, ["v"]);
  }, ["a", "b"]),
], [
  ["ikedaMap"],
  ["u"],
  "eyA6dSB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlsZXQgdCA9IDAuNCAtICg2LjAgLyAoMS4wICsgeC5zcXVhcmUgKyB5LnNxdWFyZSkpOwoJCQlbCgkJCQkxICsgKHUgKiAoKHggKiB0LmNvcykgLSAoeSAqIHQuc2luKSkpLAoJCQkJdSAqICgoeCAqIHQuc2luKSArICh5ICogdC5jb3MpKQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_u) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar6 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar6, 1n);
      let _y = _at_2(__SplVar6, 2n);
      let _t = _hyphenMinus_2(
        0.4,
        _solidus_2(
          6.0,
          _plusSign_2(_plusSign_2(1.0, _square_1(_x)), _square_1(_y)),
        ),
      );
      return [
        _plusSign_2(
          1n,
          _asterisk_2(
            _u,
            _hyphenMinus_2(
              _asterisk_2(_x, _cos_1(_t)),
              _asterisk_2(_y, _sin_1(_t)),
            ),
          ),
        ),
        _asterisk_2(
          _u,
          _plusSign_2(_asterisk_2(_x, _sin_1(_t)), _asterisk_2(_y, _cos_1(_t))),
        ),
      ];
    }, ["v"]);
  }, ["u"]),
], [
  ["katsuraFukudaMap"],
  ["k"],
  "eyA6ayB8CgkJeyA6eCB8CgkJCWxldCBhID0gNC4wICogeCAqICgxLjAgLSB4KSAqICgxLjAgLSAoay5zcXVhcmUgKiB4KSk7CgkJCWxldCBiID0gKDEuMCAtIChrLnNxdWFyZSAqIHguc3F1YXJlKSkuc3F1YXJlOwoJCQlhIC8gYgoJCX0KCX0=",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _a = _asterisk_2(
        _asterisk_2(_asterisk_2(4.0, _x), _hyphenMinus_2(1.0, _x)),
        _hyphenMinus_2(1.0, _asterisk_2(_square_1(_k), _x)),
      );
      let _b = _square_1(
        _hyphenMinus_2(1.0, _asterisk_2(_square_1(_k), _square_1(_x))),
      );
      return _solidus_2(_a, _b);
    }, ["x"]);
  }, ["k"]),
], [
  ["logisticMap"],
  ["r"],
  "eyA6ciB8CgkJeyA6eCB8CgkJCXIgKiB4ICogKDEuMCAtIHgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _asterisk_2(_asterisk_2(_r, _x), _hyphenMinus_2(1.0, _x));
    }, ["x"]);
  }, ["r"]),
], [
  ["loziMap"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQkxLjAgLSAoYSAqIHguYWJzKSArIHksCgkJCQliICogeAoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar7 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar7, 1n);
      let _y = _at_2(__SplVar7, 2n);
      return [
        _plusSign_2(_hyphenMinus_2(1.0, _asterisk_2(_a, _abs_1(_x))), _y),
        _asterisk_2(_b, _x),
      ];
    }, ["v"]);
  }, ["a", "b"]),
], [
  ["martinMap"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQl5IC0gKHguc2lnbiAqIChiICogeCAtIGMpLmFicy5zcXJ0KSwKCQkJCWEgLSB4CgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar8 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar8, 1n);
      let _y = _at_2(__SplVar8, 2n);
      return [
        _hyphenMinus_2(
          _y,
          _asterisk_2(
            _sign_1(_x),
            _sqrt_1(_abs_1(_hyphenMinus_2(_asterisk_2(_b, _x), _c))),
          ),
        ),
        _hyphenMinus_2(_a, _x),
      ];
    }, ["v"]);
  }, ["a", "b", "c"]),
], [
  ["procacciaSchuster"],
  ["u"],
  "eyA6dSB8CgkJeyA6eCB8CgkJCSh4ICsgKHUgKiB4LnNxdWFyZSkpICUgMS4wCgkJfQoJfQ==",
  sl.annotateFunction(function (_u) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _percentSign_2(
        _plusSign_2(_x, _asterisk_2(_u, _square_1(_x))),
        1.0,
      );
    }, ["x"]);
  }, ["u"]),
], [
  ["rulkovMap"],
  ["alpha", "mu", "sigma"],
  "eyA6YWxwaGEgOm11IDpzaWdtYSB8CgkJeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbCgkJCQkoYWxwaGEgLyAoMS4wICsgeC5zcXVhcmUpKSArIHksCgkJCQl5IC0gKG11ICogKHggLSBzaWdtYSkpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_alpha, _mu, _sigma) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar9 = _assertIsOfSize_2(_v, 2n);
      let _x = _at_2(__SplVar9, 1n);
      let _y = _at_2(__SplVar9, 2n);
      return [
        _plusSign_2(_solidus_2(_alpha, _plusSign_2(1.0, _square_1(_x))), _y),
        _hyphenMinus_2(_y, _asterisk_2(_mu, _hyphenMinus_2(_x, _sigma))),
      ];
    }, ["v"]);
  }, ["alpha", "mu", "sigma"]),
], [
  ["rulkovNonlinearFunction"],
  ["alpha"],
  "eyA6YWxwaGEgfAoJCXsgOnggOnkgfAoJCQkoeCA8PSAwLjApLmlmIHsKCQkJCWFscGhhIC8gKDEuMCAtIHgpICsgeQoJCQl9IHsKCQkJCSh4IDwgKGFscGhhICsgeSkpLmlmIHsKCQkJCQlhbHBoYSArIHkKCQkJCX0gewoJCQkJCS0xLjAKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_alpha) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_x, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(_solidus_2(_alpha, _hyphenMinus_2(1.0, _x)), _y);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_x, _plusSign_2(_alpha, _y)),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_alpha, _y);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -1.0;
            }, []),
          );
        }, []),
      );
    }, ["x", "y"]);
  }, ["alpha"]),
], [
  ["standardMap"],
  ["k"],
  "eyA6ayB8CgkJeyA6diB8CgkJCWxldCBbcCwgdGhldGFdID0gdjsKCQkJbGV0IHBQcmltZSA9IChwICsgKGsgKiB0aGV0YS5zaW4pKSAlIDIuMC5waTsKCQkJW3BQcmltZSwgKHRoZXRhICsgcFByaW1lKSAlIDIuMC5waV0KCQl9Cgl9",
  sl.annotateFunction(function (_k) {
    /* Statements */
    return sl.annotateFunction(function (_v) {
      /* Statements */
      let __SplVar10 = _assertIsOfSize_2(_v, 2n);
      let _p = _at_2(__SplVar10, 1n);
      let _theta = _at_2(__SplVar10, 2n);
      let _pPrime = _percentSign_2(
        _plusSign_2(_p, _asterisk_2(_k, _sin_1(_theta))),
        _pi_1(2.0),
      );
      return [
        _pPrime,
        _percentSign_2(_plusSign_2(_theta, _pPrime), _pi_1(2.0)),
      ];
    }, ["v"]);
  }, ["k"]),
], [
  ["tentMap"],
  ["mu"],
  "eyA6bXUgfAoJCXsgOnggfAoJCQkoeCA8IDAuNSkuaWYgewoJCQkJbXUgKiB4CgkJCX0gewoJCQkJbXUgKiAoMS4wIC0geCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_mu, _x);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_mu, _hyphenMinus_2(1.0, _x));
        }, []),
      );
    }, ["x"]);
  }, ["mu"]),
]]);
_declareMethodList_3(["List"], "IterativeMaps", [[
  ["gingerbreadmanMap"],
  ["v"],
  "eyA6diB8CgkJbGV0IFt4LCB5XSA9IHY7CgkJWwoJCQkxLjAgLSB5ICsgeC5hYnMsCgkJCXgKCQldCgl9",
  sl.annotateFunction(function (_v) {
    /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_v, 2n);
    let _x = _at_2(__SplVar11, 1n);
    let _y = _at_2(__SplVar11, 2n);
    return [_plusSign_2(_hyphenMinus_2(1.0, _y), _abs_1(_x)), _x];
  }, ["v"]),
]]);
_declareMethodList_3(["String"], "IterativeMaps", [[
  ["rulkovMap"],
  ["k", "a", "b", "c"],
  "eyA6ayA6YSA6YiA6YyB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdBJyAtPiB7IHJ1bGtvdk1hcEEoYSwgYiwgYykgfSwKCQkJCSdCJyAtPiB7IHJ1bGtvdk1hcEIoYSwgYiwgYykgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_k, _a, _b, _c) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _rulkovMapA_3(_a, _b, _c);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          return _rulkovMapB_3(_a, _b, _c);
        }, []),
      ),
    ]);
  }, ["k", "a", "b", "c"]),
]]);
