sl.extendTypeOrTraitWithMethod(
  "Float",
  "Meter",
  "barlowBasicIndispensability",
  ["p", "n"],
  sl.annotateFunction(function (_p, _n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_p, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_p, _n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_hyphenMinus_2(_p, 1n), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _integerPart_1(_solidus_2(_p, 4n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _s = _sortInPlace_2(
                  _primeFactors_1(_hyphenMinus_2(_p, 1n)),
                  _isGreater_2,
                );
                let _m = _hyphenMinus_2(_n, _integerPart_1(_solidus_2(_n, _p)));
                let _q = _barlowIndispensability_2(_s, _m);
                return _integerPart_1(
                  _plusSign_2(
                    _q,
                    _asterisk_2(
                      2n,
                      _sqrt_1(_solidus_2(_plusSign_2(_q, 1n), _p)),
                    ),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "barlowBasicIndispensability");
      }, []),
    );
  }, ["p", "n"]),
  "{ :p :n |\n\t\tp.isPrime.if {\n\t\t\t(p = 2).if {\n\t\t\t\tp - n\n\t\t\t} {\n\t\t\t\t(p - 1 = n).if {\n\t\t\t\t\t(p / 4).integerPart\n\t\t\t\t} {\n\t\t\t\t\tlet s = (p - 1).primeFactors.sort!(isGreater/2);\n\t\t\t\t\tlet m = n - (n / p).integerPart;\n\t\t\t\t\tlet q = barlowIndispensability(s, m);\n\t\t\t\t\t(q + (2 * ((q + 1) / p).sqrt)).integerPart\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tp.error('barlowBasicIndispensability')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Meter",
  "barlowBasicIndispensability",
  ["p", "n"],
  sl.annotateFunction(function (_p, _n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_p, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_p, _n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_hyphenMinus_2(_p, 1n), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _integerPart_1(_solidus_2(_p, 4n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _s = _sortInPlace_2(
                  _primeFactors_1(_hyphenMinus_2(_p, 1n)),
                  _isGreater_2,
                );
                let _m = _hyphenMinus_2(_n, _integerPart_1(_solidus_2(_n, _p)));
                let _q = _barlowIndispensability_2(_s, _m);
                return _integerPart_1(
                  _plusSign_2(
                    _q,
                    _asterisk_2(
                      2n,
                      _sqrt_1(_solidus_2(_plusSign_2(_q, 1n), _p)),
                    ),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "barlowBasicIndispensability");
      }, []),
    );
  }, ["p", "n"]),
  "{ :p :n |\n\t\tp.isPrime.if {\n\t\t\t(p = 2).if {\n\t\t\t\tp - n\n\t\t\t} {\n\t\t\t\t(p - 1 = n).if {\n\t\t\t\t\t(p / 4).integerPart\n\t\t\t\t} {\n\t\t\t\t\tlet s = (p - 1).primeFactors.sort!(isGreater/2);\n\t\t\t\t\tlet m = n - (n / p).integerPart;\n\t\t\t\t\tlet q = barlowIndispensability(s, m);\n\t\t\t\t\t(q + (2 * ((q + 1) / p).sqrt)).integerPart\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tp.error('barlowBasicIndispensability')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Meter",
  "barlowIndispensabilities",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _toCollect_3(
      1n,
      _product_1(_p),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _barlowIndispensability_2(_p, _each);
      }, ["each"]),
    );
  }, ["p"]),
  "{ :p |\n\t\t1.toCollect(p.product) { :each |\n\t\t\tp.barlowIndispensability(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Meter",
  "barlowIndispensability",
  ["p", "n"],
  sl.annotateFunction(function (_p, _n) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_p, _isPrime_1),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _size_1(_p);
        let _m = _product_1(_p);
        let _u = _percentSign_2(_hyphenMinus_2(_n, 2n), _m);
        let _ix_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _if_3(
            _verticalLineVerticalLine_2(
              _equalsSign_2(_k, 0n),
              _equalsSign_2(_k, _plusSign_2(_z, 1n)),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_p, _k);
            }, []),
          );
        }, ["k"]);
        sl.splArityCheck(_ix_1, 1, "Initializer: _ix_1");
        return _sum_1(
          _toCollect_3(
            0n,
            _hyphenMinus_2(_z, 1n),
            sl.annotateFunction(function (_r) {
              /* Statements */
              let _m2 = _product_1(
                _toCollect_3(
                  0n,
                  _r,
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _ix_1(_hyphenMinus_2(_plusSign_2(_z, 1n), _k));
                  }, ["k"]),
                ),
              );
              let _a = _ix_1(_hyphenMinus_2(_z, _r));
              let _b = _plusSign_2(1n, _integerPart_1(_solidus_2(_u, _m2)));
              let _c = _plusSign_2(1n, _percentSign_2(_b, _a));
              let _d = _barlowBasicIndispensability_2(_a, _c);
              let _e = _product_1(
                _toCollect_3(
                  0n,
                  _hyphenMinus_2(_hyphenMinus_2(_z, _r), 1n),
                  _ix_1,
                ),
              );
              return _asterisk_2(_e, _d);
            }, ["r"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "List>>barlowIndispensability");
      }, []),
    );
  }, ["p", "n"]),
  "{ :p :n |\n\t\tp.allSatisfy(isPrime/1).if {\n\t\t\tlet z = p.size;\n\t\t\tlet m = p.product;\n\t\t\tlet u = (n - 2) % m;\n\t\t\tlet ix = { :k |\n\t\t\t\t((k = 0) || (k = (z + 1))).if {\n\t\t\t\t\t1\n\t\t\t\t} {\n\t\t\t\t\tp[k]\n\t\t\t\t}\n\t\t\t};\n\t\t\t0.toCollect(z - 1) { :r |\n\t\t\t\tlet m2 = 0.toCollect(r) { :k |\n\t\t\t\t\tix(z + 1 - k)\n\t\t\t\t}.product;\n\t\t\t\tlet a = ix(z - r);\n\t\t\t\tlet b = 1 + (u / m2).integerPart;\n\t\t\t\tlet c = 1 + (b % a);\n\t\t\t\tlet d = barlowBasicIndispensability(a, c);\n\t\t\t\tlet e = 0.toCollect(z - r - 1, ix/1).product;\n\t\t\t\te * d\n\t\t\t}.sum\n\t\t} {\n\t\t\tp.error('List>>barlowIndispensability')\n\t\t}\n\t}",
);
