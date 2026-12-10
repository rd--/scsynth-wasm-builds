_declareMethodList_3(["Float"], "Spiral", [[
  ["archimedeanSpiral"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgKiAodGhldGEgXiAoMS4wIC8gbikpOwoJCQlbciwgdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(
        _a,
        _circumflexAccent_2(_theta, _solidus_2(1.0, _n)),
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a", "n"]),
], [
  ["eulerSpiral"],
  ["theta"],
  "eyA6dGhldGEgfAoJCVt0aGV0YS5mcmVzbmVsQywgdGhldGEuZnJlc25lbFNdCgl9",
  sl.annotateFunction(function (_theta) {
    /* Statements */
    return [_fresnelC_1(_theta), _fresnelS_1(_theta)];
  }, ["theta"]),
], [
  ["galileanSpiral"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlsZXQgcmhvID0gKGIgKiB0aGV0YS5zcXVhcmUpIC0gYTsKCQkJW3JobyB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _rho = _hyphenMinus_2(_asterisk_2(_b, _square_1(_theta)), _a);
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["hyperbolicSpiral"],
  ["a"],
  "eyA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgLyB0aGV0YTsKCQkJW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _solidus_2(_a, _theta);
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
], [
  ["inverseNorwichSpiral"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCByaG8gPSBhICogdC5jb3Muc3F1YXJlOwoJCQlsZXQgdGhldGEgPSAoMi4wICogdCkgLSB0LnRhbjsKCQkJW3JobyB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _rho = _asterisk_2(_a, _square_1(_cos_1(_t)));
      let _theta = _hyphenMinus_2(_asterisk_2(2.0, _t), _tan_1(_t));
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["t"]);
  }, ["a"]),
], [
  ["logarithmicSpiral"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9IGEgKiAoYiAqIHRoZXRhKS5leHA7CgkJCVtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(_a, _exp_1(_asterisk_2(_b, _theta)));
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a", "b"]),
], [
  ["norwichSpiral"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCByaG8gPSBhIC8gdC5jb3Muc3F1YXJlOwoJCQlsZXQgdGhldGEgPSB0LnRhbiAtICgyLjAgKiB0KTsKCQkJW3JobyB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _rho = _solidus_2(_a, _square_1(_cos_1(_t)));
      let _theta = _hyphenMinus_2(_tan_1(_t), _asterisk_2(2.0, _t));
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["t"]);
  }, ["a"]),
], [
  ["seiffertsSpiral"],
  ["m"],
  "eyA6bSB8CgkJbGV0IGsgPSBtLnNxcnQ7CgkJeyA6cyB8CgkJCWxldCByaG8gPSBqYWNvYmlTbihzLCBtKTsKCQkJbGV0IHRoZXRhID0gayAqIHM7CgkJCWxldCB6ID0gamFjb2JpQ24ocywgbSk7CgkJCVtyaG8gdGhldGEgel0uZnJvbUN5bGluZHJpY2FsQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _k = _sqrt_1(_m);
    return sl.annotateFunction(function (_s) {
      /* Statements */
      let _rho = _jacobiSn_2(_s, _m);
      let _theta = _asterisk_2(_k, _s);
      let _z = _jacobiCn_2(_s, _m);
      return _fromCylindricalCoordinates_1([_rho, _theta, _z]);
    }, ["s"]);
  }, ["m"]),
], [
  ["sinusoidalSpiral"],
  ["n", "a"],
  "eyA6biA6YSB8CgkJeyA6dGhldGEgfAoJCQlsZXQgciA9ICgyLjAgKiAoYSBeIG4pICogKG4gKiB0aGV0YSkuY29zKS5udGhSb290KG4pOwoJCQlbciB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_n, _a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _nthRoot_2(
        _asterisk_2(
          _asterisk_2(2.0, _circumflexAccent_2(_a, _n)),
          _cos_1(_asterisk_2(_n, _theta)),
        ),
        _n,
      );
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["n", "a"]),
], [
  ["sphericalSpiral"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCBjID0gKHQgKiBhKS5hcmNUYW47CgkJCWxldCBkID0gYy5jb3M7CgkJCWxldCB4ID0gdC5jb3MgKiBkOwoJCQlsZXQgeSA9IHQuc2luICogZDsKCQkJbGV0IHogPSBjLnNpbi4tOwoJCQlbeCwgeSwgel0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _c = _arcTan_1(_asterisk_2(_t, _a));
      let _d = _cos_1(_c);
      let _x = _asterisk_2(_cos_1(_t), _d);
      let _y = _asterisk_2(_sin_1(_t), _d);
      let _z = _hyphenMinus_1(_sin_1(_c));
      return [_x, _y, _z];
    }, ["t"]);
  }, ["a"]),
], [
  ["tractrixSpiral"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCVsKCQkJCWEgKiBjb3ModCkgKiBjb3ModCAtIHRhbih0KSksCgkJCQlhICogY29zKHQpICogc2luKHQgLSB0YW4odCkpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return [
        _asterisk_2(
          _asterisk_2(_a, _cos_1(_t)),
          _cos_1(_hyphenMinus_2(_t, _tan_1(_t))),
        ),
        _asterisk_2(
          _asterisk_2(_a, _cos_1(_t)),
          _sin_1(_hyphenMinus_2(_t, _tan_1(_t))),
        ),
      ];
    }, ["t"]);
  }, ["a"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Spiral", [[
  ["diamondSpiral"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYgPSB7IDpuIHwKCQkJbGV0IG0gPSAobiArIDFMIDw8IDNMKS5pbnRlZ2VyU3F1YXJlUm9vdCArIDFMID4+IDFMOwoJCQkobS5iaXRBbmQoMUwpID0gMUwpLmlmIHsKCQkJCW4gLSAobS5zcXVhcmUgPj4gMSkKCQkJfSB7CgkJCQkobS5zcXVhcmUgPj4gMUwpIC0gbgoJCQl9CgkJfTsKCQkwTC50b0NvbGxlY3Qoc2VsZiAtIDFMKSB7IDppIHwKCQkJKGkgPCAxTCkuaWYgewoJCQkJWzBMLCAwTF0KCQkJfSB7CgkJCQlsZXQgaiA9ICgoKDJMICogaSAtIDFMKS5zcXJ0ICsgMUwpIC8gMkwpLmZsb29yOwoJCQkJbGV0IHggPSBmKGkpOwoJCQkJbGV0IHkgPSBmKGkgLSBqKTsKCQkJCVt4LCB5XQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      let _m = _greaterThanSignGreaterThanSign_2(
        _plusSign_2(
          _integerSquareRoot_1(
            _lessThanSignLessThanSign_2(_plusSign_2(_n, 1n), 3n),
          ),
          1n,
        ),
        1n,
      );
      return _if_3(
        _equalsSign_2(_bitAnd_2(_m, 1n), 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            _n,
            _greaterThanSignGreaterThanSign_2(_square_1(_m), 1n),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            _greaterThanSignGreaterThanSign_2(_square_1(_m), 1n),
            _n,
          );
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_i, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n, 0n];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = _floor_1(
              _solidus_2(
                _plusSign_2(
                  _sqrt_1(_hyphenMinus_2(_asterisk_2(2n, _i), 1n)),
                  1n,
                ),
                2n,
              ),
            );
            let _x = _f_1(_i);
            let _y = _f_1(_hyphenMinus_2(_i, _j));
            return [_x, _y];
          }, []),
        );
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["squareSpiral"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5jYXNlT2YoCgkJCVsKCQkJCSdDbG9ja3dpc2UnIC0+IHsKCQkJCQluLnNxdWFyZVNwaXJhbAoJCQkJfSwKCQkJCSdDb3VudGVyY2xvY2t3aXNlJyAtPiB7CgkJCQkJbGV0IG0gPSBuIC0gMjsKCQkJCQlsZXQgZCA9IDAudG9Db2xsZWN0KG0pIHsgOmkgfAoJCQkJCQlsZXQgciA9ICgoNCAqIGkgKyAxKS5zcXJ0LmZsb29yLm1vZCg0KS5waSAvIDIpOwoJCQkJCQlbci5zaW4sIHIuY29zLm5lZ2F0ZV0ucm91bmQKCQkJCQl9OwoJCQkJCShbWzAsIDBdXSArKyBkKS5zY2FuTGVmdCgrKQoJCQkJfSwKCQkJCSdCJyAtPiB7CgkJCQkJeyA6eiB8CgkJCQkJCWxldCBbciwgaV0gPSB6LnJlYWxJbWFnaW5hcnk7CgkJCQkJCWxldCB3ID0gci5hYnMubWF4KGkuYWJzKTsKCQkJCQkJKGkgPSAtdykuaWYgewoJCQkJCQkJeiArIDEKCQkJCQkJfSB7CgkJCQkJCQkoaSA9IHcpLmlmIHsKCQkJCQkJCQl6IC0gMQoJCQkJCQkJfSB7CgkJCQkJCQkJKHIgPSAtdykuaWYgewoJCQkJCQkJCQl6IC0gMEoxCgkJCQkJCQkJfSB7CgkJCQkJCQkJCXogKyAwSjEKCQkJCQkJCQl9CgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9Lm5lc3RMaXN0KDAsIG4pLnJlYWxJbWFnaW5hcnkKCQkJCX0sCgkJCQknQycgLT4gewoJCQkJCW4uc3F1YXJlU3BpcmFsV2l0aEZvdXJBcm1zCgkJCQl9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Clockwise",
        sl.annotateFunction(function () {
          /* Statements */
          return _squareSpiral_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Counterclockwise",
        sl.annotateFunction(function () {
          /* Statements */
          let _m = _hyphenMinus_2(_n, 2n);
          let _d = _toCollect_3(
            0n,
            _m,
            sl.annotateFunction(function (_i) {
              /* Statements */
              let _r = _solidus_2(
                _pi_1(
                  _mod_2(
                    _floor_1(_sqrt_1(_plusSign_2(_asterisk_2(4n, _i), 1n))),
                    4n,
                  ),
                ),
                2n,
              );
              return _round_1([_sin_1(_r), _negate_1(_cos_1(_r))]);
            }, ["i"]),
          );
          return _scanLeft_2(_plusSignPlusSign_2([[0n, 0n]], _d), _plusSign_2);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          return _realImaginary_1(
            _nestList_3(
              sl.annotateFunction(function (_z) {
                /* Statements */
                let __SplVar1 = _assertIsOfSize_2(_realImaginary_1(_z), 2n);
                let _r = _at_2(__SplVar1, 1n);
                let _i = _at_2(__SplVar1, 2n);
                let _w = _max_2(_abs_1(_r), _abs_1(_i));
                return _if_3(
                  _equalsSign_2(_i, _negate_1(_w)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_z, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_i, _w),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _hyphenMinus_2(_z, 1n);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _if_3(
                          _equalsSign_2(_r, _negate_1(_w)),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _hyphenMinus_2(_z, _Complex_2(0.0, 1.0));
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _plusSign_2(_z, _Complex_2(0.0, 1.0));
                          }, []),
                        );
                      }, []),
                    );
                  }, []),
                );
              }, ["z"]),
              0n,
              _n,
            ),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "C",
        sl.annotateFunction(function () {
          /* Statements */
          return _squareSpiralWithFourArms_1(_n);
        }, []),
      ),
    ]);
  }, ["n", "k"]),
], [
  ["squareSpiral"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuc3F1YXJlU3BpcmFsRG8geyA6eCA6eSB8CgkJCWFuc3dlci5hZGQhKFt4LCB5XSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _squareSpiralDo_2(
      _self,
      sl.annotateFunction(function (_x, _y) {
        /* Statements */
        return _addInPlace_2(_answer, [_x, _y]);
      }, ["x", "y"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["squareSpiralDo"],
  ["self", "f/2"],
  "eyA6c2VsZiA6Zi8yIHwKCQlsZXQgW3gsIHksIGksIGosIG0sIG4sIGNdID0gWzBMLCAwTCwgMEwsIDBMLCAwTCwgMEwsIDBMXTsKCQkwTC50b0RvKHNlbGYgLSAxTCkgeyA6ayB8CgkJCWYoeCwgeSk7CgkJCShuID0gMEwpLmlmVHJ1ZSB7CgkJCQljIDo9IGMgKyAxTDsKCQkJCShjID4gM0wpLmlmVHJ1ZSB7IGMgOj0gMEwgfTsKCQkJCShjID0gMEwpLmlmVHJ1ZSB7IGkgOj0gMEw7IGogOj0gMUwgfTsKCQkJCShjID0gMUwpLmlmVHJ1ZSB7IGkgOj0gMUw7IGogOj0gMEwgfTsKCQkJCShjID0gMkwpLmlmVHJ1ZSB7IGkgOj0gMEw7IGogOj0gLTFMIH07CgkJCQkoYyA9IDNMKS5pZlRydWUgeyBpIDo9IC0xTDsgaiA6PSAwTCB9OwoJCQkJWzFMIDNMXS5pbmNsdWRlcyhjKS5pZlRydWUgeyBtIDo9IG0gKyAxTCB9OwoJCQkJbiA6PSBtCgkJCX07CgkJCW4gOj0gbiAtIDFMOwoJCQl4IDo9IHggKyBpOwoJCQl5IDo9IHkgKyBqCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _self, _f_2",
    ); /* Statements */
    let __SplVar2 = _assertIsOfSize_2([0n, 0n, 0n, 0n, 0n, 0n, 0n], 7n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _i = _at_2(__SplVar2, 3n);
    let _j = _at_2(__SplVar2, 4n);
    let _m = _at_2(__SplVar2, 5n);
    let _n = _at_2(__SplVar2, 6n);
    let _c = _at_2(__SplVar2, 7n);
    return _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        _f_2(_x, _y);
        _ifTrue_2(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _c = _plusSign_2(_c, 1n);
            _ifTrue_2(
              _greaterThanSign_2(_c, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = 0n;
              }, []),
            );
            _ifTrue_2(
              _equalsSign_2(_c, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _i = 0n;
                return _j = 1n;
              }, []),
            );
            _ifTrue_2(
              _equalsSign_2(_c, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                _i = 1n;
                return _j = 0n;
              }, []),
            );
            _ifTrue_2(
              _equalsSign_2(_c, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                _i = 0n;
                return _j = -1n;
              }, []),
            );
            _ifTrue_2(
              _equalsSign_2(_c, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                _i = -1n;
                return _j = 0n;
              }, []),
            );
            _ifTrue_2(
              _includes_2([1n, 3n], _c),
              sl.annotateFunction(function () {
                /* Statements */
                return _m = _plusSign_2(_m, 1n);
              }, []),
            );
            return _n = _m;
          }, []),
        );
        _n = _hyphenMinus_2(_n, 1n);
        _x = _plusSign_2(_x, _i);
        return _y = _plusSign_2(_y, _j);
      }, ["k"]),
    );
  }, ["self", "f/2"]),
], [
  ["squareSpiralRank"],
  ["x", "y", "o"],
  "eyA6eCA6eSA6byB8CgkJKHkgPj0geC5hYnMpLmlmIHsKCQkJNEwgKiB5LnNxdWFyZSAtIHkgLSB4CgkJfSB7CgkJCSgteCA+PSB5LmFicykuaWYgewoJCQkJNEwgKiB4LnNxdWFyZSAtIHggLSB5CgkJCX0gewoJCQkJKC15ID49IHguYWJzKS5pZiB7CgkJCQkJKDRMICogeSAtIDNMKSAqIHkgKyB4CgkJCQl9IHsKCQkJCQkoNEwgKiB4IC0gM0wpICogeCArIHkKCQkJCX0KCQkJfQoJCX0gKyBvCgl9",
  sl.annotateFunction(function (_x, _y, _o) {
    /* Statements */
    return _plusSign_2(
      _if_3(
        _greaterThanSignEqualsSign_2(_y, _abs_1(_x)),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            _hyphenMinus_2(_asterisk_2(4n, _square_1(_y)), _y),
            _x,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSignEqualsSign_2(_negate_1(_x), _abs_1(_y)),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(
                _hyphenMinus_2(_asterisk_2(4n, _square_1(_x)), _x),
                _y,
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _greaterThanSignEqualsSign_2(_negate_1(_y), _abs_1(_x)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _asterisk_2(_hyphenMinus_2(_asterisk_2(4n, _y), 3n), _y),
                    _x,
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _asterisk_2(_hyphenMinus_2(_asterisk_2(4n, _x), 3n), _x),
                    _y,
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      _o,
    );
  }, ["x", "y", "o"]),
], [
  ["squareSpiralRank"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJc3F1YXJlU3BpcmFsUmFuayh4LCB5LCAxTCkKCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _squareSpiralRank_3(_x, _y, 1n);
  }, ["x", "y"]),
], [
  ["squareSpiralUnrank"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSAobiAtIDFMKS5pbnRlZ2VyU3F1YXJlUm9vdDsKCQlsZXQgayA9IG0uY2VpbGluZ1F1b3RpZW50KDJMKTsKCQluIDo9IG4gLSAxTCAtICg0TCAqIGsuc3F1YXJlKTsKCQkobiA8IDBMKS5pZiB7CgkJCShuIDwgLW0pLmlmIHsKCQkJCVtrLCAzTCAqIGsgKyBuXQoJCQl9IHsKCQkJCVstayAtIG4sIGtdCgkJCX0KCQl9IHsKCQkJKG4gPCBtKS5pZiB7CgkJCQlbLWssIGsgLSBuXQoJCQl9IHsKCQkJCVtuIC0gKDNMICogayksIC1rXQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _integerSquareRoot_1(_hyphenMinus_2(_n, 1n));
    let _k = _ceilingQuotient_2(_m, 2n);
    _n = _hyphenMinus_2(_hyphenMinus_2(_n, 1n), _asterisk_2(4n, _square_1(_k)));
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, _negate_1(_m)),
          sl.annotateFunction(function () {
            /* Statements */
            return [_k, _plusSign_2(_asterisk_2(3n, _k), _n)];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_hyphenMinus_2(_negate_1(_k), _n), _k];
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, _m),
          sl.annotateFunction(function () {
            /* Statements */
            return [_negate_1(_k), _hyphenMinus_2(_k, _n)];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_hyphenMinus_2(_n, _asterisk_2(3n, _k)), _negate_1(_k)];
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["squareSpiralWithFourArms"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6biB8CgkJCWxldCBzID0gbi5pbnRlZ2VyU3F1YXJlUm9vdDsKCQkJbGV0IHIgPSBuIC0gcy5zcXVhcmU7CgkJCShyID4gcykuaWZUcnVlIHsKCQkJCXMgOj0gcyArIDFMOwoJCQkJciA6PSByIC0gKDIgKiBzIC0gMUwpCgkJCX07CgkJCShyIC0gcy5JKSAqICgxLkkgXiBzKQoJCX0ucmVhbEltYWdpbmFyeQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _realImaginary_1(
      _toCollect_3(
        0n,
        _hyphenMinus_2(_self, 1n),
        sl.annotateFunction(function (_n) {
          /* Statements */
          let _s = _integerSquareRoot_1(_n);
          let _r = _hyphenMinus_2(_n, _square_1(_s));
          _ifTrue_2(
            _greaterThanSign_2(_r, _s),
            sl.annotateFunction(function () {
              /* Statements */
              _s = _plusSign_2(_s, 1n);
              return _r = _hyphenMinus_2(
                _r,
                _hyphenMinus_2(_asterisk_2(2n, _s), 1n),
              );
            }, []),
          );
          return _asterisk_2(
            _hyphenMinus_2(_r, _I_1(_s)),
            _circumflexAccent_2(_I_1(1n), _s),
          );
        }, ["n"]),
      ),
    );
  }, ["self"]),
], [
  ["triangularSpiral"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSAwTC50byhzZWxmIC0gMUwpLmNvbGxlY3QgeyA6biB8CgkJCWxldCBtID0gbi5zcXJ0LmNlaWxpbmc7CgkJCSgtMUwgXiAobSArIDFMKSkgKiAoMEwgLSBtLnNxdWFyZSArIG0gKyBuKQoJCX07CgkJbGV0IHkgPSAwTC50byhzZWxmIC0gMUwpLmNvbGxlY3QgeyA6biB8CgkJCWxldCBtID0gbi5zcXJ0OwoJCQlsZXQgYSA9IG0gKiAwLm1heCgyTCAqIChtICUgMkwpIC0gMkwpOwoJCQlsZXQgYiA9IC0yTCAqIG0gKiAobSAlIC0xTCk7CgkJCShhLm1pbihiKSArICgtbSAvIDIpLmNlaWxpbmcpLmZsb29yCgkJfTsKCQlbeCwgeV0udHJhbnNwb3NlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _collect_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _ceiling_1(_sqrt_1(_n));
        return _asterisk_2(
          _circumflexAccent_2(-1n, _plusSign_2(_m, 1n)),
          _plusSign_2(_plusSign_2(_hyphenMinus_2(0n, _square_1(_m)), _m), _n),
        );
      }, ["n"]),
    );
    let _y = _collect_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _sqrt_1(_n);
        let _a = _asterisk_2(
          _m,
          _max_2(
            0n,
            _hyphenMinus_2(_asterisk_2(2n, _percentSign_2(_m, 2n)), 2n),
          ),
        );
        let _b = _asterisk_2(_asterisk_2(-2n, _m), _percentSign_2(_m, -1n));
        return _floor_1(
          _plusSign_2(
            _min_2(_a, _b),
            _ceiling_1(_solidus_2(_negate_1(_m), 2n)),
          ),
        );
      }, ["n"]),
    );
    return _transpose_1([_x, _y]);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Spiral", [[
  ["squareSpiralUnrank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNxdWFyZVNwaXJhbFVucmFuay8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _squareSpiralUnrank_1);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Spiral", [[
  ["squareSpiralRank"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlzcXVhcmVTcGlyYWxSYW5rKHgsIHksIDFMKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar3, 1n);
        let _y = _at_2(__SplVar3, 2n);
        return _squareSpiralRank_3(_x, _y, 1n);
      }, ["v"]),
    );
  }, ["self"]),
]]);
