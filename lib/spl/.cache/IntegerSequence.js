sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "decimalSelvageNumber",
  ["k", "d"],
  sl.annotateFunction(function (_k, _d) {
    /* Statements */
    return _decimalSelvageNumber_2(
      _caseOf_2(_k, [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return [1n, 2n, 3n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 4n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 5n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return [3n, 7n, 1n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          5n,
          sl.annotateFunction(function () {
            /* Statements */
            return [4n, 9n, 4n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          6n,
          sl.annotateFunction(function () {
            /* Statements */
            return [5n, 0n, 5n];
          }, []),
        ),
      ]),
      _d,
    );
  }, ["k", "d"]),
  "{ :k :d |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t1L -> { [1L 2L 3L] },\n\t\t\t\t2L -> { [2L 4L 7L] },\n\t\t\t\t3L -> { [2L 5L 7L] },\n\t\t\t\t4L -> { [3L 7L 1L] },\n\t\t\t\t5L -> { [4L 9L 4L] },\n\t\t\t\t6L -> { [5L 0L 5L] }\n\t\t\t]\n\t\t).decimalSelvageNumber(d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "decimalSelvageNumber",
  ["k", "d"],
  sl.annotateFunction(function (_k, _d) {
    /* Statements */
    return _decimalSelvageNumber_2(
      _caseOf_2(_k, [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return [1n, 2n, 3n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 4n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return [2n, 5n, 7n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return [3n, 7n, 1n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          5n,
          sl.annotateFunction(function () {
            /* Statements */
            return [4n, 9n, 4n];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          6n,
          sl.annotateFunction(function () {
            /* Statements */
            return [5n, 0n, 5n];
          }, []),
        ),
      ]),
      _d,
    );
  }, ["k", "d"]),
  "{ :k :d |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t1L -> { [1L 2L 3L] },\n\t\t\t\t2L -> { [2L 4L 7L] },\n\t\t\t\t3L -> { [2L 5L 7L] },\n\t\t\t\t4L -> { [3L 7L 1L] },\n\t\t\t\t5L -> { [4L 9L 4L] },\n\t\t\t\t6L -> { [5L 0L 5L] }\n\t\t\t]\n\t\t).decimalSelvageNumber(d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "mahonianNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _count_2(
      _permutations_1(_listRange_2(1n, _n)),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_majorIndex_1(_p), _k);
      }, ["p"]),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t[1L .. n].permutations.count { :p |\n\t\t\tp.majorIndex = k\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "mahonianNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _count_2(
      _permutations_1(_listRange_2(1n, _n)),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_majorIndex_1(_p), _k);
      }, ["p"]),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t[1L .. n].permutations.count { :p |\n\t\t\tp.majorIndex = k\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "mahonianNumbers",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return _toCollect_3(
      1n,
      _r,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _triangularNumber_1(_hyphenMinus_2(_n, 1n));
        return _toCollect_3(
          0n,
          _m,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _mahonianNumber_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["r"]),
  "{ :r |\n\t\t1L.toCollect(r) { :n |\n\t\t\tlet m = (n - 1L).triangularNumber;\n\t\t\t0L.toCollect(m) { :k |\n\t\t\t\tmahonianNumber(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "mahonianNumbers",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return _toCollect_3(
      1n,
      _r,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _m = _triangularNumber_1(_hyphenMinus_2(_n, 1n));
        return _toCollect_3(
          0n,
          _m,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _mahonianNumber_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["r"]),
  "{ :r |\n\t\t1L.toCollect(r) { :n |\n\t\t\tlet m = (n - 1L).triangularNumber;\n\t\t\t0L.toCollect(m) { :k |\n\t\t\t\tmahonianNumber(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "noergaardInfinityNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _w = _integerDigits_2(_n, 2n);
    let _a = 1n;
    let _b = 0n;
    _toDo_3(
      1n,
      _size_1(_w),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_at_2(_w, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _asterisk_2(_b, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _plusSign_2(_b, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _clearZeroSignBit_1(_b);
  }, ["n"]),
  "{ :n |\n\t\tlet w = n.integerDigits(2L);\n\t\tlet a = 1L;\n\t\tlet b = 0L;\n\t\t1L.toDo(w.size) { :i |\n\t\t\t(w[i] = 0L).if {\n\t\t\t\tb := b * -1L\n\t\t\t} {\n\t\t\t\tb := b + 1L\n\t\t\t}\n\t\t};\n\t\tb.clearZeroSignBit\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "noergaardInfinityNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _w = _integerDigits_2(_n, 2n);
    let _a = 1n;
    let _b = 0n;
    _toDo_3(
      1n,
      _size_1(_w),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_at_2(_w, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _asterisk_2(_b, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _plusSign_2(_b, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _clearZeroSignBit_1(_b);
  }, ["n"]),
  "{ :n |\n\t\tlet w = n.integerDigits(2L);\n\t\tlet a = 1L;\n\t\tlet b = 0L;\n\t\t1L.toDo(w.size) { :i |\n\t\t\t(w[i] = 0L).if {\n\t\t\t\tb := b * -1L\n\t\t\t} {\n\t\t\t\tb := b + 1L\n\t\t\t}\n\t\t};\n\t\tb.clearZeroSignBit\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "tchoukaillonNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _x = 1n;
        _toDo_3(
          _x,
          _n,
          sl.annotateFunction(function (_p) {
            /* Statements */
            let _a = _hyphenMinus_2(_plusSign_2(_n, 2n), _p);
            let _b = _hyphenMinus_2(_plusSign_2(_n, 1n), _p);
            let _c = _ceiling_1(_solidus_2(_asterisk_2(_a, _x), _b));
            return _x = _c;
          }, ["p"]),
        );
        return _hyphenMinus_2(_x, 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet x = 1L;\n\t\t\tx.toDo(n) { :p |\n\t\t\t\tlet a = n + 2L - p;\n\t\t\t\tlet b = n + 1L - p;\n\t\t\t\tlet c = (a * x / b).ceiling;\n\t\t\t\tx := c\n\t\t\t};\n\t\t\tx - 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "tchoukaillonNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _x = 1n;
        _toDo_3(
          _x,
          _n,
          sl.annotateFunction(function (_p) {
            /* Statements */
            let _a = _hyphenMinus_2(_plusSign_2(_n, 2n), _p);
            let _b = _hyphenMinus_2(_plusSign_2(_n, 1n), _p);
            let _c = _ceiling_1(_solidus_2(_asterisk_2(_a, _x), _b));
            return _x = _c;
          }, ["p"]),
        );
        return _hyphenMinus_2(_x, 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet x = 1L;\n\t\t\tx.toDo(n) { :p |\n\t\t\t\tlet a = n + 2L - p;\n\t\t\t\tlet b = n + 1L - p;\n\t\t\t\tlet c = (a * x / b).ceiling;\n\t\t\t\tx := c\n\t\t\t};\n\t\t\tx - 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kimberlingFractalSequence",
  ["r", "k"],
  sl.annotateFunction(function (_r, _k) {
    /* Statements */
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _x = _fractionalPart_1(_asterisk_2(_Range_2(1n, _n), _r));
        let _y = _sort_1(_x);
        return _collect_2(
          _y,
          sl.annotateFunction(function (_z) {
            /* Statements */
            return _indexOf_2(_x, _z);
          }, ["z"]),
        );
      }, ["n"]),
    );
  }, ["r", "k"]),
  "{ :r :k |\n\t\t1.toCollect(k) { :n |\n\t\t\tlet x = (Range(1, n) * r).fractionalPart;\n\t\t\tlet y = x.sort;\n\t\t\ty.collect { :z |\n\t\t\t\tx.indexOf(z)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "cantorStaircase",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _x;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _y = _asterisk_2(3n, _x);
          return _if_3(
            _lessThanSign_2(_y, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(_f_2(_y, _hyphenMinus_2(_n, 1n)), 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_y, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _Fraction_2(1n, 2n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _Fraction_2(1n, 2n),
                    _solidus_2(
                      _f_2(_hyphenMinus_2(_y, 2n), _hyphenMinus_2(_n, 1n)),
                      2n,
                    ),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_x, _n);
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet f = { :x :n |\n\t\t\t(n = 0).if {\n\t\t\t\tx\n\t\t\t} {\n\t\t\t\tlet y = 3 * x;\n\t\t\t\t(y < 1).if {\n\t\t\t\t\tf(y, n - 1) / 2\n\t\t\t\t} {\n\t\t\t\t\t(y < 2).if {\n\t\t\t\t\t\t1/2\n\t\t\t\t\t} {\n\t\t\t\t\t\t1/2 + (f(y - 2, n - 1) / 2)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(x, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "cantorStaircase",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _x;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _y = _asterisk_2(3n, _x);
          return _if_3(
            _lessThanSign_2(_y, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(_f_2(_y, _hyphenMinus_2(_n, 1n)), 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_y, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _Fraction_2(1n, 2n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _Fraction_2(1n, 2n),
                    _solidus_2(
                      _f_2(_hyphenMinus_2(_y, 2n), _hyphenMinus_2(_n, 1n)),
                      2n,
                    ),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_x, _n);
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet f = { :x :n |\n\t\t\t(n = 0).if {\n\t\t\t\tx\n\t\t\t} {\n\t\t\t\tlet y = 3 * x;\n\t\t\t\t(y < 1).if {\n\t\t\t\t\tf(y, n - 1) / 2\n\t\t\t\t} {\n\t\t\t\t\t(y < 2).if {\n\t\t\t\t\t\t1/2\n\t\t\t\t\t} {\n\t\t\t\t\t\t1/2 + (f(y - 2, n - 1) / 2)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(x, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "IntegerSequence",
  "cantorStaircase",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_x, _n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _x;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _y = _asterisk_2(3n, _x);
          return _if_3(
            _lessThanSign_2(_y, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(_f_2(_y, _hyphenMinus_2(_n, 1n)), 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_y, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _Fraction_2(1n, 2n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _Fraction_2(1n, 2n),
                    _solidus_2(
                      _f_2(_hyphenMinus_2(_y, 2n), _hyphenMinus_2(_n, 1n)),
                      2n,
                    ),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "n"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_x, _n);
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet f = { :x :n |\n\t\t\t(n = 0).if {\n\t\t\t\tx\n\t\t\t} {\n\t\t\t\tlet y = 3 * x;\n\t\t\t\t(y < 1).if {\n\t\t\t\t\tf(y, n - 1) / 2\n\t\t\t\t} {\n\t\t\t\t\t(y < 2).if {\n\t\t\t\t\t\t1/2\n\t\t\t\t\t} {\n\t\t\t\t\t\t1/2 + (f(y - 2, n - 1) / 2)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(x, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "cantorStaircase",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _cantorStaircase_2(_x, 12n);
  }, ["x"]),
  "{ :x |\n\t\tx.cantorStaircase(12)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "cantorStaircase",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _cantorStaircase_2(_x, 12n);
  }, ["x"]),
  "{ :x |\n\t\tx.cantorStaircase(12)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "IntegerSequence",
  "cantorStaircase",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _cantorStaircase_2(_x, 12n);
  }, ["x"]),
  "{ :x |\n\t\tx.cantorStaircase(12)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "aliquotSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _a = _n;
    let _b = _aliquotSum_1(_a);
    let _r = [_a];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _exclamationMarkEqualsSign_2(_b, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _not_1(_includes_2(_r, _b)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_a, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_r, _b);
        _i = _plusSign_2(_i, 1n);
        _a = _b;
        return _ifTrue_2(
          _greaterThanSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _aliquotSum_1(_a);
          }, []),
        );
      }, []),
    );
    return _r;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet a = n;\n\t\tlet b = a.aliquotSum;\n\t\tlet r = [a];\n\t\tlet i = 1;\n\t\t{\n\t\t\ti < k & {\n\t\t\t\tb != n & {\n\t\t\t\t\tr.includes(b).not & {\n\t\t\t\t\t\ta > 1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tr.add!(b);\n\t\t\ti := i + 1;\n\t\t\ta := b;\n\t\t\t(a > 0).ifTrue {\n\t\t\t\tb := a.aliquotSum\n\t\t\t}\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "aliquotSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _a = _n;
    let _b = _aliquotSum_1(_a);
    let _r = [_a];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _exclamationMarkEqualsSign_2(_b, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _not_1(_includes_2(_r, _b)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_a, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_r, _b);
        _i = _plusSign_2(_i, 1n);
        _a = _b;
        return _ifTrue_2(
          _greaterThanSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b = _aliquotSum_1(_a);
          }, []),
        );
      }, []),
    );
    return _r;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet a = n;\n\t\tlet b = a.aliquotSum;\n\t\tlet r = [a];\n\t\tlet i = 1;\n\t\t{\n\t\t\ti < k & {\n\t\t\t\tb != n & {\n\t\t\t\t\tr.includes(b).not & {\n\t\t\t\t\t\ta > 1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tr.add!(b);\n\t\t\ti := i + 1;\n\t\t\ta := b;\n\t\t\t(a > 0).ifTrue {\n\t\t\t\tb := a.aliquotSum\n\t\t\t}\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "aliquotSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _aliquotSequence_2(_n, 21n);
  }, ["n"]),
  "{ :n |\n\t\taliquotSequence(n, 21)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "aliquotSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _aliquotSequence_2(_n, 21n);
  }, ["n"]),
  "{ :n |\n\t\taliquotSequence(n, 21)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "arshonsSequence",
  ["n", "i"],
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    let _oddRules = _Map_1([[1n, [1n, 2n, 3n]], [2n, [2n, 3n, 1n]], [3n, [
      3n,
      1n,
      2n,
    ]]]);
    let _evenRules = _collect_2(_oddRules, _reverse_1);
    return _iterate_3(
      sl.annotateFunction(function (_w) {
        /* Statements */
        let _k = _size_1(_w);
        return _catenate_1(
          _toCollect_3(
            1n,
            _k,
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _e = _at_2(_w, _n);
              return _if_3(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_oddRules, _e);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_evenRules, _e);
                }, []),
              );
            }, ["n"]),
          ),
        );
      }, ["w"]),
      _i,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "i"]),
  "{ :n :i |\n\t\tlet oddRules = [\n\t\t\t[1, [1, 2, 3]],\n\t\t\t[2, [2, 3, 1]],\n\t\t\t[3, [3, 1, 2]]\n\t\t].Map;\n\t\tlet evenRules = oddRules.collect(reverse/1);\n\t\t{ :w |\n\t\t\tlet k = w.size;\n\t\t\t1.toCollect(k) { :n |\n\t\t\t\tlet e = w[n];\n\t\t\t\tn.isOdd.if {\n\t\t\t\t\toddRules.at(e)\n\t\t\t\t} {\n\t\t\t\t\tevenRules.at(e)\n\t\t\t\t}\n\t\t\t}.catenate\n\t\t}.iterate(i, n - 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "arshonsSequence",
  ["n", "i"],
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    let _oddRules = _Map_1([[1n, [1n, 2n, 3n]], [2n, [2n, 3n, 1n]], [3n, [
      3n,
      1n,
      2n,
    ]]]);
    let _evenRules = _collect_2(_oddRules, _reverse_1);
    return _iterate_3(
      sl.annotateFunction(function (_w) {
        /* Statements */
        let _k = _size_1(_w);
        return _catenate_1(
          _toCollect_3(
            1n,
            _k,
            sl.annotateFunction(function (_n) {
              /* Statements */
              let _e = _at_2(_w, _n);
              return _if_3(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_oddRules, _e);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _at_2(_evenRules, _e);
                }, []),
              );
            }, ["n"]),
          ),
        );
      }, ["w"]),
      _i,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "i"]),
  "{ :n :i |\n\t\tlet oddRules = [\n\t\t\t[1, [1, 2, 3]],\n\t\t\t[2, [2, 3, 1]],\n\t\t\t[3, [3, 1, 2]]\n\t\t].Map;\n\t\tlet evenRules = oddRules.collect(reverse/1);\n\t\t{ :w |\n\t\t\tlet k = w.size;\n\t\t\t1.toCollect(k) { :n |\n\t\t\t\tlet e = w[n];\n\t\t\t\tn.isOdd.if {\n\t\t\t\t\toddRules.at(e)\n\t\t\t\t} {\n\t\t\t\t\tevenRules.at(e)\n\t\t\t\t}\n\t\t\t}.catenate\n\t\t}.iterate(i, n - 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "arshonsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _arshonsSequence_2(_n, [1n]);
  }, ["n"]),
  "{ :n |\n\t\tn.arshonsSequence([1])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "arshonsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _arshonsSequence_2(_n, [1n]);
  }, ["n"]),
  "{ :n |\n\t\tn.arshonsSequence([1])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "baumSweetSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_i, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _i;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_percentSign_2(_k, 4n), 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _solidusSolidus_2(_k, 4n);
              }, []),
            );
            return _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _a_1(_solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["i"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _a_1);
  }, ["n"]),
  "{ :n |\n\t\tlet a/1 = { :i |\n\t\t\t(i < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tlet k = i;\n\t\t\t\t{\n\t\t\t\t\t(k % 4L) = 0L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tk := k // 4L\n\t\t\t\t};\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta((k - 1L) // 2L)\n\t\t\t\t} {\n\t\t\t\t\t0L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.toCollect(n - 1L, a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "baumSweetSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_i, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _i;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_percentSign_2(_k, 4n), 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _solidusSolidus_2(_k, 4n);
              }, []),
            );
            return _if_3(
              _isOdd_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _a_1(_solidusSolidus_2(_hyphenMinus_2(_k, 1n), 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["i"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _a_1);
  }, ["n"]),
  "{ :n |\n\t\tlet a/1 = { :i |\n\t\t\t(i < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tlet k = i;\n\t\t\t\t{\n\t\t\t\t\t(k % 4L) = 0L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tk := k // 4L\n\t\t\t\t};\n\t\t\t\tk.isOdd.if {\n\t\t\t\t\ta((k - 1L) // 2L)\n\t\t\t\t} {\n\t\t\t\t\t0L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.toCollect(n - 1L, a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "beattySequence",
  ["n", "theta"],
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    return _floor_1(_asterisk_2(_to_2(1n, _n), _theta));
  }, ["n", "theta"]),
  "{ :n :theta |\n\t\t(1.to(n) * theta).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "beattySequence",
  ["n", "theta"],
  sl.annotateFunction(function (_n, _theta) {
    /* Statements */
    return _floor_1(_asterisk_2(_to_2(1n, _n), _theta));
  }, ["n", "theta"]),
  "{ :n :theta |\n\t\t(1.to(n) * theta).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "bernoulliNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_bernoulliSequence_1(_plusSign_2(_k, 1n)));
  }, ["k"]),
  "{ :k |\n\t\t(k + 1L).bernoulliSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "bernoulliNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_bernoulliSequence_1(_plusSign_2(_k, 1n)));
  }, ["k"]),
  "{ :k |\n\t\t(k + 1L).bernoulliSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "bernoulliSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _a = _List_2(_k, null);
    let _b = _List_2(_k, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _Fraction_2(1n, _plusSign_2(_n, 1n)),
        );
        _toByDo_4(
          _n,
          1n,
          -1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(
              _a,
              _j,
              _asterisk_2(
                _j,
                _hyphenMinus_2(_at_2(_a, _j), _at_2(_a, _plusSign_2(_j, 1n))),
              ),
            );
          }, ["j"]),
        );
        return _putInPlace_3(_b, _plusSign_2(_n, 1n), _at_2(_a, 1n));
      }, ["n"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_b, 2n, _Fraction_2(-1n, 2n));
      }, []),
    );
    return _b;
  }, ["k"]),
  "{ :k |\n\t\tlet a = List(k, nil);\n\t\tlet b = List(k, nil);\n\t\t0L.toDo(k - 1L) { :n |\n\t\t\ta[n + 1L] := Fraction(1L, n + 1L);\n\t\t\tn.toByDo(1L, -1L) { :j |\n\t\t\t\ta[j] := j * (a[j] - a[j + 1L])\n\t\t\t};\n\t\t\tb[n + 1L] := a[1L]\n\t\t};\n\t\t(k > 1L).ifTrue {\n\t\t\tb[2L] := -1/2\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "bernoulliSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _a = _List_2(_k, null);
    let _b = _List_2(_k, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _Fraction_2(1n, _plusSign_2(_n, 1n)),
        );
        _toByDo_4(
          _n,
          1n,
          -1n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(
              _a,
              _j,
              _asterisk_2(
                _j,
                _hyphenMinus_2(_at_2(_a, _j), _at_2(_a, _plusSign_2(_j, 1n))),
              ),
            );
          }, ["j"]),
        );
        return _putInPlace_3(_b, _plusSign_2(_n, 1n), _at_2(_a, 1n));
      }, ["n"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_b, 2n, _Fraction_2(-1n, 2n));
      }, []),
    );
    return _b;
  }, ["k"]),
  "{ :k |\n\t\tlet a = List(k, nil);\n\t\tlet b = List(k, nil);\n\t\t0L.toDo(k - 1L) { :n |\n\t\t\ta[n + 1L] := Fraction(1L, n + 1L);\n\t\t\tn.toByDo(1L, -1L) { :j |\n\t\t\t\ta[j] := j * (a[j] - a[j + 1L])\n\t\t\t};\n\t\t\tb[n + 1L] := a[1L]\n\t\t};\n\t\t(k > 1L).ifTrue {\n\t\t\tb[2L] := -1/2\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "butcherTreeCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidusSolidus_2(
            _sum_2(
              _Range_2(1n, _hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function (_m) {
                /* Statements */
                return _sum_2(
                  _Range_2(1n, _solidus_2(_hyphenMinus_2(_n, 1n), _m)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _asterisk_2(
                      _asterisk_2(_m, _at_2(_a, _m)),
                      _at_2(_a, _hyphenMinus_2(_n, _asterisk_2(_k, _m))),
                    );
                  }, ["k"]),
                );
              }, ["m"]),
            ),
            _hyphenMinus_2(_n, 1n),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n < 2L).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tRange(1L, n - 1L).sum { :m |\n\t\t\t\t\tRange(1L, (n - 1L) / m).sum { :k |\n\t\t\t\t\t\tm * a[m] * a[n - (k * m)]\n\t\t\t\t\t}\n\t\t\t\t} // (n - 1L)\n\t\t\t}\n\t\t};\n\t\ta[1L .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "butcherTreeCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidusSolidus_2(
            _sum_2(
              _Range_2(1n, _hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function (_m) {
                /* Statements */
                return _sum_2(
                  _Range_2(1n, _solidus_2(_hyphenMinus_2(_n, 1n), _m)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _asterisk_2(
                      _asterisk_2(_m, _at_2(_a, _m)),
                      _at_2(_a, _hyphenMinus_2(_n, _asterisk_2(_k, _m))),
                    );
                  }, ["k"]),
                );
              }, ["m"]),
            ),
            _hyphenMinus_2(_n, 1n),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n < 2L).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tRange(1L, n - 1L).sum { :m |\n\t\t\t\t\tRange(1L, (n - 1L) / m).sum { :k |\n\t\t\t\t\t\tm * a[m] * a[n - (k * m)]\n\t\t\t\t\t}\n\t\t\t\t} // (n - 1L)\n\t\t\t}\n\t\t};\n\t\ta[1L .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "calkinWilfSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, null);
    _putInPlace_3(_answer, 1n, _Fraction_2(1n, 1n));
    _toDo_3(
      2n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _at_2(_answer, _hyphenMinus_2(_i, 1n));
        let _t = _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_floor_1(_p), 2n), _p),
          1n,
        );
        return _putInPlace_3(_answer, _i, _solidus_2(1n, _t));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self, nil);\n\t\tanswer[1] := 1/1;\n\t\t2L.toDo(self) { :i |\n\t\t\tlet p = answer[i - 1L];\n\t\t\tlet t = p.floor * 2L - p + 1L;\n\t\t\tanswer[i] := 1L / t\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "calkinWilfSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, null);
    _putInPlace_3(_answer, 1n, _Fraction_2(1n, 1n));
    _toDo_3(
      2n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _at_2(_answer, _hyphenMinus_2(_i, 1n));
        let _t = _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_floor_1(_p), 2n), _p),
          1n,
        );
        return _putInPlace_3(_answer, _i, _solidus_2(1n, _t));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self, nil);\n\t\tanswer[1] := 1/1;\n\t\t2L.toDo(self) { :i |\n\t\t\tlet p = answer[i - 1L];\n\t\t\tlet t = p.floor * 2L - p + 1L;\n\t\t\tanswer[i] := 1L / t\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "cantorNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet n = 0L;\n\t\t{\n\t\t\tanswer.size < self\n\t\t}.whileTrue {\n\t\t\t(n.digitCount(3L, 1L) = 0L).ifTrue {\n\t\t\t\tanswer.add!(n)\n\t\t\t};\n\t\t\tn := n + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "cantorNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 1n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet n = 0L;\n\t\t{\n\t\t\tanswer.size < self\n\t\t}.whileTrue {\n\t\t\t(n.digitCount(3L, 1L) = 0L).ifTrue {\n\t\t\t\tanswer.add!(n)\n\t\t\t};\n\t\t\tn := n + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "champernowneSequence",
  ["b", "n"],
  sl.annotateFunction(function (_b, _n) {
    /* Statements */
    let _answer = [];
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_i, _b));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["b", "n"]),
  "{ :b :n |\n\t\tlet answer = [];\n\t\tlet i = 0;\n\t\t{ answer.size < n }.whileTrue {\n\t\t\tanswer.addAll!(i.integerDigits(b));\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "champernowneSequence",
  ["b", "n"],
  sl.annotateFunction(function (_b, _n) {
    /* Statements */
    let _answer = [];
    let _i = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_i, _b));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["b", "n"]),
  "{ :b :n |\n\t\tlet answer = [];\n\t\tlet i = 0;\n\t\t{ answer.size < n }.whileTrue {\n\t\t\tanswer.addAll!(i.integerDigits(b));\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(_n, 3n), 1n), 2n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn // 2L\n\t\t} {\n\t\t\t(n * 3L + 1L) // 2L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(_n, 3n), 1n), 2n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn // 2L\n\t\t} {\n\t\t\t(n * 3L + 1L) // 2L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzMap",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_n, 3n), 1n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn // 2L\n\t\t} {\n\t\t\tn * 3L + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzMap",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_n, 3n), 1n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn // 2L\n\t\t} {\n\t\t\tn * 3L + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzSequence",
  ["z", "p"],
  sl.annotateFunction(function (_z, _p) {
    /* Statements */
    let _q = _primesUpTo_1(_hyphenMinus_2(_p, 1n));
    let _a = [_z];
    let _e = null;
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Block definition: _break_0",
      ); /* Statements */
      let _x = _plusSign_2(_asterisk_2(_z, _p), 1n);
      let _y = _divideOutAll_2(_x, _q);
      _do_2(
        _y,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _includes_2(_a, _i),
            sl.annotateFunction(function () {
              /* Statements */
              _e = _i;
              return _break_0();
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(_a, _i);
            }, []),
          );
        }, ["i"]),
      );
      return _z = _last_1(_y);
    }, ["break/0"]));
    return [_a, _e];
  }, ["z", "p"]),
  "{ :z :p |\n\t\tlet q = (p - 1L).primesUpTo;\n\t\tlet a = [z];\n\t\tlet e = nil;\n\t\t{ :break/0 |\n\t\t\tlet x = z * p + 1L;\n\t\t\tlet y = x.divideOutAll(q);\n\t\t\ty.do { :i |\n\t\t\t\ta.includes(i).if {\n\t\t\t\t\te := i;\n\t\t\t\t\tbreak()\n\t\t\t\t} {\n\t\t\t\t\ta.add!(i)\n\t\t\t\t}\n\t\t\t};\n\t\t\tz := y.last\n\t\t}.repeatForeverWithBreak;\n\t\t[a, e]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzSequence",
  ["z", "p"],
  sl.annotateFunction(function (_z, _p) {
    /* Statements */
    let _q = _primesUpTo_1(_hyphenMinus_2(_p, 1n));
    let _a = [_z];
    let _e = null;
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Block definition: _break_0",
      ); /* Statements */
      let _x = _plusSign_2(_asterisk_2(_z, _p), 1n);
      let _y = _divideOutAll_2(_x, _q);
      _do_2(
        _y,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _if_3(
            _includes_2(_a, _i),
            sl.annotateFunction(function () {
              /* Statements */
              _e = _i;
              return _break_0();
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(_a, _i);
            }, []),
          );
        }, ["i"]),
      );
      return _z = _last_1(_y);
    }, ["break/0"]));
    return [_a, _e];
  }, ["z", "p"]),
  "{ :z :p |\n\t\tlet q = (p - 1L).primesUpTo;\n\t\tlet a = [z];\n\t\tlet e = nil;\n\t\t{ :break/0 |\n\t\t\tlet x = z * p + 1L;\n\t\t\tlet y = x.divideOutAll(q);\n\t\t\ty.do { :i |\n\t\t\t\ta.includes(i).if {\n\t\t\t\t\te := i;\n\t\t\t\t\tbreak()\n\t\t\t\t} {\n\t\t\t\t\ta.add!(i)\n\t\t\t\t}\n\t\t\t};\n\t\t\tz := y.last\n\t\t}.repeatForeverWithBreak;\n\t\t[a, e]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzSequence",
  ["z", "p", "k"],
  sl.annotateFunction(function (_z, _p, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Direct",
        sl.annotateFunction(function () {
          /* Statements */
          let _q = _previousPrime_1(_p);
          return _nestListDistinct_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _product_1(
                _select_2(
                  _primeFactors_1(_plusSign_2(_asterisk_2(_p, _n), 1n)),
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return _greaterThanSign_2(_x, _q);
                  }, ["x"]),
                ),
              );
            }, ["n"]),
            _z,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Indirect",
        sl.annotateFunction(function () {
          /* Statements */
          return _collatzSequence_2(_z, _p);
        }, []),
      ),
    ]);
  }, ["z", "p", "k"]),
  "{ :z :p :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Direct' -> {\n\t\t\t\t\tlet q = p.previousPrime;\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(p * n + 1L)\n\t\t\t\t\t\t.primeFactors\n\t\t\t\t\t\t.select { :x |\n\t\t\t\t\t\t\tx > q\n\t\t\t\t\t\t}.product\n\t\t\t\t\t}.nestListDistinct(z)\n\t\t\t\t},\n\t\t\t\t'Indirect' -> {\n\t\t\t\t\tcollatzSequence(z, p)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzSequence",
  ["z", "p", "k"],
  sl.annotateFunction(function (_z, _p, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "Direct",
        sl.annotateFunction(function () {
          /* Statements */
          let _q = _previousPrime_1(_p);
          return _nestListDistinct_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _product_1(
                _select_2(
                  _primeFactors_1(_plusSign_2(_asterisk_2(_p, _n), 1n)),
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return _greaterThanSign_2(_x, _q);
                  }, ["x"]),
                ),
              );
            }, ["n"]),
            _z,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Indirect",
        sl.annotateFunction(function () {
          /* Statements */
          return _collatzSequence_2(_z, _p);
        }, []),
      ),
    ]);
  }, ["z", "p", "k"]),
  "{ :z :p :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'Direct' -> {\n\t\t\t\t\tlet q = p.previousPrime;\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(p * n + 1L)\n\t\t\t\t\t\t.primeFactors\n\t\t\t\t\t\t.select { :x |\n\t\t\t\t\t\t\tx > q\n\t\t\t\t\t\t}.product\n\t\t\t\t\t}.nestListDistinct(z)\n\t\t\t\t},\n\t\t\t\t'Indirect' -> {\n\t\t\t\t\tcollatzSequence(z, p)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _isOdd_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_asterisk_2(3n, _n), 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidusSolidus_2(_n, 2n);
          }, []),
        );
      }, ["n"]),
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _greaterThanSign_2(_n, 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t{ :n |\n\t\t\tn.isOdd.if {\n\t\t\t\t3L * n + 1L\n\t\t\t} {\n\t\t\t\tn // 2L\n\t\t\t}\n\t\t}.nestWhileList(self) { :n |\n\t\t\tn > 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _isOdd_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_asterisk_2(3n, _n), 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidusSolidus_2(_n, 2n);
          }, []),
        );
      }, ["n"]),
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _greaterThanSign_2(_n, 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t{ :n |\n\t\t\tn.isOdd.if {\n\t\t\t\t3L * n + 1L\n\t\t\t} {\n\t\t\t\tn // 2L\n\t\t\t}\n\t\t}.nestWhileList(self) { :n |\n\t\t\tn > 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzTerrasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      _collatzFunction_1,
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _greaterThanSign_2(_x, 1n);
      }, ["x"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tcollatzFunction/1\n\t\t.nestWhileList(self) { :x |\n\t\t\tx > 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzTerrasSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      _collatzFunction_1,
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _greaterThanSign_2(_x, 1n);
      }, ["x"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tcollatzFunction/1\n\t\t.nestWhileList(self) { :x |\n\t\t\tx > 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "collatzTerrasTree",
  ["depth", "x"],
  sl.annotateFunction(function (_depth, _x) {
    /* Statements */
    return _unfoldTree_3(
      _depth,
      _x,
      sl.annotateFunction(function (_y) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_y, 3n), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return [
              _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(2n, _y), 1n), 3n),
              _asterisk_2(2n, _y),
            ];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_asterisk_2(2n, _y)];
          }, []),
        );
      }, ["y"]),
    );
  }, ["depth", "x"]),
  "{ :depth :x |\n\t\tdepth.unfoldTree(x) { :y |\n\t\t\t(y % 3L = 2L).if {\n\t\t\t\t[(2L * y - 1L) // 3L, 2L * y]\n\t\t\t} {\n\t\t\t\t[2L * y]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "collatzTerrasTree",
  ["depth", "x"],
  sl.annotateFunction(function (_depth, _x) {
    /* Statements */
    return _unfoldTree_3(
      _depth,
      _x,
      sl.annotateFunction(function (_y) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_y, 3n), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return [
              _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(2n, _y), 1n), 3n),
              _asterisk_2(2n, _y),
            ];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_asterisk_2(2n, _y)];
          }, []),
        );
      }, ["y"]),
    );
  }, ["depth", "x"]),
  "{ :depth :x |\n\t\tdepth.unfoldTree(x) { :y |\n\t\t\t(y % 3L = 2L).if {\n\t\t\t\t[(2L * y - 1L) // 3L, 2L * y]\n\t\t\t} {\n\t\t\t\t[2L * y]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "connellSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(2n, _to_2(1n, _plusSign_2(_n, 1n))),
            _circumflexAccent_2(_n, 2n),
          ),
          1n,
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\t2L * 1L.to(n + 1L) + (n ^ 2L) - 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "connellSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _hyphenMinus_2(
          _plusSign_2(
            _asterisk_2(2n, _to_2(1n, _plusSign_2(_n, 1n))),
            _circumflexAccent_2(_n, 2n),
          ),
          1n,
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\t2L * 1L.to(n + 1L) + (n ^ 2L) - 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "conwayASequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(_a, _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 1n)))),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n <= 2).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\ta[a[n - 1]] + a[n - a[n - 1]]\n\t\t\t}\n\t\t};\n\t\ta[1 .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "conwayASequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(_a, _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 1n)))),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n <= 2).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\ta[a[n - 1]] + a[n - a[n - 1]]\n\t\t\t}\n\t\t};\n\t\ta[1 .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "doudnaSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _doudnaSequenceFunction_1);
  }, ["n"]),
  "{ :n |\n\t\t0.toCollect(n - 1, doudnaSequenceFunction/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "doudnaSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _toCollect_3(0n, _hyphenMinus_2(_n, 1n), _doudnaSequenceFunction_1);
  }, ["n"]),
  "{ :n |\n\t\t0.toCollect(n - 1, doudnaSequenceFunction/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "doudnaSequenceFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _integerDigits_2(_n, 2n);
    let _b = _reverse_1(_a);
    let _c = _indicesOf_2(_b, 1n);
    let _d = _to_2(1n, _digitCount_3(_n, 2n, 1n));
    let _e = _plusSign_2(_hyphenMinus_2(_c, _d), 1n);
    return _product_1(_prime_1(_e));
  }, ["n"]),
  "{ :n |\n\t\tlet a = n.integerDigits(2);\n\t\tlet b = a.reverse;\n\t\tlet c = b.indicesOf(1);\n\t\tlet d = 1.to(n.digitCount(2, 1));\n\t\tlet e = c - d + 1;\n\t\te.prime.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "doudnaSequenceFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _integerDigits_2(_n, 2n);
    let _b = _reverse_1(_a);
    let _c = _indicesOf_2(_b, 1n);
    let _d = _to_2(1n, _digitCount_3(_n, 2n, 1n));
    let _e = _plusSign_2(_hyphenMinus_2(_c, _d), 1n);
    return _product_1(_prime_1(_e));
  }, ["n"]),
  "{ :n |\n\t\tlet a = n.integerDigits(2);\n\t\tlet b = a.reverse;\n\t\tlet c = b.indicesOf(1);\n\t\tlet d = 1.to(n.digitCount(2, 1));\n\t\tlet e = c - d + 1;\n\t\te.prime.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ehrenfeuchtMycielskiSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _at_2(_oeisBFileData_1(_system), "A038219");
    let _k = _size_1(_a);
    return _if_3(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _L_1(_first_2(_a, _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "ehrenfeuchtMycielskiSequence");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = system.oeisBFileData.at('A038219');\n\t\tlet k = a.size;\n\t\t(n < k).if {\n\t\t\ta.first(n).L\n\t\t} {\n\t\t\tn.error('ehrenfeuchtMycielskiSequence')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ehrenfeuchtMycielskiSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _at_2(_oeisBFileData_1(_system), "A038219");
    let _k = _size_1(_a);
    return _if_3(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _L_1(_first_2(_a, _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "ehrenfeuchtMycielskiSequence");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = system.oeisBFileData.at('A038219');\n\t\tlet k = a.size;\n\t\t(n < k).if {\n\t\t\ta.first(n).L\n\t\t} {\n\t\t\tn.error('ehrenfeuchtMycielskiSequence')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ekgSequence",
  ["n", "i"],
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    return _leastExcludedSequence_3(
      _i,
      _n,
      sl.annotateFunction(function (_a, _n, _m) {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _gcd_2(_m, _at_2(_a, _hyphenMinus_2(_n, 1n))),
          1n,
        );
      }, ["a", "n", "m"]),
    );
  }, ["n", "i"]),
  "{ :n :i |\n\t\ti.leastExcludedSequence(n) { :a :n :m |\n\t\t\tm.gcd(a[n - 1L]) != 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ekgSequence",
  ["n", "i"],
  sl.annotateFunction(function (_n, _i) {
    /* Statements */
    return _leastExcludedSequence_3(
      _i,
      _n,
      sl.annotateFunction(function (_a, _n, _m) {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _gcd_2(_m, _at_2(_a, _hyphenMinus_2(_n, 1n))),
          1n,
        );
      }, ["a", "n", "m"]),
    );
  }, ["n", "i"]),
  "{ :n :i |\n\t\ti.leastExcludedSequence(n) { :a :n :m |\n\t\t\tm.gcd(a[n - 1L]) != 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ekgSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n];
    let _i = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 3n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_l, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L 2L];\n\t\tlet i = 2L;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\tlet k = 3L;\n\t\t\t{\n\t\t\t\tgcd(l[i], k) = 1L | {\n\t\t\t\t\tl.includes(k)\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tl.add!(k);\n\t\t\ti := i + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ekgSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n];
    let _i = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 3n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_l, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L 2L];\n\t\tlet i = 2L;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\tlet k = 3L;\n\t\t\t{\n\t\t\t\tgcd(l[i], k) = 1L | {\n\t\t\t\t\tl.includes(k)\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tl.add!(k);\n\t\t\ti := i + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "entringerNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _at_2(
      _last_1(_entringerTriangle_1(_plusSign_2(_n, 1n))),
      _plusSign_2(_k, 1n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n + 1).entringerTriangle.last.at(k + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "entringerNumber",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _at_2(
      _last_1(_entringerTriangle_1(_plusSign_2(_n, 1n))),
      _plusSign_2(_k, 1n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(n + 1).entringerTriangle.last.at(k + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "entringerTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _isZero_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(_isZero_1(_n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _f_2(_n, _hyphenMinus_2(_k, 1n)),
              _f_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _triangularArray_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _f_2);
  }, ["self"]),
  "{ :self |\n\t\tlet f/2 = { :n :k |\n\t\t\tk.isZero.if {\n\t\t\t\tn.isZero.boole\n\t\t\t} {\n\t\t\t\tf(n, k - 1L) + f(n - 1L, n - k)\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.to(self - 1L).triangularArray(f/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "entringerTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _isZero_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return _boole_1(_isZero_1(_n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _f_2(_n, _hyphenMinus_2(_k, 1n)),
              _f_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_n, _k)),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _triangularArray_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _f_2);
  }, ["self"]),
  "{ :self |\n\t\tlet f/2 = { :n :k |\n\t\t\tk.isZero.if {\n\t\t\t\tn.isZero.boole\n\t\t\t} {\n\t\t\t\tf(n, k - 1L) + f(n - 1L, n - k)\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.to(self - 1L).triangularArray(f/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "erdosSelfridgeFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_n, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _factorInteger_1(_binomial_2(_m, _n));
        return _lessThanSignEqualsSign_2(_at_2(_at_2(_z, 1n), 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
  "{ :n |\n\t\tlet m = n + 2L;\n\t\t{\n\t\t\tlet z = factorInteger(binomial(m, n));\n\t\t\tz[1][1] <= n\n\t\t}.whileTrue {\n\t\t\tm := m + 1L\n\t\t};\n\t\tm\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "erdosSelfridgeFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_n, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _factorInteger_1(_binomial_2(_m, _n));
        return _lessThanSignEqualsSign_2(_at_2(_at_2(_z, 1n), 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
  "{ :n |\n\t\tlet m = n + 2L;\n\t\t{\n\t\t\tlet z = factorInteger(binomial(m, n));\n\t\t\tz[1][1] <= n\n\t\t}.whileTrue {\n\t\t\tm := m + 1L\n\t\t};\n\t\tm\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "eulerUpDownNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _abs_1(_eulerNumber_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _a);
        let _c = _bernoulliNumber_1(_a);
        let _d = _asterisk_2(_asterisk_2(_b, _hyphenMinus_2(_b, 1n)), _c);
        return _abs_1(_solidusSolidus_2(_d, _a));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn.eulerNumber.abs\n\t\t} {\n\t\t\tlet a = n + 1;\n\t\t\tlet b = 2 ^ a;\n\t\t\tlet c = a.bernoulliNumber;\n\t\t\tlet d = b * (b - 1) * c;\n\t\t\t(d // a).abs\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "eulerUpDownNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _abs_1(_eulerNumber_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _a);
        let _c = _bernoulliNumber_1(_a);
        let _d = _asterisk_2(_asterisk_2(_b, _hyphenMinus_2(_b, 1n)), _c);
        return _abs_1(_solidusSolidus_2(_d, _a));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\tn.eulerNumber.abs\n\t\t} {\n\t\t\tlet a = n + 1;\n\t\t\tlet b = 2 ^ a;\n\t\t\tlet c = a.bernoulliNumber;\n\t\t\tlet d = b * (b - 1) * c;\n\t\t\t(d // a).abs\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "fareySequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _fareySequenceDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.fareySequenceDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "fareySequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _fareySequenceDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.fareySequenceDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "fareySequenceDo",
  ["n", "visit/1"],
  sl.annotateFunction(function (_n, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _n, _visit_1",
    ); /* Statements */
    let __SplVar1 = _assertIsOfSize_2([0n, 1n, 1n, _n], 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    _visit_1(_Fraction_2(_a, _b));
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_c, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _solidusSolidus_2(_plusSign_2(_n, _b), _d);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar2 = [
            _c,
            _d,
            _hyphenMinus_2(_asterisk_2(_k, _c), _a),
            _hyphenMinus_2(_asterisk_2(_k, _d), _b),
          ];
          _a = _at_2(__SplVar2, 1n);
          _b = _at_2(__SplVar2, 2n);
          _c = _at_2(__SplVar2, 3n);
          return _d = _at_2(__SplVar2, 4n);
        }, []));
        return _visit_1(_Fraction_2(_a, _b));
      }, []),
    );
  }, ["n", "visit/1"]),
  "{ :n :visit/1 |\n\t\tlet [a, b, c, d] = [0, 1, 1, n];\n\t\tvisit(Fraction(a, b));\n\t\t{\n\t\t\tc <= n\n\t\t}.whileTrue {\n\t\t\tlet k = (n + b) // d;\n\t\t\t[a, b, c, d] := [c, d, k * c - a, k * d - b];\n\t\t\tvisit(Fraction(a, b))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "fareySequenceDo",
  ["n", "visit/1"],
  sl.annotateFunction(function (_n, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _n, _visit_1",
    ); /* Statements */
    let __SplVar1 = _assertIsOfSize_2([0n, 1n, 1n, _n], 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    _visit_1(_Fraction_2(_a, _b));
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_c, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _solidusSolidus_2(_plusSign_2(_n, _b), _d);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar2 = [
            _c,
            _d,
            _hyphenMinus_2(_asterisk_2(_k, _c), _a),
            _hyphenMinus_2(_asterisk_2(_k, _d), _b),
          ];
          _a = _at_2(__SplVar2, 1n);
          _b = _at_2(__SplVar2, 2n);
          _c = _at_2(__SplVar2, 3n);
          return _d = _at_2(__SplVar2, 4n);
        }, []));
        return _visit_1(_Fraction_2(_a, _b));
      }, []),
    );
  }, ["n", "visit/1"]),
  "{ :n :visit/1 |\n\t\tlet [a, b, c, d] = [0, 1, 1, n];\n\t\tvisit(Fraction(a, b));\n\t\t{\n\t\t\tc <= n\n\t\t}.whileTrue {\n\t\t\tlet k = (n + b) // d;\n\t\t\t[a, b, c, d] := [c, d, k * c - a, k * d - b];\n\t\t\tvisit(Fraction(a, b))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "finesSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _Integer_1(
          _sum_1(_collect_2(
            _to_2(0n, _n),
            sl.annotateFunction(function (_m) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _circumflexAccent_2(-1n, _plusSign_2(_m, _n)),
                  _solidus_2(
                    _solidus_2(
                      _exclamationMark_1(_plusSign_2(_n, _m)),
                      _exclamationMark_1(_n),
                    ),
                    _exclamationMark_1(_m),
                  ),
                ),
                _solidus_2(
                  _plusSign_2(_hyphenMinus_2(_n, _m), 1n),
                  _plusSign_2(_n, 1n),
                ),
              );
            }, ["m"]),
          )),
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self) { :n |\n\t\t\t0L.to(n).collect { :m |\n\t\t\t\t(-1L ^ (m + n))\n\t\t\t\t*\n\t\t\t\t((n + m).! / n.! / m.!)\n\t\t\t\t*\n\t\t\t\t((n - m + 1) / (n + 1))\n\t\t\t}.sum.Integer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "finesSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _self,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _Integer_1(
          _sum_1(_collect_2(
            _to_2(0n, _n),
            sl.annotateFunction(function (_m) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _circumflexAccent_2(-1n, _plusSign_2(_m, _n)),
                  _solidus_2(
                    _solidus_2(
                      _exclamationMark_1(_plusSign_2(_n, _m)),
                      _exclamationMark_1(_n),
                    ),
                    _exclamationMark_1(_m),
                  ),
                ),
                _solidus_2(
                  _plusSign_2(_hyphenMinus_2(_n, _m), 1n),
                  _plusSign_2(_n, 1n),
                ),
              );
            }, ["m"]),
          )),
        );
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self) { :n |\n\t\t\t0L.to(n).collect { :m |\n\t\t\t\t(-1L ^ (m + n))\n\t\t\t\t*\n\t\t\t\t((n + m).! / n.! / m.!)\n\t\t\t\t*\n\t\t\t\t((n - m + 1) / (n + 1))\n\t\t\t}.sum.Integer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "genocchiNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _bernoulliNumber_1(_n);
    return _asterisk_2(
      _asterisk_2(2n, _hyphenMinus_2(1n, _circumflexAccent_2(2n, _n))),
      _b,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet b = n.bernoulliNumber;\n\t\t2L * (1L - (2L ^ n)) * b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "genocchiNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _bernoulliNumber_1(_n);
    return _asterisk_2(
      _asterisk_2(2n, _hyphenMinus_2(1n, _circumflexAccent_2(2n, _n))),
      _b,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet b = n.bernoulliNumber;\n\t\t2L * (1L - (2L ^ n)) * b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "gijswijtsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k_1 = sl.annotateFunction(function (_s) {
      /* Statements */
      let _z = 1n;
      return _withReturn_1(sl.annotateFunction(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Block definition: _return_1",
        ); /* Statements */
        _toDo_3(
          1n,
          _size_1(_s),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = 1n;
            let _y = _last_2(_s, _m);
            let _kk = _solidusSolidus_2(_size_1(_s), _m);
            _ifTrue_2(
              _lessThanSignEqualsSign_2(_kk, _z),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_z);
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                let _k = _size_1(_s);
                let _a = _plusSign_2(
                  _hyphenMinus_2(_k, _asterisk_2(_plusSign_2(_i, 1n), _m)),
                  1n,
                );
                let _b = _hyphenMinus_2(_k, _asterisk_2(_i, _m));
                return _ampersand_2(
                  _lessThanSign_2(_asterisk_2(_i, _m), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_copyFromTo_3(_s, _a, _b), _y);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _z = _max_2(_z, _i);
          }, ["m"]),
        );
        return null;
      }, ["return/1"]));
    }, ["s"]);
    sl.splArityCheck(_k_1, 1, "Initializer: _k_1");
    let _answer = [1n];
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_answer, _k_1(_answer));
      }, ["i"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet k = { :s |\n\t\t\tlet z = 1;\n\t\t\twithReturn { :return/1 |\n\t\t\t\t1.toDo(s.size) { :m |\n\t\t\t\t\tlet i = 1;\n\t\t\t\t\tlet y = s.last(m);\n\t\t\t\t\tlet kk = s.size // m;\n\t\t\t\t\t(kk <= z).ifTrue {\n\t\t\t\t\t\tz.return\n\t\t\t\t\t};\n\t\t\t\t\t{\n\t\t\t\t\t\tlet k = s.size;\n\t\t\t\t\t\tlet a = k - ((i + 1) * m) + 1;\n\t\t\t\t\t\tlet b = k - (i * m);\n\t\t\t\t\t\t(i * m < k) & { s.copyFromTo(a, b) = y }\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\ti := i + 1\n\t\t\t\t\t};\n\t\t\t\t\tz := max(z, i)\n\t\t\t\t};\n\t\t\t\tnil\n\t\t\t}\n\t\t};\n\t\tlet answer = [1];\n\t\t2.toDo(n) { :i |\n\t\t\tanswer.add!(k(answer))\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "gijswijtsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k_1 = sl.annotateFunction(function (_s) {
      /* Statements */
      let _z = 1n;
      return _withReturn_1(sl.annotateFunction(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Block definition: _return_1",
        ); /* Statements */
        _toDo_3(
          1n,
          _size_1(_s),
          sl.annotateFunction(function (_m) {
            /* Statements */
            let _i = 1n;
            let _y = _last_2(_s, _m);
            let _kk = _solidusSolidus_2(_size_1(_s), _m);
            _ifTrue_2(
              _lessThanSignEqualsSign_2(_kk, _z),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_z);
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                let _k = _size_1(_s);
                let _a = _plusSign_2(
                  _hyphenMinus_2(_k, _asterisk_2(_plusSign_2(_i, 1n), _m)),
                  1n,
                );
                let _b = _hyphenMinus_2(_k, _asterisk_2(_i, _m));
                return _ampersand_2(
                  _lessThanSign_2(_asterisk_2(_i, _m), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_copyFromTo_3(_s, _a, _b), _y);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _z = _max_2(_z, _i);
          }, ["m"]),
        );
        return null;
      }, ["return/1"]));
    }, ["s"]);
    sl.splArityCheck(_k_1, 1, "Initializer: _k_1");
    let _answer = [1n];
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_answer, _k_1(_answer));
      }, ["i"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet k = { :s |\n\t\t\tlet z = 1;\n\t\t\twithReturn { :return/1 |\n\t\t\t\t1.toDo(s.size) { :m |\n\t\t\t\t\tlet i = 1;\n\t\t\t\t\tlet y = s.last(m);\n\t\t\t\t\tlet kk = s.size // m;\n\t\t\t\t\t(kk <= z).ifTrue {\n\t\t\t\t\t\tz.return\n\t\t\t\t\t};\n\t\t\t\t\t{\n\t\t\t\t\t\tlet k = s.size;\n\t\t\t\t\t\tlet a = k - ((i + 1) * m) + 1;\n\t\t\t\t\t\tlet b = k - (i * m);\n\t\t\t\t\t\t(i * m < k) & { s.copyFromTo(a, b) = y }\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\ti := i + 1\n\t\t\t\t\t};\n\t\t\t\t\tz := max(z, i)\n\t\t\t\t};\n\t\t\t\tnil\n\t\t\t}\n\t\t};\n\t\tlet answer = [1];\n\t\t2.toDo(n) { :i |\n\t\t\tanswer.add!(k(answer))\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "goebelsSequence",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, 2n),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidusSolidus_2(
                _sum_2(
                  _to_2(0n, _hyphenMinus_2(_n, 1n)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _circumflexAccent_2(
                      _at_2(_a, _plusSign_2(_k, 1n)),
                      2n,
                    );
                  }, ["k"]),
                ),
                _hyphenMinus_2(_n, 1n),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["m"]),
  "{ :m |\n\t\tlet a = List(m, nil);\n\t\t0L.toDo(m - 1L) { :n |\n\t\t\ta[n + 1L] := (n < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t0L.to(n - 1L).sum { :k |\n\t\t\t\t\ta[k + 1L] ^ 2L\n\t\t\t\t} // (n - 1L)\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "goebelsSequence",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, 2n),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidusSolidus_2(
                _sum_2(
                  _to_2(0n, _hyphenMinus_2(_n, 1n)),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _circumflexAccent_2(
                      _at_2(_a, _plusSign_2(_k, 1n)),
                      2n,
                    );
                  }, ["k"]),
                ),
                _hyphenMinus_2(_n, 1n),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["m"]),
  "{ :m |\n\t\tlet a = List(m, nil);\n\t\t0L.toDo(m - 1L) { :n |\n\t\t\ta[n + 1L] := (n < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t0L.to(n - 1L).sum { :k |\n\t\t\t\t\ta[k + 1L] ^ 2L\n\t\t\t\t} // (n - 1L)\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "golombsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            1n,
            _at_2(
              _a,
              _hyphenMinus_2(_i, _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 1n)))),
            ),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n, 1L);\n\t\t2L.toDo(n) { :i |\n\t\t\ta[i] := 1L + a[i - a[a[i - 1L]]]\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "golombsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            1n,
            _at_2(
              _a,
              _hyphenMinus_2(_i, _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 1n)))),
            ),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n, 1L);\n\t\t2L.toDo(n) { :i |\n\t\t\ta[i] := 1L + a[i - a[a[i - 1L]]]\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "gouldsNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2n, _hammingWeight_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t2L ^ self.hammingWeight\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "gouldsNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2n, _hammingWeight_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t2L ^ self.hammingWeight\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "gouldsSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _collect_2(_to_2(0n, _hyphenMinus_2(_k, 1n)), _gouldsNumber_1);
  }, ["k"]),
  "{ :k |\n\t\t0L.to(k - 1L).collect(\n\t\t\tgouldsNumber/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "gouldsSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _collect_2(_to_2(0n, _hyphenMinus_2(_k, 1n)), _gouldsNumber_1);
  }, ["k"]),
  "{ :k |\n\t\t0L.to(k - 1L).collect(\n\t\t\tgouldsNumber/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "grahlSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _includeInPlace_2(_b, _z);
            _i = _plusSign_2(_i, 1n);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_b, _j);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _removeInPlace_2(_b, _j);
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t0.toDo(self - 1L) { :n |\n\t\t\tlet i = 1L;\n\t\t\tlet j = 1L;\n\t\t\tlet b = IdentitySet();\n\t\t\t{\n\t\t\t\tn - (2L * i) >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet x = answer[n - (2L * i) + 1L];\n\t\t\t\tlet y = answer[n - i + 1L];\n\t\t\t\tlet z = (y * 2L) - x;\n\t\t\t\tb.include!(z);\n\t\t\t\ti := i + 1L;\n\t\t\t\t{\n\t\t\t\t\tb.includes(j)\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tb.remove!(j);\n\t\t\t\t\tj := j + 1L\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.add!(j)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "grahlSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _includeInPlace_2(_b, _z);
            _i = _plusSign_2(_i, 1n);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(_b, _j);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _removeInPlace_2(_b, _j);
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t0.toDo(self - 1L) { :n |\n\t\t\tlet i = 1L;\n\t\t\tlet j = 1L;\n\t\t\tlet b = IdentitySet();\n\t\t\t{\n\t\t\t\tn - (2L * i) >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet x = answer[n - (2L * i) + 1L];\n\t\t\t\tlet y = answer[n - i + 1L];\n\t\t\t\tlet z = (y * 2L) - x;\n\t\t\t\tb.include!(z);\n\t\t\t\ti := i + 1L;\n\t\t\t\t{\n\t\t\t\t\tb.includes(j)\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tb.remove!(j);\n\t\t\t\t\tj := j + 1L\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.add!(j)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "grahlSequence",
  ["self", "kind"],
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Stanley",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequenceStanely_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Grahl",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequence_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "kind"]),
  "{ :self :kind |\n\t\tkind.caseOf(\n\t\t\t[\n\t\t\t\t'Stanley' -> { self.grahlSequenceStanely },\n\t\t\t\t'Grahl' -> { self.grahlSequence }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "grahlSequence",
  ["self", "kind"],
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Stanley",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequenceStanely_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Grahl",
        sl.annotateFunction(function () {
          /* Statements */
          return _grahlSequence_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "kind"]),
  "{ :self :kind |\n\t\tkind.caseOf(\n\t\t\t[\n\t\t\t\t'Stanley' -> { self.grahlSequenceStanely },\n\t\t\t\t'Grahl' -> { self.grahlSequence }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "grahlSequenceStanely",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _i = _plusSign_2(_i, 1n);
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(_y, _z);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _includeInPlace_2(_b, _z);
                return _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_b, _j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _j = _plusSign_2(_j, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t0L.toDo(self - 1L) { :n |\n\t\t\tlet i = 1L;\n\t\t\tlet j = 1L;\n\t\t\tlet b = IdentitySet();\n\t\t\t{\n\t\t\t\tn - (2L * i) >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet x = answer[n - (2L * i) + 1L];\n\t\t\t\tlet y = answer[n - i + 1L];\n\t\t\t\tlet z = (y * 2L) - x;\n\t\t\t\ti := i + 1L;\n\t\t\t\t(\n\t\t\t\t\tx <= y & {\n\t\t\t\t\t\ty <= z\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tb.include!(z);\n\t\t\t\t\t{ b.includes(j) }.whileTrue {\n\t\t\t\t\t\tj := j + 1L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.add!(j)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "grahlSequenceStanely",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _i = 1n;
        let _j = 1n;
        let _b = _IdentitySet_0();
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _hyphenMinus_2(_n, _asterisk_2(2n, _i)),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _at_2(
              _answer,
              _plusSign_2(_hyphenMinus_2(_n, _asterisk_2(2n, _i)), 1n),
            );
            let _y = _at_2(_answer, _plusSign_2(_hyphenMinus_2(_n, _i), 1n));
            let _z = _hyphenMinus_2(_asterisk_2(_y, 2n), _x);
            _i = _plusSign_2(_i, 1n);
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(_y, _z);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _includeInPlace_2(_b, _z);
                return _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_b, _j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _j = _plusSign_2(_j, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _j);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t0L.toDo(self - 1L) { :n |\n\t\t\tlet i = 1L;\n\t\t\tlet j = 1L;\n\t\t\tlet b = IdentitySet();\n\t\t\t{\n\t\t\t\tn - (2L * i) >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet x = answer[n - (2L * i) + 1L];\n\t\t\t\tlet y = answer[n - i + 1L];\n\t\t\t\tlet z = (y * 2L) - x;\n\t\t\t\ti := i + 1L;\n\t\t\t\t(\n\t\t\t\t\tx <= y & {\n\t\t\t\t\t\ty <= z\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tb.include!(z);\n\t\t\t\t\t{ b.includes(j) }.whileTrue {\n\t\t\t\t\t\tj := j + 1L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.add!(j)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "hammersleyPointSet",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_d, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return [_vanDerCorputNumber_2(_i, 2n), _Fraction_2(_i, _n)];
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_d, "hammersleyPointSet");
      }, []),
    );
  }, ["d", "n"]),
  "{ :d :n |\n\t\t(d = 2).if {\n\t\t\t1.to(n).collect { :i |\n\t\t\t\t[i.vanDerCorputNumber(2), Fraction(i, n)]\n\t\t\t}\n\t\t} {\n\t\t\td.unimplementedCase('hammersleyPointSet')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "hammersleyPointSet",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_d, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return [_vanDerCorputNumber_2(_i, 2n), _Fraction_2(_i, _n)];
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_d, "hammersleyPointSet");
      }, []),
    );
  }, ["d", "n"]),
  "{ :d :n |\n\t\t(d = 2).if {\n\t\t\t1.to(n).collect { :i |\n\t\t\t\t[i.vanDerCorputNumber(2), Fraction(i, n)]\n\t\t\t}\n\t\t} {\n\t\t\td.unimplementedCase('hammersleyPointSet')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "harmonicNumber",
  ["n", "r"],
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    let _one = _one_1(_n);
    return _sum_2(
      _to_2(_one, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(_one, _circumflexAccent_2(_i, _r));
      }, ["i"]),
    );
  }, ["n", "r"]),
  "{ :n :r |\n\t\tlet one = n.one;\n\t\tone.to(n).sum { :i |\n\t\t\tone / (i ^ r)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "harmonicNumber",
  ["n", "r"],
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    let _one = _one_1(_n);
    return _sum_2(
      _to_2(_one, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _solidus_2(_one, _circumflexAccent_2(_i, _r));
      }, ["i"]),
    );
  }, ["n", "r"]),
  "{ :n :r |\n\t\tlet one = n.one;\n\t\tone.to(n).sum { :i |\n\t\t\tone / (i ^ r)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "harmonicNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _harmonicNumber_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.harmonicNumber(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "harmonicNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _harmonicNumber_2(_n, 1n);
  }, ["n"]),
  "{ :n |\n\t\tn.harmonicNumber(1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "harmoniousNumber",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    let _x = 2n;
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _circumflexAccent_2(
          _plusSign_2(1n, _x),
          _solidus_2(1n, _plusSign_2(_d, 1n)),
        );
      }, []),
    );
    return _x;
  }, ["d", "n"]),
  "{ :d :n |\n\t\tlet x = 2L;\n\t\tn.timesRepeat {\n\t\t\tx := (1L + x) ^ (1L / (d + 1L))\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "harmoniousNumber",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    let _x = 2n;
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        return _x = _circumflexAccent_2(
          _plusSign_2(1n, _x),
          _solidus_2(1n, _plusSign_2(_d, 1n)),
        );
      }, []),
    );
    return _x;
  }, ["d", "n"]),
  "{ :d :n |\n\t\tlet x = 2L;\n\t\tn.timesRepeat {\n\t\t\tx := (1L + x) ^ (1L / (d + 1L))\n\t\t};\n\t\tx\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "harmoniousNumber",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _harmoniousNumber_2(_d, 25n);
  }, ["d"]),
  "{ :d |\n\t\td.harmoniousNumber(25L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "harmoniousNumber",
  ["d"],
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _harmoniousNumber_2(_d, 25n);
  }, ["d"]),
  "{ :d |\n\t\td.harmoniousNumber(25L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "hofstadterQSequence",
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
            return _plusSign_2(
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 1n)))),
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 2n)))),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _collect_2(_to_2(1n, _self), _f_1);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n <= 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tf(n - f(n - 1L)) + f(n - f(n - 2L))\n\t\t\t}\n\t\t}.memoize(true);\n\t\t1.to(self).collect(f/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "hofstadterQSequence",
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
            return _plusSign_2(
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 1n)))),
              _f_1(_hyphenMinus_2(_n, _f_1(_hyphenMinus_2(_n, 2n)))),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _collect_2(_to_2(1n, _self), _f_1);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n <= 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tf(n - f(n - 1L)) + f(n - f(n - 2L))\n\t\t\t}\n\t\t}.memoize(true);\n\t\t1.to(self).collect(f/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "inventorySequence",
  ["terms"],
  sl.annotateFunction(function (_terms) {
    /* Statements */
    let _number = 0n;
    let _answer = [0n];
    let _inventory = _Multiset_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      2n,
      _terms,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _count = _occurrencesOf_2(_inventory, _number);
        _number = _if_3(
          _equalsSign_2(_count, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_number, 1n);
          }, []),
        );
        _addInPlace_2(_answer, _count);
        return _addInPlace_2(_inventory, _count);
      }, ["n"]),
    );
    return _answer;
  }, ["terms"]),
  "{ :terms |\n\t\tlet number = 0L;\n\t\tlet answer = [0L];\n\t\tlet inventory = Multiset([0L], ==);\n\t\t2L.toDo(terms) { :n |\n\t\t\tlet count = inventory.occurrencesOf(number);\n\t\t\tnumber := (count = 0L).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tnumber + 1L\n\t\t\t};\n\t\t\tanswer.add!(count);\n\t\t\tinventory.add!(count)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "inventorySequence",
  ["terms"],
  sl.annotateFunction(function (_terms) {
    /* Statements */
    let _number = 0n;
    let _answer = [0n];
    let _inventory = _Multiset_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      2n,
      _terms,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _count = _occurrencesOf_2(_inventory, _number);
        _number = _if_3(
          _equalsSign_2(_count, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_number, 1n);
          }, []),
        );
        _addInPlace_2(_answer, _count);
        return _addInPlace_2(_inventory, _count);
      }, ["n"]),
    );
    return _answer;
  }, ["terms"]),
  "{ :terms |\n\t\tlet number = 0L;\n\t\tlet answer = [0L];\n\t\tlet inventory = Multiset([0L], ==);\n\t\t2L.toDo(terms) { :n |\n\t\t\tlet count = inventory.occurrencesOf(number);\n\t\t\tnumber := (count = 0L).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tnumber + 1L\n\t\t\t};\n\t\t\tanswer.add!(count);\n\t\t\tinventory.add!(count)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isHarshadNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _divisible_2(_self, _sum_1(_integerDigits_2(_self, _base)));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.divisible(\n\t\t\tself.integerDigits(base).sum\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isHarshadNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _divisible_2(_self, _sum_1(_integerDigits_2(_self, _base)));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.divisible(\n\t\t\tself.integerDigits(base).sum\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isHarshadNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isHarshadNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isHarshadNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isHarshadNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isHarshadNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isHarshadNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isPoliteNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPowerOfTwo_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositive & {\n\t\t\tself.isPowerOfTwo.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isPoliteNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPowerOfTwo_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositive & {\n\t\t\tself.isPowerOfTwo.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isPracticalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _product = 1n;
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _greaterThanSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _factors = _factorInteger_1(_n);
            let __SplVar3 = _assertIsOfSize_2(_transpose_1(_factors), 2n);
            let _p = _at_2(__SplVar3, 1n);
            let _e = _at_2(__SplVar3, 2n);
            let _i = 1n;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _ok,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_i, _size_1(_p));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSign_2(
                    _at_2(_p, _i),
                    _plusSign_2(1n, _divisorSigma_2(1n, _product)),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ok = false;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _product = _asterisk_2(
                      _product,
                      _circumflexAccent_2(_at_2(_p, _i), _at_2(_e, _i)),
                    );
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
              }, []),
            );
            return _ok;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet product = 1;\n\t\t(\n\t\t\tn < 1 | {\n\t\t\t\tn > 1 & {\n\t\t\t\t\tn.isOdd\n\t\t\t\t}\n\t\t\t}\n\t\t).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t(n = 1).if {\n\t\t\t\ttrue\n\t\t\t} {\n\t\t\t\tlet factors = factorInteger(n);\n\t\t\t\tlet [p, e] = factors.transpose;\n\t\t\t\tlet i = 1;\n\t\t\t\tlet ok = true;\n\t\t\t\t{\n\t\t\t\t\tok & {\n\t\t\t\t\t\ti <= p.size\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\t(p[i] > (1 + divisorSigma(1, product))).if {\n\t\t\t\t\t\tok := false\n\t\t\t\t\t} {\n\t\t\t\t\t\tproduct := product * (p[i] ^ e[i]);\n\t\t\t\t\t\ti := i + 1\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tok\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isPracticalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _product = 1n;
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _greaterThanSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _factors = _factorInteger_1(_n);
            let __SplVar3 = _assertIsOfSize_2(_transpose_1(_factors), 2n);
            let _p = _at_2(__SplVar3, 1n);
            let _e = _at_2(__SplVar3, 2n);
            let _i = 1n;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _ok,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_i, _size_1(_p));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSign_2(
                    _at_2(_p, _i),
                    _plusSign_2(1n, _divisorSigma_2(1n, _product)),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ok = false;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _product = _asterisk_2(
                      _product,
                      _circumflexAccent_2(_at_2(_p, _i), _at_2(_e, _i)),
                    );
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
              }, []),
            );
            return _ok;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet product = 1;\n\t\t(\n\t\t\tn < 1 | {\n\t\t\t\tn > 1 & {\n\t\t\t\t\tn.isOdd\n\t\t\t\t}\n\t\t\t}\n\t\t).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t(n = 1).if {\n\t\t\t\ttrue\n\t\t\t} {\n\t\t\t\tlet factors = factorInteger(n);\n\t\t\t\tlet [p, e] = factors.transpose;\n\t\t\t\tlet i = 1;\n\t\t\t\tlet ok = true;\n\t\t\t\t{\n\t\t\t\t\tok & {\n\t\t\t\t\t\ti <= p.size\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\t(p[i] > (1 + divisorSigma(1, product))).if {\n\t\t\t\t\t\tok := false\n\t\t\t\t\t} {\n\t\t\t\t\t\tproduct := product * (p[i] ^ e[i]);\n\t\t\t\t\t\ti := i + 1\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tok\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isPureCollatzNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _exclamationMarkEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _noneSatisfy_2(
          _to_2(0n, _m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _includes_2(_collatzSequence_1(_i), _n);
          }, ["i"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n != 2) & {\n\t\t\tlet m = n - 1;\n\t\t\t0.to(m).noneSatisfy { :i |\n\t\t\t\ti.collatzSequence.includes(n)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isPureCollatzNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _exclamationMarkEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _noneSatisfy_2(
          _to_2(0n, _m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _includes_2(_collatzSequence_1(_i), _n);
          }, ["i"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n != 2) & {\n\t\t\tlet m = n - 1;\n\t\t\t0.to(m).noneSatisfy { :i |\n\t\t\t\ti.collatzSequence.includes(n)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "jacobsthalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(2n, _n), _circumflexAccent_2(-1n, _n)),
      3n,
    );
  }, ["n"]),
  "{ :n |\n\t\t((2 ^ n) - (-1 ^ n)) / 3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "jacobsthalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(2n, _n), _circumflexAccent_2(-1n, _n)),
      3n,
    );
  }, ["n"]),
  "{ :n |\n\t\t((2 ^ n) - (-1 ^ n)) / 3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "josephusProblem",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fromDigits_2(_rotateLeft_2(_integerDigits_2(_n, 2n), 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _mod_2(
              _plusSign_2(_josephusProblem_2(_hyphenMinus_2(_n, 1n), _k), _k),
              _n,
            );
            return _if_3(
              _exclamationMarkEqualsSign_2(_m, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _m;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 2).if {\n\t\t\tfromDigits(rotateLeft(integerDigits(n, 2), 1), 2)\n\t\t} {\n\t\t\t(n <= 1).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tlet m = mod(josephusProblem(n - 1, k) + k, n);\n\t\t\t\t(m != 0).if {\n\t\t\t\t\tm\n\t\t\t\t} {\n\t\t\t\t\tn\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "josephusProblem",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _fromDigits_2(_rotateLeft_2(_integerDigits_2(_n, 2n), 1n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _mod_2(
              _plusSign_2(_josephusProblem_2(_hyphenMinus_2(_n, 1n), _k), _k),
              _n,
            );
            return _if_3(
              _exclamationMarkEqualsSign_2(_m, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _m;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 2).if {\n\t\t\tfromDigits(rotateLeft(integerDigits(n, 2), 1), 2)\n\t\t} {\n\t\t\t(n <= 1).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tlet m = mod(josephusProblem(n - 1, k) + k, n);\n\t\t\t\t(m != 0).if {\n\t\t\t\t\tm\n\t\t\t\t} {\n\t\t\t\t\tn\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "josephusSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _z = [];
    _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _y = _rotateLeft_2(_x, _k);
        _addInPlace_2(_z, _removeLastInPlace_1(_y));
        return _y;
      }, ["x"]),
      _listRange_2(1n, _n),
      _n,
    );
    return _z;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet z = [];\n\t\t{ :x |\n\t\t\tlet y = x.rotateLeft(k);\n\t\t\tz.add!(y.removeLast!);\n\t\t\ty\n\t\t}.iterate([1 .. n], n);\n\t\tz\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "josephusSequence",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _z = [];
    _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _y = _rotateLeft_2(_x, _k);
        _addInPlace_2(_z, _removeLastInPlace_1(_y));
        return _y;
      }, ["x"]),
      _listRange_2(1n, _n),
      _n,
    );
    return _z;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet z = [];\n\t\t{ :x |\n\t\t\tlet y = x.rotateLeft(k);\n\t\t\tz.add!(y.removeLast!);\n\t\t\ty\n\t\t}.iterate([1 .. n], n);\n\t\tz\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "jugglerMap",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isqrt_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _cube_1(_n);
            return _isqrt_1(_m);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "jugglerMap: not small integer");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isIntegerValuedNumber.if {\n\t\t\tn.isEven.if {\n\t\t\t\tn.isqrt\n\t\t\t} {\n\t\t\t\tlet m = n.cube;\n\t\t\t\tm.isqrt\n\t\t\t}\n\t\t} {\n\t\t\tn.error('jugglerMap: not small integer')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "jugglerMap",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isqrt_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _cube_1(_n);
            return _isqrt_1(_m);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "jugglerMap: not small integer");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isIntegerValuedNumber.if {\n\t\t\tn.isEven.if {\n\t\t\t\tn.isqrt\n\t\t\t} {\n\t\t\t\tlet m = n.cube;\n\t\t\t\tm.isqrt\n\t\t\t}\n\t\t} {\n\t\t\tn.error('jugglerMap: not small integer')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "jugglerSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _self;
        let _a = [_n];
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_n, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _n = _jugglerMap_1(_n);
            _ifFalse_2(
              _isFinite_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_self, "jugglerSequence: not finite", [_n]);
              }, []),
            );
            return _addInPlace_2(_a, _n);
          }, []),
        );
        return _a;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 1).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet n = self;\n\t\t\tlet a = [n];\n\t\t\t{ n != 1 }.whileTrue {\n\t\t\t\tn := n.jugglerMap;\n\t\t\t\tn.isFinite.ifFalse {\n\t\t\t\t\tself.error('jugglerSequence: not finite', [n])\n\t\t\t\t};\n\t\t\t\ta.add!(n)\n\t\t\t};\n\t\t\ta\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "jugglerSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _self;
        let _a = [_n];
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_n, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _n = _jugglerMap_1(_n);
            _ifFalse_2(
              _isFinite_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_self, "jugglerSequence: not finite", [_n]);
              }, []),
            );
            return _addInPlace_2(_a, _n);
          }, []),
        );
        return _a;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 1).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet n = self;\n\t\t\tlet a = [n];\n\t\t\t{ n != 1 }.whileTrue {\n\t\t\t\tn := n.jugglerMap;\n\t\t\t\tn.isFinite.ifFalse {\n\t\t\t\t\tself.error('jugglerSequence: not finite', [n])\n\t\t\t\t};\n\t\t\t\ta.add!(n)\n\t\t\t};\n\t\t\ta\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarMap",
  ["self", "base", "fixedLength"],
  sl.annotateFunction(function (_self, _base, _fixedLength) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    _ifNotNil_2(
      _fixedLength,
      sl.annotateFunction(function () {
        /* Statements */
        return _d = _padLeft_3(_d, [_fixedLength], 0n);
      }, []),
    );
    return _hyphenMinus_2(
      _fromDigits_2(_sort_2(_d, _isGreater_2), _base),
      _fromDigits_2(_sort_2(_d, _isLess_2), _base),
    );
  }, ["self", "base", "fixedLength"]),
  "{ :self :base :fixedLength |\n\t\tlet d = self.integerDigits(base);\n\t\tfixedLength.ifNotNil {\n\t\t\td := d.padLeft([fixedLength], 0L)\n\t\t};\n\t\td.sort(isGreater/2).fromDigits(base) - d.sort(isLess/2).fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarMap",
  ["self", "base", "fixedLength"],
  sl.annotateFunction(function (_self, _base, _fixedLength) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    _ifNotNil_2(
      _fixedLength,
      sl.annotateFunction(function () {
        /* Statements */
        return _d = _padLeft_3(_d, [_fixedLength], 0n);
      }, []),
    );
    return _hyphenMinus_2(
      _fromDigits_2(_sort_2(_d, _isGreater_2), _base),
      _fromDigits_2(_sort_2(_d, _isLess_2), _base),
    );
  }, ["self", "base", "fixedLength"]),
  "{ :self :base :fixedLength |\n\t\tlet d = self.integerDigits(base);\n\t\tfixedLength.ifNotNil {\n\t\t\td := d.padLeft([fixedLength], 0L)\n\t\t};\n\t\td.sort(isGreater/2).fromDigits(base) - d.sort(isLess/2).fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarMap",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarMap_3(_self, _base, null);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.kaprekarMap(base, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarMap",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarMap_3(_self, _base, null);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.kaprekarMap(base, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarMap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarMap_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.kaprekarMap(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarMap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarMap_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.kaprekarMap(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarSequence",
  ["self", "base", "fixedLength"],
  sl.annotateFunction(function (_self, _base, _fixedLength) {
    /* Statements */
    let _answer = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_answer, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _self);
        return _self = _kaprekarMap_3(_self, _base, _fixedLength);
      }, []),
    );
    return _answer;
  }, ["self", "base", "fixedLength"]),
  "{ :self :base :fixedLength |\n\t\tlet answer = [];\n\t\t{\n\t\t\tanswer.includes(self)\n\t\t}.whileFalse {\n\t\t\tanswer.add!(self);\n\t\t\tself := self.kaprekarMap(base, fixedLength)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarSequence",
  ["self", "base", "fixedLength"],
  sl.annotateFunction(function (_self, _base, _fixedLength) {
    /* Statements */
    let _answer = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_answer, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _self);
        return _self = _kaprekarMap_3(_self, _base, _fixedLength);
      }, []),
    );
    return _answer;
  }, ["self", "base", "fixedLength"]),
  "{ :self :base :fixedLength |\n\t\tlet answer = [];\n\t\t{\n\t\t\tanswer.includes(self)\n\t\t}.whileFalse {\n\t\t\tanswer.add!(self);\n\t\t\tself := self.kaprekarMap(base, fixedLength)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarSequence",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarSequence_3(_self, _base, null);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.kaprekarSequence(base, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarSequence",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _kaprekarSequence_3(_self, _base, null);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.kaprekarSequence(base, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kaprekarSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarSequence_3(_self, 10n, null);
  }, ["self"]),
  "{ :self |\n\t\tself.kaprekarSequence(10L, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kaprekarSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _kaprekarSequence_3(_self, 10n, null);
  }, ["self"]),
  "{ :self |\n\t\tself.kaprekarSequence(10L, nil)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kolakoskiSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = [1n, 2n, 2n];
    return _take_2(
      _injectInto_3(
        _listRange_2(3n, _n),
        _a,
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          return _plusSignPlusSign_2(
            _i,
            _List_2(_at_2(_i, _j), _mod_3(_j, 2n, 1n)),
          );
        }, ["i", "j"]),
      ),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = [1L 2L 2L];\n\t\t[3L .. n].injectInto(a) { :i :j |\n\t\t\ti ++ List(i[j], mod(j, 2L, 1L))\n\t\t}.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kolakoskiSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = [1n, 2n, 2n];
    return _take_2(
      _injectInto_3(
        _listRange_2(3n, _n),
        _a,
        sl.annotateFunction(function (_i, _j) {
          /* Statements */
          return _plusSignPlusSign_2(
            _i,
            _List_2(_at_2(_i, _j), _mod_3(_j, 2n, 1n)),
          );
        }, ["i", "j"]),
      ),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet a = [1L 2L 2L];\n\t\t[3L .. n].injectInto(a) { :i :j |\n\t\t\ti ++ List(i[j], mod(j, 2L, 1L))\n\t\t}.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kolakoskiSequence",
  ["k", "s"],
  sl.annotateFunction(function (_k, _s) {
    /* Statements */
    let _n = _size_1(_s);
    let _a = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_a), _k);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _plusSign_2(_percentSign_2(_hyphenMinus_2(_i, 1n), _n), 1n);
        let _u = _if_3(
          _greaterThanSign_2(_i, _size_1(_a)),
          sl.annotateFunction(function () {
            /* Statements */
            return _s;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
        );
        let _m = _at_2(_u, _i);
        _a = _plusSignPlusSign_2(_a, _List_2(_m, _at_2(_s, _j)));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _if_3(
      _equalsSign_2(_size_1(_a), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _take_2(_a, _k);
      }, []),
    );
  }, ["k", "s"]),
  "{ :k :s |\n\t\tlet n = s.size;\n\t\tlet a = [];\n\t\tlet i = 1L;\n\t\t{\n\t\t\ta.size < k\n\t\t}.whileTrue {\n\t\t\tlet j = (i - 1L) % n + 1L;\n\t\t\tlet u = (i > a.size).if { s } { a };\n\t\t\tlet m = u[i];\n\t\t\ta := a ++ List(m, s[j]);\n\t\t\ti := i + 1L\n\t\t};\n\t\t(a.size = k).if {\n\t\t\ta\n\t\t} {\n\t\t\ta.take(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kolakoskiSequence",
  ["k", "s"],
  sl.annotateFunction(function (_k, _s) {
    /* Statements */
    let _n = _size_1(_s);
    let _a = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_a), _k);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _plusSign_2(_percentSign_2(_hyphenMinus_2(_i, 1n), _n), 1n);
        let _u = _if_3(
          _greaterThanSign_2(_i, _size_1(_a)),
          sl.annotateFunction(function () {
            /* Statements */
            return _s;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
        );
        let _m = _at_2(_u, _i);
        _a = _plusSignPlusSign_2(_a, _List_2(_m, _at_2(_s, _j)));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _if_3(
      _equalsSign_2(_size_1(_a), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _take_2(_a, _k);
      }, []),
    );
  }, ["k", "s"]),
  "{ :k :s |\n\t\tlet n = s.size;\n\t\tlet a = [];\n\t\tlet i = 1L;\n\t\t{\n\t\t\ta.size < k\n\t\t}.whileTrue {\n\t\t\tlet j = (i - 1L) % n + 1L;\n\t\t\tlet u = (i > a.size).if { s } { a };\n\t\t\tlet m = u[i];\n\t\t\ta := a ++ List(m, s[j]);\n\t\t\ti := i + 1L\n\t\t};\n\t\t(a.size = k).if {\n\t\t\ta\n\t\t} {\n\t\t\ta.take(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "lookAndSay",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _collectCatenate_2(
      _split_2(_integerDigits_2(_n, _b), _isEqual_2),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return [_size_1(_x), _first_1(_x)];
      }, ["x"]),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tn.integerDigits(b)\n\t\t.split(isEqual/2)\n\t\t.collectCatenate { :x |\n\t\t\t[x.size, x.first]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "lookAndSay",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _collectCatenate_2(
      _split_2(_integerDigits_2(_n, _b), _isEqual_2),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return [_size_1(_x), _first_1(_x)];
      }, ["x"]),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tn.integerDigits(b)\n\t\t.split(isEqual/2)\n\t\t.collectCatenate { :x |\n\t\t\t[x.size, x.first]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "lookAndSay",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lookAndSay_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.lookAndSay(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "lookAndSay",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lookAndSay_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.lookAndSay(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "lookAndSaySequence",
  ["m", "k"],
  sl.annotateFunction(function (_m, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _nestList_3(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _collectCatenate_2(
                _split_2(_n, _isEqual_2),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return [_size_1(_x), _first_1(_x)];
                }, ["x"]),
              );
            }, ["n"]),
            [1n],
            _hyphenMinus_2(_m, 1n),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "LS",
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(_to_2(0n, _hyphenMinus_2(_m, 1n)), _lookAndSay_1);
        }, []),
      ),
    ]);
  }, ["m", "k"]),
  "{ :m :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tn.split(isEqual/2)\n\t\t\t\t\t\t.collectCatenate { :x |\n\t\t\t\t\t\t\t[x.size, x.first]\n\t\t\t\t\t\t}\n\t\t\t\t\t}.nestList([1L], m - 1L)\n\t\t\t\t},\n\t\t\t\t'LS' -> {\n\t\t\t\t\t0L.to(m - 1L).collect(lookAndSay/1)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "lookAndSaySequence",
  ["m", "k"],
  sl.annotateFunction(function (_m, _k) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          return _nestList_3(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _collectCatenate_2(
                _split_2(_n, _isEqual_2),
                sl.annotateFunction(function (_x) {
                  /* Statements */
                  return [_size_1(_x), _first_1(_x)];
                }, ["x"]),
              );
            }, ["n"]),
            [1n],
            _hyphenMinus_2(_m, 1n),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "LS",
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(_to_2(0n, _hyphenMinus_2(_m, 1n)), _lookAndSay_1);
        }, []),
      ),
    ]);
  }, ["m", "k"]),
  "{ :m :k |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tn.split(isEqual/2)\n\t\t\t\t\t\t.collectCatenate { :x |\n\t\t\t\t\t\t\t[x.size, x.first]\n\t\t\t\t\t\t}\n\t\t\t\t\t}.nestList([1L], m - 1L)\n\t\t\t\t},\n\t\t\t\t'LS' -> {\n\t\t\t\t\t0L.to(m - 1L).collect(lookAndSay/1)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "mallowsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      3n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 2n))),
            _at_2(_a, _hyphenMinus_2(_i, _at_2(_a, _hyphenMinus_2(_i, 2n)))),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n, 1);\n\t\t3.toDo(n) { :i |\n\t\t\ta[i] := a[a[i - 2]] + a[i - a[i - 2]]\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "mallowsSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _List_2(_n, 1n);
    _toDo_3(
      3n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _i,
          _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_i, 2n))),
            _at_2(_a, _hyphenMinus_2(_i, _at_2(_a, _hyphenMinus_2(_i, 2n)))),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet a = List(n, 1);\n\t\t3.toDo(n) { :i |\n\t\t\ta[i] := a[a[i - 2]] + a[i - a[i - 2]]\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "mersennePrimeExponent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(
      _Integer_1([
        2n,
        3n,
        5n,
        7n,
        13n,
        17n,
        19n,
        31n,
        61n,
        89n,
        107n,
        127n,
        521n,
        607n,
        1279n,
        2203n,
        2281n,
        3217n,
        4253n,
        4423n,
        9689n,
        9941n,
        11213n,
        19937n,
        21701n,
        23209n,
        44497n,
        86243n,
        110503n,
        132049n,
        216091n,
        756839n,
        859433n,
        1257787n,
        1398269n,
        2976221n,
        3021377n,
        6972593n,
        13466917n,
        20996011n,
        24036583n,
        25964951n,
        30402457n,
        32582657n,
        37156667n,
        42643801n,
        43112609n,
        57885161n,
        74207281n,
        77232917n,
      ]),
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\tInteger[\n\t\t\t2 3 5 7 13 17 19 31 61 89\n\t\t\t107 127 521 607 1279 2203 2281 3217 4253 4423\n\t\t\t9689 9941 11213 19937 21701 23209 44497 86243 110503 132049\n\t\t\t216091 756839 859433 1257787 1398269 2976221 3021377 6972593 13466917 20996011\n\t\t\t24036583 25964951 30402457 32582657 37156667 42643801 43112609 57885161 74207281 77232917\n\t\t].at(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "mersennePrimeExponent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(
      _Integer_1([
        2n,
        3n,
        5n,
        7n,
        13n,
        17n,
        19n,
        31n,
        61n,
        89n,
        107n,
        127n,
        521n,
        607n,
        1279n,
        2203n,
        2281n,
        3217n,
        4253n,
        4423n,
        9689n,
        9941n,
        11213n,
        19937n,
        21701n,
        23209n,
        44497n,
        86243n,
        110503n,
        132049n,
        216091n,
        756839n,
        859433n,
        1257787n,
        1398269n,
        2976221n,
        3021377n,
        6972593n,
        13466917n,
        20996011n,
        24036583n,
        25964951n,
        30402457n,
        32582657n,
        37156667n,
        42643801n,
        43112609n,
        57885161n,
        74207281n,
        77232917n,
      ]),
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\tInteger[\n\t\t\t2 3 5 7 13 17 19 31 61 89\n\t\t\t107 127 521 607 1279 2203 2281 3217 4253 4423\n\t\t\t9689 9941 11213 19937 21701 23209 44497 86243 110503 132049\n\t\t\t216091 756839 859433 1257787 1398269 2976221 3021377 6972593 13466917 20996011\n\t\t\t24036583 25964951 30402457 32582657 37156667 42643801 43112609 57885161 74207281 77232917\n\t\t].at(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "moserDeBruijnSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _fromDigits_2(_riffle_2(_integerDigits_2(_n, 2n), [0n]), 2n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tn.integerDigits(2L).riffle([0L]).fromDigits(2L)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "moserDeBruijnSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _fromDigits_2(_riffle_2(_integerDigits_2(_n, 2n), [0n]), 2n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tn.integerDigits(2L).riffle([0L]).fromDigits(2L)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "motzkinNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_motzkinSequence_1(_k));
  }, ["k"]),
  "{ :k |\n\t\tk.motzkinSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "motzkinNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_motzkinSequence_1(_k));
  }, ["k"]),
  "{ :k |\n\t\tk.motzkinSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "motzkinSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 1n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _plusSign_2(_asterisk_2(2n, _n), 1n),
          _plusSign_2(_n, 2n),
        );
        let _b = _solidus_2(
          _hyphenMinus_2(_asterisk_2(3n, _n), 3n),
          _plusSign_2(_n, 2n),
        );
        let _c = _plusSign_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
  "{ :k |\n\t\tlet s = [1L, 1L];\n\t\t2L.toDo(k - 1L) { :n |\n\t\t\tlet a = ((2L * n) + 1L) / (n + 2L);\n\t\t\tlet b = ((3L * n) - 3L) / (n + 2L);\n\t\t\tlet c = (a * s[n]) + (b * s[n - 1L]);\n\t\t\ts.add!(\n\t\t\t\tInteger(c)\n\t\t\t)\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "motzkinSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 1n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _plusSign_2(_asterisk_2(2n, _n), 1n),
          _plusSign_2(_n, 2n),
        );
        let _b = _solidus_2(
          _hyphenMinus_2(_asterisk_2(3n, _n), 3n),
          _plusSign_2(_n, 2n),
        );
        let _c = _plusSign_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
  "{ :k |\n\t\tlet s = [1L, 1L];\n\t\t2L.toDo(k - 1L) { :n |\n\t\t\tlet a = ((2L * n) + 1L) / (n + 2L);\n\t\t\tlet b = ((3L * n) - 3L) / (n + 2L);\n\t\t\tlet c = (a * s[n]) + (b * s[n - 1L]);\n\t\t\ts.add!(\n\t\t\t\tInteger(c)\n\t\t\t)\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "narayanaSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [1n, 1n, 1n];
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 1n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [1L 1L 1L];\n\t\t4L.toDo(self) { :i |\n\t\t\tanswer.add!(answer[i - 1L] + answer[i - 3L])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "narayanaSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [1n, 1n, 1n];
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 1n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [1L 1L 1L];\n\t\t4L.toDo(self) { :i |\n\t\t\tanswer.add!(answer[i - 1L] + answer[i - 3L])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "noergaardInfinitySequence",
  ["self", "variant"],
  sl.annotateFunction(function (_self, _variant) {
    /* Statements */
    return _caseOf_2(_variant, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 2n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(
                      _f_1(_solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                      1n,
                    );
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 1n);
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "C",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 3n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-2n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Z",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _f_1(_solidusSolidus_2(_n, 4n));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 4n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-1n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 3n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(2n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
    ]);
  }, ["self", "variant"]),
  "{ :self :variant |\n\t\tvariant.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } -> { 0L },\n\t\t\t\t\t\t\t{ n % 2L = 0L } -> { 0L - f(n // 2L) },\n\t\t\t\t\t\t\t{ n % 2L = 1L } -> { f((n - 1L) // 2L) + 1L }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 3L = 0L } -> { 0L - f(n // 3L) },\n\t\t\t\t\t\t\t{ n % 3L = 1L } -> { f(n // 3L) - 2L },\n\t\t\t\t\t\t\t{ n % 3L = 2L } -> { f(n // 3L) - 1L }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'C' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 3 = 0L } -> { 0L - f(n // 3L) },\n\t\t\t\t\t\t\t{ n % 3 = 1L } -> { f(n // 3L) - 3L },\n\t\t\t\t\t\t\t{ n % 3 = 2L } -> { -2L - f(n // 3L) }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'Z' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 4 = 0L } -> { f(n // 4L) },\n\t\t\t\t\t\t\t{ n % 4 = 1L } -> { f(n // 4L) - 2L },\n\t\t\t\t\t\t\t{ n % 4 = 2L } -> { -1L - f(n // 4L) },\n\t\t\t\t\t\t\t{ n % 4 = 3L } -> { 2L + f(n // 4L) }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "noergaardInfinitySequence",
  ["self", "variant"],
  sl.annotateFunction(function (_self, _variant) {
    /* Statements */
    return _caseOf_2(_variant, [
      _hyphenMinusGreaterThanSign_2(
        "A",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 2n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 2n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(
                      _f_1(_solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                      1n,
                    );
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "B",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 1n);
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "C",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(0n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 3n)), 3n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 3n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-2n, _f_1(_solidusSolidus_2(_n, 3n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Z",
        sl.annotateFunction(function () {
          /* Statements */
          let _f_1 = _memoize_2(
            sl.annotateFunction(function (_n) {
              /* Statements */
              return _which_1([
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_n, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0n;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _f_1(_solidusSolidus_2(_n, 4n));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_f_1(_solidusSolidus_2(_n, 4n)), 2n);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 2n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(-1n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_n, 4n), 3n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(2n, _f_1(_solidusSolidus_2(_n, 4n)));
                  }, []),
                ),
              ]);
            }, ["n"]),
            true,
          );
          sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
          return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _f_1);
        }, []),
      ),
    ]);
  }, ["self", "variant"]),
  "{ :self :variant |\n\t\tvariant.caseOf(\n\t\t\t[\n\t\t\t\t'A' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } -> { 0L },\n\t\t\t\t\t\t\t{ n % 2L = 0L } -> { 0L - f(n // 2L) },\n\t\t\t\t\t\t\t{ n % 2L = 1L } -> { f((n - 1L) // 2L) + 1L }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'B' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 3L = 0L } -> { 0L - f(n // 3L) },\n\t\t\t\t\t\t\t{ n % 3L = 1L } -> { f(n // 3L) - 2L },\n\t\t\t\t\t\t\t{ n % 3L = 2L } -> { f(n // 3L) - 1L }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'C' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 3 = 0L } -> { 0L - f(n // 3L) },\n\t\t\t\t\t\t\t{ n % 3 = 1L } -> { f(n // 3L) - 3L },\n\t\t\t\t\t\t\t{ n % 3 = 2L } -> { -2L - f(n // 3L) }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t},\n\t\t\t\t'Z' -> {\n\t\t\t\t\tlet f/1 = { :n |\n\t\t\t\t\t\t[\n\t\t\t\t\t\t\t{ n = 0L } ->  { 0L },\n\t\t\t\t\t\t\t{ n % 4 = 0L } -> { f(n // 4L) },\n\t\t\t\t\t\t\t{ n % 4 = 1L } -> { f(n // 4L) - 2L },\n\t\t\t\t\t\t\t{ n % 4 = 2L } -> { -1L - f(n // 4L) },\n\t\t\t\t\t\t\t{ n % 4 = 3L } -> { 2L + f(n // 4L) }\n\t\t\t\t\t\t].which\n\t\t\t\t\t}.memoize(true);\n\t\t\t\t\t0L.toCollect(self - 1L, f/1)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "noergaardInfinitySequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _noergaardInfinitySequence_2(_self, "A");
  }, ["self"]),
  "{ :self |\n\t\tself.noergaardInfinitySequence('A')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "noergaardInfinitySequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _noergaardInfinitySequence_2(_self, "A");
  }, ["self"]),
  "{ :self |\n\t\tself.noergaardInfinitySequence('A')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "noergaardRhythmicInfinitySystem",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _z = [3n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _z,
          _fibonacci_1(
            _plusSign_2(
              _size_1(_split_2(_integerDigits_2(_i, 2n), _isEqual_2)),
              4n,
            ),
          ),
        );
      }, ["i"]),
    );
    return _z;
  }, ["n"]),
  "{ :n |\n\t\tlet z = [3L];\n\t\t1L.toDo(n - 1L) { :i |\n\t\t\tz.add!(\n\t\t\t\t(\n\t\t\t\t\ti.integerDigits(2L)\n\t\t\t\t\t.split(isEqual/2)\n\t\t\t\t\t.size + 4L\n\t\t\t\t).fibonacci\n\t\t\t)\n\t\t};\n\t\tz\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "noergaardRhythmicInfinitySystem",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _z = [3n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _z,
          _fibonacci_1(
            _plusSign_2(
              _size_1(_split_2(_integerDigits_2(_i, 2n), _isEqual_2)),
              4n,
            ),
          ),
        );
      }, ["i"]),
    );
    return _z;
  }, ["n"]),
  "{ :n |\n\t\tlet z = [3L];\n\t\t1L.toDo(n - 1L) { :i |\n\t\t\tz.add!(\n\t\t\t\t(\n\t\t\t\t\ti.integerDigits(2L)\n\t\t\t\t\t.split(isEqual/2)\n\t\t\t\t\t.size + 4L\n\t\t\t\t).fibonacci\n\t\t\t)\n\t\t};\n\t\tz\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "padovanSequence",
  ["self", "initial"],
  sl.annotateFunction(function (_self, _initial) {
    /* Statements */
    let _answer = _copy_1(_initial);
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 2n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "initial"]),
  "{ :self :initial |\n\t\tlet answer = initial.copy;\n\t\t4L.toDo(self) { :i |\n\t\t\tanswer.add!(answer[i - 2L] + answer[i - 3L])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "padovanSequence",
  ["self", "initial"],
  sl.annotateFunction(function (_self, _initial) {
    /* Statements */
    let _answer = _copy_1(_initial);
    _toDo_3(
      4n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _plusSign_2(
            _at_2(_answer, _hyphenMinus_2(_i, 2n)),
            _at_2(_answer, _hyphenMinus_2(_i, 3n)),
          ),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "initial"]),
  "{ :self :initial |\n\t\tlet answer = initial.copy;\n\t\t4L.toDo(self) { :i |\n\t\t\tanswer.add!(answer[i - 2L] + answer[i - 3L])\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "padovanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 1n, 1n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([1L 1L 1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "padovanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 1n, 1n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([1L 1L 1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "periodDoublingSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _ceiling_1(_log_2(_n, 2n));
    return _first_2(
      _last_1(
        _substitutionSystem_3(
          [
            _hyphenMinusGreaterThanSign_2(0n, [0n, 1n]),
            _hyphenMinusGreaterThanSign_2(1n, [0n, 0n]),
          ],
          [0n, 1n],
          _k,
        ),
      ),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.log(2L).ceiling;\n\t\t[\n\t\t\t0L -> [0L 1L],\n\t\t\t1L -> [0L 0L]\n\t\t].substitutionSystem([0L 1L], k)\n\t\t.last\n\t\t.first(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "periodDoublingSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _ceiling_1(_log_2(_n, 2n));
    return _first_2(
      _last_1(
        _substitutionSystem_3(
          [
            _hyphenMinusGreaterThanSign_2(0n, [0n, 1n]),
            _hyphenMinusGreaterThanSign_2(1n, [0n, 0n]),
          ],
          [0n, 1n],
          _k,
        ),
      ),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.log(2L).ceiling;\n\t\t[\n\t\t\t0L -> [0L 1L],\n\t\t\t1L -> [0L 0L]\n\t\t].substitutionSystem([0L 1L], k)\n\t\t.last\n\t\t.first(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "perrinSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [3n, 0n, 2n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([3L 0L 2L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "perrinSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [3n, 0n, 2n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([3L 0L 2L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "pinnDSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(
              _a,
              _hyphenMinus_2(
                _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 2n))),
                1n,
              ),
            ),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n < 3L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\ta[a[n - 1L]] + a[n - a[n - 2L] - 1L]\n\t\t\t}\n\t\t};\n\t\ta[1L .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "pinnDSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_n, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _at_2(_a, _at_2(_a, _hyphenMinus_2(_n, 1n))),
            _at_2(
              _a,
              _hyphenMinus_2(
                _hyphenMinus_2(_n, _at_2(_a, _hyphenMinus_2(_n, 2n))),
                1n,
              ),
            ),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\tlet a = Map { :n |\n\t\t\t(n < 3L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\ta[a[n - 1L]] + a[n - a[n - 2L] - 1L]\n\t\t\t}\n\t\t};\n\t\ta[1L .. self]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "politeness",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _max_2(_hyphenMinus_2(_count_2(_divisors_1(_n), _isOdd_1), 1n), 0n);
  }, ["n"]),
  "{ :n |\n\t\t(n.divisors.count(isOdd/1) - 1L).max(0L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "politeness",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _max_2(_hyphenMinus_2(_count_2(_divisors_1(_n), _isOdd_1), 1n), 0n);
  }, ["n"]),
  "{ :n |\n\t\t(n.divisors.count(isOdd/1) - 1L).max(0L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "rationalUnrank",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _caseOf_2(_m, [
      _hyphenMinusGreaterThanSign_2(
        "Canonical",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(_oeisA020652_1(_n), _oeisA020653_1(_n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CalkinWilf",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(
            _sternBrocotNumber_1(_n),
            _sternBrocotNumber_1(_plusSign_2(_n, 1n)),
          );
        }, []),
      ),
    ]);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tm.caseOf(\n\t\t\t[\n\t\t\t\t'Canonical' -> {\n\t\t\t\t\tFraction(\n\t\t\t\t\t\tn.oeisA020652,\n\t\t\t\t\t\tn.oeisA020653\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'CalkinWilf' -> {\n\t\t\t\t\tFraction(\n\t\t\t\t\t\tn.sternBrocotNumber,\n\t\t\t\t\t\t(n + 1L).sternBrocotNumber\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "rationalUnrank",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _caseOf_2(_m, [
      _hyphenMinusGreaterThanSign_2(
        "Canonical",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(_oeisA020652_1(_n), _oeisA020653_1(_n));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CalkinWilf",
        sl.annotateFunction(function () {
          /* Statements */
          return _Fraction_2(
            _sternBrocotNumber_1(_n),
            _sternBrocotNumber_1(_plusSign_2(_n, 1n)),
          );
        }, []),
      ),
    ]);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tm.caseOf(\n\t\t\t[\n\t\t\t\t'Canonical' -> {\n\t\t\t\t\tFraction(\n\t\t\t\t\t\tn.oeisA020652,\n\t\t\t\t\t\tn.oeisA020653\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t'CalkinWilf' -> {\n\t\t\t\t\tFraction(\n\t\t\t\t\t\tn.sternBrocotNumber,\n\t\t\t\t\t\t(n + 1L).sternBrocotNumber\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "recamanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    let _seen = _Set_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      1n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _nextItem = _hyphenMinus_2(_at_2(_answer, _n), _n);
        _ifTrue_2(
          _verticalLine_2(
            _lessThanSignEqualsSign_2(_nextItem, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _includes_2(_seen, _nextItem);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _nextItem = _plusSign_2(_at_2(_answer, _n), _n);
          }, []),
        );
        _putInPlace_3(_answer, _plusSign_2(_n, 1n), _nextItem);
        return _includeInPlace_2(_seen, _nextItem);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self, 0L);\n\t\tlet seen = Set([0L], ==);\n\t\t1L.toDo(self - 1L) { :n |\n\t\t\tlet nextItem = answer[n] - n;\n\t\t\t(\n\t\t\t\t(nextItem <= 0L) | {\n\t\t\t\t\tseen.includes(nextItem)\n\t\t\t\t}\n\t\t\t).ifTrue {\n\t\t\t\tnextItem := answer[n] + n\n\t\t\t};\n\t\t\tanswer[n + 1L] := nextItem;\n\t\t\tseen.include!(nextItem)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "recamanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    let _seen = _Set_2([0n], _equalsSignEqualsSign_2);
    _toDo_3(
      1n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _nextItem = _hyphenMinus_2(_at_2(_answer, _n), _n);
        _ifTrue_2(
          _verticalLine_2(
            _lessThanSignEqualsSign_2(_nextItem, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _includes_2(_seen, _nextItem);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _nextItem = _plusSign_2(_at_2(_answer, _n), _n);
          }, []),
        );
        _putInPlace_3(_answer, _plusSign_2(_n, 1n), _nextItem);
        return _includeInPlace_2(_seen, _nextItem);
      }, ["n"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = List(self, 0L);\n\t\tlet seen = Set([0L], ==);\n\t\t1L.toDo(self - 1L) { :n |\n\t\t\tlet nextItem = answer[n] - n;\n\t\t\t(\n\t\t\t\t(nextItem <= 0L) | {\n\t\t\t\t\tseen.includes(nextItem)\n\t\t\t\t}\n\t\t\t).ifTrue {\n\t\t\t\tnextItem := answer[n] + n\n\t\t\t};\n\t\t\tanswer[n + 1L] := nextItem;\n\t\t\tseen.include!(nextItem)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "regularPaperfoldingSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _integerExponent_2(_a, 2n));
        let _c = _solidus_2(_hyphenMinus_2(_solidus_2(_a, _b), 1n), 2n);
        return _boole_1(_isEven_1(_c));
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet a = n + 1L;\n\t\t\tlet b = 2L ^ integerExponent(a, 2L);\n\t\t\tlet c = ((a / b) - 1L) / 2L;\n\t\t\tc.isEven.boole\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "regularPaperfoldingSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _plusSign_2(_n, 1n);
        let _b = _circumflexAccent_2(2n, _integerExponent_2(_a, 2n));
        let _c = _solidus_2(_hyphenMinus_2(_solidus_2(_a, _b), 1n), 2n);
        return _boole_1(_isEven_1(_c));
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tlet a = n + 1L;\n\t\t\tlet b = 2L ^ integerExponent(a, 2L);\n\t\t\tlet c = ((a / b) - 1L) / 2L;\n\t\t\tc.isEven.boole\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "repunit",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(_b, _n), 1n),
      _hyphenMinus_2(_b, 1n),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\t(b ^ n - 1L) / (b - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "repunit",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_circumflexAccent_2(_b, _n), 1n),
      _hyphenMinus_2(_b, 1n),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\t(b ^ n - 1L) / (b - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "rowlandsSequence",
  ["k", "m", "f/2"],
  sl.annotateFunction(function (_k, _m, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Block definition: _k, _m, _f_2",
    ); /* Statements */
    return _recurrenceTable_3(
      sl.annotateFunction(function (_a, _n) {
        /* Statements */
        return _plusSign_2(
          _at_2(_a, _hyphenMinus_2(_n, 1n)),
          _f_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), _n),
        );
      }, ["a", "n"]),
      [_k],
      _m,
    );
  }, ["k", "m", "f/2"]),
  "{ :k :m :f/2 |\n\t\t{ :a :n |\n\t\t\ta[n - 1L] + f(a[n - 1L], n)\n\t\t}.recurrenceTable([k], m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "rowlandsSequence",
  ["k", "m", "f/2"],
  sl.annotateFunction(function (_k, _m, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Block definition: _k, _m, _f_2",
    ); /* Statements */
    return _recurrenceTable_3(
      sl.annotateFunction(function (_a, _n) {
        /* Statements */
        return _plusSign_2(
          _at_2(_a, _hyphenMinus_2(_n, 1n)),
          _f_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), _n),
        );
      }, ["a", "n"]),
      [_k],
      _m,
    );
  }, ["k", "m", "f/2"]),
  "{ :k :m :f/2 |\n\t\t{ :a :n |\n\t\t\ta[n - 1L] + f(a[n - 1L], n)\n\t\t}.recurrenceTable([k], m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "rowlandsSequence",
  ["k", "m"],
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    return _rowlandsSequence_3(_k, _m, _gcd_2);
  }, ["k", "m"]),
  "{ :k :m |\n\t\trowlandsSequence(k, m, gcd/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "rowlandsSequence",
  ["k", "m"],
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    return _rowlandsSequence_3(_k, _m, _gcd_2);
  }, ["k", "m"]),
  "{ :k :m |\n\t\trowlandsSequence(k, m, gcd/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "schroderNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_schroderSequence_1(_k));
  }, ["k"]),
  "{ :k |\n\t\tk.schroderSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "schroderNumber",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _last_1(_schroderSequence_1(_k));
  }, ["k"]),
  "{ :k |\n\t\tk.schroderSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "schroderSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 2n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _hyphenMinus_2(_asterisk_2(6n, _n), 3n),
          _plusSign_2(_n, 1n),
        );
        let _b = _solidus_2(_hyphenMinus_2(_n, 2n), _plusSign_2(_n, 1n));
        let _c = _hyphenMinus_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
  "{ :k |\n\t\tlet s = [1L, 2L];\n\t\t2L.toDo(k - 1L) { :n |\n\t\t\tlet a = ((6L * n) - 3L) / (n + 1L);\n\t\t\tlet b = (n - 2L) / (n + 1L);\n\t\t\tlet c = (a * s[n]) - (b * s[n - 1]);\n\t\t\ts.add!(Integer(c))\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "schroderSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = [1n, 2n];
    _toDo_3(
      2n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _a = _solidus_2(
          _hyphenMinus_2(_asterisk_2(6n, _n), 3n),
          _plusSign_2(_n, 1n),
        );
        let _b = _solidus_2(_hyphenMinus_2(_n, 2n), _plusSign_2(_n, 1n));
        let _c = _hyphenMinus_2(
          _asterisk_2(_a, _at_2(_s, _n)),
          _asterisk_2(_b, _at_2(_s, _hyphenMinus_2(_n, 1n))),
        );
        return _addInPlace_2(_s, _Integer_1(_c));
      }, ["n"]),
    );
    return _s;
  }, ["k"]),
  "{ :k |\n\t\tlet s = [1L, 2L];\n\t\t2L.toDo(k - 1L) { :n |\n\t\t\tlet a = ((6L * n) - 3L) / (n + 1L);\n\t\t\tlet b = (n - 2L) / (n + 1L);\n\t\t\tlet c = (a * s[n]) - (b * s[n - 1]);\n\t\t\ts.add!(Integer(c))\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "seidelEntringerArnoldTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _entringerTriangle_1(_self);
    _toByDo_4(
      2n,
      _self,
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _reverseInPlace_1(_at_2(_answer, _i));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self.entringerTriangle;\n\t\t2L.toByDo(self, 2L) { :i |\n\t\t\tanswer[i].reverse!\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "seidelEntringerArnoldTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _entringerTriangle_1(_self);
    _toByDo_4(
      2n,
      _self,
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _reverseInPlace_1(_at_2(_answer, _i));
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self.entringerTriangle;\n\t\t2L.toByDo(self, 2L) { :i |\n\t\t\tanswer[i].reverse!\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "seidelTriangle",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _t_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_k, 1n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _lessThanSignEqualsSign_2(1n, _k),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(
                    _k,
                    _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(_k, _m),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(1n, _k),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_t_2, 2, "Initializer: _t_2");
    return _toCollect_3(
      1n,
      _m,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toCollect_3(
          1n,
          _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _t_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["m"]),
  "{ :m |\n\t\tlet t/2 = { :n :k |\n\t\t\t(\n\t\t\t\tn = 1L & {\n\t\t\t\t\tk = 1L\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\t1L <= k & {\n\t\t\t\t\t\tk <= ((n + 1L) // 2L)\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\tn.isEven.if {\n\t\t\t\t\t\tRange(k, m).sum { :i |\n\t\t\t\t\t\t\tt(n - 1L, i)\n\t\t\t\t\t\t}\n\t\t\t\t\t} {\n\t\t\t\t\t\tRange(1L, k).sum { :i |\n\t\t\t\t\t\t\tt(n - 1L, i)\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t0L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t1L.toCollect(m) { :n |\n\t\t\t1L.toCollect((n + 1L) // 2L) { :k |\n\t\t\t\tt(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "seidelTriangle",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _t_2 = _memoize_2(
      sl.annotateFunction(function (_n, _k) {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_n, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_k, 1n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _lessThanSignEqualsSign_2(1n, _k),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSignEqualsSign_2(
                    _k,
                    _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEven_1(_n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(_k, _m),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _sum_2(
                      _Range_2(1n, _k),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _t_2(_hyphenMinus_2(_n, 1n), _i);
                      }, ["i"]),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["n", "k"]),
      true,
    );
    sl.splArityCheck(_t_2, 2, "Initializer: _t_2");
    return _toCollect_3(
      1n,
      _m,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _toCollect_3(
          1n,
          _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _t_2(_n, _k);
          }, ["k"]),
        );
      }, ["n"]),
    );
  }, ["m"]),
  "{ :m |\n\t\tlet t/2 = { :n :k |\n\t\t\t(\n\t\t\t\tn = 1L & {\n\t\t\t\t\tk = 1L\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\t1L <= k & {\n\t\t\t\t\t\tk <= ((n + 1L) // 2L)\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\tn.isEven.if {\n\t\t\t\t\t\tRange(k, m).sum { :i |\n\t\t\t\t\t\t\tt(n - 1L, i)\n\t\t\t\t\t\t}\n\t\t\t\t\t} {\n\t\t\t\t\t\tRange(1L, k).sum { :i |\n\t\t\t\t\t\t\tt(n - 1L, i)\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t0L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t1L.toCollect(m) { :n |\n\t\t\t1L.toCollect((n + 1L) // 2L) { :k |\n\t\t\t\tt(n, k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "selfCountingNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _floor_1(_plusSign_2(0.5, _sqrt_1(_asterisk_2(2n, _n))));
  }, ["n"]),
  "{ :n |\n\t\t(0.5 + (2L * n).sqrt).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "selfCountingNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _floor_1(_plusSign_2(0.5, _sqrt_1(_asterisk_2(2n, _n))));
  }, ["n"]),
  "{ :n |\n\t\t(0.5 + (2L * n).sqrt).floor\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "selfCountingSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _toCollect_3(1n, _k, _selfCountingNumber_1);
  }, ["k"]),
  "{ :k |\n\t\t1L.toCollect(k, selfCountingNumber/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "selfCountingSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _toCollect_3(1n, _k, _selfCountingNumber_1);
  }, ["k"]),
  "{ :k |\n\t\t1L.toCollect(k, selfCountingNumber/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "somosSequence",
  ["k", "m"],
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _sum_2(
                  _to_2(1n, _floor_1(_solidus_2(_k, 2n))),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _asterisk_2(
                      _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _j), 1n)),
                      _at_2(
                        _a,
                        _plusSign_2(
                          _hyphenMinus_2(_n, _hyphenMinus_2(_k, _j)),
                          1n,
                        ),
                      ),
                    );
                  }, ["j"]),
                ),
                _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _k), 1n)),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["k", "m"]),
  "{ :k :m |\n\t\tlet a = List(m, nil);\n\t\t0L.toDo(m - 1L) { :n |\n\t\t\ta[n + 1L] := (n < k).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t1L.to((k / 2L).floor).sum { :j |\n\t\t\t\t\ta[n - j + 1L] * a[n - (k - j) + 1L]\n\t\t\t\t} / a[n - k + 1L]\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "somosSequence",
  ["k", "m"],
  sl.annotateFunction(function (_k, _m) {
    /* Statements */
    let _a = _List_2(_m, null);
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _plusSign_2(_n, 1n),
          _if_3(
            _lessThanSign_2(_n, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _solidus_2(
                _sum_2(
                  _to_2(1n, _floor_1(_solidus_2(_k, 2n))),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    return _asterisk_2(
                      _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _j), 1n)),
                      _at_2(
                        _a,
                        _plusSign_2(
                          _hyphenMinus_2(_n, _hyphenMinus_2(_k, _j)),
                          1n,
                        ),
                      ),
                    );
                  }, ["j"]),
                ),
                _at_2(_a, _plusSign_2(_hyphenMinus_2(_n, _k), 1n)),
              );
            }, []),
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["k", "m"]),
  "{ :k :m |\n\t\tlet a = List(m, nil);\n\t\t0L.toDo(m - 1L) { :n |\n\t\t\ta[n + 1L] := (n < k).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\t1L.to((k / 2L).floor).sum { :j |\n\t\t\t\t\ta[n - j + 1L] * a[n - (k - j) + 1L]\n\t\t\t\t} / a[n - k + 1L]\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sortingNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _ceiling_1(_log_2(_n, 2n));
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(_n, _m), _circumflexAccent_2(2n, _m)),
      1n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.log(2).ceiling;\n\t\t(n * m) - (2 ^ m) + 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sortingNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _ceiling_1(_log_2(_n, 2n));
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(_n, _m), _circumflexAccent_2(2n, _m)),
      1n,
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.log(2).ceiling;\n\t\t(n * m) - (2 ^ m) + 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "stanleySequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 2n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet n = 0;\n\t\t{ answer.size < self }.whileTrue {\n\t\t\t(n.digitCount(3, 2) = 0).ifTrue {\n\t\t\t\tanswer.add!(n)\n\t\t\t};\n\t\t\tn := n + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "stanleySequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _n = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_digitCount_3(_n, 3n, 2n), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _n);
          }, []),
        );
        return _n = _plusSign_2(_n, 1n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet n = 0;\n\t\t{ answer.size < self }.whileTrue {\n\t\t\t(n.digitCount(3, 2) = 0).ifTrue {\n\t\t\t\tanswer.add!(n)\n\t\t\t};\n\t\t\tn := n + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sternBrocotNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_solidusSolidus_2(_n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
                return _plusSign_2(_f_1(_m), _f_1(_plusSign_2(_m, 1n)));
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n < 2L).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tn.isEven.if {\n\t\t\t\t\tf(n // 2L)\n\t\t\t\t} {\n\t\t\t\t\tlet m = (n - 1L) // 2L;\n\t\t\t\t\tf(m) + f(m + 1L)\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sternBrocotNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_solidusSolidus_2(_n, 2n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
                return _plusSign_2(_f_1(_m), _f_1(_plusSign_2(_m, 1n)));
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tlet f/1 = { :n |\n\t\t\t(n < 2L).if {\n\t\t\t\tn\n\t\t\t} {\n\t\t\t\tn.isEven.if {\n\t\t\t\t\tf(n // 2L)\n\t\t\t\t} {\n\t\t\t\t\tlet m = (n - 1L) // 2L;\n\t\t\t\t\tf(m) + f(m + 1L)\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sternBrocotSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [0n, 1n, 1n];
    let _index = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _at_2(_answer, _index);
        _addInPlace_2(
          _answer,
          _plusSign_2(_c, _at_2(_answer, _hyphenMinus_2(_index, 1n))),
        );
        _addInPlace_2(_answer, _c);
        return _index = _plusSign_2(_index, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_answer), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeLastInPlace_2(
          _answer,
          _hyphenMinus_2(_size_1(_answer), _n),
        );
      }, []),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [0 1 1];\n\t\tlet index = 3;\n\t\t{\n\t\t\tanswer.size < n\n\t\t}.whileTrue {\n\t\t\tlet c = answer[index];\n\t\t\tanswer.add!(c + answer[index - 1]);\n\t\t\tanswer.add!(c);\n\t\t\tindex := index + 1\n\t\t};\n\t\t(answer.size > n).ifTrue {\n\t\t\tanswer.removeLast!(answer.size - n)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sternBrocotSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [0n, 1n, 1n];
    let _index = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _at_2(_answer, _index);
        _addInPlace_2(
          _answer,
          _plusSign_2(_c, _at_2(_answer, _hyphenMinus_2(_index, 1n))),
        );
        _addInPlace_2(_answer, _c);
        return _index = _plusSign_2(_index, 1n);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_answer), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeLastInPlace_2(
          _answer,
          _hyphenMinus_2(_size_1(_answer), _n),
        );
      }, []),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [0 1 1];\n\t\tlet index = 3;\n\t\t{\n\t\t\tanswer.size < n\n\t\t}.whileTrue {\n\t\t\tlet c = answer[index];\n\t\t\tanswer.add!(c + answer[index - 1]);\n\t\t\tanswer.add!(c);\n\t\t\tindex := index + 1\n\t\t};\n\t\t(answer.size > n).ifTrue {\n\t\t\tanswer.removeLast!(answer.size - n)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sternsDiatomicArray",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, "C"),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sternsDiatomicArray_2(_n, "B");
        _do_2(
          _a,
          sl.annotateFunction(function (_r) {
            /* Statements */
            return _removeLastInPlace_1(_r);
          }, ["r"]),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _caseOf_2(_k, [
          _hyphenMinusGreaterThanSign_2(
            "A",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 1n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "B",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 0n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "D",
            sl.annotateFunction(function () {
              /* Statements */
              return [0n, 1n];
            }, []),
          ),
        ]);
        return _nestList_3(
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _riffle_2(_x, _collect_2(_partition_3(_x, 2n, 1n), _sum_1));
          }, ["x"]),
          _i,
          _hyphenMinus_2(_n, 1n),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 'C').if {\n\t\t\tlet a = n.sternsDiatomicArray('B');\n\t\t\ta.do { :r |\n\t\t\t\tr.removeLast!\n\t\t\t};\n\t\t\ta\n\t\t} {\n\t\t\tlet i = k.caseOf(\n\t\t\t\t[\n\t\t\t\t\t'A' -> { [1L 1L] },\n\t\t\t\t\t'B' -> { [1L 0L] },\n\t\t\t\t\t'D' -> { [0L 1L] }\n\t\t\t\t]\n\t\t\t);\n\t\t\t{ :x |\n\t\t\t\tx.riffle(\n\t\t\t\t\tx.partition(2, 1)\n\t\t\t\t\t.collect(sum/1)\n\t\t\t\t)\n\t\t\t}.nestList(i, n - 1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sternsDiatomicArray",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, "C"),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sternsDiatomicArray_2(_n, "B");
        _do_2(
          _a,
          sl.annotateFunction(function (_r) {
            /* Statements */
            return _removeLastInPlace_1(_r);
          }, ["r"]),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _caseOf_2(_k, [
          _hyphenMinusGreaterThanSign_2(
            "A",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 1n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "B",
            sl.annotateFunction(function () {
              /* Statements */
              return [1n, 0n];
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "D",
            sl.annotateFunction(function () {
              /* Statements */
              return [0n, 1n];
            }, []),
          ),
        ]);
        return _nestList_3(
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _riffle_2(_x, _collect_2(_partition_3(_x, 2n, 1n), _sum_1));
          }, ["x"]),
          _i,
          _hyphenMinus_2(_n, 1n),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 'C').if {\n\t\t\tlet a = n.sternsDiatomicArray('B');\n\t\t\ta.do { :r |\n\t\t\t\tr.removeLast!\n\t\t\t};\n\t\t\ta\n\t\t} {\n\t\t\tlet i = k.caseOf(\n\t\t\t\t[\n\t\t\t\t\t'A' -> { [1L 1L] },\n\t\t\t\t\t'B' -> { [1L 0L] },\n\t\t\t\t\t'D' -> { [0L 1L] }\n\t\t\t\t]\n\t\t\t);\n\t\t\t{ :x |\n\t\t\t\tx.riffle(\n\t\t\t\t\tx.partition(2, 1)\n\t\t\t\t\t.collect(sum/1)\n\t\t\t\t)\n\t\t\t}.nestList(i, n - 1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sternsDiatomicArray",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sternsDiatomicArray_2(_n, "A");
  }, ["n"]),
  "{ :n |\n\t\tn.sternsDiatomicArray('A')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sternsDiatomicArray",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sternsDiatomicArray_2(_n, "A");
  }, ["n"]),
  "{ :n |\n\t\tn.sternsDiatomicArray('A')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "sylvestersSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_hyphenMinus_2(_circumflexAccent_2(_x, 2n), _x), 1n);
      }, ["x"]),
      2n,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\t(x ^ 2L) - x + 1L\n\t\t}.nestList(2L, n - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "sylvestersSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_hyphenMinus_2(_circumflexAccent_2(_x, 2n), _x), 1n);
      }, ["x"]),
      2n,
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\t(x ^ 2L) - x + 1L\n\t\t}.nestList(2L, n - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "szekeresSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _plusSign_2(_fromDigits_2(_integerDigits_2(_n, 2n), 3n), 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tfromDigits(integerDigits(n, 2L), 3L) + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "szekeresSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _toCollect_3(
      0n,
      _hyphenMinus_2(_self, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _plusSign_2(_fromDigits_2(_integerDigits_2(_n, 2n), 3n), 1n);
      }, ["n"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0L.toCollect(self - 1L) { :n |\n\t\t\tfromDigits(integerDigits(n, 2L), 3L) + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "thueMorse",
  ["index"],
  sl.annotateFunction(function (_index) {
    /* Statements */
    return _percentSign_2(_digitCount_3(_index, 2n, 1n), 2n);
  }, ["index"]),
  "{ :index |\n\t\tindex.digitCount(2L, 1L) % 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "thueMorse",
  ["index"],
  sl.annotateFunction(function (_index) {
    /* Statements */
    return _percentSign_2(_digitCount_3(_index, 2n, 1n), 2n);
  }, ["index"]),
  "{ :index |\n\t\tindex.digitCount(2L, 1L) % 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "thueMorseSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_k, null);
        let _i = 2n;
        let _iMax = 1n;
        _putInPlace_3(_answer, 1n, 0n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_i, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(
                      _i,
                      _asterisk_2(2n, _iMax),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _answer,
                  _i,
                  _hyphenMinus_2(1n, _at_2(_answer, _hyphenMinus_2(_i, _iMax))),
                );
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _iMax = _asterisk_2(_iMax, 2n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["k"]),
  "{ :k |\n\t\t(k <= 0L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet answer = List(k, nil);\n\t\t\tlet i = 2L;\n\t\t\tlet iMax = 1L;\n\t\t\tanswer[1L] := 0L;\n\t\t\t{\n\t\t\t\ti <= k\n\t\t\t}.whileTrue {\n\t\t\t\t{\n\t\t\t\t\ti <= k & {\n\t\t\t\t\t\ti <= (2L * iMax)\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tanswer[i] := 1L - answer[i - iMax];\n\t\t\t\t\ti := i + 1L\n\t\t\t\t};\n\t\t\t\tiMax := iMax * 2L\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "thueMorseSequence",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_k, null);
        let _i = 2n;
        let _iMax = 1n;
        _putInPlace_3(_answer, 1n, 0n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_i, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(
                      _i,
                      _asterisk_2(2n, _iMax),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _answer,
                  _i,
                  _hyphenMinus_2(1n, _at_2(_answer, _hyphenMinus_2(_i, _iMax))),
                );
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
            return _iMax = _asterisk_2(_iMax, 2n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["k"]),
  "{ :k |\n\t\t(k <= 0L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet answer = List(k, nil);\n\t\t\tlet i = 2L;\n\t\t\tlet iMax = 1L;\n\t\t\tanswer[1L] := 0L;\n\t\t\t{\n\t\t\t\ti <= k\n\t\t\t}.whileTrue {\n\t\t\t\t{\n\t\t\t\t\ti <= k & {\n\t\t\t\t\t\ti <= (2L * iMax)\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tanswer[i] := 1L - answer[i - iMax];\n\t\t\t\t\ti := i + 1L\n\t\t\t\t};\n\t\t\t\tiMax := iMax * 2L\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "toothpickSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _circumflexAccent_2(
              2n,
              _hyphenMinus_2(_size_1(_integerDigits_2(_n, 2n)), 1n),
            );
            let _k = _solidusSolidus_2(
              _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_m, 2n)), 1n),
              3n,
            );
            return _if_3(
              _equalsSign_2(_n, _m),
              sl.annotateFunction(function () {
                /* Statements */
                return _k;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  _plusSign_2(
                    _plusSign_2(
                      _k,
                      _asterisk_2(2n, _a_1(_hyphenMinus_2(_n, _m))),
                    ),
                    _a_1(_plusSign_2(_hyphenMinus_2(_n, _m), 1n)),
                  ),
                  1n,
                );
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _a_1);
  }, ["self"]),
  "{ :self |\n\t\tlet a/1 = { :n |\n\t\t\t(n = 0L).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tlet m = 2L ^ (n.integerDigits(2L).size - 1L);\n\t\t\t\tlet k = (2L * (m ^ 2L) + 1L) // 3L;\n\t\t\t\t(n = m).if {\n\t\t\t\t\tk\n\t\t\t\t} {\n\t\t\t\t\tk + (2L * a(n - m)) + a(n - m + 1L) - 1L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.toCollect(self - 1L, a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "toothpickSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _circumflexAccent_2(
              2n,
              _hyphenMinus_2(_size_1(_integerDigits_2(_n, 2n)), 1n),
            );
            let _k = _solidusSolidus_2(
              _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_m, 2n)), 1n),
              3n,
            );
            return _if_3(
              _equalsSign_2(_n, _m),
              sl.annotateFunction(function () {
                /* Statements */
                return _k;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  _plusSign_2(
                    _plusSign_2(
                      _k,
                      _asterisk_2(2n, _a_1(_hyphenMinus_2(_n, _m))),
                    ),
                    _a_1(_plusSign_2(_hyphenMinus_2(_n, _m), 1n)),
                  ),
                  1n,
                );
              }, []),
            );
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _toCollect_3(0n, _hyphenMinus_2(_self, 1n), _a_1);
  }, ["self"]),
  "{ :self |\n\t\tlet a/1 = { :n |\n\t\t\t(n = 0L).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tlet m = 2L ^ (n.integerDigits(2L).size - 1L);\n\t\t\t\tlet k = (2L * (m ^ 2L) + 1L) // 3L;\n\t\t\t\t(n = m).if {\n\t\t\t\t\tk\n\t\t\t\t} {\n\t\t\t\t\tk + (2L * a(n - m)) + a(n - m + 1L) - 1L\n\t\t\t\t}\n\t\t\t}\n\t\t}.memoize(true);\n\t\t0L.toCollect(self - 1L, a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ulamSequence",
  ["self", "initialTerms"],
  sl.annotateFunction(function (_self, _initialTerms) {
    /* Statements */
    let _isUlam_4 = sl.annotateFunction(function (_n, _h, _u, _r) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_h, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return false;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _hu = _at_2(_u, 1n);
          let _hr = _at_2(_r, 1n);
          return _if_3(
            _lessThanSignEqualsSign_2(_hr, _hu),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_h, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _if_3(
                _greaterThanSign_2(_plusSign_2(_hr, _hu), _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _removeFirstInPlace_1(_r);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _lessThanSign_2(_plusSign_2(_hr, _hu), _n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _removeFirstInPlace_1(_u);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _h = _plusSign_2(_h, 1n);
                      _removeFirstInPlace_1(_r);
                      return _removeFirstInPlace_1(_u);
                    }, []),
                  );
                }, []),
              );
              return _isUlam_4(_n, _h, _u, _r);
            }, []),
          );
        }, []),
      );
    }, ["n", "h", "u", "r"]);
    sl.splArityCheck(_isUlam_4, 4, "Initializer: _isUlam_4");
    let _u = _initialTerms;
    let _r = _reverse_1(_initialTerms);
    let _n = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_u), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_n, 1n);
        return _ifTrue_2(
          _isUlam_4(_n, 0n, _copy_1(_u), _copy_1(_r)),
          sl.annotateFunction(function () {
            /* Statements */
            _addLastInPlace_2(_u, _n);
            return _addFirstInPlace_2(_r, _n);
          }, []),
        );
      }, []),
    );
    return _u;
  }, ["self", "initialTerms"]),
  "{ :self :initialTerms |\n\t\tlet isUlam = { :n :h :u :r |\n\t\t\t(h = 2).if {\n\t\t\t\tfalse\n\t\t\t} {\n\t\t\t\tlet hu = u[1];\n\t\t\t\tlet hr = r[1];\n\t\t\t\t(hr <= hu).if {\n\t\t\t\t\th = 1\n\t\t\t\t} {\n\t\t\t\t\t(hr + hu > n).if {\n\t\t\t\t\t\tr.removeFirst!\n\t\t\t\t\t} {\n\t\t\t\t\t\t(hr + hu < n).if {\n\t\t\t\t\t\t\tu.removeFirst!\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\th := h + 1;\n\t\t\t\t\t\t\tr.removeFirst!;\n\t\t\t\t\t\t\tu.removeFirst!\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tisUlam(n, h, u, r)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet u = initialTerms;\n\t\tlet r = initialTerms.reverse;\n\t\tlet n = 2;\n\t\t{\n\t\t\tu.size < self\n\t\t}.whileTrue {\n\t\t\tn := n + 1;\n\t\t\tisUlam(n, 0, u.copy, r.copy).ifTrue {\n\t\t\t\tu.addLast!(n);\n\t\t\t\tr.addFirst!(n)\n\t\t\t}\n\t\t};\n\t\tu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ulamSequence",
  ["self", "initialTerms"],
  sl.annotateFunction(function (_self, _initialTerms) {
    /* Statements */
    let _isUlam_4 = sl.annotateFunction(function (_n, _h, _u, _r) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_h, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return false;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _hu = _at_2(_u, 1n);
          let _hr = _at_2(_r, 1n);
          return _if_3(
            _lessThanSignEqualsSign_2(_hr, _hu),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_h, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _if_3(
                _greaterThanSign_2(_plusSign_2(_hr, _hu), _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _removeFirstInPlace_1(_r);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _lessThanSign_2(_plusSign_2(_hr, _hu), _n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _removeFirstInPlace_1(_u);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _h = _plusSign_2(_h, 1n);
                      _removeFirstInPlace_1(_r);
                      return _removeFirstInPlace_1(_u);
                    }, []),
                  );
                }, []),
              );
              return _isUlam_4(_n, _h, _u, _r);
            }, []),
          );
        }, []),
      );
    }, ["n", "h", "u", "r"]);
    sl.splArityCheck(_isUlam_4, 4, "Initializer: _isUlam_4");
    let _u = _initialTerms;
    let _r = _reverse_1(_initialTerms);
    let _n = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_u), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_n, 1n);
        return _ifTrue_2(
          _isUlam_4(_n, 0n, _copy_1(_u), _copy_1(_r)),
          sl.annotateFunction(function () {
            /* Statements */
            _addLastInPlace_2(_u, _n);
            return _addFirstInPlace_2(_r, _n);
          }, []),
        );
      }, []),
    );
    return _u;
  }, ["self", "initialTerms"]),
  "{ :self :initialTerms |\n\t\tlet isUlam = { :n :h :u :r |\n\t\t\t(h = 2).if {\n\t\t\t\tfalse\n\t\t\t} {\n\t\t\t\tlet hu = u[1];\n\t\t\t\tlet hr = r[1];\n\t\t\t\t(hr <= hu).if {\n\t\t\t\t\th = 1\n\t\t\t\t} {\n\t\t\t\t\t(hr + hu > n).if {\n\t\t\t\t\t\tr.removeFirst!\n\t\t\t\t\t} {\n\t\t\t\t\t\t(hr + hu < n).if {\n\t\t\t\t\t\t\tu.removeFirst!\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\th := h + 1;\n\t\t\t\t\t\t\tr.removeFirst!;\n\t\t\t\t\t\t\tu.removeFirst!\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tisUlam(n, h, u, r)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet u = initialTerms;\n\t\tlet r = initialTerms.reverse;\n\t\tlet n = 2;\n\t\t{\n\t\t\tu.size < self\n\t\t}.whileTrue {\n\t\t\tn := n + 1;\n\t\t\tisUlam(n, 0, u.copy, r.copy).ifTrue {\n\t\t\t\tu.addLast!(n);\n\t\t\t\tr.addFirst!(n)\n\t\t\t}\n\t\t};\n\t\tu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ulamSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ulamSequence_2(_self, [1n, 2n]);
  }, ["self"]),
  "{ :self |\n\t\tself.ulamSequence([1, 2])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ulamSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ulamSequence_2(_self, [1n, 2n]);
  }, ["self"]),
  "{ :self |\n\t\tself.ulamSequence([1, 2])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "ulamSequenceUpTo",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _v = _List_2(_n, 0n);
    let _u = [];
    _putInPlace_3(_v, 1n, _putInPlace_3(_v, 2n, 1n));
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_v, _i), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = 1n;
            let _k = _size_1(_u);
            let _m = null;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_j, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _m = _plusSign_2(_i, _at_2(_u, _j));
                    return _lessThanSignEqualsSign_2(_m, _n);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_v, _m, _plusSign_2(_at_2(_v, _m), 1n));
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
            return _addInPlace_2(_u, _i);
          }, []),
        );
      }, ["i"]),
    );
    return _u;
  }, ["n"]),
  "{ :n |\n\t\tlet v = List(n, 0);\n\t\tlet u = [];\n\t\tv[1] := v[2] := 1;\n\t\t1.toDo(n) { :i |\n\t\t\t(v[i] = 1).ifTrue {\n\t\t\t\tlet j = 1;\n\t\t\t\tlet k = u.size;\n\t\t\t\tlet m = nil;\n\t\t\t\t{\n\t\t\t\t\tj <= k & {\n\t\t\t\t\t\tm := i + u[j];\n\t\t\t\t\t\tm <= n\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tv[m] := v[m] + 1;\n\t\t\t\t\tj := j + 1\n\t\t\t\t};\n\t\t\t\tu.add!(i)\n\t\t\t}\n\t\t};\n\t\tu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "ulamSequenceUpTo",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _v = _List_2(_n, 0n);
    let _u = [];
    _putInPlace_3(_v, 1n, _putInPlace_3(_v, 2n, 1n));
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_v, _i), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = 1n;
            let _k = _size_1(_u);
            let _m = null;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_j, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _m = _plusSign_2(_i, _at_2(_u, _j));
                    return _lessThanSignEqualsSign_2(_m, _n);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_v, _m, _plusSign_2(_at_2(_v, _m), 1n));
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
            return _addInPlace_2(_u, _i);
          }, []),
        );
      }, ["i"]),
    );
    return _u;
  }, ["n"]),
  "{ :n |\n\t\tlet v = List(n, 0);\n\t\tlet u = [];\n\t\tv[1] := v[2] := 1;\n\t\t1.toDo(n) { :i |\n\t\t\t(v[i] = 1).ifTrue {\n\t\t\t\tlet j = 1;\n\t\t\t\tlet k = u.size;\n\t\t\t\tlet m = nil;\n\t\t\t\t{\n\t\t\t\t\tj <= k & {\n\t\t\t\t\t\tm := i + u[j];\n\t\t\t\t\t\tm <= n\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tv[m] := v[m] + 1;\n\t\t\t\t\tj := j + 1\n\t\t\t\t};\n\t\t\t\tu.add!(i)\n\t\t\t}\n\t\t};\n\t\tu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "vanDerCorputNumber",
  ["n", "base"],
  sl.annotateFunction(function (_n, _base) {
    /* Statements */
    let _p = 0n;
    let _q = 1n;
    let _nn = _n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_nn, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _p = _plusSign_2(_asterisk_2(_p, _base), _percentSign_2(_nn, _base));
        _q = _asterisk_2(_q, _base);
        return _nn = _solidusSolidus_2(_nn, _base);
      }, []),
    );
    return _Fraction_2(_p, _q);
  }, ["n", "base"]),
  "{ :n :base |\n\t\tlet p = 0L;\n\t\tlet q = 1L;\n\t\tlet nn = n;\n\t\t{\n\t\t\tnn = 0L\n\t\t}.whileFalse {\n\t\t\tp := (p * base) + (nn % base);\n\t\t\tq := q * base;\n\t\t\tnn := nn // base\n\t\t};\n\t\tFraction(p, q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "vanDerCorputNumber",
  ["n", "base"],
  sl.annotateFunction(function (_n, _base) {
    /* Statements */
    let _p = 0n;
    let _q = 1n;
    let _nn = _n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_nn, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _p = _plusSign_2(_asterisk_2(_p, _base), _percentSign_2(_nn, _base));
        _q = _asterisk_2(_q, _base);
        return _nn = _solidusSolidus_2(_nn, _base);
      }, []),
    );
    return _Fraction_2(_p, _q);
  }, ["n", "base"]),
  "{ :n :base |\n\t\tlet p = 0L;\n\t\tlet q = 1L;\n\t\tlet nn = n;\n\t\t{\n\t\t\tnn = 0L\n\t\t}.whileFalse {\n\t\t\tp := (p * base) + (nn % base);\n\t\t\tq := q * base;\n\t\t\tnn := nn // base\n\t\t};\n\t\tFraction(p, q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "vanDerLaanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 0n, 1n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([1L 0L 1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "vanDerLaanSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _padovanSequence_2(_self, [1n, 0n, 1n]);
  }, ["self"]),
  "{ :self |\n\t\tself.padovanSequence([1L 0L 1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "vanEckSequence",
  ["n", "l"],
  sl.annotateFunction(function (_n, _l) {
    /* Statements */
    let _a = _copy_1(_l);
    _toDo_3(
      2n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = _findLast_2(
          _Range_2(1n, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _i), _at_2(_a, _m));
          }, ["m"]),
        );
        return _addInPlace_2(
          _a,
          _if_3(
            _equalsSign_2(_k, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(_i, _k);
            }, []),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n", "l"]),
  "{ :n :l |\n\t\tlet a = l.copy;\n\t\t2L.toDo(n - 1L) { :i |\n\t\t\tlet k = Range(1L, i - 1L).findLast { :m |\n\t\t\t\ta[i] = a[m]\n\t\t\t};\n\t\t\ta.add!(\n\t\t\t\t(k = 0L).if { 0L } { i - k }\n\t\t\t)\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "vanEckSequence",
  ["n", "l"],
  sl.annotateFunction(function (_n, _l) {
    /* Statements */
    let _a = _copy_1(_l);
    _toDo_3(
      2n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _k = _findLast_2(
          _Range_2(1n, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _i), _at_2(_a, _m));
          }, ["m"]),
        );
        return _addInPlace_2(
          _a,
          _if_3(
            _equalsSign_2(_k, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(_i, _k);
            }, []),
          ),
        );
      }, ["i"]),
    );
    return _a;
  }, ["n", "l"]),
  "{ :n :l |\n\t\tlet a = l.copy;\n\t\t2L.toDo(n - 1L) { :i |\n\t\t\tlet k = Range(1L, i - 1L).findLast { :m |\n\t\t\t\ta[i] = a[m]\n\t\t\t};\n\t\t\ta.add!(\n\t\t\t\t(k = 0L).if { 0L } { i - k }\n\t\t\t)\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "vanEckSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _vanEckSequence_2(_n, [0n, 0n]);
  }, ["n"]),
  "{ :n |\n\t\tn.vanEckSequence([0L 0L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "vanEckSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _vanEckSequence_2(_n, [0n, 0n]);
  }, ["n"]),
  "{ :n |\n\t\tn.vanEckSequence([0L 0L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "yellowstonePermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n, 3n];
    let _i = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 4n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _hyphenMinus_2(_i, 1n)), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _greaterThanSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_l, _k);
                  }, []),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L 2L 3L];\n\t\tlet i = 3L;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\tlet k = 4L;\n\t\t\t{\n\t\t\t\tgcd(l[i - 1L], k) = 1L | {\n\t\t\t\t\tgcd(l[i], k) > 1L | {\n\t\t\t\t\t\tl.includes(k)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tl.add!(k);\n\t\t\ti := i + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "yellowstonePermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = [1n, 2n, 3n];
    let _i = 3n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 4n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_gcd_2(_at_2(_l, _hyphenMinus_2(_i, 1n)), _k), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _greaterThanSign_2(_gcd_2(_at_2(_l, _i), _k), 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includes_2(_l, _k);
                  }, []),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _plusSign_2(_k, 1n);
          }, []),
        );
        _addInPlace_2(_l, _k);
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L 2L 3L];\n\t\tlet i = 3L;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\tlet k = 4L;\n\t\t\t{\n\t\t\t\tgcd(l[i - 1L], k) = 1L | {\n\t\t\t\t\tgcd(l[i], k) > 1L | {\n\t\t\t\t\t\tl.includes(k)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k + 1L\n\t\t\t};\n\t\t\tl.add!(k);\n\t\t\ti := i + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "decimalSelvageNumber",
  ["z", "d"],
  sl.annotateFunction(function (_z, _d) {
    /* Statements */
    let _n0 = 3n;
    let _a = _List_2(_d, 0n);
    _putInPlace_3(_a, 1n, _at_2(_z, 1n));
    _putInPlace_3(_a, 2n, _at_2(_z, 2n));
    _putInPlace_3(_a, 3n, _at_2(_z, 3n));
    _toDo_3(
      _plusSign_2(_n0, 1n),
      _d,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _putInPlace_3(
          _a,
          _n,
          _percentSign_2(
            _floor_1(
              _asterisk_2(
                _asterisk_2(10n, _n),
                _sum_2(
                  _to_2(1n, _n),
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _solidus_2(
                      _at_2(_a, _k),
                      _circumflexAccent_2(10n, _k),
                    );
                  }, ["k"]),
                ),
              ),
            ),
            10n,
          ),
        );
      }, ["n"]),
    );
    return _a;
  }, ["z", "d"]),
  "{ :z :d |\n\t\tlet n0 = 3L;\n\t\tlet a = List(d, 0L);\n\t\ta[1] := z[1];\n\t\ta[2] := z[2];\n\t\ta[3] := z[3];\n\t\t(n0 + 1L).toDo(d) { :n |\n\t\t\ta[n] := (\n\t\t\t\t10L * n * 1L.to(n).sum { :k |\n\t\t\t\t\ta[k] / (10L ^ k)\n\t\t\t\t}\n\t\t\t).floor % 10L\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "haltonSequence",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _transpose_1(_collect_2(
      _self,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _vanDerCorputNumber_2(_to_2(1n, _k), _b);
      }, ["b"]),
    ));
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.collect { :b |\n\t\t\t1L.to(k).vanDerCorputNumber(b)\n\t\t}.transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceCompress",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _sortInPlace_1(_deleteDuplicates_2(_a, _equalsSignEqualsSign_2));
    let _k = _size_1(_b);
    let _l = _min_1(_b);
    let _m = _Map_1(
      _transpose_1([
        _b,
        _listRange_2(_l, _hyphenMinus_2(_plusSign_2(_l, _k), 1n)),
      ]),
    );
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _at_2(_m, _i);
      }, ["i"]),
    );
  }, ["a"]),
  "{ :a |\n\t\tlet b = a.deleteDuplicates(==).sort!;\n\t\tlet k = b.size;\n\t\tlet l = b.min;\n\t\tlet m = Map(\n\t\t\t[\n\t\t\t\tb,\n\t\t\t\t[l .. l + k - 1L]\n\t\t\t].transpose\n\t\t);\n\t\ta.collect { :i |\n\t\t\tm.at(i)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceNormalize",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _b = _deleteDuplicates_2(_a, _equalsSignEqualsSign_2);
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _indexOf_2(_b, _i);
      }, ["i"]),
    );
  }, ["a"]),
  "{ :a |\n\t\tlet b = a.deleteDuplicates(==);\n\t\ta.collect { :i |\n\t\t\tb.indexOf(i)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n", "k0"],
  sl.annotateFunction(function (_alpha, _n, _k0) {
    /* Statements */
    return _transpose_1(
      _collect_2(
        _alpha,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _kroneckerSequence_3(_each, _n, _k0);
        }, ["each"]),
      ),
    );
  }, ["alpha", "n", "k0"]),
  "{ :alpha :n :k0 |\n\t\talpha.collect { :each |\n\t\t\teach.kroneckerSequence(n, k0)\n\t\t}.transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n"],
  sl.annotateFunction(function (_alpha, _n) {
    /* Statements */
    return _transpose_1(
      _collect_2(
        _alpha,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _kroneckerSequence_2(_each, _n);
        }, ["each"]),
      ),
    );
  }, ["alpha", "n"]),
  "{ :alpha :n |\n\t\talpha.collect { :each |\n\t\t\teach.kroneckerSequence(n)\n\t\t}.transpose\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "locallyCatenativeSequence",
  ["w", "i", "n", "fList"],
  sl.annotateFunction(function (_w, _i, _n, _fList) {
    /* Statements */
    let _u = _copy_1(_w);
    let _k = _size_1(_i);
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _size_1(_u);
        return _addInPlace_2(
          _u,
          _catenate_1(_toCollect_3(
            1n,
            _k,
            sl.annotateFunction(function (_m) {
              /* Statements */
              let _f_1 = _at_2(_fList, _m);
              sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
              return _f_1(
                _at_2(_u, _plusSign_2(_hyphenMinus_2(_j, _at_2(_i, _m)), 1n)),
              );
            }, ["m"]),
          )),
        );
      }, []),
    );
    return _u;
  }, ["w", "i", "n", "fList"]),
  "{ :w :i :n :fList |\n\t\tlet u = w.copy;\n\t\tlet k = i.size;\n\t\tn.timesRepeat {\n\t\t\tlet j = u.size;\n\t\t\tu.add!(\n\t\t\t\t1.toCollect(k) { :m |\n\t\t\t\t\tlet f/1 = fList[m];\n\t\t\t\t\tf(u[j - i[m] + 1])\n\t\t\t\t}.catenate\n\t\t\t)\n\t\t};\n\t\tu\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "locallyCatenativeSequence",
  ["w", "i", "n"],
  sl.annotateFunction(function (_w, _i, _n) {
    /* Statements */
    return _locallyCatenativeSequence_4(
      _w,
      _i,
      _n,
      _List_2(_size_1(_w), _identity_1),
    );
  }, ["w", "i", "n"]),
  "{ :w :i :n |\n\t\tlocallyCatenativeSequence(w, i, n, List(w.size, identity/1))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "stanleySequence",
  ["s1", "m", "mmm"],
  sl.annotateFunction(function (_s1, _m, _mmm) {
    /* Statements */
    let _t1 = _size_1(_s1);
    let _s2 = _flatten_1(_List_2(_plusSign_2(_t1, _m), _s1));
    let _chvec = _List_2(_plusSign_2(_mmm, 1n), 0n);
    let _swi = null;
    _toDo_3(
      1n,
      _t1,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(_chvec, _plusSign_2(_at_2(_s2, _i), 1n), 1n);
      }, ["i"]),
    );
    _toDo_3(
      _plusSign_2(_t1, 1n),
      _plusSign_2(_t1, _m),
      sl.annotateFunction(function (_n) {
        /* Statements */
        _toDoWithBreak_3(
          _plusSign_2(_at_2(_s2, _hyphenMinus_2(_n, 1n)), 1n),
          _mmm,
          sl.annotateFunction(function (_i, _break_0) {
            sl.splArityCheck(
              _break_0,
              0,
              "Block definition: _i, _break_0",
            ); /* Statements */
            _swi = -1n;
            _toDoWithBreak_3(
              1n,
              _hyphenMinus_2(_n, 2n),
              sl.annotateFunction(function (_j, _break_0) {
                sl.splArityCheck(
                  _break_0,
                  0,
                  "Block definition: _j, _break_0",
                ); /* Statements */
                let _p = _at_2(_s2, _hyphenMinus_2(_n, _j));
                let _k = _hyphenMinus_2(_asterisk_2(2n, _p), _i);
                _ifTrue_2(
                  _lessThanSign_2(_k, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _break_0();
                  }, []),
                );
                return _ifTrue_2(
                  _ampersand_2(
                    _lessThanSignEqualsSign_2(_k, _mmm),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(
                        _at_2(_chvec, _plusSign_2(_k, 1n)),
                        1n,
                      );
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _swi = 1n;
                    return _break_0();
                  }, []),
                );
              }, ["j", "break/0"]),
            );
            return _ifTrue_2(
              _equalsSign_2(_swi, -1n),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_s2, _n, _i);
                _putInPlace_3(_chvec, _plusSign_2(_i, 1n), 1n);
                return _break_0();
              }, []),
            );
          }, ["i", "break/0"]),
        );
        return _ifTrue_2(
          _equalsSign_2(_swi, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(
              _s1,
              _plusSignPlusSign_2("stanleySequence: no solution at n=", _n),
            );
          }, []),
        );
      }, ["n"]),
    );
    return _first_2(_s2, _m);
  }, ["s1", "m", "mmm"]),
  "{ :s1 :m :mmm |\n\t\t/* https://oeis.org/A185256 */\n\t\tlet t1 = s1.size;\n\t\tlet s2 = List(t1 + m, s1).flatten;\n\t\tlet chvec = List(mmm + 1, 0);\n\t\tlet swi = nil;\n\t\t1.toDo(t1) { :i |\n\t\t\tchvec[s2[i] + 1] := 1\n\t\t};\n\t\t(t1 + 1).toDo(t1 + m) { :n |\n\t\t\t(s2[n - 1] + 1).toDoWithBreak(mmm) { :i :break/0 |\n\t\t\t\tswi := -1;\n\t\t\t\t1.toDoWithBreak(n - 2) { :j :break/0 |\n\t\t\t\t\tlet p = s2[n - j];\n\t\t\t\t\tlet k = 2 * p - i;\n\t\t\t\t\t(k < 0).ifTrue {\n\t\t\t\t\t\tbreak()\n\t\t\t\t\t};\n\t\t\t\t\t(\n\t\t\t\t\t\tk <= mmm & {\n\t\t\t\t\t\t\tchvec[k + 1] = 1\n\t\t\t\t\t\t}\n\t\t\t\t\t).ifTrue {\n\t\t\t\t\t\tswi := 1;\n\t\t\t\t\t\tbreak()\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\t(swi = -1).ifTrue {\n\t\t\t\t\ts2[n] := i;\n\t\t\t\t\tchvec[i + 1] := 1;\n\t\t\t\t\tbreak()\n\t\t\t\t}\n\t\t\t};\n\t\t\t(swi = 1).ifTrue {\n\t\t\t\ts1.warning('stanleySequence: no solution at n=' ++ n)\n\t\t\t}\n\t\t};\n\t\ts2.first(m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "stanleySequence",
  ["s1", "m"],
  sl.annotateFunction(function (_s1, _m) {
    /* Statements */
    return _stanleySequence_3(_s1, _m, 4000n);
  }, ["s1", "m"]),
  "{ :s1 :m |\n\t\tstanleySequence(s1, m, 4000)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "faurePermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _asterisk_2(
              2n,
              _faurePermutation_1(_solidusSolidus_2(_n, 2n)),
            );
            let _b = _plusSign_2(_a, 1n);
            return _plusSignPlusSign_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _faurePermutation_1(_hyphenMinus_2(_n, 1n));
            let _b = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
            let _c = _collect_2(
              _a,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_x, _b),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_x, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _x;
                  }, []),
                );
              }, ["x"]),
            );
            return _plusSignPlusSign_2(
              _plusSignPlusSign_2(_first_2(_c, _b), [_b]),
              _last_2(_c, _b),
            );
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 1).if {\n\t\t\t[0]\n\t\t} {\n\t\t\tn.isEven.if {\n\t\t\t\tlet a = 2 * (n // 2).faurePermutation;\n\t\t\t\tlet b = a + 1;\n\t\t\t\ta ++ b\n\t\t\t} {\n\t\t\t\tlet a = (n - 1).faurePermutation;\n\t\t\t\tlet b = (n - 1) // 2;\n\t\t\t\tlet c = a.collect { :x |\n\t\t\t\t\t(x >= b).if {\n\t\t\t\t\t\tx + 1\n\t\t\t\t\t} {\n\t\t\t\t\t\tx\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tc.first(b) ++ [b] ++ c.last(b)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "faurePermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _asterisk_2(
              2n,
              _faurePermutation_1(_solidusSolidus_2(_n, 2n)),
            );
            let _b = _plusSign_2(_a, 1n);
            return _plusSignPlusSign_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _faurePermutation_1(_hyphenMinus_2(_n, 1n));
            let _b = _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n);
            let _c = _collect_2(
              _a,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_x, _b),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_x, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _x;
                  }, []),
                );
              }, ["x"]),
            );
            return _plusSignPlusSign_2(
              _plusSignPlusSign_2(_first_2(_c, _b), [_b]),
              _last_2(_c, _b),
            );
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 1).if {\n\t\t\t[0]\n\t\t} {\n\t\t\tn.isEven.if {\n\t\t\t\tlet a = 2 * (n // 2).faurePermutation;\n\t\t\t\tlet b = a + 1;\n\t\t\t\ta ++ b\n\t\t\t} {\n\t\t\t\tlet a = (n - 1).faurePermutation;\n\t\t\t\tlet b = (n - 1) // 2;\n\t\t\t\tlet c = a.collect { :x |\n\t\t\t\t\t(x >= b).if {\n\t\t\t\t\t\tx + 1\n\t\t\t\t\t} {\n\t\t\t\t\t\tx\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tc.first(b) ++ [b] ++ c.last(b)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n"],
  sl.annotateFunction(function (_alpha, _n) {
    /* Statements */
    return _percentSign_2(
      _asterisk_2(_to_2(0n, _hyphenMinus_2(_n, 1n)), _alpha),
      1n,
    );
  }, ["alpha", "n"]),
  "{ :alpha :n |\n\t\t(0.to(n - 1) * alpha) % 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n"],
  sl.annotateFunction(function (_alpha, _n) {
    /* Statements */
    return _percentSign_2(
      _asterisk_2(_to_2(0n, _hyphenMinus_2(_n, 1n)), _alpha),
      1n,
    );
  }, ["alpha", "n"]),
  "{ :alpha :n |\n\t\t(0.to(n - 1) * alpha) % 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n", "k0"],
  sl.annotateFunction(function (_alpha, _n, _k0) {
    /* Statements */
    let _s = _List_2(_n, null);
    _putInPlace_3(_s, 1n, _k0);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _s,
          _i,
          _percentSign_2(
            _plusSign_2(_at_2(_s, _hyphenMinus_2(_i, 1n)), _alpha),
            1n,
          ),
        );
      }, ["i"]),
    );
    return _s;
  }, ["alpha", "n", "k0"]),
  "{ :alpha :n :k0 |\n\t\tlet s = List(n, nil);\n\t\ts[1] := k0;\n\t\t2.toDo(n) { :i |\n\t\t\ts[i] := (s[i - 1] + alpha) % 1\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "kroneckerSequence",
  ["alpha", "n", "k0"],
  sl.annotateFunction(function (_alpha, _n, _k0) {
    /* Statements */
    let _s = _List_2(_n, null);
    _putInPlace_3(_s, 1n, _k0);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _s,
          _i,
          _percentSign_2(
            _plusSign_2(_at_2(_s, _hyphenMinus_2(_i, 1n)), _alpha),
            1n,
          ),
        );
      }, ["i"]),
    );
    return _s;
  }, ["alpha", "n", "k0"]),
  "{ :alpha :n :k0 |\n\t\tlet s = List(n, nil);\n\t\ts[1] := k0;\n\t\t2.toDo(n) { :i |\n\t\t\ts[i] := (s[i - 1] + alpha) % 1\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "signatureSequence",
  ["theta", "n", "p", "q"],
  sl.annotateFunction(function (_theta, _n, _p, _q) {
    /* Statements */
    return _take_2(
      _collect_2(
        _sortOnInPlace_2(
          _catenate_1(_table_3(
            sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return [_plusSign_2(_i, _asterisk_2(_j, _theta)), _i];
            }, ["i", "j"]),
            _to_2(1n, _p),
            _to_2(1n, _q),
          )),
          _first_1,
        ),
        _second_1,
      ),
      _n,
    );
  }, ["theta", "n", "p", "q"]),
  "{ :theta :n :p :q |\n\t\t{ :i :j |\n\t\t\t[i + (j * theta), i]\n\t\t}.table(1.to(p), 1.to(q))\n\t\t.catenate\n\t\t.sortOn!(first/1)\n\t\t.collect(second/1)\n\t\t.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "signatureSequence",
  ["theta", "n", "p", "q"],
  sl.annotateFunction(function (_theta, _n, _p, _q) {
    /* Statements */
    return _take_2(
      _collect_2(
        _sortOnInPlace_2(
          _catenate_1(_table_3(
            sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return [_plusSign_2(_i, _asterisk_2(_j, _theta)), _i];
            }, ["i", "j"]),
            _to_2(1n, _p),
            _to_2(1n, _q),
          )),
          _first_1,
        ),
        _second_1,
      ),
      _n,
    );
  }, ["theta", "n", "p", "q"]),
  "{ :theta :n :p :q |\n\t\t{ :i :j |\n\t\t\t[i + (j * theta), i]\n\t\t}.table(1.to(p), 1.to(q))\n\t\t.catenate\n\t\t.sortOn!(first/1)\n\t\t.collect(second/1)\n\t\t.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "signatureSequence",
  ["theta", "n"],
  sl.annotateFunction(function (_theta, _n) {
    /* Statements */
    let _m = _plusSign_2(_isqrt_1(_n), 1n);
    let _s = [];
    let _z = _s;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _s = _take_2(
          _collect_2(
            _sortOnInPlace_2(
              _catenate_1(_table_3(
                sl.annotateFunction(function (_i, _j) {
                  /* Statements */
                  return [_i, _plusSign_2(_i, _asterisk_2(_j, _theta))];
                }, ["i", "j"]),
                _to_2(1n, _m),
                _to_2(1n, _m),
              )),
              _second_1,
            ),
            _first_1,
          ),
          _n,
        );
        return _exclamationMarkEqualsSign_2(_s, _z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _z = _s;
        return _m = _asterisk_2(2n, _m);
      }, []),
    );
    return _s;
  }, ["theta", "n"]),
  "{ :theta :n |\n\t\tlet m = n.isqrt + 1;\n\t\tlet s = [];\n\t\tlet z = s;\n\t\t{\n\t\t\ts := { :i :j |\n\t\t\t\t[i, i + (j * theta)]\n\t\t\t}.table(1.to(m), 1.to(m))\n\t\t\t.catenate\n\t\t\t.sortOn!(second/1)\n\t\t\t.collect(first/1)\n\t\t\t.take(n);\n\t\t\ts != z\n\t\t}.whileTrue {\n\t\t\tz := s;\n\t\t\tm := 2 * m\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "signatureSequence",
  ["theta", "n"],
  sl.annotateFunction(function (_theta, _n) {
    /* Statements */
    let _m = _plusSign_2(_isqrt_1(_n), 1n);
    let _s = [];
    let _z = _s;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _s = _take_2(
          _collect_2(
            _sortOnInPlace_2(
              _catenate_1(_table_3(
                sl.annotateFunction(function (_i, _j) {
                  /* Statements */
                  return [_i, _plusSign_2(_i, _asterisk_2(_j, _theta))];
                }, ["i", "j"]),
                _to_2(1n, _m),
                _to_2(1n, _m),
              )),
              _second_1,
            ),
            _first_1,
          ),
          _n,
        );
        return _exclamationMarkEqualsSign_2(_s, _z);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _z = _s;
        return _m = _asterisk_2(2n, _m);
      }, []),
    );
    return _s;
  }, ["theta", "n"]),
  "{ :theta :n |\n\t\tlet m = n.isqrt + 1;\n\t\tlet s = [];\n\t\tlet z = s;\n\t\t{\n\t\t\ts := { :i :j |\n\t\t\t\t[i, i + (j * theta)]\n\t\t\t}.table(1.to(m), 1.to(m))\n\t\t\t.catenate\n\t\t\t.sortOn!(second/1)\n\t\t\t.collect(first/1)\n\t\t\t.take(n);\n\t\t\ts != z\n\t\t}.whileTrue {\n\t\t\tz := s;\n\t\t\tm := 2 * m\n\t\t};\n\t\ts\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "tagSystem",
  ["m", "r", "i", "k"],
  sl.annotateFunction(function (_m, _r, _i, _k) {
    /* Statements */
    let _word = _i;
    let _answer = [_word];
    let _rules = _Map_1(_r);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_size_1(_word), _m),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _k);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _initial = _first_1(_word);
        let _suffix = _allButFirst_2(_word, _m);
        _word = _plusSignPlusSign_2(_suffix, _at_2(_rules, _initial));
        _addInPlace_2(_answer, _word);
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _answer;
  }, ["m", "r", "i", "k"]),
  "{ :m :r :i :k |\n\t\tlet word = i;\n\t\tlet answer = [word];\n\t\tlet rules = r.Map;\n\t\tlet j = 2;\n\t\t{ word.size >= m & { j <= k } }.whileTrue {\n\t\t\tlet initial = word.first;\n\t\t\tlet suffix = word.allButFirst(m);\n\t\t\tword := suffix ++ rules.at(initial);\n\t\t\tanswer.add!(word);\n\t\t\tj := j + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "tagSystem",
  ["m", "r", "i", "k"],
  sl.annotateFunction(function (_m, _r, _i, _k) {
    /* Statements */
    let _word = _i;
    let _answer = [_word];
    let _rules = _Map_1(_r);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_size_1(_word), _m),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _k);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _initial = _first_1(_word);
        let _suffix = _allButFirst_2(_word, _m);
        _word = _plusSignPlusSign_2(_suffix, _at_2(_rules, _initial));
        _addInPlace_2(_answer, _word);
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _answer;
  }, ["m", "r", "i", "k"]),
  "{ :m :r :i :k |\n\t\tlet word = i;\n\t\tlet answer = [word];\n\t\tlet rules = r.Map;\n\t\tlet j = 2;\n\t\t{ word.size >= m & { j <= k } }.whileTrue {\n\t\t\tlet initial = word.first;\n\t\t\tlet suffix = word.allButFirst(m);\n\t\t\tword := suffix ++ rules.at(initial);\n\t\t\tanswer.add!(word);\n\t\t\tj := j + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "isMarkovTriple",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _sum_1(_square_1(_self)),
      _asterisk_2(3n, _product_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.square.sum = (3 * self.product)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "markovTripleNeighbours",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar4, 1n);
    let _y = _at_2(__SplVar4, 2n);
    let _z = _at_2(__SplVar4, 3n);
    return _nub_1([
      _nextMarkovTriple_1([_x, _y, _z]),
      _nextMarkovTriple_1([_x, _z, _y]),
      _nextMarkovTriple_1([_z, _y, _x]),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y, z] = self;\n\t\t[\n\t\t\t[x, y, z].nextMarkovTriple,\n\t\t\t[x, z, y].nextMarkovTriple,\n\t\t\t[z, y, x].nextMarkovTriple\n\t\t].nub\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "nextMarkovTriple",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar5, 1n);
    let _y = _at_2(__SplVar5, 2n);
    let _z = _at_2(__SplVar5, 3n);
    return _sort_1([
      _x,
      _y,
      _hyphenMinus_2(_asterisk_2(_asterisk_2(3n, _x), _y), _z),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y, z] = self;\n\t\t[x, y, 3 * x * y - z].sort\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "isMarkovNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _u = _markovNumberSequence_1(100n);
    return _if_3(
      _greaterThanSign_2(_self, _max_1(_u)),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "isMarkovNumber");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_u, _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet u = 100.markovNumberSequence;\n\t\t(self > u.max).if {\n\t\t\tself.unimplementedCase('isMarkovNumber')\n\t\t} {\n\t\t\tu.includes(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "isMarkovNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _u = _markovNumberSequence_1(100n);
    return _if_3(
      _greaterThanSign_2(_self, _max_1(_u)),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "isMarkovNumber");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_u, _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet u = 100.markovNumberSequence;\n\t\t(self > u.max).if {\n\t\t\tself.unimplementedCase('isMarkovNumber')\n\t\t} {\n\t\t\tu.includes(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "lagrangeNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _markovNumber_1(_n);
    return _sqrt_1(_hyphenMinus_2(9n, _solidus_2(4n, _square_1(_m))));
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.markovNumber;\n\t\t(9 - (4 / m.square)).sqrt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "lagrangeNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _markovNumber_1(_n);
    return _sqrt_1(_hyphenMinus_2(9n, _solidus_2(4n, _square_1(_m))));
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.markovNumber;\n\t\t(9 - (4 / m.square)).sqrt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "markovNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_markovNumberSequence_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.markovNumberSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "markovNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_markovNumberSequence_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.markovNumberSequence.last\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "markovNumberGenerator",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _SortedList_1([1n]);
    _timesRepeat_2(
      _k,
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _size_1(_m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _i,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _x = _at_2(_m, _i);
                let _y = _at_2(_m, _j);
                let _a = _solidus_2(
                  _plusSign_2(
                    _asterisk_2(_asterisk_2(3n, _x), _y),
                    _sqrt_1(
                      _plusSign_2(
                        _hyphenMinus_2(
                          _asterisk_2(-4n, _circumflexAccent_2(_x, 2n)),
                          _asterisk_2(4n, _circumflexAccent_2(_y, 2n)),
                        ),
                        _asterisk_2(
                          _asterisk_2(9n, _circumflexAccent_2(_x, 2n)),
                          _circumflexAccent_2(_y, 2n),
                        ),
                      ),
                    ),
                  ),
                  2n,
                );
                return _ifTrue_2(
                  _isIntegerValuedNumber_1(_a),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addIfNotPresentInPlace_2(_m, _a);
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
    return _collection_1(_m);
  }, ["k"]),
  "{ :k |\n\t\tlet m = SortedList([1]);\n\t\tk.timesRepeat {\n\t\t\t1.toDo(m.size) { :i |\n\t\t\t\t1.toDo(i) { :j |\n\t\t\t\t\tlet x = m[i];\n\t\t\t\t\tlet y = m[j];\n\t\t\t\t\tlet a = (3 * x * y + sqrt((-4 * (x ^ 2)) - (4 * (y ^ 2)) + (9 * (x ^ 2) * (y ^ 2)))) / 2;\n\t\t\t\t\ta.isIntegerValuedNumber.ifTrue {\n\t\t\t\t\t\tm.addIfNotPresent!(a)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tm.collection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "markovNumberGenerator",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _SortedList_1([1n]);
    _timesRepeat_2(
      _k,
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _size_1(_m),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _i,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _x = _at_2(_m, _i);
                let _y = _at_2(_m, _j);
                let _a = _solidus_2(
                  _plusSign_2(
                    _asterisk_2(_asterisk_2(3n, _x), _y),
                    _sqrt_1(
                      _plusSign_2(
                        _hyphenMinus_2(
                          _asterisk_2(-4n, _circumflexAccent_2(_x, 2n)),
                          _asterisk_2(4n, _circumflexAccent_2(_y, 2n)),
                        ),
                        _asterisk_2(
                          _asterisk_2(9n, _circumflexAccent_2(_x, 2n)),
                          _circumflexAccent_2(_y, 2n),
                        ),
                      ),
                    ),
                  ),
                  2n,
                );
                return _ifTrue_2(
                  _isIntegerValuedNumber_1(_a),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addIfNotPresentInPlace_2(_m, _a);
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
    return _collection_1(_m);
  }, ["k"]),
  "{ :k |\n\t\tlet m = SortedList([1]);\n\t\tk.timesRepeat {\n\t\t\t1.toDo(m.size) { :i |\n\t\t\t\t1.toDo(i) { :j |\n\t\t\t\t\tlet x = m[i];\n\t\t\t\t\tlet y = m[j];\n\t\t\t\t\tlet a = (3 * x * y + sqrt((-4 * (x ^ 2)) - (4 * (y ^ 2)) + (9 * (x ^ 2) * (y ^ 2)))) / 2;\n\t\t\t\t\ta.isIntegerValuedNumber.ifTrue {\n\t\t\t\t\t\tm.addIfNotPresent!(a)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tm.collection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "markovNumberSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_2([
      1n,
      2n,
      5n,
      13n,
      29n,
      34n,
      89n,
      169n,
      194n,
      233n,
      433n,
      610n,
      985n,
      1325n,
      1597n,
      2897n,
      4181n,
      5741n,
      6466n,
      7561n,
      9077n,
      10946n,
      14701n,
      28657n,
      33461n,
      37666n,
      43261n,
      51641n,
      62210n,
      75025n,
      96557n,
      135137n,
      195025n,
      196418n,
      294685n,
      426389n,
      499393n,
      514229n,
      646018n,
      925765n,
      1136689n,
      1278818n,
      1346269n,
      1441889n,
      1686049n,
      2012674n,
      2423525n,
      2922509n,
      3276509n,
      3524578n,
      4400489n,
      6625109n,
      7453378n,
      8399329n,
      9227465n,
      9647009n,
      11485154n,
      13782649n,
      16609837n,
      16964653n,
      20031170n,
      21531778n,
      24157817n,
      38613965n,
      43484701n,
      48928105n,
      63245986n,
      78442645n,
      94418953n,
      111242465n,
      137295677n,
      144059117n,
      165580141n,
      205272962n,
      225058681n,
      253191266n,
      285018617n,
      298045301n,
      321534781n,
      375981346n,
      433494437n,
      447626321n,
      537169541n,
      576298801n,
      647072098n,
      780291637n,
      941038565n,
      981277621n,
      1134903170n,
      1311738121n,
      1405695061n,
      1475706146n,
      1873012681n,
      2151239746n,
      2561077037n,
      2971215073n,
      3057250481n,
      3778847945n,
      4434764269n,
      4801489937n,
    ], _self);
  }, ["self"]),
  "{ :self |\n\t\t/* https://oeis.org/A002559/b002559.txt */\n\t\t[1, 2, 5, 13, 29, 34, 89, 169, 194, 233, 433, 610, 985, 1325, 1597, 2897, 4181, 5741, 6466, 7561, 9077, 10946, 14701, 28657, 33461, 37666, 43261, 51641, 62210, 75025, 96557, 135137, 195025, 196418, 294685, 426389, 499393, 514229, 646018, 925765, 1136689, 1278818, 1346269, 1441889, 1686049, 2012674, 2423525, 2922509, 3276509, 3524578, 4400489, 6625109, 7453378, 8399329, 9227465, 9647009, 11485154, 13782649, 16609837, 16964653, 20031170, 21531778, 24157817, 38613965, 43484701, 48928105, 63245986, 78442645, 94418953, 111242465, 137295677, 144059117, 165580141, 205272962, 225058681, 253191266, 285018617, 298045301, 321534781, 375981346, 433494437, 447626321, 537169541, 576298801, 647072098, 780291637, 941038565, 981277621, 1134903170, 1311738121, 1405695061, 1475706146, 1873012681, 2151239746, 2561077037, 2971215073, 3057250481, 3778847945, 4434764269, 4801489937].first(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "markovNumberSequence",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_2([
      1n,
      2n,
      5n,
      13n,
      29n,
      34n,
      89n,
      169n,
      194n,
      233n,
      433n,
      610n,
      985n,
      1325n,
      1597n,
      2897n,
      4181n,
      5741n,
      6466n,
      7561n,
      9077n,
      10946n,
      14701n,
      28657n,
      33461n,
      37666n,
      43261n,
      51641n,
      62210n,
      75025n,
      96557n,
      135137n,
      195025n,
      196418n,
      294685n,
      426389n,
      499393n,
      514229n,
      646018n,
      925765n,
      1136689n,
      1278818n,
      1346269n,
      1441889n,
      1686049n,
      2012674n,
      2423525n,
      2922509n,
      3276509n,
      3524578n,
      4400489n,
      6625109n,
      7453378n,
      8399329n,
      9227465n,
      9647009n,
      11485154n,
      13782649n,
      16609837n,
      16964653n,
      20031170n,
      21531778n,
      24157817n,
      38613965n,
      43484701n,
      48928105n,
      63245986n,
      78442645n,
      94418953n,
      111242465n,
      137295677n,
      144059117n,
      165580141n,
      205272962n,
      225058681n,
      253191266n,
      285018617n,
      298045301n,
      321534781n,
      375981346n,
      433494437n,
      447626321n,
      537169541n,
      576298801n,
      647072098n,
      780291637n,
      941038565n,
      981277621n,
      1134903170n,
      1311738121n,
      1405695061n,
      1475706146n,
      1873012681n,
      2151239746n,
      2561077037n,
      2971215073n,
      3057250481n,
      3778847945n,
      4434764269n,
      4801489937n,
    ], _self);
  }, ["self"]),
  "{ :self |\n\t\t/* https://oeis.org/A002559/b002559.txt */\n\t\t[1, 2, 5, 13, 29, 34, 89, 169, 194, 233, 433, 610, 985, 1325, 1597, 2897, 4181, 5741, 6466, 7561, 9077, 10946, 14701, 28657, 33461, 37666, 43261, 51641, 62210, 75025, 96557, 135137, 195025, 196418, 294685, 426389, 499393, 514229, 646018, 925765, 1136689, 1278818, 1346269, 1441889, 1686049, 2012674, 2423525, 2922509, 3276509, 3524578, 4400489, 6625109, 7453378, 8399329, 9227465, 9647009, 11485154, 13782649, 16609837, 16964653, 20031170, 21531778, 24157817, 38613965, 43484701, 48928105, 63245986, 78442645, 94418953, 111242465, 137295677, 144059117, 165580141, 205272962, 225058681, 253191266, 285018617, 298045301, 321534781, 375981346, 433494437, 447626321, 537169541, 576298801, 647072098, 780291637, 941038565, 981277621, 1134903170, 1311738121, 1405695061, 1475706146, 1873012681, 2151239746, 2561077037, 2971215073, 3057250481, 3778847945, 4434764269, 4801489937].first(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "markovNumberTree",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _unfoldTree_3(
      _n,
      [1n, 1n, 1n],
      sl.annotateFunction(function (_triple) {
        /* Statements */
        let _k = _sum_1(_triple);
        return _select_2(
          _markovTripleNeighbours_1(_triple),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _greaterThanSign_2(_sum_1(_each), _k);
          }, ["each"]),
        );
      }, ["triple"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.unfoldTree(\n\t\t\t[1 1 1],\n\t\t\t{ :triple |\n\t\t\t\tlet k = triple.sum;\n\t\t\t\ttriple\n\t\t\t\t.markovTripleNeighbours\n\t\t\t\t.select { :each |\n\t\t\t\t\teach.sum > k\n\t\t\t\t}\n\t\t\t}\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "markovNumberTree",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _unfoldTree_3(
      _n,
      [1n, 1n, 1n],
      sl.annotateFunction(function (_triple) {
        /* Statements */
        let _k = _sum_1(_triple);
        return _select_2(
          _markovTripleNeighbours_1(_triple),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _greaterThanSign_2(_sum_1(_each), _k);
          }, ["each"]),
        );
      }, ["triple"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.unfoldTree(\n\t\t\t[1 1 1],\n\t\t\t{ :triple |\n\t\t\t\tlet k = triple.sum;\n\t\t\t\ttriple\n\t\t\t\t.markovTripleNeighbours\n\t\t\t\t.select { :each |\n\t\t\t\t\teach.sum > k\n\t\t\t\t}\n\t\t\t}\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "IntegerSequence",
  "binomialTransform",
  ["f/1"],
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1"); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _sum_2(
        _to_2(0n, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(_binomial_2(_n, _k), _f_1(_k));
        }, ["k"]),
      );
    }, ["n"]);
  }, ["f/1"]),
  "{ :f/1 |\n\t\t{ :n |\n\t\t\t0.to(n).sum { :k |\n\t\t\t\tbinomial(n, k) * f(k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "IntegerSequence",
  "dispersionArray",
  ["f/1", "shape"],
  sl.annotateFunction(function (_f_1, _shape) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _f_1, _shape",
    ); /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_hyphenMinus_2(_shape, 1n), 2n);
    let _m = _at_2(__SplVar6, 1n);
    let _n = _at_2(__SplVar6, 2n);
    let _g_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      let _y = _sort_1(_nub_1(_x));
      let _k = _size_1(_y);
      return _nestWhile_3(
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _plusSign_2(_i, 1n);
        }, ["i"]),
        1n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _ampersand_2(
            _lessThanSignEqualsSign_2(_i, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_at_2(_y, _i), _i);
            }, []),
          );
        }, ["i"]),
      );
    }, ["x"]);
    sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
    let _r = [_nestList_3(_f_1, 1n, _n)];
    _timesRepeat_2(
      _m,
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_r, _nestList_3(_f_1, _g_1(_flatten_1(_r)), _n));
      }, []),
    );
    return _r;
  }, ["f/1", "shape"]),
  "{ :f/1 :shape |\n\t\tlet [m, n] = shape - 1;\n\t\tlet g = { :x |\n\t\t\tlet y = x.nub.sort;\n\t\t\tlet k = y.size;\n\t\t\t{ :i |\n\t\t\t\ti + 1\n\t\t\t}.nestWhile(1) { :i |\n\t\t\t\ti <= k & {\n\t\t\t\t\ty[i] <= i\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tlet r = [f/1.nestList(1, n)];\n\t\tm.timesRepeat {\n\t\t\tr.add!(f/1.nestList(g(r.flatten), n))\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "IntegerSequence",
  "eulerTransform",
  ["a/1"],
  sl.annotateFunction(function (_a_1) {
    sl.splArityCheck(_a_1, 1, "Block definition: _a_1"); /* Statements */
    let _b_1 = _memoize_2(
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
            let _s = _sum_2(
              _to_2(1n, _n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _asterisk_2(
                  _sum_2(
                    _divisors_1(_j),
                    sl.annotateFunction(function (_d) {
                      /* Statements */
                      return _asterisk_2(_d, _a_1(_d));
                    }, ["d"]),
                  ),
                  _b_1(_hyphenMinus_2(_n, _j)),
                );
              }, ["j"]),
            );
            return _solidusSolidus_2(_s, _n);
          }, []),
        );
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_b_1, 1, "Initializer: _b_1");
    return _b_1;
  }, ["a/1"]),
  "{ :a/1 |\n\t\tlet b/1 = { :n |\n\t\t\t(n = 0L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tlet s = 1L.to(n).sum { :j |\n\t\t\t\t\tj.divisors.sum { :d |\n\t\t\t\t\t\td * a(d)\n\t\t\t\t\t} * b(n - j)\n\t\t\t\t};\n\t\t\t\ts // n\n\t\t\t}\n\t\t}.memoize(true);\n\t\tb/1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "IntegerSequence",
  "inverseBinomialTransform",
  ["f/1"],
  sl.annotateFunction(function (_f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1"); /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _sum_2(
        _to_2(0n, _n),
        sl.annotateFunction(function (_k) {
          /* Statements */
          let _a = _circumflexAccent_2(-1n, _hyphenMinus_2(_n, _k));
          let _b = _binomial_2(_n, _k);
          return _asterisk_2(_asterisk_2(_a, _b), _f_1(_k));
        }, ["k"]),
      );
    }, ["n"]);
  }, ["f/1"]),
  "{ :f/1 |\n\t\t{ :n |\n\t\t\t0L.to(n).sum { :k |\n\t\t\t\tlet a = -1L ^ (n - k);\n\t\t\t\tlet b = binomial(n, k);\n\t\t\t\ta * b * f(k)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "IntegerSequence",
  "runLengthTransform",
  ["x", "f/1"],
  sl.annotateFunction(function (_x, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _x, _f_1"); /* Statements */
    return _collect_2(
      _x,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _product_1(
          _collect_2(_runLengthsOf_2(_binaryExpansion_1(_n), 1n), _f_1),
        );
      }, ["n"]),
    );
  }, ["x", "f/1"]),
  "{ :x :f/1 |\n\t\tx.collect { :n |\n\t\t\tn.binaryExpansion\n\t\t\t.runLengthsOf(1)\n\t\t\t.collect(f/1).product\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "runLengthTransform",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    return _runLengthTransform_2(
      _Range_3(0n, _hyphenMinus_2(_n, 1n), 1n),
      _f_1,
    );
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\trunLengthTransform(Range(0L, n - 1L, 1L), f/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "runLengthTransform",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    return _runLengthTransform_2(
      _Range_3(0n, _hyphenMinus_2(_n, 1n), 1n),
      _f_1,
    );
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\trunLengthTransform(Range(0L, n - 1L, 1L), f/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "binomialTransform",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zeroIndexedListTransform_2(_self, _binomialTransform_1);
  }, ["self"]),
  "{ :self |\n\t\tself.zeroIndexedListTransform(\n\t\t\tbinomialTransform/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "dispersionArray",
  ["a", "shape"],
  sl.annotateFunction(function (_a, _shape) {
    /* Statements */
    return _dispersionArray_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _at_2(_a, _n);
      }, ["n"]),
      _shape,
    );
  }, ["a", "shape"]),
  "{ :a :shape |\n\t\t{ :n |\n\t\t\ta[n]\n\t\t}.dispersionArray(shape)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "inverseBinomialTransform",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zeroIndexedListTransform_2(_self, _inverseBinomialTransform_1);
  }, ["self"]),
  "{ :self |\n\t\tself.zeroIndexedListTransform(\n\t\t\tinverseBinomialTransform/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "inverseMoebiusTransform",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _at_2(_a, _d);
          }, ["d"]),
        );
      }, ["n"]),
    );
  }, ["a"]),
  "{ :a |\n\t\tlet k = a.size;\n\t\t1.toCollect(k) { :n |\n\t\t\tn.divisorSum { :d |\n\t\t\t\ta[d]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "lodumoTransform",
  ["a", "m"],
  sl.annotateFunction(function (_a, _m) {
    /* Statements */
    let _z = _IdentitySet_0();
    return _collect_2(
      _a,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _detect_2(
          _to_2(0n, Infinity),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ampersand_2(
              _not_1(_includes_2(_z, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _percentSign_2(_i, _m),
                  _percentSign_2(_j, _m),
                );
              }, []),
            );
          }, ["j"]),
        );
        _addInPlace_2(_z, _e);
        return _e;
      }, ["i"]),
    );
  }, ["a", "m"]),
  "{ :a :m |\n\t\tlet z = IdentitySet();\n\t\ta.collect { :i |\n\t\t\tlet e = 0L.to(Infinity).detect { :j |\n\t\t\t\tz.includes(j).not & {\n\t\t\t\t\t(i % m) = (j % m)\n\t\t\t\t}\n\t\t\t};\n\t\t\tz.add!(e);\n\t\t\te\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "moebiusTransform",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _asterisk_2(
              _moebiusMu_1(_solidusSolidus_2(_n, _d)),
              _at_2(_a, _d),
            );
          }, ["d"]),
        );
      }, ["n"]),
    );
  }, ["a"]),
  "{ :a |\n\t\tlet k = a.size;\n\t\t1.toCollect(k) { :n |\n\t\t\tn.divisorSum { :d |\n\t\t\t\t(n // d).moebiusMu * a[d]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "ordinalTransform",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _c = _Dictionary_0();
    let _k = _size_1(_a);
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _e = _at_2(_a, _n);
        let _i = _lookup_3(_c, _e, 0n);
        _putInPlace_3(_c, _e, _plusSign_2(_i, 1n));
        return _plusSign_2(_i, 1n);
      }, ["n"]),
    );
  }, ["a"]),
  "{ :a |\n\t\tlet c = Dictionary();\n\t\tlet k = a.size;\n\t\t1.toCollect(k) { :n |\n\t\t\tlet e = a[n];\n\t\t\tlet i = c.lookup(e, 0);\n\t\t\tc[e] := i + 1;\n\t\t\ti + 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "restrictedGrowthSequenceTransform",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _m = _Dictionary_0();
    let _b = _List_2(_size_1(_a), null);
    let _u = 1n;
    _toDo_3(
      1n,
      _size_1(_a),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _e = _at_2(_a, _i);
        return _if_3(
          _includesKey_2(_m, _e),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _at_2(_m, _e);
            return _putInPlace_3(_b, _i, _at_2(_b, _p));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_m, _e, _i);
            _putInPlace_3(_b, _i, _u);
            return _u = _plusSign_2(_u, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _b;
  }, ["a"]),
  "{ :a |\n\t\tlet m = Dictionary();\n\t\tlet b = List(a.size, nil);\n\t\tlet u = 1;\n\t\t1.toDo(a.size) { :i |\n\t\t\tlet e = a[i];\n\t\t\tm.includesKey(e).if {\n\t\t\t\tlet p = m[e];\n\t\t\t\tb[i] := b[p]\n\t\t\t} {\n\t\t\t\tm[e] := i;\n\t\t\t\tb[i] := u;\n\t\t\t\tu := u + 1\n\t\t\t}\n\t\t};\n\t\tb\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "shadowTransform",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _toCollect_3(
      1n,
      _hyphenMinus_2(_size_1(_x), 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _sum_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _boole_1(
              _equalsSign_2(_percentSign_2(_at_2(_x, _j), _n), 0n),
            );
          }, ["j"]),
        );
      }, ["n"]),
    );
  }, ["x"]),
  "{ :x |\n\t\t1L.toCollect(x.size - 1L) { :n |\n\t\t\t1L.to(n).sum { :j |\n\t\t\t\t(x[j] % n = 0L).boole\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "zeroIndexedListTransform",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _f_1 = _aBlock_1(sl.annotateFunction(function (_i) {
      /* Statements */
      return _at_2(_self, _plusSign_2(_i, 1n));
    }, ["i"]));
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _toCollect_3(0n, _n, _f_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet n = self.size - 1L;\n\t\tlet f/1 = aBlock(\n\t\t\t{ :i |\n\t\t\t\tself[i + 1]\n\t\t\t}\n\t\t);\n\t\t0L.toCollect(n, f/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceColumnSparseArray",
  ["x", "reverse"],
  sl.annotateFunction(function (_x, _reverse) {
    /* Statements */
    let _r = _size_1(_x);
    let __SplVar7 = _assertIsOfSize_2(_L_1(_minMax_1(_x)), 2n);
    let _m = _at_2(__SplVar7, 1n);
    let _n = _at_2(__SplVar7, 2n);
    let _c = _plusSign_2(_hyphenMinus_2(_n, _m), 1n);
    return _SparseArray_3(
      _toCollect_3(
        1n,
        _r,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _j = _if_3(
            _reverse,
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_hyphenMinus_2(_c, _at_2(_x, _i)), 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_x, _i);
            }, []),
          );
          return _hyphenMinusGreaterThanSign_2([_i, _j], 1n);
        }, ["i"]),
      ),
      [_r, _c],
      0n,
    );
  }, ["x", "reverse"]),
  "{ :x :reverse |\n\t\tlet r = x.size;\n\t\tlet [m, n] = x.minMax.L;\n\t\tlet c = n - m + 1L;\n\t\t1L.toCollect(r) { :i |\n\t\t\tlet j = reverse.if {\n\t\t\t\tc - x[i] + 1L\n\t\t\t} {\n\t\t\t\tx[i]\n\t\t\t};\n\t\t\t[i, j] -> 1L\n\t\t}.SparseArray([r, c], 0L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceMatrix",
  ["v", "kind"],
  sl.annotateFunction(function (_v, _kind) {
    /* Statements */
    return _normalArray_1(_integerSequenceSparseArray_2(_v, _kind));
  }, ["v", "kind"]),
  "{ :v :kind |\n\t\tv.integerSequenceSparseArray(kind).normalArray\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceRowSparseArray",
  ["y", "reverse"],
  sl.annotateFunction(function (_y, _reverse) {
    /* Statements */
    let _c = _size_1(_y);
    let __SplVar8 = _assertIsOfSize_2(_L_1(_minMax_1(_y)), 2n);
    let _m = _at_2(__SplVar8, 1n);
    let _n = _at_2(__SplVar8, 2n);
    let _r = _plusSign_2(_hyphenMinus_2(_n, _m), 1n);
    return _SparseArray_3(
      _toCollect_3(
        1n,
        _c,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _j = _if_3(
            _reverse,
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(_hyphenMinus_2(_r, _at_2(_y, _i)), 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _at_2(_y, _i);
            }, []),
          );
          return _hyphenMinusGreaterThanSign_2([_j, _i], 1n);
        }, ["i"]),
      ),
      [_r, _c],
      0n,
    );
  }, ["y", "reverse"]),
  "{ :y :reverse |\n\t\tlet c = y.size;\n\t\tlet [m, n] = y.minMax.L;\n\t\tlet r = n - m + 1L;\n\t\t1L.toCollect(c) { :i |\n\t\t\tlet j = reverse.if {\n\t\t\t\tr - y[i] + 1L\n\t\t\t} {\n\t\t\t\ty[i]\n\t\t\t};\n\t\t\t[j, i] -> 1L\n\t\t}.SparseArray([r, c], 0L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "integerSequenceSparseArray",
  ["v", "kind"],
  sl.annotateFunction(function (_v, _kind) {
    /* Statements */
    return _caseOf_2(_kind, [
      _hyphenMinusGreaterThanSign_2(
        "Column",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceColumnSparseArray_2(_v, false);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "ColumnReverse",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceColumnSparseArray_2(_v, true);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Row",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceRowSparseArray_2(_v, false);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "RowReverse",
        sl.annotateFunction(function () {
          /* Statements */
          return _integerSequenceRowSparseArray_2(_v, true);
        }, []),
      ),
    ]);
  }, ["v", "kind"]),
  "{ :v :kind |\n\t\tkind.caseOf(\n\t\t\t[\n\t\t\t\t'Column' -> {\n\t\t\t\t\tv.integerSequenceColumnSparseArray(false)\n\t\t\t\t},\n\t\t\t\t'ColumnReverse' -> {\n\t\t\t\t\tv.integerSequenceColumnSparseArray(true)\n\t\t\t\t},\n\t\t\t\t'Row' -> {\n\t\t\t\t\tv.integerSequenceRowSparseArray(false)\n\t\t\t\t},\n\t\t\t\t'RowReverse' -> {\n\t\t\t\t\tv.integerSequenceRowSparseArray(true)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "IntegerSequence",
  "collatzSequence",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _r = [];
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_r, _x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_r, _x);
        return _if_3(
          _isEven_1(_numerator_1(_x)),
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _solidus_2(_x, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _x = _plusSign_2(_asterisk_2(3n, _x), 1n);
          }, []),
        );
      }, []),
    );
    _addInPlace_2(_r, _x);
    return _r;
  }, ["x"]),
  "{ :x |\n\t\tlet r = [];\n\t\t{\n\t\t\tr.includes(x)\n\t\t}.whileFalse {\n\t\t\tr.add!(x);\n\t\t\tx.numerator.isEven.if {\n\t\t\t\tx := x / 2L\n\t\t\t} {\n\t\t\t\tx := 3L * x + 1L\n\t\t\t}\n\t\t};\n\t\tr.add!(x);\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "leastExcludedSequence",
  ["i", "k", "f/3"],
  sl.annotateFunction(function (_i, _k, _f_3) {
    sl.splArityCheck(
      _f_3,
      3,
      "Block definition: _i, _k, _f_3",
    ); /* Statements */
    let _j = _size_1(_i);
    let _u = _to_2(1n, Infinity);
    let _a = _Map_1(sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, _j),
        sl.annotateFunction(function () {
          /* Statements */
          return _at_2(_i, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _detect_2(
            _u,
            sl.annotateFunction(function (_m) {
              /* Statements */
              return _ampersand_2(
                _not_1(_includes_2(_a, _m)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _f_3(_a, _n, _m);
                }, []),
              );
            }, ["m"]),
          );
        }, []),
      );
    }, ["n"]));
    return _atAll_2(_a, _listRange_2(1n, _k));
  }, ["i", "k", "f/3"]),
  "{ :i :k :f/3 |\n\t\tlet j = i.size;\n\t\tlet u = 1L.to(Infinity);\n\t\tlet a = Map { :n |\n\t\t\t(n <= j).if {\n\t\t\t\ti[n]\n\t\t\t} {\n\t\t\t\tu.detect { :m |\n\t\t\t\t\ta.includes(m).not & {\n\t\t\t\t\t\tf(a, n, m)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[1L .. k]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "IntegerSequence",
  "characteristicFunction",
  ["a", "i"],
  sl.annotateFunction(function (_a, _i) {
    /* Statements */
    return _collect_2(
      _i,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _boole_1(_includes_2(_a, _n));
      }, ["n"]),
    );
  }, ["a", "i"]),
  "{ :a :i |\n\t\ti.collect { :n |\n\t\t\ta.includes(n).boole\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "IntegerSequence",
  "characteristicFunction",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _max_1(_a);
    return _characteristicFunction_2(_a, _to_2(1n, _k));
  }, ["a"]),
  "{ :a |\n\t\tlet k = a.max;\n\t\ta.characteristicFunction(1.to(k))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "IntegerSequence",
  "characteristicFunction",
  ["f/1", "i"],
  sl.annotateFunction(function (_f_1, _i) {
    sl.splArityCheck(_f_1, 1, "Block definition: _f_1, _i"); /* Statements */
    return _collect_2(
      _i,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _boole_1(_f_1(_n));
      }, ["n"]),
    );
  }, ["f/1", "i"]),
  "{ :f/1 :i |\n\t\ti.collect { :n |\n\t\t\tf(n).boole\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "IntegerSequence",
  "pisotSequence",
  ["k", "x", "y", "m"],
  sl.annotateFunction(function (_k, _x, _y, _m) {
    /* Statements */
    return _caseOf_2(_k, [
      _hyphenMinusGreaterThanSign_2(
        "E",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _plusSign_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  _solidus_2(1n, 2n),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "L",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _ceiling_1(
                _solidus_2(
                  _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                  _at_2(_a, _hyphenMinus_2(_n, 2n)),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "P",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _ceiling_1(
                _hyphenMinus_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  _Fraction_2(1n, 2n),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "T",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _solidus_2(
                  _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                  _at_2(_a, _hyphenMinus_2(_n, 2n)),
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "S",
        sl.annotateFunction(function () {
          /* Statements */
          return _recurrenceTable_3(
            sl.annotateFunction(function (_a, _n) {
              /* Statements */
              return _floor_1(
                _plusSign_2(
                  _solidus_2(
                    _circumflexAccent_2(_at_2(_a, _hyphenMinus_2(_n, 1n)), 2n),
                    _at_2(_a, _hyphenMinus_2(_n, 2n)),
                  ),
                  1n,
                ),
              );
            }, ["a", "n"]),
            [_x, _y],
            _m,
          );
        }, []),
      ),
    ]);
  }, ["k", "x", "y", "m"]),
  "{ :k :x :y :m |\n\t\tk.caseOf(\n\t\t\t[\n\t\t\t\t'E' -> {\n\t\t\t\t\t{ :a :n |\n\t\t\t\t\t\t(a[n - 1] ^ 2L / a[n - 2] + (1L / 2)).floor\n\t\t\t\t\t}.recurrenceTable([x, y], m)\n\t\t\t\t},\n\t\t\t\t'L' -> {\n\t\t\t\t\t{ :a :n |\n\t\t\t\t\t\t(a[n - 1] ^ 2L / a[n - 2]).ceiling\n\t\t\t\t\t}.recurrenceTable([x, y], m)\n\t\t\t\t},\n\t\t\t\t'P' -> {\n\t\t\t\t\t{ :a :n |\n\t\t\t\t\t\t(a[n - 1] ^ 2L / a[n - 2] - 1/2).ceiling\n\t\t\t\t\t}.recurrenceTable([x, y], m)\n\t\t\t\t},\n\t\t\t\t'T' -> {\n\t\t\t\t\t{ :a :n |\n\t\t\t\t\t\t(a[n - 1] ^ 2L / a[n - 2]).floor\n\t\t\t\t\t}.recurrenceTable([x, y], m)\n\t\t\t\t},\n\t\t\t\t'S' -> {\n\t\t\t\t\t{ :a :n |\n\t\t\t\t\t\t(a[n - 1] ^ 2L / a[n - 2] + 1L).floor\n\t\t\t\t\t}.recurrenceTable([x, y], m)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "langtonsAntPath",
  ["n", "c", "b", "d"],
  sl.annotateFunction(function (_n, _c, _b, _d) {
    /* Statements */
    let _steps = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
    let _cells = _IdentitySet_1(_squareSpiralRank_1(_b));
    let __SplVar9 = _assertIsOfSize_2(_c, 2n);
    let _x = _at_2(__SplVar9, 1n);
    let _y = _at_2(__SplVar9, 2n);
    let _path = [_c];
    _timesRepeat_2(
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _squareSpiralRank_3(_x, _y, 1n);
        _if_3(
          _includes_2(_cells, _r),
          sl.annotateFunction(function () {
            /* Statements */
            _removeInPlace_2(_cells, _r);
            return _d = _plusSign_2(_d, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_cells, _r);
            return _d = _hyphenMinus_2(_d, 1n);
          }, []),
        );
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar10 = _plusSign_2(
            [_x, _y],
            _at_2(_steps, _mod_3(_d, 4n, 1n)),
          );
          _x = _at_2(__SplVar10, 1n);
          return _y = _at_2(__SplVar10, 2n);
        }, []));
        return _addInPlace_2(_path, [_x, _y]);
      }, []),
    );
    return _path;
  }, ["n", "c", "b", "d"]),
  "{ :n :c :b :d |\n\t\tlet steps = [1L 0L; 0L 1L; -1L 0L; 0L -1L];\n\t\tlet cells = IdentitySet(b.squareSpiralRank);\n\t\tlet [x, y] = c;\n\t\tlet path = [c];\n\t\t(n - 1L).timesRepeat {\n\t\t\tlet r = squareSpiralRank(x, y, 1L);\n\t\t\tcells.includes(r).if {\n\t\t\t\tcells.remove!(r);\n\t\t\t\td := d + 1L\n\t\t\t} {\n\t\t\t\tcells.add!(r);\n\t\t\t\td := d - 1L\n\t\t\t};\n\t\t\t[x, y] := [x, y] + steps[d.mod(4L, 1L)];\n\t\t\tpath.add!([x, y])\n\t\t};\n\t\tpath\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "langtonsAntPath",
  ["n", "c", "b", "d"],
  sl.annotateFunction(function (_n, _c, _b, _d) {
    /* Statements */
    let _steps = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
    let _cells = _IdentitySet_1(_squareSpiralRank_1(_b));
    let __SplVar9 = _assertIsOfSize_2(_c, 2n);
    let _x = _at_2(__SplVar9, 1n);
    let _y = _at_2(__SplVar9, 2n);
    let _path = [_c];
    _timesRepeat_2(
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _squareSpiralRank_3(_x, _y, 1n);
        _if_3(
          _includes_2(_cells, _r),
          sl.annotateFunction(function () {
            /* Statements */
            _removeInPlace_2(_cells, _r);
            return _d = _plusSign_2(_d, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_cells, _r);
            return _d = _hyphenMinus_2(_d, 1n);
          }, []),
        );
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar10 = _plusSign_2(
            [_x, _y],
            _at_2(_steps, _mod_3(_d, 4n, 1n)),
          );
          _x = _at_2(__SplVar10, 1n);
          return _y = _at_2(__SplVar10, 2n);
        }, []));
        return _addInPlace_2(_path, [_x, _y]);
      }, []),
    );
    return _path;
  }, ["n", "c", "b", "d"]),
  "{ :n :c :b :d |\n\t\tlet steps = [1L 0L; 0L 1L; -1L 0L; 0L -1L];\n\t\tlet cells = IdentitySet(b.squareSpiralRank);\n\t\tlet [x, y] = c;\n\t\tlet path = [c];\n\t\t(n - 1L).timesRepeat {\n\t\t\tlet r = squareSpiralRank(x, y, 1L);\n\t\t\tcells.includes(r).if {\n\t\t\t\tcells.remove!(r);\n\t\t\t\td := d + 1L\n\t\t\t} {\n\t\t\t\tcells.add!(r);\n\t\t\t\td := d - 1L\n\t\t\t};\n\t\t\t[x, y] := [x, y] + steps[d.mod(4L, 1L)];\n\t\t\tpath.add!([x, y])\n\t\t};\n\t\tpath\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "langtonsAntPath",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _langtonsAntPath_4(_n, [0n, 0n], [], 3n);
  }, ["n"]),
  "{ :n |\n\t\tn.langtonsAntPath([0L, 0L], [], 3L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "langtonsAntPath",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _langtonsAntPath_4(_n, [0n, 0n], [], 3n);
  }, ["n"]),
  "{ :n |\n\t\tn.langtonsAntPath([0L, 0L], [], 3L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "cantorPairingFunction",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _solidusSolidus_2(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(_square_1(_x), _x),
            _asterisk_2(_asterisk_2(2n, _x), _y),
          ),
          _asterisk_2(3n, _y),
        ),
        _square_1(_y),
      ),
      2n,
    );
  }, ["x", "y"]),
  "{ :x :y |\n\t\tx.square + x + (2L * x * y) + (3L * y) + y.square // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "cantorPairingFunction",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _solidusSolidus_2(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(_square_1(_x), _x),
            _asterisk_2(_asterisk_2(2n, _x), _y),
          ),
          _asterisk_2(3n, _y),
        ),
        _square_1(_y),
      ),
      2n,
    );
  }, ["x", "y"]),
  "{ :x :y |\n\t\tx.square + x + (2L * x * y) + (3L * y) + y.square // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "inverseCantorPairingFunction",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _w = _L_1(
      _floor_1(
        _solidus_2(
          _hyphenMinus_2(_sqrt_1(_plusSign_2(_asterisk_2(8n, _z), 1n)), 1n),
          2n,
        ),
      ),
    );
    let _t = _solidusSolidus_2(_plusSign_2(_square_1(_w), _w), 2n);
    let _y = _hyphenMinus_2(_z, _t);
    let _x = _hyphenMinus_2(_w, _y);
    return [_x, _y];
  }, ["z"]),
  "{ :z |\n\t\tlet w = ((((8 * z) + 1).sqrt - 1) / 2).floor.L;\n\t\tlet t = (w.square + w) // 2L;\n\t\tlet y = z - t;\n\t\tlet x = w - y;\n\t\t[x, y]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "inverseCantorPairingFunction",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _w = _L_1(
      _floor_1(
        _solidus_2(
          _hyphenMinus_2(_sqrt_1(_plusSign_2(_asterisk_2(8n, _z), 1n)), 1n),
          2n,
        ),
      ),
    );
    let _t = _solidusSolidus_2(_plusSign_2(_square_1(_w), _w), 2n);
    let _y = _hyphenMinus_2(_z, _t);
    let _x = _hyphenMinus_2(_w, _y);
    return [_x, _y];
  }, ["z"]),
  "{ :z |\n\t\tlet w = ((((8 * z) + 1).sqrt - 1) / 2).floor.L;\n\t\tlet t = (w.square + w) // 2L;\n\t\tlet y = z - t;\n\t\tlet x = w - y;\n\t\t[x, y]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "inverseRosenbergStrongPairingFunction",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _m = _integerSquareRoot_1(_z);
    let _n = _square_1(_m);
    return _if_3(
      _lessThanSign_2(_hyphenMinus_2(_z, _n), _m),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_2(_z, _n), _m];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_m, _hyphenMinus_2(_plusSign_2(_n, _asterisk_2(2n, _m)), _z)];
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\tlet m = z.integerSquareRoot;\n\t\tlet n = m.square;\n\t\t(z - n < m).if {\n\t\t\t[z - n, m]\n\t\t} {\n\t\t\t[m, n + (2 * m) - z]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "inverseRosenbergStrongPairingFunction",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _m = _integerSquareRoot_1(_z);
    let _n = _square_1(_m);
    return _if_3(
      _lessThanSign_2(_hyphenMinus_2(_z, _n), _m),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_2(_z, _n), _m];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_m, _hyphenMinus_2(_plusSign_2(_n, _asterisk_2(2n, _m)), _z)];
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\tlet m = z.integerSquareRoot;\n\t\tlet n = m.square;\n\t\t(z - n < m).if {\n\t\t\t[z - n, m]\n\t\t} {\n\t\t\t[m, n + (2 * m) - z]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "rosenbergStrongPairingFunction",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _a = _max_2(_x, _y);
    return _hyphenMinus_2(_plusSign_2(_plusSign_2(_square_1(_a), _a), _x), _y);
  }, ["x", "y"]),
  "{ :x :y |\n\t\tlet a = x.max(y);\n\t\ta.square + a + x - y\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "rosenbergStrongPairingFunction",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    let _a = _max_2(_x, _y);
    return _hyphenMinus_2(_plusSign_2(_plusSign_2(_square_1(_a), _a), _x), _y);
  }, ["x", "y"]),
  "{ :x :y |\n\t\tlet a = x.max(y);\n\t\ta.square + a + x - y\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "cantorPairingFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar11 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar11, 1n);
        let _y = _at_2(__SplVar11, 2n);
        return _cantorPairingFunction_2(_x, _y);
      }, ["v"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :v |\n\t\t\tlet [x, y] = v;\n\t\t\tcantorPairingFunction(x, y)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerSequence",
  "rosenbergStrongPairingFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar12 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar12, 1n);
        let _y = _at_2(__SplVar12, 2n);
        let _a = _max_2(_x, _y);
        return _hyphenMinus_2(
          _plusSign_2(_plusSign_2(_square_1(_a), _a), _x),
          _y,
        );
      }, ["v"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :v |\n\t\t\tlet [x, y] = v;\n\t\t\tlet a = x.max(y);\n\t\t\ta.square + a + x - y\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "IntegerSequence",
  "inverseCantorPairingFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseCantorPairingFunction_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(inverseCantorPairingFunction/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "IntegerSequence",
  "inverseRosenbergStrongPairingFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseRosenbergStrongPairingFunction_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(inverseRosenbergStrongPairingFunction/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "IntegerSequence",
  "christoffelWord",
  ["c", "k"],
  sl.annotateFunction(function (_c, _k) {
    /* Statements */
    let _x = 1n;
    let _y = 0n;
    let _a = [0n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_plusSign_2(_y, 1n), _asterisk_2(_c, _x)),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_a, 1n);
            return _y = _plusSign_2(_y, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_a, 0n);
            return _x = _plusSign_2(_x, 1n);
          }, []),
        );
      }, ["n"]),
    );
    return _a;
  }, ["c", "k"]),
  "{ :c :k |\n\t\tlet x = 1;\n\t\tlet y = 0;\n\t\tlet a = [0];\n\t\t1.toDo(k - 1) { :n |\n\t\t\t((y + 1) <= (c * x)).if {\n\t\t\t\ta.add!(1);\n\t\t\t\ty := y + 1\n\t\t\t} {\n\t\t\t\ta.add!(0);\n\t\t\t\tx := x + 1\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "IntegerSequence",
  "sturmianWord",
  ["c", "k"],
  sl.annotateFunction(function (_c, _k) {
    /* Statements */
    return _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _hyphenMinus_2(
          _floor_1(_asterisk_2(_plusSign_2(_n, 1n), _c)),
          _floor_1(_asterisk_2(_n, _c)),
        );
      }, ["n"]),
    );
  }, ["c", "k"]),
  "{ :c :k |\n\t\t1.toCollect(k) { :n |\n\t\t\tfloor((n + 1) * c) - floor(n * c)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerSequence",
  "rationalOrderingFibonacci",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_r) {
        /* Statements */
        return _plusSign_2(
          _catenate_1(_collect_2(
            _r,
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _if_3(
                _greaterThanSign_2(_x, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_x, _hyphenMinus_2(_solidus_2(1n, _x), 1n)];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_solidus_2(_x, 1n)];
                }, []),
              );
            }, ["x"]),
          )),
          1n,
        );
      }, ["r"]),
      [_Fraction_2(1n, 1n)],
      _hyphenMinus_2(_self, 1n),
    );
  }, ["self"]),
  "{ :self |\n\t\t{ :r |\n\t\t\t(\n\t\t\t\tr.collect { :x |\n\t\t\t\t\t(x > 1L).if {\n\t\t\t\t\t\t[x, 1L / x - 1L]\n\t\t\t\t\t} {\n\t\t\t\t\t\t[x / 1L]\n\t\t\t\t\t}\n\t\t\t\t}.catenate\n\t\t\t) + 1L\n\t\t}.nestList([1/1], self - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerSequence",
  "rationalOrderingFibonacci",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestList_3(
      sl.annotateFunction(function (_r) {
        /* Statements */
        return _plusSign_2(
          _catenate_1(_collect_2(
            _r,
            sl.annotateFunction(function (_x) {
              /* Statements */
              return _if_3(
                _greaterThanSign_2(_x, 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_x, _hyphenMinus_2(_solidus_2(1n, _x), 1n)];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_solidus_2(_x, 1n)];
                }, []),
              );
            }, ["x"]),
          )),
          1n,
        );
      }, ["r"]),
      [_Fraction_2(1n, 1n)],
      _hyphenMinus_2(_self, 1n),
    );
  }, ["self"]),
  "{ :self |\n\t\t{ :r |\n\t\t\t(\n\t\t\t\tr.collect { :x |\n\t\t\t\t\t(x > 1L).if {\n\t\t\t\t\t\t[x, 1L / x - 1L]\n\t\t\t\t\t} {\n\t\t\t\t\t\t[x / 1L]\n\t\t\t\t\t}\n\t\t\t\t}.catenate\n\t\t\t) + 1L\n\t\t}.nestList([1/1], self - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "IntegerSequence",
  "rationalOrdering",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "Fibonacci",
        sl.annotateFunction(function () {
          /* Statements */
          let _a = _fibonacciSequenceUpTo_1(_anInteger);
          let _b = _hyphenMinus_2(_size_1(_a), 2n);
          let _c = _rationalOrderingFibonacci_1(_b);
          return _first_2(_catenate_1(_c), _anInteger);
        }, []),
      ),
    ]);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.caseOf(\n\t\t\t[\n\t\t\t\t'Fibonacci' -> {\n\t\t\t\t\tlet a = anInteger.fibonacciSequenceUpTo;\n\t\t\t\t\tlet b = a.size - 2L;\n\t\t\t\t\tlet c = b.rationalOrderingFibonacci;\n\t\t\t\t\tc.catenate.first(anInteger)\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);
