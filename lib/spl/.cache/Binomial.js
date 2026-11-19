/*  Requires: Collection Integer Number  */

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "bernoulliPolynomial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _bernoulliSequence_1(_plusSign_2(_n, 1n));
    let _c = _collect_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(_binomial_2(_n, _k), _at_2(_b, _plusSign_2(_k, 1n)));
      }, ["k"]),
    );
    return _UnivariatePolynomial_1(_reverse_1(_c));
  }, ["n"]),
  "{ :n |\n\t\tlet b = (n + 1L).bernoulliSequence;\n\t\tlet c = 0L.to(n).collect { :k |\n\t\t\tbinomial(n, k) * b[k + 1L]\n\t\t};\n\t\tUnivariatePolynomial(c.reverse)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "binomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isCollection_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_k, _n, _binomial_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isZero_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _lessThanSign_2(_n, 0n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isIntegerValuedNumber_1(_k);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_k, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _asterisk_2(
                      _circumflexAccent_2(-1n, _k),
                      _binomial_2(
                        _hyphenMinus_2(_hyphenMinus_2(_k, _n), 1n),
                        _k,
                      ),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _asterisk_2(
                      _circumflexAccent_2(-1n, _hyphenMinus_2(_n, _k)),
                      _binomial_2(
                        _hyphenMinus_2(_negate_1(_k), 1n),
                        _hyphenMinus_2(_n, _k),
                      ),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _ampersand_2(
                    _isInteger_1(_n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _isInteger_1(_k);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _integerBinomial_2(_n, _k);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _binomialGamma_2(_n, _k);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isCollection.if {\n\t\t\tk.adaptToNumberAndApply(n, binomial/2)\n\t\t} {\n\t\t\tk.isZero.if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\tn < 0L & {\n\t\t\t\t\t\tk.isIntegerValuedNumber\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\t(k >= 0L).if {\n\t\t\t\t\t\t(-1L ^ k) * binomial(k - n - 1L, k)\n\t\t\t\t\t} {\n\t\t\t\t\t\t(-1L ^ (n - k)) * binomial(-k - 1L, n - k)\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t(\n\t\t\t\t\t\tn.isInteger & {\n\t\t\t\t\t\t\tk.isInteger\n\t\t\t\t\t\t}\n\t\t\t\t\t).if {\n\t\t\t\t\t\tintegerBinomial(n, k)\n\t\t\t\t\t} {\n\t\t\t\t\t\tn.binomialGamma(k)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "binomialGamma",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isCollection_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _k,
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _binomialGamma_2(_n, _m);
          }, ["m"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return 1.0;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_n, 0.0),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(_sin_1(_pi_1(_k)), _pi_1(_k));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedBinomialGamma_2(_n, _k);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isCollection.if {\n\t\t\tk.collect { :m |\n\t\t\t\tbinomialGamma(n, m)\n\t\t\t}\n\t\t} {\n\t\t\t(k = 0.0).if {\n\t\t\t\t1.0\n\t\t\t} {\n\t\t\t\t(n = 0.0).if {\n\t\t\t\t\tk.pi.sin / k.pi\n\t\t\t\t} {\n\t\t\t\t\tuncheckedBinomialGamma(n, k)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "binomialPascal",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _answer = 1n;
    _toDo_3(
      0n,
      _hyphenMinus_2(_b, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _answer = _solidus_2(
          _asterisk_2(_answer, _hyphenMinus_2(_a, _i)),
          _plusSign_2(_i, 1n),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet answer = 1L;\n\t\t0L.toDo(b - 1L) { :i |\n\t\t\tanswer := answer * (a - i) / (i + 1L)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "trinomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    _n = _integerChop_2(_n, _times_2(1n, _power_2(10n, -16n)));
    return _sum_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _binomial_2(_n, _i),
          _binomial_2(
            _hyphenMinus_2(_n, _i),
            _hyphenMinus_2(_k, _asterisk_2(2n, _i)),
          ),
        );
      }, ["i"]),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tn := n.integerChop(1E-16);\n\t\t0L.to(n).sum { :i |\n\t\t\tbinomial(n, i)\n\t\t\t*\n\t\t\tbinomial(n - i, k - (2L * i))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Binomial",
  "uncheckedBinomialGamma",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _a = _gamma_1(_plusSign_2(_n, 1.0));
    let _b = _gamma_1(_plusSign_2(_k, 1.0));
    let _c = _gamma_1(_plusSign_2(_hyphenMinus_2(_n, _k), 1.0));
    return _solidus_2(_a, _asterisk_2(_b, _c));
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet a = (n + 1.0).gamma;\n\t\tlet b = (k + 1.0).gamma;\n\t\tlet c = (n - k + 1.0).gamma;\n\t\ta / (b * c)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Binomial",
  "binomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomialGamma_2(_n, _k);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tbinomialGamma(n, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "bernoulliTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _hyphenMinus_2(_self, 1n);
    return _triangularArray_2(
      _to_2(0n, _m),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _sum_1(
          _collect_2(
            _to_2(0n, _k),
            sl.annotateFunction(function (_p) {
              /* Statements */
              return _binomial_2(_n, _p);
            }, ["p"]),
          ),
        );
      }, ["n", "k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet m = self - 1L;\n\t\t0.to(m).triangularArray { :n :k |\n\t\t\t0.to(k).collect { :p |\n\t\t\t\tn.binomial(p)\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "bernoulliTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _hyphenMinus_2(_self, 1n);
    return _triangularArray_2(
      _to_2(0n, _m),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _sum_1(
          _collect_2(
            _to_2(0n, _k),
            sl.annotateFunction(function (_p) {
              /* Statements */
              return _binomial_2(_n, _p);
            }, ["p"]),
          ),
        );
      }, ["n", "k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet m = self - 1L;\n\t\t0.to(m).triangularArray { :n :k |\n\t\t\t0.to(k).collect { :p |\n\t\t\t\tn.binomial(p)\n\t\t\t}.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _n;
        let _k = _catalanIndex_1(_n);
        let _e = _List_2(_k, 0n);
        _toByDo_4(
          _k,
          1n,
          -1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _c = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSignEqualsSign_2(_m, _catalanNumber_1(_j));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _m = _hyphenMinus_2(_m, _catalanNumber_1(_j));
                return _c = _plusSign_2(_c, 1n);
              }, []),
            );
            return _putInPlace_3(
              _e,
              _plusSign_2(_hyphenMinus_2(_k, _j), 1n),
              _c,
            );
          }, ["j"]),
        );
        _ifTrue_2(
          _equalsSign_2(_at_2(_e, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _e = _drop_2(_e, 1n);
          }, []),
        );
        return _e;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet m = n;\n\t\t\tlet k = n.catalanIndex;\n\t\t\tlet e = List(k, 0L);\n\t\t\tk.toByDo(1L, -1L) { :j |\n\t\t\t\tlet c = 0L;\n\t\t\t\t{ m >= j.catalanNumber }.whileTrue {\n\t\t\t\t\tm := m - j.catalanNumber;\n\t\t\t\t\tc := c + 1L\n\t\t\t\t};\n\t\t\t\te[k - j + 1] := c\n\t\t\t};\n\t\t\t(e[1L] = 0L).ifTrue {\n\t\t\t\te := e.drop(1L)\n\t\t\t};\n\t\t\te\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _n;
        let _k = _catalanIndex_1(_n);
        let _e = _List_2(_k, 0n);
        _toByDo_4(
          _k,
          1n,
          -1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _c = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSignEqualsSign_2(_m, _catalanNumber_1(_j));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _m = _hyphenMinus_2(_m, _catalanNumber_1(_j));
                return _c = _plusSign_2(_c, 1n);
              }, []),
            );
            return _putInPlace_3(
              _e,
              _plusSign_2(_hyphenMinus_2(_k, _j), 1n),
              _c,
            );
          }, ["j"]),
        );
        _ifTrue_2(
          _equalsSign_2(_at_2(_e, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _e = _drop_2(_e, 1n);
          }, []),
        );
        return _e;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet m = n;\n\t\t\tlet k = n.catalanIndex;\n\t\t\tlet e = List(k, 0L);\n\t\t\tk.toByDo(1L, -1L) { :j |\n\t\t\t\tlet c = 0L;\n\t\t\t\t{ m >= j.catalanNumber }.whileTrue {\n\t\t\t\t\tm := m - j.catalanNumber;\n\t\t\t\t\tc := c + 1L\n\t\t\t\t};\n\t\t\t\te[k - j + 1] := c\n\t\t\t};\n\t\t\t(e[1L] = 0L).ifTrue {\n\t\t\t\te := e.drop(1L)\n\t\t\t};\n\t\t\te\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_catalanNumber_1(_i), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _i;
  }, ["n"]),
  "{ :n |\n\t\tlet i = 0L;\n\t\t{\n\t\t\ti.catalanNumber <= n\n\t\t}.whileTrue {\n\t\t\ti := i + 1L\n\t\t};\n\t\ti\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanIndex",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_catalanNumber_1(_i), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _i;
  }, ["n"]),
  "{ :n |\n\t\tlet i = 0L;\n\t\t{\n\t\t\ti.catalanNumber <= n\n\t\t}.whileTrue {\n\t\t\ti := i + 1L\n\t\t};\n\t\ti\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _plusSign_2(_self, 1n)),
        _binomial_2(_asterisk_2(2n, _self), _self),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t((1L / (self + 1L)) * (2L * self).binomial(self)).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _plusSign_2(_self, 1n)),
        _binomial_2(_asterisk_2(2n, _self), _self),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t((1L / (self + 1L)) * (2L * self).binomial(self)).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanRank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidusSolidus_2(_integerLength_2(_n, 2n), 2n);
    let _a = _fromDigits_2(_reverse_1(_integerDigits_2(_n, 2n)), 2n);
    let _y = 0n;
    let _t = 1n;
    _toDo_3(
      1n,
      _hyphenMinus_2(_asterisk_2(2n, _m), 1n),
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _u = _hyphenMinus_2(_asterisk_2(2n, _m), _x);
        let _v = _hyphenMinus_2(
          _m,
          _solidusSolidus_2(_plusSign_2(_plusSign_2(_x, _y), 1n), 2n),
        );
        let _mn = _hyphenMinus_2(
          _binomial_2(_u, _v),
          _binomial_2(_u, _hyphenMinus_2(_v, 1n)),
        );
        _t = _plusSign_2(
          _t,
          _asterisk_2(_mn, _hyphenMinus_2(1n, _percentSign_2(_a, 2n))),
        );
        _y = _hyphenMinus_2(_y, _circumflexAccent_2(-1n, _a));
        return _a = _solidusSolidus_2(_a, 2n);
      }, ["x"]),
    );
    return _hyphenMinus_2(
      _sum_1(_collect_2(_to_2(0n, _m), _catalanNumber_1)),
      _t,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.integerLength(2L) // 2L;\n\t\tlet a = n.integerDigits(2L).reverse.fromDigits(2L);\n\t\tlet y = 0L;\n\t\tlet t = 1L;\n\t\t1L.toDo(2L * m - 1L) { :x |\n\t\t\tlet u = 2L * m - x;\n\t\t\tlet v = m - ((x + y + 1L) // 2L);\n\t\t\tlet mn = binomial(u, v) - binomial(u, v - 1L);\n\t\t\tt := t + (mn * (1L - (a % 2L)));\n\t\t\ty := y - (-1L ^ a);\n\t\t\ta := a // 2L\n\t\t};\n\t\t0L.to(m).collect(\n\t\t\tcatalanNumber/1\n\t\t).sum - t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanRank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _solidusSolidus_2(_integerLength_2(_n, 2n), 2n);
    let _a = _fromDigits_2(_reverse_1(_integerDigits_2(_n, 2n)), 2n);
    let _y = 0n;
    let _t = 1n;
    _toDo_3(
      1n,
      _hyphenMinus_2(_asterisk_2(2n, _m), 1n),
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _u = _hyphenMinus_2(_asterisk_2(2n, _m), _x);
        let _v = _hyphenMinus_2(
          _m,
          _solidusSolidus_2(_plusSign_2(_plusSign_2(_x, _y), 1n), 2n),
        );
        let _mn = _hyphenMinus_2(
          _binomial_2(_u, _v),
          _binomial_2(_u, _hyphenMinus_2(_v, 1n)),
        );
        _t = _plusSign_2(
          _t,
          _asterisk_2(_mn, _hyphenMinus_2(1n, _percentSign_2(_a, 2n))),
        );
        _y = _hyphenMinus_2(_y, _circumflexAccent_2(-1n, _a));
        return _a = _solidusSolidus_2(_a, 2n);
      }, ["x"]),
    );
    return _hyphenMinus_2(
      _sum_1(_collect_2(_to_2(0n, _m), _catalanNumber_1)),
      _t,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.integerLength(2L) // 2L;\n\t\tlet a = n.integerDigits(2L).reverse.fromDigits(2L);\n\t\tlet y = 0L;\n\t\tlet t = 1L;\n\t\t1L.toDo(2L * m - 1L) { :x |\n\t\t\tlet u = 2L * m - x;\n\t\t\tlet v = m - ((x + y + 1L) // 2L);\n\t\t\tlet mn = binomial(u, v) - binomial(u, v - 1L);\n\t\t\tt := t + (mn * (1L - (a % 2L)));\n\t\t\ty := y - (-1L ^ a);\n\t\t\ta := a // 2L\n\t\t};\n\t\t0L.to(m).collect(\n\t\t\tcatalanNumber/1\n\t\t).sum - t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanRestrictedGrowthString",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_z, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t_2 = sl.annotateFunction(function (_j, _k) {
          /* Statements */
          let _a = _asterisk_2(
            _exclamationMark_1(_plusSign_2(_k, _j)),
            _plusSign_2(_hyphenMinus_2(_k, _j), 1n),
          );
          let _b = _asterisk_2(
            _exclamationMark_1(_j),
            _exclamationMark_1(_plusSign_2(_k, 1n)),
          );
          return _solidus_2(_a, _b);
        }, ["j", "k"]);
        sl.splArityCheck(_t_2, 2, "Initializer: _t_2");
        let _k = 2n;
        let _i = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _z,
              _t_2(_i, _plusSign_2(_i, 1n)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        let _d = _List_2(_i, 0n);
        _putInPlace_3(_d, 1n, 1n);
        let _x = _hyphenMinus_2(_z, _t_2(_hyphenMinus_2(_i, 1n), _i));
        let _m = _hyphenMinus_2(_i, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_x, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _w = 0n;
            let _s = 0n;
            let _p = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_w, _x);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _p = _w;
                _w = _plusSign_2(
                  _w,
                  _t_2(_hyphenMinus_2(_m, 1n), _plusSign_2(_m, _s)),
                );
                return _s = _plusSign_2(_s, 1n);
              }, []),
            );
            _putInPlace_3(_d, _k, _hyphenMinus_2(_s, 1n));
            _m = _hyphenMinus_2(_m, 1n);
            _k = _plusSign_2(_k, 1n);
            return _x = _hyphenMinus_2(_x, _p);
          }, []),
        );
        return _d;
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\t(z = 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet t = { :j :k |\n\t\t\t\tlet a = (k + j).! * (k - j + 1L);\n\t\t\t\tlet b = j.! * (k + 1L).!;\n\t\t\t\ta / b\n\t\t\t};\n\t\t\tlet k = 2L;\n\t\t\tlet i = 0L;\n\t\t\t{\n\t\t\t\tz >= t(i, i + 1L)\n\t\t\t}.whileTrue {\n\t\t\t\ti := i + 1L\n\t\t\t};\n\t\t\tlet d = List(i, 0L);\n\t\t\td[1] := 1L;\n\t\t\tlet x = z - t(i - 1L, i);\n\t\t\tlet m = i - 1L;\n\t\t\t{\n\t\t\t\tx > 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet w = 0L;\n\t\t\t\tlet s = 0L;\n\t\t\t\tlet p = 0L;\n\t\t\t\t{\n\t\t\t\t\tw <= x\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tp := w;\n\t\t\t\t\tw := w + t(m - 1L, m + s);\n\t\t\t\t\ts := s + 1L\n\t\t\t\t};\n\t\t\t\td[k] := s - 1L;\n\t\t\t\tm := m - 1L;\n\t\t\t\tk := k + 1L;\n\t\t\t\tx := x - p\n\t\t\t};\n\t\t\td\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanRestrictedGrowthString",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_z, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t_2 = sl.annotateFunction(function (_j, _k) {
          /* Statements */
          let _a = _asterisk_2(
            _exclamationMark_1(_plusSign_2(_k, _j)),
            _plusSign_2(_hyphenMinus_2(_k, _j), 1n),
          );
          let _b = _asterisk_2(
            _exclamationMark_1(_j),
            _exclamationMark_1(_plusSign_2(_k, 1n)),
          );
          return _solidus_2(_a, _b);
        }, ["j", "k"]);
        sl.splArityCheck(_t_2, 2, "Initializer: _t_2");
        let _k = 2n;
        let _i = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _z,
              _t_2(_i, _plusSign_2(_i, 1n)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        let _d = _List_2(_i, 0n);
        _putInPlace_3(_d, 1n, 1n);
        let _x = _hyphenMinus_2(_z, _t_2(_hyphenMinus_2(_i, 1n), _i));
        let _m = _hyphenMinus_2(_i, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_x, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _w = 0n;
            let _s = 0n;
            let _p = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_w, _x);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _p = _w;
                _w = _plusSign_2(
                  _w,
                  _t_2(_hyphenMinus_2(_m, 1n), _plusSign_2(_m, _s)),
                );
                return _s = _plusSign_2(_s, 1n);
              }, []),
            );
            _putInPlace_3(_d, _k, _hyphenMinus_2(_s, 1n));
            _m = _hyphenMinus_2(_m, 1n);
            _k = _plusSign_2(_k, 1n);
            return _x = _hyphenMinus_2(_x, _p);
          }, []),
        );
        return _d;
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\t(z = 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\tlet t = { :j :k |\n\t\t\t\tlet a = (k + j).! * (k - j + 1L);\n\t\t\t\tlet b = j.! * (k + 1L).!;\n\t\t\t\ta / b\n\t\t\t};\n\t\t\tlet k = 2L;\n\t\t\tlet i = 0L;\n\t\t\t{\n\t\t\t\tz >= t(i, i + 1L)\n\t\t\t}.whileTrue {\n\t\t\t\ti := i + 1L\n\t\t\t};\n\t\t\tlet d = List(i, 0L);\n\t\t\td[1] := 1L;\n\t\t\tlet x = z - t(i - 1L, i);\n\t\t\tlet m = i - 1L;\n\t\t\t{\n\t\t\t\tx > 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet w = 0L;\n\t\t\t\tlet s = 0L;\n\t\t\t\tlet p = 0L;\n\t\t\t\t{\n\t\t\t\t\tw <= x\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tp := w;\n\t\t\t\t\tw := w + t(m - 1L, m + s);\n\t\t\t\t\ts := s + 1L\n\t\t\t\t};\n\t\t\t\td[k] := s - 1L;\n\t\t\t\tm := m - 1L;\n\t\t\t\tk := k + 1L;\n\t\t\t\tx := x - p\n\t\t\t};\n\t\t\td\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanTriangle",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _y = _accumulate_1(_x);
        return _plusSignPlusSign_2(_y, [_last_1(_y)]);
      }, ["x"]),
      [1n],
      _r,
    );
  }, ["r"]),
  "{ :r |\n\t\t{ :x |\n\t\t\tlet y = x.accumulate;\n\t\t\ty ++ [y.last]\n\t\t}.nestList([1L], r)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanTriangle",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _y = _accumulate_1(_x);
        return _plusSignPlusSign_2(_y, [_last_1(_y)]);
      }, ["x"]),
      [1n],
      _r,
    );
  }, ["r"]),
  "{ :r |\n\t\t{ :x |\n\t\t\tlet y = x.accumulate;\n\t\t\ty ++ [y.last]\n\t\t}.nestList([1L], r)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanTriangle",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _solidus_2(_plusSign_2(_hyphenMinus_2(_n, _k), 1n), _plusSign_2(_n, 1n)),
      _binomial_2(_plusSign_2(_n, _k), _k),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t((n - k + 1L) / (n + 1L)) * (n + k).binomial(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanTriangle",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _solidus_2(_plusSign_2(_hyphenMinus_2(_n, _k), 1n), _plusSign_2(_n, 1n)),
      _binomial_2(_plusSign_2(_n, _k), _k),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t((n - k + 1L) / (n + 1L)) * (n + k).binomial(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "catalanUnrank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_n, 1n);
    let _u = _catalanUnrankTableExtendTo_2(_system, _m);
    return _at_2(_at_2(_u, "table"), _m);
  }, ["n"]),
  "{ :n |\n\t\tlet m = n + 1L;\n\t\tlet u = system.catalanUnrankTableExtendTo(m);\n\t\tu['table'].at(m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "catalanUnrank",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_n, 1n);
    let _u = _catalanUnrankTableExtendTo_2(_system, _m);
    return _at_2(_at_2(_u, "table"), _m);
  }, ["n"]),
  "{ :n |\n\t\tlet m = n + 1L;\n\t\tlet u = system.catalanUnrankTableExtendTo(m);\n\t\tu['table'].at(m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "centeredHexagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _asterisk_2(3n, _n)),
      1n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(3L * n.square) - (3L * n) + 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "centeredHexagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _asterisk_2(3n, _n)),
      1n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(3L * n.square) - (3L * n) + 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "centeredPolygonalNumber",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _floor_1(
      _plusSign_2(
        _asterisk_2(
          _solidus_2(_asterisk_2(_k, _n), 2n),
          _hyphenMinus_2(_n, 1n),
        ),
        1n,
      ),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\t(((k * n) / 2L) * (n - 1L) + 1L).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "centeredPolygonalNumber",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _floor_1(
      _plusSign_2(
        _asterisk_2(
          _solidus_2(_asterisk_2(_k, _n), 2n),
          _hyphenMinus_2(_n, 1n),
        ),
        1n,
      ),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\t(((k * n) / 2L) * (n - 1L) + 1L).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "choose",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_k, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerBinomial_2(_n, _k);
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k > n).if {\n\t\t\t0L\n\t\t} {\n\t\t\tn.integerBinomial(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "choose",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_k, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerBinomial_2(_n, _k);
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k > n).if {\n\t\t\t0L\n\t\t} {\n\t\t\tn.integerBinomial(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "delannoyNumber",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _sum_1(
      _collect_2(
        _to_2(0n, _min_2(_m, _n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _integerBinomial_2(_hyphenMinus_2(_plusSign_2(_m, _n), _k), _m),
            _integerBinomial_2(_m, _k),
          );
        }, ["k"]),
      ),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\t0L.to(m.min(n)).collect { :k |\n\t\t\t(m + n - k).integerBinomial(m) * m.integerBinomial(k)\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "delannoyNumber",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _sum_1(
      _collect_2(
        _to_2(0n, _min_2(_m, _n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _integerBinomial_2(_hyphenMinus_2(_plusSign_2(_m, _n), _k), _m),
            _integerBinomial_2(_m, _k),
          );
        }, ["k"]),
      ),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\t0L.to(m.min(n)).collect { :k |\n\t\t\t(m + n - k).integerBinomial(m) * m.integerBinomial(k)\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "delannoySequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _answer = [];
    _antidiagonalIndicesDo_2(
      _k,
      sl.annotateFunction(function (_m, _n) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _delannoyNumber_2(_hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, 1n)),
        );
      }, ["m", "n"]),
    );
    return _answer;
  }, ["k"]),
  "{ :k |\n\t\tlet answer = [];\n\t\tk.antidiagonalIndicesDo { :m :n |\n\t\t\tanswer.add!(\n\t\t\t\tdelannoyNumber(m - 1L, n - 1L)\n\t\t\t)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "delannoySequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _answer = [];
    _antidiagonalIndicesDo_2(
      _k,
      sl.annotateFunction(function (_m, _n) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _delannoyNumber_2(_hyphenMinus_2(_m, 1n), _hyphenMinus_2(_n, 1n)),
        );
      }, ["m", "n"]),
    );
    return _answer;
  }, ["k"]),
  "{ :k |\n\t\tlet answer = [];\n\t\tk.antidiagonalIndicesDo { :m :n |\n\t\t\tanswer.add!(\n\t\t\t\tdelannoyNumber(m - 1L, n - 1L)\n\t\t\t)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "eulerNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOdd_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f_1 = _memoize_2(
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _n = _solidusSolidus_2(_m, 2n);
            return _if_3(
              _isZero_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _negate_1(
                  _sum_1(
                    _toCollect_3(
                      1n,
                      _n,
                      sl.annotateFunction(function (_k) {
                        /* Statements */
                        return _asterisk_2(
                          _integerBinomial_2(
                            _asterisk_2(2n, _n),
                            _asterisk_2(2n, _k),
                          ),
                          _f_1(_asterisk_2(2n, _hyphenMinus_2(_n, _k))),
                        );
                      }, ["k"]),
                    ),
                  ),
                );
              }, []),
            );
          }, ["m"]),
          true,
        );
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _f_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOdd.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet f/1 = { :m |\n\t\t\t\tlet n = m // 2L;\n\t\t\t\tn.isZero.if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\t1L.toCollect(n) { :k |\n\t\t\t\t\t\tintegerBinomial(2L * n, 2L * k) * f(2L * (n - k))\n\t\t\t\t\t}.sum.negate\n\t\t\t\t}\n\t\t\t}.memoize(true);\n\t\t\tf(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "eulerNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOdd_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f_1 = _memoize_2(
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _n = _solidusSolidus_2(_m, 2n);
            return _if_3(
              _isZero_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _negate_1(
                  _sum_1(
                    _toCollect_3(
                      1n,
                      _n,
                      sl.annotateFunction(function (_k) {
                        /* Statements */
                        return _asterisk_2(
                          _integerBinomial_2(
                            _asterisk_2(2n, _n),
                            _asterisk_2(2n, _k),
                          ),
                          _f_1(_asterisk_2(2n, _hyphenMinus_2(_n, _k))),
                        );
                      }, ["k"]),
                    ),
                  ),
                );
              }, []),
            );
          }, ["m"]),
          true,
        );
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _f_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOdd.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet f/1 = { :m |\n\t\t\t\tlet n = m // 2L;\n\t\t\t\tn.isZero.if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\t1L.toCollect(n) { :k |\n\t\t\t\t\t\tintegerBinomial(2L * n, 2L * k) * f(2L * (n - k))\n\t\t\t\t\t}.sum.negate\n\t\t\t\t}\n\t\t\t}.memoize(true);\n\t\t\tf(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "generalisedCatalanNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _a_1(_hyphenMinus_2(_n, 1n)),
              _sum_2(
                _Range_3(2n, _hyphenMinus_2(_n, 2n), 1n),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _asterisk_2(
                    _a_1(_k),
                    _a_1(_hyphenMinus_2(_hyphenMinus_2(_n, 2n), _k)),
                  );
                }, ["k"]),
              ),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _a_1(_n);
  }, ["n"]),
  "{ :n |\n\t\tlet a/1 = { :n |\n\t\t\t(n = 0L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\ta(n - 1L) + Range(2L, n - 2, 1L).sum { :k |\n\t\t\t\t\ta(k) * a(n - 2L - k)\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\ta(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "generalisedCatalanNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _a_1(_hyphenMinus_2(_n, 1n)),
              _sum_2(
                _Range_3(2n, _hyphenMinus_2(_n, 2n), 1n),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _asterisk_2(
                    _a_1(_k),
                    _a_1(_hyphenMinus_2(_hyphenMinus_2(_n, 2n), _k)),
                  );
                }, ["k"]),
              ),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _a_1(_n);
  }, ["n"]),
  "{ :n |\n\t\tlet a/1 = { :n |\n\t\t\t(n = 0L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\ta(n - 1L) + Range(2L, n - 2, 1L).sum { :k |\n\t\t\t\t\ta(k) * a(n - 2L - k)\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\ta(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "generalisedPentagonalNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _linearRecurrence_3(
      [1n, 2n, -2n, -1n, 1n],
      [0n, 1n, 2n, 5n, 7n],
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlinearRecurrence([1 2 -2 -1 1], [0 1 2 5 7], n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "generalisedPentagonalNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _linearRecurrence_3(
      [1n, 2n, -2n, -1n, 1n],
      [0n, 1n, 2n, 5n, 7n],
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlinearRecurrence([1 2 -2 -1 1], [0 1 2 5 7], n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "hexagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _asterisk_2(2n, _n);
    return _solidus_2(_asterisk_2(_m, _hyphenMinus_2(_m, 1n)), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet m = 2L * n;\n\t\t(m * (m - 1L)) / 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "hexagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _asterisk_2(2n, _n);
    return _solidus_2(_asterisk_2(_m, _hyphenMinus_2(_m, 1n)), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet m = 2L * n;\n\t\t(m * (m - 1L)) / 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "integerBinomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isCollection_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _k,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _integerBinomial_2(_n, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_n, _k);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_k, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_n, _plusSign_2(_k, 1n));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_n, _k);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_k, 0n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _uncheckedIntegerBinomial_2(_n, _k);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isCollection.if {\n\t\t\tk.collect { :each |\n\t\t\t\tintegerBinomial(n, each)\n\t\t\t}\n\t\t} {\n\t\t\t[\n\t\t\t\t{ n = k } -> { 1L },\n\t\t\t\t{ k = 1L } -> { n },\n\t\t\t\t{ n = (k + 1L) } -> { n },\n\t\t\t\t{ n < k } -> { 0L },\n\t\t\t\t{ k < 0L } -> { 0L },\n\t\t\t\t{ true } -> { uncheckedIntegerBinomial(n, k) }\n\t\t\t].which\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "integerBinomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isCollection_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _k,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _integerBinomial_2(_n, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_n, _k);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_k, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_n, _plusSign_2(_k, 1n));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_n, _k);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_k, 0n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _uncheckedIntegerBinomial_2(_n, _k);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isCollection.if {\n\t\t\tk.collect { :each |\n\t\t\t\tintegerBinomial(n, each)\n\t\t\t}\n\t\t} {\n\t\t\t[\n\t\t\t\t{ n = k } -> { 1L },\n\t\t\t\t{ k = 1L } -> { n },\n\t\t\t\t{ n = (k + 1L) } -> { n },\n\t\t\t\t{ n < k } -> { 0L },\n\t\t\t\t{ k < 0L } -> { 0L },\n\t\t\t\t{ true } -> { uncheckedIntegerBinomial(n, k) }\n\t\t\t].which\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "inverseTriangularNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _floor_1(
      _solidus_2(
        _hyphenMinus_2(_sqrt_1(_plusSign_2(1n, _asterisk_2(8n, _n))), 1n),
        2n,
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t(((1L + (8L * n)).sqrt - 1) / 2L).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "inverseTriangularNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _floor_1(
      _solidus_2(
        _hyphenMinus_2(_sqrt_1(_plusSign_2(1n, _asterisk_2(8n, _n))), 1n),
        2n,
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t(((1L + (8L * n)).sqrt - 1) / 2L).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "lahNumber",
  ["n", "k", "s"],
  sl.annotateFunction(function (_n, _k, _s) {
    /* Statements */
    return _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2(
        "Unsigned",
        sl.annotateFunction(function () {
          /* Statements */
          return _lahNumber_2(_n, _k);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Signed",
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(-1n, _n),
            _lahNumber_2(_n, _k),
          );
        }, []),
      ),
    ]);
  }, ["n", "k", "s"]),
  "{ :n :k :s |\n\t\ts.caseOf(\n\t\t\t[\n\t\t\t\t'Unsigned' -> {\n\t\t\t\t\tlahNumber(n, k)\n\t\t\t\t},\n\t\t\t\t'Signed' -> {\n\t\t\t\t\t(-1 ^ n) * lahNumber(n, k)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "lahNumber",
  ["n", "k", "s"],
  sl.annotateFunction(function (_n, _k, _s) {
    /* Statements */
    return _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2(
        "Unsigned",
        sl.annotateFunction(function () {
          /* Statements */
          return _lahNumber_2(_n, _k);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Signed",
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(-1n, _n),
            _lahNumber_2(_n, _k),
          );
        }, []),
      ),
    ]);
  }, ["n", "k", "s"]),
  "{ :n :k :s |\n\t\ts.caseOf(\n\t\t\t[\n\t\t\t\t'Unsigned' -> {\n\t\t\t\t\tlahNumber(n, k)\n\t\t\t\t},\n\t\t\t\t'Signed' -> {\n\t\t\t\t\t(-1 ^ n) * lahNumber(n, k)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "lahNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _binomial_2(_n, _k),
      _factorialPower_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tbinomial(n, k) * factorialPower(n - 1, n - k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "lahNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _binomial_2(_n, _k),
      _factorialPower_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tbinomial(n, k) * factorialPower(n - 1, n - k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "lassalleNumber",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _List_2(_m, _one_1(_m));
    _toDo_3(
      2n,
      _m,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _z = _sum_1(
          _collect_2(
            _to_2(1n, _hyphenMinus_2(_n, 1n)),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _asterisk_2(
                    _circumflexAccent_2(-1n, _j),
                    _binomial_2(
                      _hyphenMinus_2(_asterisk_2(2n, _n), 1n),
                      _hyphenMinus_2(_asterisk_2(2n, _j), 1n),
                    ),
                  ),
                  _at_2(_a, _j),
                ),
                _catalanNumber_1(_hyphenMinus_2(_n, _j)),
              );
            }, ["j"]),
          ),
        );
        return _putInPlace_3(
          _a,
          _n,
          _asterisk_2(
            _circumflexAccent_2(-1n, _hyphenMinus_2(_n, 1n)),
            _plusSign_2(_catalanNumber_1(_n), _z),
          ),
        );
      }, ["n"]),
    );
    return _at_2(_a, _m);
  }, ["m"]),
  "{ :m |\n\t\tlet a = List(m, m.one);\n\t\t2L.toDo(m) { :n |\n\t\t\tlet z = 1L.to(n - 1L).collect { :j |\n\t\t\t\t(-1L ^ j)\n\t\t\t\t* (2L * n - 1L).binomial(2L * j - 1L)\n\t\t\t\t* a[j]\n\t\t\t\t* (n - j).catalanNumber\n\t\t\t}.sum;\n\t\t\ta[n] := -1L ^ (n - 1L) * (n.catalanNumber + z)\n\t\t};\n\t\ta[m]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "lassalleNumber",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _List_2(_m, _one_1(_m));
    _toDo_3(
      2n,
      _m,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _z = _sum_1(
          _collect_2(
            _to_2(1n, _hyphenMinus_2(_n, 1n)),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _asterisk_2(
                    _circumflexAccent_2(-1n, _j),
                    _binomial_2(
                      _hyphenMinus_2(_asterisk_2(2n, _n), 1n),
                      _hyphenMinus_2(_asterisk_2(2n, _j), 1n),
                    ),
                  ),
                  _at_2(_a, _j),
                ),
                _catalanNumber_1(_hyphenMinus_2(_n, _j)),
              );
            }, ["j"]),
          ),
        );
        return _putInPlace_3(
          _a,
          _n,
          _asterisk_2(
            _circumflexAccent_2(-1n, _hyphenMinus_2(_n, 1n)),
            _plusSign_2(_catalanNumber_1(_n), _z),
          ),
        );
      }, ["n"]),
    );
    return _at_2(_a, _m);
  }, ["m"]),
  "{ :m |\n\t\tlet a = List(m, m.one);\n\t\t2L.toDo(m) { :n |\n\t\t\tlet z = 1L.to(n - 1L).collect { :j |\n\t\t\t\t(-1L ^ j)\n\t\t\t\t* (2L * n - 1L).binomial(2L * j - 1L)\n\t\t\t\t* a[j]\n\t\t\t\t* (n - j).catalanNumber\n\t\t\t}.sum;\n\t\t\ta[n] := -1L ^ (n - 1L) * (n.catalanNumber + z)\n\t\t};\n\t\ta[m]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "leibnizHarmonicTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _Fraction_2(1n, _asterisk_2(_binomial_2(_n, _k), _k));
      }, ["n", "k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).triangularArray { :n :k |\n\t\t\tFraction(1, n.binomial(k) * k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "leibnizHarmonicTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _Fraction_2(1n, _asterisk_2(_binomial_2(_n, _k), _k));
      }, ["n", "k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).triangularArray { :n :k |\n\t\t\tFraction(1, n.binomial(k) * k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "lobbNumber",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _if_3(
      _isBetween_3(_m, 0n, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _asterisk_2(
            _binomial_2(_asterisk_2(2n, _n), _plusSign_2(_m, _n)),
            _plusSign_2(_asterisk_2(2n, _m), 1n),
          ),
          _plusSign_2(_plusSign_2(_m, _n), 1n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("lobbNumber: domain error");
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tm.isBetween(0L, n).if {\n\t\t\t((2L * n).binomial(m + n) * (2L * m + 1L)) // (m + n + 1L)\n\t\t} {\n\t\t\t'lobbNumber: domain error'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "lobbNumber",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _if_3(
      _isBetween_3(_m, 0n, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _asterisk_2(
            _binomial_2(_asterisk_2(2n, _n), _plusSign_2(_m, _n)),
            _plusSign_2(_asterisk_2(2n, _m), 1n),
          ),
          _plusSign_2(_plusSign_2(_m, _n), 1n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("lobbNumber: domain error");
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tm.isBetween(0L, n).if {\n\t\t\t((2L * n).binomial(m + n) * (2L * m + 1L)) // (m + n + 1L)\n\t\t} {\n\t\t\t'lobbNumber: domain error'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "mersenneNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _hyphenMinus_2(_circumflexAccent_2(2n, _n), 1n);
  }, ["n"]),
  "{ :n |\n\t\t(2L ^ n) - 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "mersenneNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _hyphenMinus_2(_circumflexAccent_2(2n, _n), 1n);
  }, ["n"]),
  "{ :n |\n\t\t(2L ^ n) - 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "multichoose",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _multinomial_1([_hyphenMinus_2(_n, 1n), _k]);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t[n - 1L, k].multinomial\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "multichoose",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _multinomial_1([_hyphenMinus_2(_n, 1n), _k]);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t[n - 1L, k].multinomial\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "narayanaNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isBetween_3(_k, 1n, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _asterisk_2(
            _binomial_2(_n, _k),
            _binomial_2(_n, _hyphenMinus_2(_k, 1n)),
          ),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("narayanaNumber: domain error");
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isBetween(1L, n).if {\n\t\t\tn.binomial(k) * binomial(n, k - 1L) // n\n\t\t} {\n\t\t\t'narayanaNumber: domain error'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "narayanaNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isBetween_3(_k, 1n, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _asterisk_2(
            _binomial_2(_n, _k),
            _binomial_2(_n, _hyphenMinus_2(_k, 1n)),
          ),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("narayanaNumber: domain error");
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isBetween(1L, n).if {\n\t\t\tn.binomial(k) * binomial(n, k - 1L) // n\n\t\t} {\n\t\t\t'narayanaNumber: domain error'.error\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "orderedBellNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(_exclamationMark_1(_k), _stirlingS2_2(_n, _k));
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t0L.to(n).sum { :k |\n\t\t\tk.! * stirlingS2(n, k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "orderedBellNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(_exclamationMark_1(_k), _stirlingS2_2(_n, _k));
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t0L.to(n).sum { :k |\n\t\t\tk.! * stirlingS2(n, k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "pascalTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      _binomial_2,
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.to(self - 1L).triangularArray(binomial/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "pascalTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      _binomial_2,
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.to(self - 1L).triangularArray(binomial/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "pascalTriangle",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _triangularArray_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _m;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _binomial_2(_n, _k),
              _plusSign_2(
                1n,
                _solidus_2(_asterisk_2(_hyphenMinus_2(_m, 1n), _k), _n),
              ),
            );
          }, []),
        );
      }, ["n", "k"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(n).triangularArray { :n :k |\n\t\t\t(n = k).if {\n\t\t\t\tm\n\t\t\t} {\n\t\t\t\tn.binomial(k) * (1L + ((m - 1L) * k / n))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "pascalTriangle",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _triangularArray_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _m;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _binomial_2(_n, _k),
              _plusSign_2(
                1n,
                _solidus_2(_asterisk_2(_hyphenMinus_2(_m, 1n), _k), _n),
              ),
            );
          }, []),
        );
      }, ["n", "k"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(n).triangularArray { :n :k |\n\t\t\t(n = k).if {\n\t\t\t\tm\n\t\t\t} {\n\t\t\t\tn.binomial(k) * (1L + ((m - 1L) * k / n))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "pentagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidusSolidus_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _n),
      2n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(3L * n.square - n) // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "pentagonalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidusSolidus_2(
      _hyphenMinus_2(_asterisk_2(3n, _square_1(_n)), _n),
      2n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(3L * n.square - n) // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "pyramidalNumber",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _solidus_2(
        _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(3n, _square_1(_n)),
            _asterisk_2(_cube_1(_n), _hyphenMinus_2(_r, 2n)),
          ),
          _asterisk_2(_n, _hyphenMinus_2(_r, 5n)),
        ),
        6n,
      );
    }, ["n"]);
  }, ["r"]),
  "{ :r |\n\t\t{ :n |\n\t\t\t((3L * n.square) + (n.cube * (r - 2L)) - (n * (r - 5L))) / 6L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "pyramidalNumber",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _solidus_2(
        _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(3n, _square_1(_n)),
            _asterisk_2(_cube_1(_n), _hyphenMinus_2(_r, 2n)),
          ),
          _asterisk_2(_n, _hyphenMinus_2(_r, 5n)),
        ),
        6n,
      );
    }, ["n"]);
  }, ["r"]),
  "{ :r |\n\t\t{ :n |\n\t\t\t((3L * n.square) + (n.cube * (r - 2L)) - (n * (r - 5L))) / 6L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "pyramidalNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    let _f_1 = _pyramidalNumber_1(_r);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_n, _f_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_n);
      }, []),
    );
  }, ["r", "n"]),
  "{ :r :n |\n\t\tlet f/1 = r.pyramidalNumber;\n\t\tn.isCollection.if {\n\t\t\tn.collect(f/1)\n\t\t} {\n\t\t\tf(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "pyramidalNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    let _f_1 = _pyramidalNumber_1(_r);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_n, _f_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_n);
      }, []),
    );
  }, ["r", "n"]),
  "{ :r :n |\n\t\tlet f/1 = r.pyramidalNumber;\n\t\tn.isCollection.if {\n\t\t\tn.collect(f/1)\n\t\t} {\n\t\t\tf(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qBinomial",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _qBinomialCyclotomic_2(_n, _m);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tqBinomialCyclotomic(n, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qBinomial",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _qBinomialCyclotomic_2(_n, _m);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tqBinomialCyclotomic(n, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qBinomial",
  ["n", "m", "q"],
  sl.annotateFunction(function (_n, _m, _q) {
    /* Statements */
    return _at_2(_qBinomial_2(_n, _m), _q);
  }, ["n", "m", "q"]),
  "{ :n :m :q |\n\t\tqBinomial(n, m).at(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qBinomial",
  ["n", "m", "q"],
  sl.annotateFunction(function (_n, _m, _q) {
    /* Statements */
    return _at_2(_qBinomial_2(_n, _m), _q);
  }, ["n", "m", "q"]),
  "{ :n :m :q |\n\t\tqBinomial(n, m).at(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qBinomialCyclotomic",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_m, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Polynomial_1([1n]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _product_2(
              _to_2(2n, _n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                let _a = _floor_1(_solidus_2(_n, _d));
                let _b = _floor_1(_solidus_2(_m, _d));
                let _c = _floor_1(_solidus_2(_hyphenMinus_2(_n, _m), _d));
                return _if_3(
                  _equalsSign_2(_a, _plusSign_2(_b, _c)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _Polynomial_1([1n]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _cyclotomic_1(_d);
                  }, []),
                );
              }, ["d"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t/* https://arminstraub.com/math/qbinomials-mma */\n\t\t(m > n).if {\n\t\t\tPolynomial([])\n\t\t} {\n\t\t\t(n < 2L).if {\n\t\t\t\tPolynomial([1L])\n\t\t\t} {\n\t\t\t\t2L.to(n).product { :d |\n\t\t\t\t\tlet a = floor(n / d);\n\t\t\t\t\tlet b = floor(m / d);\n\t\t\t\t\tlet c = floor((n - m) / d);\n\t\t\t\t\t(a = (b + c)).if {\n\t\t\t\t\t\tPolynomial([1L])\n\t\t\t\t\t} {\n\t\t\t\t\t\tcyclotomic(d)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qBinomialCyclotomic",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_m, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Polynomial_1([1n]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _product_2(
              _to_2(2n, _n),
              sl.annotateFunction(function (_d) {
                /* Statements */
                let _a = _floor_1(_solidus_2(_n, _d));
                let _b = _floor_1(_solidus_2(_m, _d));
                let _c = _floor_1(_solidus_2(_hyphenMinus_2(_n, _m), _d));
                return _if_3(
                  _equalsSign_2(_a, _plusSign_2(_b, _c)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _Polynomial_1([1n]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _cyclotomic_1(_d);
                  }, []),
                );
              }, ["d"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t/* https://arminstraub.com/math/qbinomials-mma */\n\t\t(m > n).if {\n\t\t\tPolynomial([])\n\t\t} {\n\t\t\t(n < 2L).if {\n\t\t\t\tPolynomial([1L])\n\t\t\t} {\n\t\t\t\t2L.to(n).product { :d |\n\t\t\t\t\tlet a = floor(n / d);\n\t\t\t\t\tlet b = floor(m / d);\n\t\t\t\t\tlet c = floor((n - m) / d);\n\t\t\t\t\t(a = (b + c)).if {\n\t\t\t\t\t\tPolynomial([1L])\n\t\t\t\t\t} {\n\t\t\t\t\t\tcyclotomic(d)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qBinomialDirect",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _a = _product_2(
      _to_2(0n, _hyphenMinus_2(_m, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Polynomial_1(
          _Dictionary_1([
            _hyphenMinusGreaterThanSign_2(0n, 1n),
            _hyphenMinusGreaterThanSign_2(_hyphenMinus_2(_n, _i), -1n),
          ]),
        );
      }, ["i"]),
    );
    let _b = _product_2(
      _to_2(0n, _hyphenMinus_2(_m, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Polynomial_1(
          _Map_1([
            _hyphenMinusGreaterThanSign_2(0n, 1n),
            _hyphenMinusGreaterThanSign_2(_plusSign_2(_i, 1n), -1n),
          ]),
        );
      }, ["i"]),
    );
    return _polynomialQuotient_2(_a, _b);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tlet a = 0L.to(m - 1L).product { :i |\n\t\t\tPolynomial(\n\t\t\t\tDictionary(\n\t\t\t\t\t[0L -> 1L, (n - i) -> -1L]\n\t\t\t\t)\n\t\t\t)\n\t\t};\n\t\tlet b = 0L.to(m - 1L).product { :i |\n\t\t\tPolynomial(\n\t\t\t\tMap(\n\t\t\t\t\t[0L -> 1L, (i + 1L) -> -1L]\n\t\t\t\t)\n\t\t\t)\n\t\t};\n\t\ta.polynomialQuotient(b)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qBinomialDirect",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _a = _product_2(
      _to_2(0n, _hyphenMinus_2(_m, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Polynomial_1(
          _Dictionary_1([
            _hyphenMinusGreaterThanSign_2(0n, 1n),
            _hyphenMinusGreaterThanSign_2(_hyphenMinus_2(_n, _i), -1n),
          ]),
        );
      }, ["i"]),
    );
    let _b = _product_2(
      _to_2(0n, _hyphenMinus_2(_m, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _Polynomial_1(
          _Map_1([
            _hyphenMinusGreaterThanSign_2(0n, 1n),
            _hyphenMinusGreaterThanSign_2(_plusSign_2(_i, 1n), -1n),
          ]),
        );
      }, ["i"]),
    );
    return _polynomialQuotient_2(_a, _b);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tlet a = 0L.to(m - 1L).product { :i |\n\t\t\tPolynomial(\n\t\t\t\tDictionary(\n\t\t\t\t\t[0L -> 1L, (n - i) -> -1L]\n\t\t\t\t)\n\t\t\t)\n\t\t};\n\t\tlet b = 0L.to(m - 1L).product { :i |\n\t\t\tPolynomial(\n\t\t\t\tMap(\n\t\t\t\t\t[0L -> 1L, (i + 1L) -> -1L]\n\t\t\t\t)\n\t\t\t)\n\t\t};\n\t\ta.polynomialQuotient(b)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qFactorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([1n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _to_2(2n, _n),
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _circumflexAccent_2(
              _cyclotomic_1(_d),
              _floor_1(_solidus_2(_n, _d)),
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t/* https://arminstraub.com/math/qbinomials-mma */\n\t\t(n < 2L).if {\n\t\t\tPolynomial([1L])\n\t\t} {\n\t\t\t2L.to(n).product { :d |\n\t\t\t\td.cyclotomic ^ floor(n / d)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qFactorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([1n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _to_2(2n, _n),
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _circumflexAccent_2(
              _cyclotomic_1(_d),
              _floor_1(_solidus_2(_n, _d)),
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t/* https://arminstraub.com/math/qbinomials-mma */\n\t\t(n < 2L).if {\n\t\t\tPolynomial([1L])\n\t\t} {\n\t\t\t2L.to(n).product { :d |\n\t\t\t\td.cyclotomic ^ floor(n / d)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "qFactorial",
  ["n", "q"],
  sl.annotateFunction(function (_n, _q) {
    /* Statements */
    return _at_2(_qFactorial_1(_n), _q);
  }, ["n", "q"]),
  "{ :n :q |\n\t\tn.qFactorial.at(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "qFactorial",
  ["n", "q"],
  sl.annotateFunction(function (_n, _q) {
    /* Statements */
    return _at_2(_qFactorial_1(_n), _q);
  }, ["n", "q"]),
  "{ :n :q |\n\t\tn.qFactorial.at(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "rencontresNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _subfactorial_1(_hyphenMinus_2(_n, _k)),
      _binomial_2(_n, _k),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n - k).subfactorial * n.binomial(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "rencontresNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _asterisk_2(
      _subfactorial_1(_hyphenMinus_2(_n, _k)),
      _binomial_2(_n, _k),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n - k).subfactorial * n.binomial(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "simplicialPolytopicNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    return _binomial_2(_plusSign_2(_n, _hyphenMinus_2(_r, 1n)), _r);
  }, ["r", "n"]),
  "{ :r :n |\n\t\tbinomial(n + (r - 1L), r)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "simplicialPolytopicNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    return _binomial_2(_plusSign_2(_n, _hyphenMinus_2(_r, 1n)), _r);
  }, ["r", "n"]),
  "{ :r :n |\n\t\tbinomial(n + (r - 1L), r)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "subfactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(
      _collect_2(
        _to_2(0n, _self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _asterisk_2(
            _asterisk_2(
              _factorial_1(_each),
              _circumflexAccent_2(-1n, _hyphenMinus_2(_self, _each)),
            ),
            _binomial_2(_self, _each),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.to(self).collect { :each |\n\t\t\teach.factorial * (-1L ^ (self - each)) * self.binomial(each)\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "subfactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(
      _collect_2(
        _to_2(0n, _self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _asterisk_2(
            _asterisk_2(
              _factorial_1(_each),
              _circumflexAccent_2(-1n, _hyphenMinus_2(_self, _each)),
            ),
            _binomial_2(_self, _each),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.to(self).collect { :each |\n\t\t\teach.factorial * (-1L ^ (self - each)) * self.binomial(each)\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "superCatalanNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidusSolidus_2(
              _hyphenMinus_2(
                _asterisk_2(
                  _asterisk_2(3n, _hyphenMinus_2(_asterisk_2(2n, _n), 3n)),
                  _f_1(_hyphenMinus_2(_n, 1n)),
                ),
                _asterisk_2(
                  _hyphenMinus_2(_n, 3n),
                  _f_1(_hyphenMinus_2(_n, 2n)),
                ),
              ),
              _n,
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n <= 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t((3L * (2L * n - 3L) * f(n - 1L)) - ((n - 3L) * f(n - 2L))) // n\n\t\t\t}\n\t\t}.memoize(true);\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "superCatalanNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidusSolidus_2(
              _hyphenMinus_2(
                _asterisk_2(
                  _asterisk_2(3n, _hyphenMinus_2(_asterisk_2(2n, _n), 3n)),
                  _f_1(_hyphenMinus_2(_n, 1n)),
                ),
                _asterisk_2(
                  _hyphenMinus_2(_n, 3n),
                  _f_1(_hyphenMinus_2(_n, 2n)),
                ),
              ),
              _n,
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n <= 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t((3L * (2L * n - 3L) * f(n - 1L)) - ((n - 3L) * f(n - 2L))) // n\n\t\t\t}\n\t\t}.memoize(true);\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "tetrahedralNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _solidus_2(_asterisk_2(_k, _plusSign_2(_k, 1n)), 2n);
      }, ["k"]),
    ));
  }, ["n"]),
  "{ :n |\n\t\t1L.toCollect(n) { :k |\n\t\t\t(k * (k + 1L)) / 2L\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "tetrahedralNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _solidus_2(_asterisk_2(_k, _plusSign_2(_k, 1n)), 2n);
      }, ["k"]),
    ));
  }, ["n"]),
  "{ :n |\n\t\t1L.toCollect(n) { :k |\n\t\t\t(k * (k + 1L)) / 2L\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "triangularNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerBinomial_2(_plusSign_2(_n, 1n), 2n);
  }, ["n"]),
  "{ :n |\n\t\t(n + 1L).integerBinomial(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "triangularNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerBinomial_2(_plusSign_2(_n, 1n), 2n);
  }, ["n"]),
  "{ :n |\n\t\t(n + 1L).integerBinomial(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "uncheckedIntegerBinomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _numerator = 1n;
    let _denominator = 1n;
    _toByDo_4(
      _n,
      _plusSign_2(_max_2(_k, _hyphenMinus_2(_n, _k)), 1n),
      -1n,
      sl.annotateFunction(function (_factor) {
        /* Statements */
        return _numerator = _asterisk_2(_numerator, _factor);
      }, ["factor"]),
    );
    _toDo_3(
      1n,
      _min_2(_k, _hyphenMinus_2(_n, _k)),
      sl.annotateFunction(function (_factor) {
        /* Statements */
        return _denominator = _asterisk_2(_denominator, _factor);
      }, ["factor"]),
    );
    return _solidusSolidus_2(_numerator, _denominator);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet numerator = 1L;\n\t\tlet denominator = 1L;\n\t\tn.toByDo(k.max(n - k) + 1L, -1L) { :factor |\n\t\t\tnumerator := numerator * factor\n\t\t};\n\t\t1L.toDo(k.min(n - k)) { :factor |\n\t\t\tdenominator := denominator * factor\n\t\t};\n\t\tnumerator // denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "uncheckedIntegerBinomial",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _numerator = 1n;
    let _denominator = 1n;
    _toByDo_4(
      _n,
      _plusSign_2(_max_2(_k, _hyphenMinus_2(_n, _k)), 1n),
      -1n,
      sl.annotateFunction(function (_factor) {
        /* Statements */
        return _numerator = _asterisk_2(_numerator, _factor);
      }, ["factor"]),
    );
    _toDo_3(
      1n,
      _min_2(_k, _hyphenMinus_2(_n, _k)),
      sl.annotateFunction(function (_factor) {
        /* Statements */
        return _denominator = _asterisk_2(_denominator, _factor);
      }, ["factor"]),
    );
    return _solidusSolidus_2(_numerator, _denominator);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet numerator = 1L;\n\t\tlet denominator = 1L;\n\t\tn.toByDo(k.max(n - k) + 1L, -1L) { :factor |\n\t\t\tnumerator := numerator * factor\n\t\t};\n\t\t1L.toDo(k.min(n - k)) { :factor |\n\t\t\tdenominator := denominator * factor\n\t\t};\n\t\tnumerator // denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r", "m"],
  sl.annotateFunction(function (_p, _r, _m) {
    /* Statements */
    let _a = _plusSign_2(_asterisk_2(_m, _p), _r);
    return _asterisk_2(_solidus_2(_r, _a), _binomial_2(_a, _m));
  }, ["p", "r", "m"]),
  "{ :p :r :m |\n\t\tlet a = (m * p) + r;\n\t\t(r / a) * binomial(a, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r", "m"],
  sl.annotateFunction(function (_p, _r, _m) {
    /* Statements */
    let _a = _plusSign_2(_asterisk_2(_m, _p), _r);
    return _asterisk_2(_solidus_2(_r, _a), _binomial_2(_a, _m));
  }, ["p", "r", "m"]),
  "{ :p :r :m |\n\t\tlet a = (m * p) + r;\n\t\t(r / a) * binomial(a, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r", "m"],
  sl.annotateFunction(function (_p, _r, _m) {
    /* Statements */
    let _a = _plusSign_2(_asterisk_2(_m, _p), _r);
    return _asterisk_2(_solidus_2(_r, _a), _binomial_2(_a, _m));
  }, ["p", "r", "m"]),
  "{ :p :r :m |\n\t\tlet a = (m * p) + r;\n\t\t(r / a) * binomial(a, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r"],
  sl.annotateFunction(function (_p, _r) {
    /* Statements */
    return sl.annotateFunction(function (_m) {
      /* Statements */
      return _fussCatalanNumber_3(_p, _r, _m);
    }, ["m"]);
  }, ["p", "r"]),
  "{ :p :r |\n\t\t{ :m |\n\t\t\tfussCatalanNumber(p, r, m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r"],
  sl.annotateFunction(function (_p, _r) {
    /* Statements */
    return sl.annotateFunction(function (_m) {
      /* Statements */
      return _fussCatalanNumber_3(_p, _r, _m);
    }, ["m"]);
  }, ["p", "r"]),
  "{ :p :r |\n\t\t{ :m |\n\t\t\tfussCatalanNumber(p, r, m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "fussCatalanNumber",
  ["p", "r"],
  sl.annotateFunction(function (_p, _r) {
    /* Statements */
    return sl.annotateFunction(function (_m) {
      /* Statements */
      return _fussCatalanNumber_3(_p, _r, _m);
    }, ["m"]);
  }, ["p", "r"]),
  "{ :p :r |\n\t\t{ :m |\n\t\t\tfussCatalanNumber(p, r, m)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Binomial",
  "multinomial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _factorialOrGamma_1(_sum_1(_self)),
      _product_1(_factorialOrGamma_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.sum.factorialOrGamma / self.factorialOrGamma.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Binomial",
  "gouldsNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_collect_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _percentSign_2(_binomial_2(_n, _k), 2n);
      }, ["k"]),
    ));
  }, ["n"]),
  "{ :n |\n\t\t0L.to(n).collect { :k |\n\t\t\tbinomial(n, k) % 2L\n\t\t}.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Binomial",
  "catalanUnrankTable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "catalanUnrankTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["table", _select_2(_to_2(0n, 999n), _isDyckWord_1)],
          ["limit", 999n],
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('catalanUnrankTable') {\n\t\t\t(\n\t\t\t\ttable: 0.to(999).select(isDyckWord/1),\n\t\t\t\tlimit: 999\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Binomial",
  "catalanUnrankTableExtendTo",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _u = _catalanUnrankTable_1(_self);
    let _t = _at_2(_u, "table");
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_k, _size_1(_t));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _at_2(_u, "limit");
        _toDo_3(
          _plusSign_2(_m, 1n),
          _asterisk_2(_m, 2n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _ifTrue_2(
              _isDyckWord_1(_i),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_t, _i);
              }, []),
            );
          }, ["i"]),
        );
        return _putInPlace_3(_u, "limit", _asterisk_2(_m, 2n));
      }, []),
    );
    return _u;
  }, ["self", "k"]),
  "{ :self :k |\n\t\tlet u = self.catalanUnrankTable;\n\t\tlet t = u['table'];\n\t\t{ k > t.size }.whileTrue {\n\t\t\tlet m = u['limit'];\n\t\t\t(m + 1).toDo(m * 2) { :i |\n\t\t\t\ti.isDyckWord.ifTrue {\n\t\t\t\t\tt.add!(i)\n\t\t\t\t}\n\t\t\t};\n\t\t\tu['limit'] := m * 2\n\t\t};\n\t\tu\n\t}",
);
