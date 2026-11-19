sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "archimedeanSpiral",
  ["a", "n"],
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
  "{ :a :n |\n\t\t{ :theta |\n\t\t\tlet r = a * (theta ^ (1.0 / n));\n\t\t\t[r, theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "eulerSpiral",
  ["theta"],
  sl.annotateFunction(function (_theta) {
    /* Statements */
    return [_fresnelC_1(_theta), _fresnelS_1(_theta)];
  }, ["theta"]),
  "{ :theta |\n\t\t[theta.fresnelC, theta.fresnelS]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "galileanSpiral",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _rho = _hyphenMinus_2(_asterisk_2(_b, _square_1(_theta)), _a);
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["theta"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :theta |\n\t\t\tlet rho = (b * theta.square) - a;\n\t\t\t[rho theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "hyperbolicSpiral",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _solidus_2(_a, _theta);
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :theta |\n\t\t\tlet r = a / theta;\n\t\t\t[r, theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "inverseNorwichSpiral",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _rho = _asterisk_2(_a, _square_1(_cos_1(_t)));
      let _theta = _hyphenMinus_2(_asterisk_2(2.0, _t), _tan_1(_t));
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["t"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :t |\n\t\t\tlet rho = a * t.cos.square;\n\t\t\tlet theta = (2.0 * t) - t.tan;\n\t\t\t[rho theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "logarithmicSpiral",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      let _r = _asterisk_2(_a, _exp_1(_asterisk_2(_b, _theta)));
      return _fromPolarCoordinates_1([_r, _theta]);
    }, ["theta"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :theta |\n\t\t\tlet r = a * (b * theta).exp;\n\t\t\t[r, theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "norwichSpiral",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _rho = _solidus_2(_a, _square_1(_cos_1(_t)));
      let _theta = _hyphenMinus_2(_tan_1(_t), _asterisk_2(2.0, _t));
      return _fromPolarCoordinates_1([_rho, _theta]);
    }, ["t"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :t |\n\t\t\tlet rho = a / t.cos.square;\n\t\t\tlet theta = t.tan - (2.0 * t);\n\t\t\t[rho theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "seiffertsSpiral",
  ["m"],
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
  "{ :m |\n\t\tlet k = m.sqrt;\n\t\t{ :s |\n\t\t\tlet rho = jacobiSn(s, m);\n\t\t\tlet theta = k * s;\n\t\t\tlet z = jacobiCn(s, m);\n\t\t\t[rho theta z].fromCylindricalCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "sinusoidalSpiral",
  ["n", "a"],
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
  "{ :n :a |\n\t\t{ :theta |\n\t\t\tlet r = (2.0 * (a ^ n) * (n * theta).cos).nthRoot(n);\n\t\t\t[r theta].fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "sphericalSpiral",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tlet c = (t * a).arcTan;\n\t\t\tlet d = c.cos;\n\t\t\tlet x = t.cos * d;\n\t\t\tlet y = t.sin * d;\n\t\t\tlet z = c.sin.-;\n\t\t\t[x, y, z]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "tractrixSpiral",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\t[\n\t\t\t\ta * cos(t) * cos(t - tan(t)),\n\t\t\t\ta * cos(t) * sin(t - tan(t))\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "diamondSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet f = { :n |\n\t\t\tlet m = (n + 1L << 3L).integerSquareRoot + 1L >> 1L;\n\t\t\t(m.bitAnd(1L) = 1L).if {\n\t\t\t\tn - (m.square >> 1)\n\t\t\t} {\n\t\t\t\t(m.square >> 1L) - n\n\t\t\t}\n\t\t};\n\t\t0L.toCollect(self - 1L) { :i |\n\t\t\t(i < 1L).if {\n\t\t\t\t[0L, 0L]\n\t\t\t} {\n\t\t\t\tlet j = (((2L * i - 1L).sqrt + 1L) / 2L).floor;\n\t\t\t\tlet x = f(i);\n\t\t\t\tlet y = f(i - j);\n\t\t\t\t[x, y]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "diamondSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet f = { :n |\n\t\t\tlet m = (n + 1L << 3L).integerSquareRoot + 1L >> 1L;\n\t\t\t(m.bitAnd(1L) = 1L).if {\n\t\t\t\tn - (m.square >> 1)\n\t\t\t} {\n\t\t\t\t(m.square >> 1L) - n\n\t\t\t}\n\t\t};\n\t\t0L.toCollect(self - 1L) { :i |\n\t\t\t(i < 1L).if {\n\t\t\t\t[0L, 0L]\n\t\t\t} {\n\t\t\t\tlet j = (((2L * i - 1L).sqrt + 1L) / 2L).floor;\n\t\t\t\tlet x = f(i);\n\t\t\t\tlet y = f(i - j);\n\t\t\t\t[x, y]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "triangularSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet x = 0L.to(self - 1L).collect { :n |\n\t\t\tlet m = n.sqrt.ceiling;\n\t\t\t(-1L ^ (m + 1L)) * (0L - m.square + m + n)\n\t\t};\n\t\tlet y = 0L.to(self - 1L).collect { :n |\n\t\t\tlet m = n.sqrt;\n\t\t\tlet a = m * 0.max(2L * (m % 2L) - 2L);\n\t\t\tlet b = -2L * m * (m % -1L);\n\t\t\t(a.min(b) + (-m / 2).ceiling).floor\n\t\t};\n\t\t[x, y].transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "triangularSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet x = 0L.to(self - 1L).collect { :n |\n\t\t\tlet m = n.sqrt.ceiling;\n\t\t\t(-1L ^ (m + 1L)) * (0L - m.square + m + n)\n\t\t};\n\t\tlet y = 0L.to(self - 1L).collect { :n |\n\t\t\tlet m = n.sqrt;\n\t\t\tlet a = m * 0.max(2L * (m % 2L) - 2L);\n\t\t\tlet b = -2L * m * (m % -1L);\n\t\t\t(a.min(b) + (-m / 2).ceiling).floor\n\t\t};\n\t\t[x, y].transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiral",
  ["n", "k"],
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
  "{ :n :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Clockwise' -> {\n\t\t\t\t\tn.squareSpiral\n\t\t\t\t},\n\t\t\t\t'Counterclockwise' -> {\n\t\t\t\t\tlet m = n - 2;\n\t\t\t\t\tlet d = 0.toCollect(m) { :i |\n\t\t\t\t\t\tlet r = ((4 * i + 1).sqrt.floor.mod(4).pi / 2);\n\t\t\t\t\t\t[r.sin, r.cos.negate].round\n\t\t\t\t\t};\n\t\t\t\t\t([[0, 0]] ++ d).scanLeft(+)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\t{ :z |\n\t\t\t\t\t\tlet [r, i] = z.realImaginary;\n\t\t\t\t\t\tlet w = r.abs.max(i.abs);\n\t\t\t\t\t\t(i = -w).if {\n\t\t\t\t\t\t\tz + 1\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t(i = w).if {\n\t\t\t\t\t\t\t\tz - 1\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t(r = -w).if {\n\t\t\t\t\t\t\t\t\tz - 0J1\n\t\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t\tz + 0J1\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}.nestList(0, n).realImaginary\n\t\t\t\t},\n\t\t\t\t'C' -> {\n\t\t\t\t\tn.squareSpiralWithFourArms\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiral",
  ["n", "k"],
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
  "{ :n :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Clockwise' -> {\n\t\t\t\t\tn.squareSpiral\n\t\t\t\t},\n\t\t\t\t'Counterclockwise' -> {\n\t\t\t\t\tlet m = n - 2;\n\t\t\t\t\tlet d = 0.toCollect(m) { :i |\n\t\t\t\t\t\tlet r = ((4 * i + 1).sqrt.floor.mod(4).pi / 2);\n\t\t\t\t\t\t[r.sin, r.cos.negate].round\n\t\t\t\t\t};\n\t\t\t\t\t([[0, 0]] ++ d).scanLeft(+)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\t{ :z |\n\t\t\t\t\t\tlet [r, i] = z.realImaginary;\n\t\t\t\t\t\tlet w = r.abs.max(i.abs);\n\t\t\t\t\t\t(i = -w).if {\n\t\t\t\t\t\t\tz + 1\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t(i = w).if {\n\t\t\t\t\t\t\t\tz - 1\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t(r = -w).if {\n\t\t\t\t\t\t\t\t\tz - 0J1\n\t\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\t\tz + 0J1\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}.nestList(0, n).realImaginary\n\t\t\t\t},\n\t\t\t\t'C' -> {\n\t\t\t\t\tn.squareSpiralWithFourArms\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet answer = [];\n\t\tself.squareSpiralDo { :x :y |\n\t\t\tanswer.add!([x, y])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiral",
  ["self"],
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
  "{ :self |\n\t\tlet answer = [];\n\t\tself.squareSpiralDo { :x :y |\n\t\t\tanswer.add!([x, y])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiralDo",
  ["self", "f/2"],
  sl.annotateFunction(function (_self, _f_2) {
    sl.splArityCheck(_f_2, 2, "Block definition: _self, _f_2"); /* Statements */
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
  "{ :self :f/2 |\n\t\tlet [x, y, i, j, m, n, c] = [0L, 0L, 0L, 0L, 0L, 0L, 0L];\n\t\t0L.toDo(self - 1L) { :k |\n\t\t\tf(x, y);\n\t\t\t(n = 0L).ifTrue {\n\t\t\t\tc := c + 1L;\n\t\t\t\t(c > 3L).ifTrue { c := 0L };\n\t\t\t\t(c = 0L).ifTrue { i := 0L; j := 1L };\n\t\t\t\t(c = 1L).ifTrue { i := 1L; j := 0L };\n\t\t\t\t(c = 2L).ifTrue { i := 0L; j := -1L };\n\t\t\t\t(c = 3L).ifTrue { i := -1L; j := 0L };\n\t\t\t\t[1L 3L].includes(c).ifTrue { m := m + 1L };\n\t\t\t\tn := m\n\t\t\t};\n\t\t\tn := n - 1L;\n\t\t\tx := x + i;\n\t\t\ty := y + j\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiralDo",
  ["self", "f/2"],
  sl.annotateFunction(function (_self, _f_2) {
    sl.splArityCheck(_f_2, 2, "Block definition: _self, _f_2"); /* Statements */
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
  "{ :self :f/2 |\n\t\tlet [x, y, i, j, m, n, c] = [0L, 0L, 0L, 0L, 0L, 0L, 0L];\n\t\t0L.toDo(self - 1L) { :k |\n\t\t\tf(x, y);\n\t\t\t(n = 0L).ifTrue {\n\t\t\t\tc := c + 1L;\n\t\t\t\t(c > 3L).ifTrue { c := 0L };\n\t\t\t\t(c = 0L).ifTrue { i := 0L; j := 1L };\n\t\t\t\t(c = 1L).ifTrue { i := 1L; j := 0L };\n\t\t\t\t(c = 2L).ifTrue { i := 0L; j := -1L };\n\t\t\t\t(c = 3L).ifTrue { i := -1L; j := 0L };\n\t\t\t\t[1L 3L].includes(c).ifTrue { m := m + 1L };\n\t\t\t\tn := m\n\t\t\t};\n\t\t\tn := n - 1L;\n\t\t\tx := x + i;\n\t\t\ty := y + j\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiralRank",
  ["x", "y", "o"],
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
  "{ :x :y :o |\n\t\t(y >= x.abs).if {\n\t\t\t4L * y.square - y - x\n\t\t} {\n\t\t\t(-x >= y.abs).if {\n\t\t\t\t4L * x.square - x - y\n\t\t\t} {\n\t\t\t\t(-y >= x.abs).if {\n\t\t\t\t\t(4L * y - 3L) * y + x\n\t\t\t\t} {\n\t\t\t\t\t(4L * x - 3L) * x + y\n\t\t\t\t}\n\t\t\t}\n\t\t} + o\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiralRank",
  ["x", "y", "o"],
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
  "{ :x :y :o |\n\t\t(y >= x.abs).if {\n\t\t\t4L * y.square - y - x\n\t\t} {\n\t\t\t(-x >= y.abs).if {\n\t\t\t\t4L * x.square - x - y\n\t\t\t} {\n\t\t\t\t(-y >= x.abs).if {\n\t\t\t\t\t(4L * y - 3L) * y + x\n\t\t\t\t} {\n\t\t\t\t\t(4L * x - 3L) * x + y\n\t\t\t\t}\n\t\t\t}\n\t\t} + o\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiralRank",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _squareSpiralRank_3(_x, _y, 1n);
  }, ["x", "y"]),
  "{ :x :y |\n\t\tsquareSpiralRank(x, y, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiralRank",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _squareSpiralRank_3(_x, _y, 1n);
  }, ["x", "y"]),
  "{ :x :y |\n\t\tsquareSpiralRank(x, y, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiralUnrank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _integerSquareRoot_1(_hyphenMinus_2(_n, 1n));
    let _k = _ceilingDivide_2(_m, 2n);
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
  "{ :n |\n\t\tlet m = (n - 1L).integerSquareRoot;\n\t\tlet k = m.ceilingDivide(2L);\n\t\tn := n - 1L - (4L * k.square);\n\t\t(n < 0L).if {\n\t\t\t(n < -m).if {\n\t\t\t\t[k, 3L * k + n]\n\t\t\t} {\n\t\t\t\t[-k - n, k]\n\t\t\t}\n\t\t} {\n\t\t\t(n < m).if {\n\t\t\t\t[-k, k - n]\n\t\t\t} {\n\t\t\t\t[n - (3L * k), -k]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiralUnrank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _integerSquareRoot_1(_hyphenMinus_2(_n, 1n));
    let _k = _ceilingDivide_2(_m, 2n);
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
  "{ :n |\n\t\tlet m = (n - 1L).integerSquareRoot;\n\t\tlet k = m.ceilingDivide(2L);\n\t\tn := n - 1L - (4L * k.square);\n\t\t(n < 0L).if {\n\t\t\t(n < -m).if {\n\t\t\t\t[k, 3L * k + n]\n\t\t\t} {\n\t\t\t\t[-k - n, k]\n\t\t\t}\n\t\t} {\n\t\t\t(n < m).if {\n\t\t\t\t[-k, k - n]\n\t\t\t} {\n\t\t\t\t[n - (3L * k), -k]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Spiral",
  "squareSpiralWithFourArms",
  ["self"],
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
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet s = n.integerSquareRoot;\n\t\t\tlet r = n - s.square;\n\t\t\t(r > s).ifTrue {\n\t\t\t\ts := s + 1L;\n\t\t\t\tr := r - (2 * s - 1L)\n\t\t\t};\n\t\t\t(r - s.I) * (1.I ^ s)\n\t\t}.realImaginary\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Spiral",
  "squareSpiralWithFourArms",
  ["self"],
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
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet s = n.integerSquareRoot;\n\t\t\tlet r = n - s.square;\n\t\t\t(r > s).ifTrue {\n\t\t\t\ts := s + 1L;\n\t\t\t\tr := r - (2 * s - 1L)\n\t\t\t};\n\t\t\t(r - s.I) * (1.I ^ s)\n\t\t}.realImaginary\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Spiral",
  "squareSpiralUnrank",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _squareSpiralUnrank_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(squareSpiralUnrank/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Spiral",
  "squareSpiralRank",
  ["self"],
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
  "{ :self |\n\t\tself.atVectorOrElementwise { :v |\n\t\t\tlet [x, y] = v;\n\t\t\tsquareSpiralRank(x, y, 1L)\n\t\t}\n\t}",
);
