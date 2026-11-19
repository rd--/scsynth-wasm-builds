/*  Requires: List String  */

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "additivePersistence",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _sum_1))),
      1n,
    );
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, sum/1).second.size - 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "additivePersistence",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _sum_1))),
      1n,
    );
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, sum/1).second.size - 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "aliquotSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_allButLast_1(_divisors_1(_n)));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.allButLast.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "aliquotSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_1(_allButLast_1(_divisors_1(_n)));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.allButLast.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "alternatingBitSum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _alternatingSum_1(_reverse_1(_integerDigits_2(_self, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself.integerDigits(2)\n\t\t.reverse\n\t\t.alternatingSum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "alternatingBitSum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _alternatingSum_1(_reverse_1(_integerDigits_2(_self, 2n)));
  }, ["self"]),
  "{ :self |\n\t\tself.integerDigits(2)\n\t\t.reverse\n\t\t.alternatingSum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "amusicalPermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_asterisk_2(3n, _n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(3n, _n), 2n), 4n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\t3L * n // 2L\n\t\t} {\n\t\t\t(3L * n + 2L) // 4L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "amusicalPermutation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_asterisk_2(3n, _n), 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(_plusSign_2(_asterisk_2(3n, _n), 2n), 4n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isEven.if {\n\t\t\t3L * n // 2L\n\t\t} {\n\t\t\t(3L * n + 2L) // 4L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "antiDivisors",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _select_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _lessThanSign_2(
          _abs_1(_hyphenMinus_2(_percentSign_2(_n, _x), _solidus_2(_x, 2n))),
          1n,
        );
      }, ["x"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n - 1L;\n\t\t2L.to(m).select { :x |\n\t\t\t((n % x) - (x / 2L)).abs < 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "antiDivisors",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _select_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _lessThanSign_2(
          _abs_1(_hyphenMinus_2(_percentSign_2(_n, _x), _solidus_2(_x, 2n))),
          1n,
        );
      }, ["x"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n - 1L;\n\t\t2L.to(m).select { :x |\n\t\t\t((n % x) - (x / 2L)).abs < 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "antiDivisorsClassSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _sum_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_d) {
        /* Statements */
        let _a = _percentSign_2(_n, _d);
        let _b = _solidus_2(_hyphenMinus_2(_d, 1n), 2n);
        let _c = _solidus_2(_plusSign_2(_d, 1n), 2n);
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _b);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _c);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
        ]);
      }, ["d"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n - 1L;\n\t\t2L.to(m).sum { :d |\n\t\t\tlet a = n % d;\n\t\t\tlet b = (d - 1L) / 2L;\n\t\t\tlet c = (d + 1L) / 2L;\n\t\t\t[\n\t\t\t\t{ a = b } -> { -1L },\n\t\t\t\t{ a = c } -> { 1L },\n\t\t\t\t{ true } -> { 0L }\n\t\t\t].which\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "antiDivisorsClassSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    return _sum_2(
      _to_2(2n, _m),
      sl.annotateFunction(function (_d) {
        /* Statements */
        let _a = _percentSign_2(_n, _d);
        let _b = _solidus_2(_hyphenMinus_2(_d, 1n), 2n);
        let _c = _solidus_2(_plusSign_2(_d, 1n), 2n);
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _b);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _c);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          ),
        ]);
      }, ["d"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n - 1L;\n\t\t2L.to(m).sum { :d |\n\t\t\tlet a = n % d;\n\t\t\tlet b = (d - 1L) / 2L;\n\t\t\tlet c = (d + 1L) / 2L;\n\t\t\t[\n\t\t\t\t{ a = b } -> { -1L },\n\t\t\t\t{ a = c } -> { 1L },\n\t\t\t\t{ true } -> { 0L }\n\t\t\t].which\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "assertIsInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not an integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not an integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "assertIsInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not an integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not an integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "assertIsNonNegativeInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Negative integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isNonNegativeInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Negative integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "assertIsNonNegativeInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Negative integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isNonNegativeInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Negative integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "assertIsPositiveInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isPositiveInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not a positive integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "assertIsPositiveInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isPositiveInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not a positive integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "assertIsPositiveOddInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveOddInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive odd integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isPositiveOddInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not a positive odd integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "assertIsPositiveOddInteger",
  ["self", "origin"],
  sl.annotateFunction(function (_self, _origin) {
    /* Statements */
    return _if_3(
      _isPositiveOddInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Not a positive odd integer", [_origin]);
      }, []),
    );
  }, ["self", "origin"]),
  "{ :self :origin |\n\t\tself.isPositiveOddInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Not a positive odd integer', [origin])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "balancedTernaryDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _caseOf_2(_percentSign_2(_n, 3n), [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [0n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [1n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [-1n],
                  _f_1(_solidusSolidus_2(_plusSign_2(_n, 1n), 3n)),
                );
              }, []),
            ),
          ]);
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _reverse_1(_f_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tlet f = { :n |\n\t\t\t(n = 0).if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\t(n % 3).caseOf(\n\t\t\t\t\t[\n\t\t\t\t\t\t0 -> { [0] ++ f(n // 3) },\n\t\t\t\t\t\t1 -> { [1] ++ f(n // 3) },\n\t\t\t\t\t\t2 -> { [-1] ++ f((n + 1) // 3) }\n\t\t\t\t\t]\n\t\t\t\t)\n\t\t\t}\n\t\t};\n\t\tf(self).reverse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "balancedTernaryDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_n, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _caseOf_2(_percentSign_2(_n, 3n), [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [0n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [1n],
                  _f_1(_solidusSolidus_2(_n, 3n)),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSignPlusSign_2(
                  [-1n],
                  _f_1(_solidusSolidus_2(_plusSign_2(_n, 1n), 3n)),
                );
              }, []),
            ),
          ]);
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _reverse_1(_f_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tlet f = { :n |\n\t\t\t(n = 0).if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\t(n % 3).caseOf(\n\t\t\t\t\t[\n\t\t\t\t\t\t0 -> { [0] ++ f(n // 3) },\n\t\t\t\t\t\t1 -> { [1] ++ f(n // 3) },\n\t\t\t\t\t\t2 -> { [-1] ++ f((n + 1) // 3) }\n\t\t\t\t\t]\n\t\t\t\t)\n\t\t\t}\n\t\t};\n\t\tf(self).reverse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bernsteinBasis",
  ["d", "n", "x"],
  sl.annotateFunction(function (_d, _n, _x) {
    /* Statements */
    _x = _clip_3(_x, 0n, 1n);
    return _asterisk_2(
      _asterisk_2(_binomial_2(_d, _n), _circumflexAccent_2(_x, _n)),
      _circumflexAccent_2(_hyphenMinus_2(1n, _x), _hyphenMinus_2(_d, _n)),
    );
  }, ["d", "n", "x"]),
  "{ :d :n :x |\n\t\tx := x.clip(0, 1);\n\t\td.binomial(n) * (x ^ n) * ((1 - x) ^ (d - n))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bernsteinBasis",
  ["d", "n", "x"],
  sl.annotateFunction(function (_d, _n, _x) {
    /* Statements */
    _x = _clip_3(_x, 0n, 1n);
    return _asterisk_2(
      _asterisk_2(_binomial_2(_d, _n), _circumflexAccent_2(_x, _n)),
      _circumflexAccent_2(_hyphenMinus_2(1n, _x), _hyphenMinus_2(_d, _n)),
    );
  }, ["d", "n", "x"]),
  "{ :d :n :x |\n\t\tx := x.clip(0, 1);\n\t\td.binomial(n) * (x ^ n) * ((1 - x) ^ (d - n))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "binaryExpansion",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _integerDigits_3(_n, 2n, _k);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tn.integerDigits(2L, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "binaryExpansion",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _integerDigits_3(_n, 2n, _k);
  }, ["n", "k"]),
  "{ :n :k |\n\t\tn.integerDigits(2L, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "binaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "binaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "binaryExponents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _bitLength_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_bitAt_2(_self, _index), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _hyphenMinus_2(_index, 1n));
          }, []),
        );
      }, ["index"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t1.toDo(self.bitLength) { :index |\n\t\t\t(self.bitAt(index) = 1).ifTrue {\n\t\t\t\tanswer.add!(index - 1)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "binaryExponents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _bitLength_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_bitAt_2(_self, _index), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _hyphenMinus_2(_index, 1n));
          }, []),
        );
      }, ["index"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\t1.toDo(self.bitLength) { :index |\n\t\t\t(self.bitAt(index) = 1).ifTrue {\n\t\t\t\tanswer.add!(index - 1)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "binaryRunLengthEncode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "binaryRunLengthEncode: negative integer");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _runLengths_1(_binaryExpansion_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0L).if {\n\t\t\tself.error('binaryRunLengthEncode: negative integer')\n\t\t} {\n\t\t\t(self = 0L).if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\tself.binaryExpansion.runLengths\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "binaryRunLengthEncode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "binaryRunLengthEncode: negative integer");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _runLengths_1(_binaryExpansion_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0L).if {\n\t\t\tself.error('binaryRunLengthEncode: negative integer')\n\t\t} {\n\t\t\t(self = 0L).if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\tself.binaryExpansion.runLengths\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bitIff",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    return _binaryContraction_1(
      _boole_1(
        _collect_2(
          _Range_3(_k, 1n, -1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _equalsSign_2(_bitAt_2(_p, _i), _bitAt_2(_q, _i));
          }, ["i"]),
        ),
      ),
    );
  }, ["p", "q"]),
  "{ :p :q |\n\t\tlet k = p.bitLength.max(q.bitLength);\n\t\tRange(k, 1L, -1L).collect { :i |\n\t\t\tp.bitAt(i) = q.bitAt(i)\n\t\t}.boole.binaryContraction\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bitIff",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    return _binaryContraction_1(
      _boole_1(
        _collect_2(
          _Range_3(_k, 1n, -1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _equalsSign_2(_bitAt_2(_p, _i), _bitAt_2(_q, _i));
          }, ["i"]),
        ),
      ),
    );
  }, ["p", "q"]),
  "{ :p :q |\n\t\tlet k = p.bitLength.max(q.bitLength);\n\t\tRange(k, 1L, -1L).collect { :i |\n\t\t\tp.bitAt(i) = q.bitAt(i)\n\t\t}.boole.binaryContraction\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bitImplies",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    let _r = _bitNot_2(_p, _k);
    return _bitOr_2(_r, _q);
  }, ["p", "q"]),
  "{ :p :q |\n\t\tlet k = p.bitLength.max(q.bitLength);\n\t\tlet r = p.bitNot(k);\n\t\tr.bitOr(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bitImplies",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _k = _max_2(_bitLength_1(_p), _bitLength_1(_q));
    let _r = _bitNot_2(_p, _k);
    return _bitOr_2(_r, _q);
  }, ["p", "q"]),
  "{ :p :q |\n\t\tlet k = p.bitLength.max(q.bitLength);\n\t\tlet r = p.bitNot(k);\n\t\tr.bitOr(q)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bitLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPositive_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_self, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_bitNot_1(_self), 2n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBetween(-1L, 0L).if {\n\t\t\t0L\n\t\t} {\n\t\t\tself.isPositive.if {\n\t\t\t\tself.integerLength(2L)\n\t\t\t} {\n\t\t\t\tself.bitNot.integerLength(2L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bitLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPositive_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_self, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerLength_2(_bitNot_1(_self), 2n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBetween(-1L, 0L).if {\n\t\t\t0L\n\t\t} {\n\t\t\tself.isPositive.if {\n\t\t\t\tself.integerLength(2L)\n\t\t\t} {\n\t\t\t\tself.bitNot.integerLength(2L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bitNor",
  ["a", "b", "k"],
  sl.annotateFunction(function (_a, _b, _k) {
    /* Statements */
    return _bitNot_2(_bitOr_2(_a, _b), _k);
  }, ["a", "b", "k"]),
  "{ :a :b :k |\n\t\tbitOr(a, b).bitNot(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bitNor",
  ["a", "b", "k"],
  sl.annotateFunction(function (_a, _b, _k) {
    /* Statements */
    return _bitNot_2(_bitOr_2(_a, _b), _k);
  }, ["a", "b", "k"]),
  "{ :a :b :k |\n\t\tbitOr(a, b).bitNot(k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bitNot",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _d = _integerDigits_3(_self, 2n, _k);
    return _fromDigits_2(_hyphenMinus_2(1n, _d), 2n);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tlet d = self.integerDigits(2L, k);\n\t\t(1L - d).fromDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bitNot",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _d = _integerDigits_3(_self, 2n, _k);
    return _fromDigits_2(_hyphenMinus_2(1n, _d), 2n);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tlet d = self.integerDigits(2L, k);\n\t\t(1L - d).fromDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bjorklundsAlgorithm",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return null;
      }, ["each"]),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\tk.bjorklundsAlgorithmDo(n) { :each | nil }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bjorklundsAlgorithm",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return null;
      }, ["each"]),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\tk.bjorklundsAlgorithmDo(n) { :each | nil }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bjorklundsAlgorithmDo",
  ["k", "n", "aBlock/1"],
  sl.annotateFunction(function (_k, _n, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _k, _n, _aBlock_1",
    ); /* Statements */
    let _s = _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return [1n];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
      }, ["i"]),
    );
    let _d = _hyphenMinus_2(_n, _k);
    let _z = _d;
    _aBlock_1(_s);
    _n = _max_2(_k, _d);
    _k = _min_2(_k, _d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSign_2(_z, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_k, 1n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _addAllInPlace_2(
              _at_2(_s, _i),
              _at_2(_s, _plusSign_2(_hyphenMinus_2(_size_1(_s), _i), 1n)),
            );
          }, ["i"]),
        );
        _removeLastInPlace_2(_s, _k);
        _aBlock_1(_s);
        _z = _hyphenMinus_2(_z, _k);
        _d = _hyphenMinus_2(_n, _k);
        _n = _max_2(_k, _d);
        return _k = _min_2(_k, _d);
      }, []),
    );
    return _flatten_1(_s);
  }, ["k", "n", "aBlock/1"]),
  "{ :k :n :aBlock/1 |\n\t\tlet s = 1L.toCollect(n) { :i |\n\t\t\t(i <= k).if {\n\t\t\t\t[1L]\n\t\t\t} {\n\t\t\t\t[0L]\n\t\t\t}\n\t\t};\n\t\tlet d = n - k;\n\t\tlet z = d;\n\t\taBlock(s);\n\t\tn := k.max(d);\n\t\tk := k.min(d);\n\t\t{\n\t\t\tz > 0L | {\n\t\t\t\tk > 1L\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\t1.toDo(k) { :i |\n\t\t\t\ts[i].addAll!(s[s.size - i + 1])\n\t\t\t};\n\t\t\ts.removeLast!(k);\n\t\t\taBlock(s);\n\t\t\tz := z - k;\n\t\t\td := n - k;\n\t\t\tn := k.max(d);\n\t\t\tk := k.min(d)\n\t\t};\n\t\ts.flatten\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bjorklundsAlgorithmDo",
  ["k", "n", "aBlock/1"],
  sl.annotateFunction(function (_k, _n, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _k, _n, _aBlock_1",
    ); /* Statements */
    let _s = _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return [1n];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [0n];
          }, []),
        );
      }, ["i"]),
    );
    let _d = _hyphenMinus_2(_n, _k);
    let _z = _d;
    _aBlock_1(_s);
    _n = _max_2(_k, _d);
    _k = _min_2(_k, _d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _greaterThanSign_2(_z, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_k, 1n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _addAllInPlace_2(
              _at_2(_s, _i),
              _at_2(_s, _plusSign_2(_hyphenMinus_2(_size_1(_s), _i), 1n)),
            );
          }, ["i"]),
        );
        _removeLastInPlace_2(_s, _k);
        _aBlock_1(_s);
        _z = _hyphenMinus_2(_z, _k);
        _d = _hyphenMinus_2(_n, _k);
        _n = _max_2(_k, _d);
        return _k = _min_2(_k, _d);
      }, []),
    );
    return _flatten_1(_s);
  }, ["k", "n", "aBlock/1"]),
  "{ :k :n :aBlock/1 |\n\t\tlet s = 1L.toCollect(n) { :i |\n\t\t\t(i <= k).if {\n\t\t\t\t[1L]\n\t\t\t} {\n\t\t\t\t[0L]\n\t\t\t}\n\t\t};\n\t\tlet d = n - k;\n\t\tlet z = d;\n\t\taBlock(s);\n\t\tn := k.max(d);\n\t\tk := k.min(d);\n\t\t{\n\t\t\tz > 0L | {\n\t\t\t\tk > 1L\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\t1.toDo(k) { :i |\n\t\t\t\ts[i].addAll!(s[s.size - i + 1])\n\t\t\t};\n\t\t\ts.removeLast!(k);\n\t\t\taBlock(s);\n\t\t\tz := z - k;\n\t\t\td := n - k;\n\t\t\tn := k.max(d);\n\t\t\tk := k.min(d)\n\t\t};\n\t\ts.flatten\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "bjorklundsAlgorithmSequence",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    let _a = [];
    _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_a, _flatten_1(_each));
      }, ["each"]),
    );
    return _a;
  }, ["k", "n"]),
  "{ :k :n |\n\t\tlet a = [];\n\t\tk.bjorklundsAlgorithmDo(n) { :each |\n\t\t\ta.add!(each.flatten)\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "bjorklundsAlgorithmSequence",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    let _a = [];
    _bjorklundsAlgorithmDo_3(
      _k,
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_a, _flatten_1(_each));
      }, ["each"]),
    );
    return _a;
  }, ["k", "n"]),
  "{ :k :n |\n\t\tlet a = [];\n\t\tk.bjorklundsAlgorithmDo(n) { :each |\n\t\t\ta.add!(each.flatten)\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "boole",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "boole");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tself.isOne.if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tself.error('boole')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "boole",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "boole");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tself.isOne.if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tself.error('boole')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "byteHexString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isByte_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _padLeft_3(_integerString_2(_self, 16n), [2n], "0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>byteHexString: not a byte");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isByte.if {\n\t\t\tself\n\t\t\t.integerString(16L)\n\t\t\t.padLeft([2], '0')\n\t\t} {\n\t\t\tself.error(\n\t\t\t\t'Float>>byteHexString: not a byte'\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "byteHexString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isByte_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _padLeft_3(_integerString_2(_self, 16n), [2n], "0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>byteHexString: not a byte");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isByte.if {\n\t\t\tself\n\t\t\t.integerString(16L)\n\t\t\t.padLeft([2], '0')\n\t\t} {\n\t\t\tself.error(\n\t\t\t\t'Float>>byteHexString: not a byte'\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "carryLessMultiplication",
  ["m", "n", "b"],
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_b, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _zero_1(_m);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _equalsSign_2(1n, _percentSign_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _s = _bitXor_2(_s, _m);
              }, []),
            );
            _n = _floor_1(_solidus_2(_n, 2n));
            return _m = _asterisk_2(_m, 2n);
          }, []),
        );
        return _s;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_b, "carryLessMultiplication: b!=2");
      }, []),
    );
  }, ["m", "n", "b"]),
  "{ :m :n :b |\n\t\t(b = 2).if {\n\t\t\tlet s = m.zero;\n\t\t\t{\n\t\t\t\tn > 0\n\t\t\t}.whileTrue {\n\t\t\t\t(1 = (n % 2)).ifTrue {\n\t\t\t\t\ts := bitXor(s, m)\n\t\t\t\t};\n\t\t\t\tn := floor(n / 2);\n\t\t\t\tm := m * 2\n\t\t\t};\n\t\t\ts\n\t\t} {\n\t\t\tb.error('carryLessMultiplication: b!=2')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "carryLessMultiplication",
  ["m", "n", "b"],
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_b, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _zero_1(_m);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _equalsSign_2(1n, _percentSign_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _s = _bitXor_2(_s, _m);
              }, []),
            );
            _n = _floor_1(_solidus_2(_n, 2n));
            return _m = _asterisk_2(_m, 2n);
          }, []),
        );
        return _s;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_b, "carryLessMultiplication: b!=2");
      }, []),
    );
  }, ["m", "n", "b"]),
  "{ :m :n :b |\n\t\t(b = 2).if {\n\t\t\tlet s = m.zero;\n\t\t\t{\n\t\t\t\tn > 0\n\t\t\t}.whileTrue {\n\t\t\t\t(1 = (n % 2)).ifTrue {\n\t\t\t\t\ts := bitXor(s, m)\n\t\t\t\t};\n\t\t\t\tn := floor(n / 2);\n\t\t\t\tm := m * 2\n\t\t\t};\n\t\t\ts\n\t\t} {\n\t\t\tb.error('carryLessMultiplication: b!=2')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "carryLessMultiplication",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _carryLessMultiplication_3(_m, _n, 2n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\tcarryLessMultiplication(m, n, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "carryLessMultiplication",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _carryLessMultiplication_3(_m, _n, 2n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\tcarryLessMultiplication(m, n, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "carryLessPower",
  ["n", "m", "b"],
  sl.annotateFunction(function (_n, _m, _b) {
    /* Statements */
    return _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _carryLessMultiplication_3(_x, _n, _b);
      }, ["x"]),
      _one_1(_n),
      _m,
    );
  }, ["n", "m", "b"]),
  "{ :n :m :b |\n\t\t{ :x |\n\t\t\tcarryLessMultiplication(x, n, b)\n\t\t}.iterate(n.one, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "carryLessPower",
  ["n", "m", "b"],
  sl.annotateFunction(function (_n, _m, _b) {
    /* Statements */
    return _iterate_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _carryLessMultiplication_3(_x, _n, _b);
      }, ["x"]),
      _one_1(_n),
      _m,
    );
  }, ["n", "m", "b"]),
  "{ :n :m :b |\n\t\t{ :x |\n\t\t\tcarryLessMultiplication(x, n, b)\n\t\t}.iterate(n.one, m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "carryLessPower",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _carryLessPower_3(_m, _n, 2n);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tcarryLessPower(m, n, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "carryLessPower",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _carryLessPower_3(_m, _n, 2n);
  }, ["n", "m"]),
  "{ :n :m |\n\t\tcarryLessPower(m, n, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "characterRange",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _toCollect_3(_self, _anInteger, _fromCodePoint_1);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.toCollect(anInteger, fromCodePoint/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "characterRange",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _toCollect_3(_self, _anInteger, _fromCodePoint_1);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.toCollect(anInteger, fromCodePoint/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "combinations",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _combinations_2(_to_2(1n, _n), _m);
  }, ["n", "m"]),
  "{ :n :m |\n\t\t1.to(n).combinations(m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "combinations",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _combinations_2(_to_2(1n, _n), _m);
  }, ["n", "m"]),
  "{ :n :m |\n\t\t1.to(n).combinations(m)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "commonResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _percentSign_2(_self, _modulus);
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tself % modulus\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "commonResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _percentSign_2(_self, _modulus);
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tself % modulus\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "congruencePredicate",
  ["c", "m"],
  sl.annotateFunction(function (_c, _m) {
    /* Statements */
    return sl.annotateFunction(function (_b) {
      /* Statements */
      return _equalsSign_2(_percentSign_2(_b, _m), _c);
    }, ["b"]);
  }, ["c", "m"]),
  "{ :c :m |\n\t\t{ :b |\n\t\t\tb % m = c\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "congruencePredicate",
  ["c", "m"],
  sl.annotateFunction(function (_c, _m) {
    /* Statements */
    return sl.annotateFunction(function (_b) {
      /* Statements */
      return _equalsSign_2(_percentSign_2(_b, _m), _c);
    }, ["b"]);
  }, ["c", "m"]),
  "{ :c :m |\n\t\t{ :b |\n\t\t\tb % m = c\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "decimalExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "decimalExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "decimalPeriod",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsInteger_2(_self, "decimalPeriod");
    return 0n;
  }, ["self"]),
  "{ :self |\n\t\tself.assertIsInteger('decimalPeriod');\n\t\t0L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "decimalPeriod",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsInteger_2(_self, "decimalPeriod");
    return 0n;
  }, ["self"]),
  "{ :self |\n\t\tself.assertIsInteger('decimalPeriod');\n\t\t0L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "dedekindPsi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _divisorSum_2(
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _solidus_2(_circumflexAccent_2(_moebiusMu_1(_d), 2n), _d);
      }, ["d"]),
    );
    return _round_1(_asterisk_2(_n, _m));
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.divisorSum { :d |\n\t\t\td.moebiusMu ^ 2L / d\n\t\t};\n\t\t(n * m).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "dedekindPsi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _divisorSum_2(
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _solidus_2(_circumflexAccent_2(_moebiusMu_1(_d), 2n), _d);
      }, ["d"]),
    );
    return _round_1(_asterisk_2(_n, _m));
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.divisorSum { :d |\n\t\t\td.moebiusMu ^ 2L / d\n\t\t};\n\t\t(n * m).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "dedekindPsi",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _solidus_2(
      _jordanTotient_2(_asterisk_2(_k, 2n), _n),
      _jordanTotient_2(_k, _n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k * 2L).jordanTotient(n) / k.jordanTotient(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "dedekindPsi",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _solidus_2(
      _jordanTotient_2(_asterisk_2(_k, 2n), _n),
      _jordanTotient_2(_k, _n),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k * 2L).jordanTotient(n) / k.jordanTotient(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitCount",
  ["n", "b", "d"],
  sl.annotateFunction(function (_n, _b, _d) {
    /* Statements */
    return _count_2(
      _integerDigits_2(_n, _b),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _d);
      }, ["each"]),
    );
  }, ["n", "b", "d"]),
  "{ :n :b :d |\n\t\tn.integerDigits(b).count { :each |\n\t\t\teach = d\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitCount",
  ["n", "b", "d"],
  sl.annotateFunction(function (_n, _b, _d) {
    /* Statements */
    return _count_2(
      _integerDigits_2(_n, _b),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_each, _d);
      }, ["each"]),
    );
  }, ["n", "b", "d"]),
  "{ :n :b :d |\n\t\tn.integerDigits(b).count { :each |\n\t\t\teach = d\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitCount",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _digits = _integerDigits_2(_n, _b);
    return _collect_2(
      _toBy_3(_hyphenMinus_2(_b, 1n), 0n, -1n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _count_2(
          _digits,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_each, _d);
          }, ["each"]),
        );
      }, ["d"]),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet digits = n.integerDigits(b);\n\t\t(b - 1).toBy(0, -1).collect { :d |\n\t\t\tdigits.count { :each |\n\t\t\t\teach = d\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitCount",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _digits = _integerDigits_2(_n, _b);
    return _collect_2(
      _toBy_3(_hyphenMinus_2(_b, 1n), 0n, -1n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _count_2(
          _digits,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_each, _d);
          }, ["each"]),
        );
      }, ["d"]),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet digits = n.integerDigits(b);\n\t\t(b - 1).toBy(0, -1).collect { :d |\n\t\t\tdigits.count { :each |\n\t\t\t\teach = d\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _digitCount_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.digitCount(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _digitCount_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.digitCount(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitProduct",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _product_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitProduct",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _product_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitProduct",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitProduct_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitProduct(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitProduct",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitProduct_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitProduct(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitSum",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _sum_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitSum",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _sum_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitSum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitSum_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitSum(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitSum",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitSum_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitSum(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitalRoot",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _sum_1));
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, sum/1).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitalRoot",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _sum_1));
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, sum/1).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitalRootSet",
  ["x", "b", "f/1"],
  sl.annotateFunction(function (_x, _b, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _x, _b, _f_1",
    ); /* Statements */
    let _seen = _Set_2([], _equalsSign_2);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_seen, _x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_seen, _x);
        return _x = _f_1(_integerDigits_2(_x, _b));
      }, []),
    );
    return [_x, _seen];
  }, ["x", "b", "f/1"]),
  "{ :x :b :f/1 |\n\t\tlet seen = Set([], =);\n\t\t{\n\t\t\tseen.includes(x)\n\t\t}.whileFalse {\n\t\t\tseen.add!(x);\n\t\t\tx := x.integerDigits(b).f\n\t\t};\n\t\t[x, seen]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitalRootSet",
  ["x", "b", "f/1"],
  sl.annotateFunction(function (_x, _b, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _x, _b, _f_1",
    ); /* Statements */
    let _seen = _Set_2([], _equalsSign_2);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_seen, _x);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_seen, _x);
        return _x = _f_1(_integerDigits_2(_x, _b));
      }, []),
    );
    return [_x, _seen];
  }, ["x", "b", "f/1"]),
  "{ :x :b :f/1 |\n\t\tlet seen = Set([], =);\n\t\t{\n\t\t\tseen.includes(x)\n\t\t}.whileFalse {\n\t\t\tseen.add!(x);\n\t\t\tx := x.integerDigits(b).f\n\t\t};\n\t\t[x, seen]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "divideOutAll",
  ["n", "d"],
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _a = [_n];
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Block definition: _break_0",
      ); /* Statements */
      let _m = _detectIfNone_3(
        _d,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _divisible_2(_n, _x);
        }, ["x"]),
        sl.annotateFunction(function () {
          /* Statements */
          return _break_0();
        }, []),
      );
      _n = _solidusSolidus_2(_n, _m);
      return _addInPlace_2(_a, _n);
    }, ["break/0"]));
    return _a;
  }, ["n", "d"]),
  "{ :n :d |\n\t\tlet a = [n];\n\t\t{ :break/0 |\n\t\t\tlet m = d.detectIfNone { :x |\n\t\t\t\tn.divisible(x)\n\t\t\t} {\n\t\t\t\tbreak()\n\t\t\t};\n\t\t\tn := n // m;\n\t\t\ta.add!(n)\n\t\t}.repeatForeverWithBreak;\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "divideOutAll",
  ["n", "d"],
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _a = [_n];
    _repeatForeverWithBreak_1(sl.annotateFunction(function (_break_0) {
      sl.splArityCheck(
        _break_0,
        0,
        "Block definition: _break_0",
      ); /* Statements */
      let _m = _detectIfNone_3(
        _d,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _divisible_2(_n, _x);
        }, ["x"]),
        sl.annotateFunction(function () {
          /* Statements */
          return _break_0();
        }, []),
      );
      _n = _solidusSolidus_2(_n, _m);
      return _addInPlace_2(_a, _n);
    }, ["break/0"]));
    return _a;
  }, ["n", "d"]),
  "{ :n :d |\n\t\tlet a = [n];\n\t\t{ :break/0 |\n\t\t\tlet m = d.detectIfNone { :x |\n\t\t\t\tn.divisible(x)\n\t\t\t} {\n\t\t\t\tbreak()\n\t\t\t};\n\t\t\tn := n // m;\n\t\t\ta.add!(n)\n\t\t}.repeatForeverWithBreak;\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "dividesImmediately",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isPrime_1(_solidus_2(_self, _operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(self / operand).isPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "dividesImmediately",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isPrime_1(_solidus_2(_self, _operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(self / operand).isPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "divisorSum",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _sum_2(_divisors_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.divisors.sum(aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "divisorSum",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _sum_2(_divisors_1(_self), _aBlock_1);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.divisors.sum(aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "divisorSummatoryFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _u = _isqrt_1(_x);
    return _hyphenMinus_2(
      _asterisk_2(
        2n,
        _sum_2(
          _to_2(1n, _u),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _floor_1(_solidus_2(_x, _k));
          }, ["k"]),
        ),
      ),
      _square_1(_u),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet u = x.isqrt;\n\t\t2L * 1L.to(u).sum { :k |\n\t\t\t(x / k).floor\n\t\t} - u.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "divisorSummatoryFunction",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _u = _isqrt_1(_x);
    return _hyphenMinus_2(
      _asterisk_2(
        2n,
        _sum_2(
          _to_2(1n, _u),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _floor_1(_solidus_2(_x, _k));
          }, ["k"]),
        ),
      ),
      _square_1(_u),
    );
  }, ["x"]),
  "{ :x |\n\t\tlet u = x.isqrt;\n\t\t2L * 1L.to(u).sum { :k |\n\t\t\t(x / k).floor\n\t\t} - u.square\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "divisors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    return _select_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_reverseSolidusReverseSolidus_2(_n, _each), 0n);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\t1L.to(n).select { :each |\n\t\t\tn \\\\ each = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "divisors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    return _select_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_reverseSolidusReverseSolidus_2(_n, _each), 0n);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\t1L.to(n).select { :each |\n\t\t\tn \\\\ each = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "elementaryCellularAutomaton",
  ["ruleNumber", "initialState", "stepLimit"],
  sl.annotateFunction(function (_ruleNumber, _initialState, _stepLimit) {
    /* Statements */
    let _stateSize = _size_1(_initialState);
    let _ruleTable = _integerDigits_3(_ruleNumber, 2n, 8n);
    let _stepCount = 0n;
    let _answer = [_initialState];
    let _previousState = _initialState;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_stepCount, _stepLimit);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextState = _toCollect_3(
          1n,
          _stateSize,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _j = [_hyphenMinus_2(_i, 1n), _i, _plusSign_2(_i, 1n)];
            let _k = _fromDigits_2(_atAllWrap_2(_previousState, _j), 2n);
            return _at_2(_ruleTable, _hyphenMinus_2(8n, _k));
          }, ["i"]),
        );
        _addInPlace_2(_answer, _nextState);
        _previousState = _nextState;
        return _stepCount = _plusSign_2(_stepCount, 1n);
      }, []),
    );
    return _answer;
  }, ["ruleNumber", "initialState", "stepLimit"]),
  "{ :ruleNumber :initialState :stepLimit |\n\t\tlet stateSize = initialState.size;\n\t\tlet ruleTable = ruleNumber.integerDigits(2, 8);\n\t\tlet stepCount = 0;\n\t\tlet answer = [initialState];\n\t\tlet previousState = initialState;\n\t\t{ stepCount < stepLimit }.whileTrue {\n\t\t\tlet nextState = 1.toCollect(stateSize) { :i |\n\t\t\t\tlet j = [i - 1, i, i + 1];\n\t\t\t\tlet k = previousState.atAllWrap(j).fromDigits(2);\n\t\t\t\truleTable[8 - k]\n\t\t\t};\n\t\t\tanswer.add!(nextState);\n\t\t\tpreviousState := nextState;\n\t\t\tstepCount := stepCount + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "elementaryCellularAutomaton",
  ["ruleNumber", "initialState", "stepLimit"],
  sl.annotateFunction(function (_ruleNumber, _initialState, _stepLimit) {
    /* Statements */
    let _stateSize = _size_1(_initialState);
    let _ruleTable = _integerDigits_3(_ruleNumber, 2n, 8n);
    let _stepCount = 0n;
    let _answer = [_initialState];
    let _previousState = _initialState;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_stepCount, _stepLimit);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextState = _toCollect_3(
          1n,
          _stateSize,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _j = [_hyphenMinus_2(_i, 1n), _i, _plusSign_2(_i, 1n)];
            let _k = _fromDigits_2(_atAllWrap_2(_previousState, _j), 2n);
            return _at_2(_ruleTable, _hyphenMinus_2(8n, _k));
          }, ["i"]),
        );
        _addInPlace_2(_answer, _nextState);
        _previousState = _nextState;
        return _stepCount = _plusSign_2(_stepCount, 1n);
      }, []),
    );
    return _answer;
  }, ["ruleNumber", "initialState", "stepLimit"]),
  "{ :ruleNumber :initialState :stepLimit |\n\t\tlet stateSize = initialState.size;\n\t\tlet ruleTable = ruleNumber.integerDigits(2, 8);\n\t\tlet stepCount = 0;\n\t\tlet answer = [initialState];\n\t\tlet previousState = initialState;\n\t\t{ stepCount < stepLimit }.whileTrue {\n\t\t\tlet nextState = 1.toCollect(stateSize) { :i |\n\t\t\t\tlet j = [i - 1, i, i + 1];\n\t\t\t\tlet k = previousState.atAllWrap(j).fromDigits(2);\n\t\t\t\truleTable[8 - k]\n\t\t\t};\n\t\t\tanswer.add!(nextState);\n\t\t\tpreviousState := nextState;\n\t\t\tstepCount := stepCount + 1\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "euclideanAlgorithm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_b, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _b;
        _b = _percentSign_2(_a, _b);
        return _a = _t;
      }, []),
    );
    return _a;
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{\n\t\t\tb != 0\n\t\t}.whileTrue {\n\t\t\tlet t = b;\n\t\t\tb := a % b;\n\t\t\ta := t\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "euclideanAlgorithm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_b, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _b;
        _b = _percentSign_2(_a, _b);
        return _a = _t;
      }, []),
    );
    return _a;
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{\n\t\t\tb != 0\n\t\t}.whileTrue {\n\t\t\tlet t = b;\n\t\t\tb := a % b;\n\t\t\ta := t\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "euclidsFormula",
  ["m", "n", "k"],
  sl.annotateFunction(function (_m, _n, _k) {
    /* Statements */
    let _a = _asterisk_2(_k, _hyphenMinus_2(_square_1(_m), _square_1(_n)));
    let _b = _asterisk_2(_asterisk_2(_asterisk_2(_k, 2n), _m), _n);
    let _c = _asterisk_2(_k, _plusSign_2(_square_1(_m), _square_1(_n)));
    return [_a, _b, _c];
  }, ["m", "n", "k"]),
  "{ :m :n :k |\n\t\tlet a = k * (m.square - n.square);\n\t\tlet b = k * 2 * m * n;\n\t\tlet c = k * (m.square + n.square);\n\t\t[a, b, c]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "euclidsFormula",
  ["m", "n", "k"],
  sl.annotateFunction(function (_m, _n, _k) {
    /* Statements */
    let _a = _asterisk_2(_k, _hyphenMinus_2(_square_1(_m), _square_1(_n)));
    let _b = _asterisk_2(_asterisk_2(_asterisk_2(_k, 2n), _m), _n);
    let _c = _asterisk_2(_k, _plusSign_2(_square_1(_m), _square_1(_n)));
    return [_a, _b, _c];
  }, ["m", "n", "k"]),
  "{ :m :n :k |\n\t\tlet a = k * (m.square - n.square);\n\t\tlet b = k * 2 * m * n;\n\t\tlet c = k * (m.square + n.square);\n\t\t[a, b, c]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "euclidsFormula",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _euclidsFormula_3(_m, _n, 1n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\teuclidsFormula(m, n, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "euclidsFormula",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _euclidsFormula_3(_m, _n, 1n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\teuclidsFormula(m, n, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "eulerPhi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _toBy_3(-1n, _self, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _to_2(1n, _self);
          }, []),
        );
        return _size_1(_select_2(
          _l,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_gcd_2(_self, _each), 1n);
          }, ["each"]),
        ));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet l = self.isNegative.if {\n\t\t\t\t-1L.toBy(self, -1L)\n\t\t\t} {\n\t\t\t\t1L.to(self)\n\t\t\t};\n\t\t\tl.select { :each |\n\t\t\t\tself.gcd(each) = 1L\n\t\t\t}.size\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "eulerPhi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _toBy_3(-1n, _self, -1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _to_2(1n, _self);
          }, []),
        );
        return _size_1(_select_2(
          _l,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _equalsSign_2(_gcd_2(_self, _each), 1n);
          }, ["each"]),
        ));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet l = self.isNegative.if {\n\t\t\t\t-1L.toBy(self, -1L)\n\t\t\t} {\n\t\t\t\t1L.to(self)\n\t\t\t};\n\t\t\tl.select { :each |\n\t\t\t\tself.gcd(each) = 1L\n\t\t\t}.size\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "eulerPhiInverse",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [1n, 2n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _select_2(_plusSign_2(_divisors_1(_m), 1n), _isPrime_1);
            let _nmax = _asterisk_2(
              _m,
              _product_1(_solidus_2(_p, _hyphenMinus_2(_p, 1n))),
            );
            let _n = _m;
            let _nn = [];
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_n, _nmax);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _equalsSign_2(_eulerPhi_1(_n), _m),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_nn, _n);
                  }, []),
                );
                return _n = _plusSign_2(_n, 1n);
              }, []),
            );
            return _nn;
          }, []),
        );
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\t(m = 1L).if {\n\t\t\t[1L, 2L]\n\t\t} {\n\t\t\tm.isOdd.if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\tlet p = select(divisors(m) + 1L, isPrime/1);\n\t\t\t\tlet nmax = m * (p / (p - 1L)).product;\n\t\t\t\tlet n = m;\n\t\t\t\tlet nn = [];\n\t\t\t\t{ n <= nmax }.whileTrue {\n\t\t\t\t\t(n.eulerPhi = m).ifTrue {\n\t\t\t\t\t\tnn.add!(n)\n\t\t\t\t\t};\n\t\t\t\t\tn := n + 1L\n\t\t\t\t};\n\t\t\t\tnn\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "eulerPhiInverse",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_m, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [1n, 2n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _select_2(_plusSign_2(_divisors_1(_m), 1n), _isPrime_1);
            let _nmax = _asterisk_2(
              _m,
              _product_1(_solidus_2(_p, _hyphenMinus_2(_p, 1n))),
            );
            let _n = _m;
            let _nn = [];
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_n, _nmax);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _equalsSign_2(_eulerPhi_1(_n), _m),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_nn, _n);
                  }, []),
                );
                return _n = _plusSign_2(_n, 1n);
              }, []),
            );
            return _nn;
          }, []),
        );
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\t(m = 1L).if {\n\t\t\t[1L, 2L]\n\t\t} {\n\t\t\tm.isOdd.if {\n\t\t\t\t[]\n\t\t\t} {\n\t\t\t\tlet p = select(divisors(m) + 1L, isPrime/1);\n\t\t\t\tlet nmax = m * (p / (p - 1L)).product;\n\t\t\t\tlet n = m;\n\t\t\t\tlet nn = [];\n\t\t\t\t{ n <= nmax }.whileTrue {\n\t\t\t\t\t(n.eulerPhi = m).ifTrue {\n\t\t\t\t\t\tnn.add!(n)\n\t\t\t\t\t};\n\t\t\t\t\tn := n + 1L\n\t\t\t\t};\n\t\t\t\tnn\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "evenPart",
  ["n"],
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
        return _circumflexAccent_2(2n, _integerExponent_2(_n, 2n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0).if {\n\t\t\t1\n\t\t} {\n\t\t\t2 ^ n.integerExponent(2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "evenPart",
  ["n"],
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
        return _circumflexAccent_2(2n, _integerExponent_2(_n, 2n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0).if {\n\t\t\t1\n\t\t} {\n\t\t\t2 ^ n.integerExponent(2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "extendedEuclideanAlgorithm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2([_a, _b], 2n);
    let _r0 = _at_2(__SplVar1, 1n);
    let _r = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2([1n, 0n], 2n);
    let _s0 = _at_2(__SplVar2, 1n);
    let _s = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2([0n, 1n], 2n);
    let _t0 = _at_2(__SplVar3, 1n);
    let _t = _at_2(__SplVar3, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r0, _r);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar4 = [_r, _hyphenMinus_2(_r0, _asterisk_2(_quotient, _r))];
          _r0 = _at_2(__SplVar4, 1n);
          return _r = _at_2(__SplVar4, 2n);
        }, []));
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar5 = [_s, _hyphenMinus_2(_s0, _asterisk_2(_quotient, _s))];
          _s0 = _at_2(__SplVar5, 1n);
          return _s = _at_2(__SplVar5, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar6 = [_t, _hyphenMinus_2(_t0, _asterisk_2(_quotient, _t))];
          _t0 = _at_2(__SplVar6, 1n);
          return _t = _at_2(__SplVar6, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _lessThanSign_2(_r0, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_1(_r0), _hyphenMinus_1([_s0, _t0])];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_r0, [_s0, _t0]];
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet [r0, r] = [a, b];\n\t\tlet [s0, s] = [1, 0];\n\t\tlet [t0, t] = [0, 1];\n\t\t{\n\t\t\tr != 0\n\t\t}.whileTrue {\n\t\t\tlet quotient = r0 // r;\n\t\t\t[r0, r] := [r, r0 - (quotient * r)];\n\t\t\t[s0, s] := [s, s0 - (quotient * s)];\n\t\t\t[t0, t] := [t, t0 - (quotient * t)]\n\t\t};\n\t\t(r0 < 0).if {\n\t\t\t[r0.-, [s0, t0].-]\n\t\t} {\n\t\t\t[r0, [s0, t0]]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "extendedEuclideanAlgorithm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2([_a, _b], 2n);
    let _r0 = _at_2(__SplVar1, 1n);
    let _r = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2([1n, 0n], 2n);
    let _s0 = _at_2(__SplVar2, 1n);
    let _s = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2([0n, 1n], 2n);
    let _t0 = _at_2(__SplVar3, 1n);
    let _t = _at_2(__SplVar3, 2n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r0, _r);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar4 = [_r, _hyphenMinus_2(_r0, _asterisk_2(_quotient, _r))];
          _r0 = _at_2(__SplVar4, 1n);
          return _r = _at_2(__SplVar4, 2n);
        }, []));
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar5 = [_s, _hyphenMinus_2(_s0, _asterisk_2(_quotient, _s))];
          _s0 = _at_2(__SplVar5, 1n);
          return _s = _at_2(__SplVar5, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar6 = [_t, _hyphenMinus_2(_t0, _asterisk_2(_quotient, _t))];
          _t0 = _at_2(__SplVar6, 1n);
          return _t = _at_2(__SplVar6, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _lessThanSign_2(_r0, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_hyphenMinus_1(_r0), _hyphenMinus_1([_s0, _t0])];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_r0, [_s0, _t0]];
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet [r0, r] = [a, b];\n\t\tlet [s0, s] = [1, 0];\n\t\tlet [t0, t] = [0, 1];\n\t\t{\n\t\t\tr != 0\n\t\t}.whileTrue {\n\t\t\tlet quotient = r0 // r;\n\t\t\t[r0, r] := [r, r0 - (quotient * r)];\n\t\t\t[s0, s] := [s, s0 - (quotient * s)];\n\t\t\t[t0, t] := [t, t0 - (quotient * t)]\n\t\t};\n\t\t(r0 < 0).if {\n\t\t\t[r0.-, [s0, t0].-]\n\t\t} {\n\t\t\t[r0, [s0, t0]]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "extendedGcd",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _extendedEuclideanAlgorithm_2(_self, _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.extendedEuclideanAlgorithm(anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "extendedGcd",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _extendedEuclideanAlgorithm_2(_self, _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.extendedEuclideanAlgorithm(anInteger)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "foldIndex",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _fold_3(_self, 1n, _size);
  }, ["self", "size"]),
  "{ :self :size |\n\t\tself.fold(1, size)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "foldIndex",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _fold_3(_self, 1n, _size);
  }, ["self", "size"]),
  "{ :self :size |\n\t\tself.fold(1, size)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "gcd",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _abs_1(_self);
        let _b = _abs_1(_anInteger);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _percentSign_2(_a, _b);
            _a = _b;
            return _b = _r;
          }, []),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anInteger, _self, _gcd_2);
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tanInteger.isIntegerValuedNumber.if {\n\t\t\tlet a = self.abs;\n\t\t\tlet b = anInteger.abs;\n\t\t\t{\n\t\t\t\tb = 0\n\t\t\t}.whileFalse {\n\t\t\t\tlet r = a % b;\n\t\t\t\ta := b;\n\t\t\t\tb := r\n\t\t\t};\n\t\t\ta\n\t\t} {\n\t\t\tanInteger.adaptToIntegerAndApply(self, gcd/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "gcd",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _abs_1(_self);
        let _b = _abs_1(_anInteger);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _percentSign_2(_a, _b);
            _a = _b;
            return _b = _r;
          }, []),
        );
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anInteger, _self, _gcd_2);
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tanInteger.isIntegerValuedNumber.if {\n\t\t\tlet a = self.abs;\n\t\t\tlet b = anInteger.abs;\n\t\t\t{\n\t\t\t\tb = 0\n\t\t\t}.whileFalse {\n\t\t\t\tlet r = a % b;\n\t\t\t\ta := b;\n\t\t\t\tb := r\n\t\t\t};\n\t\t\ta\n\t\t} {\n\t\t\tanInteger.adaptToIntegerAndApply(self, gcd/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "gcdSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _gcd_2(_n, _k);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).sum { :k |\n\t\t\tgcd(n, k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "gcdSum",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _gcd_2(_n, _k);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).sum { :k |\n\t\t\tgcd(n, k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "hammingNumbers",
  ["end", "start"],
  sl.annotateFunction(function (_end, _start) {
    /* Statements */
    let _answer = _IdentitySet_0();
    let _step_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _ifTrue_2(
        _lessThanSignEqualsSign_2(_n, _end),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifFalse_2(
            _includes_2(_answer, _n),
            sl.annotateFunction(function () {
              /* Statements */
              _uncheckedIncludeInPlace_2(_answer, _n);
              _step_1(_asterisk_2(_n, 2n));
              _step_1(_asterisk_2(_n, 3n));
              return _step_1(_asterisk_2(_n, 5n));
            }, []),
          );
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_step_1, 1, "Initializer: _step_1");
    _step_1(_start);
    return _collection_1(_SortedList_1(_answer));
  }, ["end", "start"]),
  "{ :end :start |\n\t\tlet answer = IdentitySet();\n\t\tlet step = { :n |\n\t\t\t(n <= end).ifTrue {\n\t\t\t\tanswer.includes(n).ifFalse {\n\t\t\t\t\tanswer.uncheckedInclude!(n);\n\t\t\t\t\tstep(n * 2L);\n\t\t\t\t\tstep(n * 3L);\n\t\t\t\t\tstep(n * 5L)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tstep(start);\n\t\tSortedList(answer).collection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "hammingNumbers",
  ["end", "start"],
  sl.annotateFunction(function (_end, _start) {
    /* Statements */
    let _answer = _IdentitySet_0();
    let _step_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _ifTrue_2(
        _lessThanSignEqualsSign_2(_n, _end),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifFalse_2(
            _includes_2(_answer, _n),
            sl.annotateFunction(function () {
              /* Statements */
              _uncheckedIncludeInPlace_2(_answer, _n);
              _step_1(_asterisk_2(_n, 2n));
              _step_1(_asterisk_2(_n, 3n));
              return _step_1(_asterisk_2(_n, 5n));
            }, []),
          );
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_step_1, 1, "Initializer: _step_1");
    _step_1(_start);
    return _collection_1(_SortedList_1(_answer));
  }, ["end", "start"]),
  "{ :end :start |\n\t\tlet answer = IdentitySet();\n\t\tlet step = { :n |\n\t\t\t(n <= end).ifTrue {\n\t\t\t\tanswer.includes(n).ifFalse {\n\t\t\t\t\tanswer.uncheckedInclude!(n);\n\t\t\t\t\tstep(n * 2L);\n\t\t\t\t\tstep(n * 3L);\n\t\t\t\t\tstep(n * 5L)\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tstep(start);\n\t\tSortedList(answer).collection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "hammingNumbers",
  ["end"],
  sl.annotateFunction(function (_end) {
    /* Statements */
    return _hammingNumbers_2(_end, 1n);
  }, ["end"]),
  "{ :end |\n\t\thammingNumbers(end, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "hammingNumbers",
  ["end"],
  sl.annotateFunction(function (_end) {
    /* Statements */
    return _hammingNumbers_2(_end, 1n);
  }, ["end"]),
  "{ :end |\n\t\thammingNumbers(end, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "hammingWeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitCount_3(_self, 2n, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitCount(2L, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "hammingWeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _digitCount_3(_self, 2n, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.digitCount(2L, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "hexDigitCharacter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2("0123456789ABCDEF", _plusSign_2(_self, 1n));
  }, ["self"]),
  "{ :self |\n\t\t'0123456789ABCDEF'.at(self + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "hexDigitCharacter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2("0123456789ABCDEF", _plusSign_2(_self, 1n));
  }, ["self"]),
  "{ :self |\n\t\t'0123456789ABCDEF'.at(self + 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "inEnglishWords",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mils = [
      "",
      " thousand",
      " million",
      " billion",
      " trillion",
      " quadrillion",
      " quintillion",
      " sextillion",
      " septillion",
      " octillion",
      " nonillion",
      " decillion",
      " undecillion",
      " duodecillion",
      " tredecillion",
      " quattuordecillion",
      " quindecillion",
      " sexdecillion",
      " septendecillion",
      " octodecillion",
      " novemdecillion",
      " vigintillion",
    ];
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return "zero";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _minus = "";
        let _num = _self;
        let _answer = "";
        let _milCount = 1n;
        _ifTrue_2(
          _lessThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _minus = "negative ";
            return _num = _negate_1(_self);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_num, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _three = _threeDigitName_1(_percentSign_2(_num, 1000n));
            _num = _solidusSolidus_2(_num, 1000n);
            _ifFalse_2(
              _isEmpty_1(_three),
              sl.annotateFunction(function () {
                /* Statements */
                _ifFalse_2(
                  _isEmpty_1(_answer),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _answer = _plusSignPlusSign_2(", ", _answer);
                  }, []),
                );
                return _answer = _plusSignPlusSign_2(
                  _plusSignPlusSign_2(_three, _at_2(_mils, _milCount)),
                  _answer,
                );
              }, []),
            );
            return _milCount = _plusSign_2(_milCount, 1n);
          }, []),
        );
        return _plusSignPlusSign_2(_minus, _answer);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet mils = [\n\t\t\t'',\n\t\t\t' thousand',\n\t\t\t' million', ' billion',\n\t\t\t' trillion', ' quadrillion',\n\t\t\t' quintillion', ' sextillion',\n\t\t\t' septillion', ' octillion',\n\t\t\t' nonillion', ' decillion',\n\t\t\t' undecillion', ' duodecillion',\n\t\t\t' tredecillion', ' quattuordecillion',\n\t\t\t' quindecillion', ' sexdecillion',\n\t\t\t' septendecillion', ' octodecillion',\n\t\t\t' novemdecillion', ' vigintillion'\n\t\t];\n\t\t(self = 0).if {\n\t\t\t'zero'\n\t\t} {\n\t\t\tlet minus = '';\n\t\t\tlet num = self;\n\t\t\tlet answer = '';\n\t\t\tlet milCount = 1;\n\t\t\t(self < 0).ifTrue {\n\t\t\t\tminus := 'negative ';\n\t\t\t\tnum := self.negate\n\t\t\t};\n\t\t\t{\n\t\t\t\tnum > 0\n\t\t\t}.whileTrue {\n\t\t\t\tlet three = (num % 1000).threeDigitName;\n\t\t\t\tnum := num // 1000;\n\t\t\t\tthree.isEmpty.ifFalse {\n\t\t\t\t\tanswer.isEmpty.ifFalse {\n\t\t\t\t\t\tanswer := ', ' ++ answer\n\t\t\t\t\t};\n\t\t\t\t\tanswer := three ++ mils[milCount] ++ answer\n\t\t\t\t};\n\t\t\t\tmilCount := milCount + 1\n\t\t\t};\n\t\t\tminus ++ answer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "inEnglishWords",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mils = [
      "",
      " thousand",
      " million",
      " billion",
      " trillion",
      " quadrillion",
      " quintillion",
      " sextillion",
      " septillion",
      " octillion",
      " nonillion",
      " decillion",
      " undecillion",
      " duodecillion",
      " tredecillion",
      " quattuordecillion",
      " quindecillion",
      " sexdecillion",
      " septendecillion",
      " octodecillion",
      " novemdecillion",
      " vigintillion",
    ];
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return "zero";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _minus = "";
        let _num = _self;
        let _answer = "";
        let _milCount = 1n;
        _ifTrue_2(
          _lessThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _minus = "negative ";
            return _num = _negate_1(_self);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_num, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _three = _threeDigitName_1(_percentSign_2(_num, 1000n));
            _num = _solidusSolidus_2(_num, 1000n);
            _ifFalse_2(
              _isEmpty_1(_three),
              sl.annotateFunction(function () {
                /* Statements */
                _ifFalse_2(
                  _isEmpty_1(_answer),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _answer = _plusSignPlusSign_2(", ", _answer);
                  }, []),
                );
                return _answer = _plusSignPlusSign_2(
                  _plusSignPlusSign_2(_three, _at_2(_mils, _milCount)),
                  _answer,
                );
              }, []),
            );
            return _milCount = _plusSign_2(_milCount, 1n);
          }, []),
        );
        return _plusSignPlusSign_2(_minus, _answer);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet mils = [\n\t\t\t'',\n\t\t\t' thousand',\n\t\t\t' million', ' billion',\n\t\t\t' trillion', ' quadrillion',\n\t\t\t' quintillion', ' sextillion',\n\t\t\t' septillion', ' octillion',\n\t\t\t' nonillion', ' decillion',\n\t\t\t' undecillion', ' duodecillion',\n\t\t\t' tredecillion', ' quattuordecillion',\n\t\t\t' quindecillion', ' sexdecillion',\n\t\t\t' septendecillion', ' octodecillion',\n\t\t\t' novemdecillion', ' vigintillion'\n\t\t];\n\t\t(self = 0).if {\n\t\t\t'zero'\n\t\t} {\n\t\t\tlet minus = '';\n\t\t\tlet num = self;\n\t\t\tlet answer = '';\n\t\t\tlet milCount = 1;\n\t\t\t(self < 0).ifTrue {\n\t\t\t\tminus := 'negative ';\n\t\t\t\tnum := self.negate\n\t\t\t};\n\t\t\t{\n\t\t\t\tnum > 0\n\t\t\t}.whileTrue {\n\t\t\t\tlet three = (num % 1000).threeDigitName;\n\t\t\t\tnum := num // 1000;\n\t\t\t\tthree.isEmpty.ifFalse {\n\t\t\t\t\tanswer.isEmpty.ifFalse {\n\t\t\t\t\t\tanswer := ', ' ++ answer\n\t\t\t\t\t};\n\t\t\t\t\tanswer := three ++ mils[milCount] ++ answer\n\t\t\t\t};\n\t\t\t\tmilCount := milCount + 1\n\t\t\t};\n\t\t\tminus ++ answer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.integerCompositionsDo { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.integerCompositionsDo { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsDo",
  ["n", "kList", "aBlock/1"],
  sl.annotateFunction(function (_n, _kList, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _kList, _aBlock_1",
    ); /* Statements */
    return _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsExactlyDo_3(_n, _k, _aBlock_1);
      }, ["k"]),
    );
  }, ["n", "kList", "aBlock/1"]),
  "{ :n :kList :aBlock/1 |\n\t\tkList.do { :k |\n\t\t\tn.integerCompositionsExactlyDo(k, aBlock/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsDo",
  ["n", "kList", "aBlock/1"],
  sl.annotateFunction(function (_n, _kList, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _kList, _aBlock_1",
    ); /* Statements */
    return _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsExactlyDo_3(_n, _k, _aBlock_1);
      }, ["k"]),
    );
  }, ["n", "kList", "aBlock/1"]),
  "{ :n :kList :aBlock/1 |\n\t\tkList.do { :k |\n\t\t\tn.integerCompositionsExactlyDo(k, aBlock/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsDo",
  ["n", "aBlock/1"],
  sl.annotateFunction(function (_n, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _aBlock_1",
    ); /* Statements */
    return _integerCompositionsDo_3(_n, _to_2(1n, _n), _aBlock_1);
  }, ["n", "aBlock/1"]),
  "{ :n :aBlock/1 |\n\t\tintegerCompositionsDo(n, 1L.to(n), aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsDo",
  ["n", "aBlock/1"],
  sl.annotateFunction(function (_n, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _aBlock_1",
    ); /* Statements */
    return _integerCompositionsDo_3(_n, _to_2(1n, _n), _aBlock_1);
  }, ["n", "aBlock/1"]),
  "{ :n :aBlock/1 |\n\t\tintegerCompositionsDo(n, 1L.to(n), aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsExactly",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsExactlyDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsExactly",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsExactlyDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsExactlyDo",
  ["n", "k", "aBlock/1"],
  sl.annotateFunction(function (_n, _k, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _k, _aBlock_1",
    ); /* Statements */
    return _ifFalse_2(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _List_2(_k, 1n);
        _putInPlace_3(_a, _k, _plusSign_2(_hyphenMinus_2(_n, _k), 1n));
        _aBlock_1(_a);
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(
              _at_2(_a, 1n),
              _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _last = _k;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_a, _last), 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _last = _hyphenMinus_2(_last, 1n);
              }, []),
            );
            let _z = _at_2(_a, _last);
            _putInPlace_3(
              _a,
              _hyphenMinus_2(_last, 1n),
              _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
            );
            _putInPlace_3(_a, _last, 1n);
            _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
            return _aBlock_1(_a);
          }, []),
        );
      }, []),
    );
  }, ["n", "k", "aBlock/1"]),
  "{ :n :k :aBlock/1 |\n\t\t(n < k).ifFalse {\n\t\t\tlet a = List(k, 1L);\n\t\t\ta[k] := n - k + 1L;\n\t\t\taBlock(a);\n\t\t\t{\n\t\t\t\ta[1] = (n - k + 1L)\n\t\t\t}.whileFalse {\n\t\t\t\tlet last = k;\n\t\t\t\t{\n\t\t\t\t\ta[last] = 1L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlast := last - 1L\n\t\t\t\t};\n\t\t\t\tlet z = a[last];\n\t\t\t\ta[last - 1] := a[last - 1] + 1L;\n\t\t\t\ta[last] := 1L;\n\t\t\t\ta[k] := z - 1L;\n\t\t\t\taBlock(a)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsExactlyDo",
  ["n", "k", "aBlock/1"],
  sl.annotateFunction(function (_n, _k, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _k, _aBlock_1",
    ); /* Statements */
    return _ifFalse_2(
      _lessThanSign_2(_n, _k),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _List_2(_k, 1n);
        _putInPlace_3(_a, _k, _plusSign_2(_hyphenMinus_2(_n, _k), 1n));
        _aBlock_1(_a);
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(
              _at_2(_a, 1n),
              _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _last = _k;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_a, _last), 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _last = _hyphenMinus_2(_last, 1n);
              }, []),
            );
            let _z = _at_2(_a, _last);
            _putInPlace_3(
              _a,
              _hyphenMinus_2(_last, 1n),
              _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
            );
            _putInPlace_3(_a, _last, 1n);
            _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
            return _aBlock_1(_a);
          }, []),
        );
      }, []),
    );
  }, ["n", "k", "aBlock/1"]),
  "{ :n :k :aBlock/1 |\n\t\t(n < k).ifFalse {\n\t\t\tlet a = List(k, 1L);\n\t\t\ta[k] := n - k + 1L;\n\t\t\taBlock(a);\n\t\t\t{\n\t\t\t\ta[1] = (n - k + 1L)\n\t\t\t}.whileFalse {\n\t\t\t\tlet last = k;\n\t\t\t\t{\n\t\t\t\t\ta[last] = 1L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlast := last - 1L\n\t\t\t\t};\n\t\t\t\tlet z = a[last];\n\t\t\t\ta[last - 1] := a[last - 1] + 1L;\n\t\t\t\ta[last] := 1L;\n\t\t\t\ta[k] := z - 1L;\n\t\t\t\taBlock(a)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsWeak",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerCompositionsWeak_2(_n, _to_2(1n, _n));
  }, ["n"]),
  "{ :n |\n\t\tintegerCompositionsWeak(n, 1L.to(n))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsWeak",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerCompositionsWeak_2(_n, _to_2(1n, _n));
  }, ["n"]),
  "{ :n |\n\t\tintegerCompositionsWeak(n, 1L.to(n))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsWeak",
  ["n", "kList"],
  sl.annotateFunction(function (_n, _kList) {
    /* Statements */
    let _answer = [];
    _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsWeakExactlyDo_3(
          _n,
          _k,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, ["each"]),
        );
      }, ["k"]),
    );
    return _answer;
  }, ["n", "kList"]),
  "{ :n :kList |\n\t\tlet answer = [];\n\t\tkList.do { :k |\n\t\t\tn.integerCompositionsWeakExactlyDo(k) { :each |\n\t\t\t\tanswer.add!(each.copy)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsWeak",
  ["n", "kList"],
  sl.annotateFunction(function (_n, _kList) {
    /* Statements */
    let _answer = [];
    _do_2(
      _kList,
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _integerCompositionsWeakExactlyDo_3(
          _n,
          _k,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, ["each"]),
        );
      }, ["k"]),
    );
    return _answer;
  }, ["n", "kList"]),
  "{ :n :kList |\n\t\tlet answer = [];\n\t\tkList.do { :k |\n\t\t\tn.integerCompositionsWeakExactlyDo(k) { :each |\n\t\t\t\tanswer.add!(each.copy)\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsWeakExactly",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsWeakExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsWeakExactlyDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsWeakExactly",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _integerCompositionsWeakExactlyDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tn.integerCompositionsWeakExactlyDo(k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerCompositionsWeakExactlyDo",
  ["n", "k", "aBlock/1"],
  sl.annotateFunction(function (_n, _k, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _k, _aBlock_1",
    ); /* Statements */
    let _a = _List_2(_k, 0n);
    _putInPlace_3(_a, _k, _n);
    _aBlock_1(_a);
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_at_2(_a, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _last = _k;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _last), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _last = _hyphenMinus_2(_last, 1n);
          }, []),
        );
        let _z = _at_2(_a, _last);
        _putInPlace_3(
          _a,
          _hyphenMinus_2(_last, 1n),
          _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
        );
        _putInPlace_3(_a, _last, 0n);
        _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
        return _aBlock_1(_a);
      }, []),
    );
  }, ["n", "k", "aBlock/1"]),
  "{ :n :k :aBlock/1 |\n\t\tlet a = List(k, 0L);\n\t\ta[k] := n;\n\t\taBlock(a);\n\t\t{\n\t\t\ta[1] = n\n\t\t}.whileFalse {\n\t\t\tlet last = k;\n\t\t\t{\n\t\t\t\ta[last] = 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlast := last - 1L\n\t\t\t};\n\t\t\tlet z = a[last];\n\t\t\ta[last - 1] := a[last - 1] + 1L;\n\t\t\ta[last] := 0L;\n\t\t\ta[k] := z - 1L;\n\t\t\taBlock(a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerCompositionsWeakExactlyDo",
  ["n", "k", "aBlock/1"],
  sl.annotateFunction(function (_n, _k, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _n, _k, _aBlock_1",
    ); /* Statements */
    let _a = _List_2(_k, 0n);
    _putInPlace_3(_a, _k, _n);
    _aBlock_1(_a);
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_at_2(_a, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _last = _k;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_a, _last), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _last = _hyphenMinus_2(_last, 1n);
          }, []),
        );
        let _z = _at_2(_a, _last);
        _putInPlace_3(
          _a,
          _hyphenMinus_2(_last, 1n),
          _plusSign_2(_at_2(_a, _hyphenMinus_2(_last, 1n)), 1n),
        );
        _putInPlace_3(_a, _last, 0n);
        _putInPlace_3(_a, _k, _hyphenMinus_2(_z, 1n));
        return _aBlock_1(_a);
      }, []),
    );
  }, ["n", "k", "aBlock/1"]),
  "{ :n :k :aBlock/1 |\n\t\tlet a = List(k, 0L);\n\t\ta[k] := n;\n\t\taBlock(a);\n\t\t{\n\t\t\ta[1] = n\n\t\t}.whileFalse {\n\t\t\tlet last = k;\n\t\t\t{\n\t\t\t\ta[last] = 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlast := last - 1L\n\t\t\t};\n\t\t\tlet z = a[last];\n\t\t\ta[last - 1] := a[last - 1] + 1L;\n\t\t\ta[last] := 0L;\n\t\t\ta[k] := z - 1L;\n\t\t\taBlock(a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerConcatenation",
  ["m", "n", "b"],
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_m, _circumflexAccent_2(_b, _integerLength_2(_n, _b))),
      _n,
    );
  }, ["m", "n", "b"]),
  "{ :m :n :b |\n\t\t(m * (b ^ n.integerLength(b))) + n\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerConcatenation",
  ["m", "n", "b"],
  sl.annotateFunction(function (_m, _n, _b) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_m, _circumflexAccent_2(_b, _integerLength_2(_n, _b))),
      _n,
    );
  }, ["m", "n", "b"]),
  "{ :m :n :b |\n\t\t(m * (b ^ n.integerLength(b))) + n\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerConcatenation",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _integerConcatenation_3(_m, _n, 10n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\tintegerConcatenation(m, n, 10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerConcatenation",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _integerConcatenation_3(_m, _n, 10n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\tintegerConcatenation(m, n, 10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerDigits",
  ["self", "base", "numDigits"],
  sl.annotateFunction(function (_self, _base, _numDigits) {
    /* Statements */
    let _answer = [];
    _integerDigitsReverseDo_4(
      _self,
      _base,
      _numDigits,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addFirstInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "base", "numDigits"]),
  "{ :self :base :numDigits |\n\t\tlet answer = [];\n\t\tself.integerDigitsReverseDo(base, numDigits) { :each |\n\t\t\tanswer.addFirst!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerDigits",
  ["self", "base", "numDigits"],
  sl.annotateFunction(function (_self, _base, _numDigits) {
    /* Statements */
    let _answer = [];
    _integerDigitsReverseDo_4(
      _self,
      _base,
      _numDigits,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addFirstInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "base", "numDigits"]),
  "{ :self :base :numDigits |\n\t\tlet answer = [];\n\t\tself.integerDigitsReverseDo(base, numDigits) { :each |\n\t\t\tanswer.addFirst!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerDigits_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerDigits(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerDigits_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerDigits(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerDigitsReverseDo",
  ["self", "base", "numberOfDigits", "aBlock/1"],
  sl.annotateFunction(function (_self, _base, _numberOfDigits, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _base, _numberOfDigits, _aBlock_1",
    ); /* Statements */
    let _x = _abs_1(_self);
    return _timesRepeat_2(
      _numberOfDigits,
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_1(_percentSign_2(_x, _base));
        return _x = _solidusSolidus_2(_x, _base);
      }, []),
    );
  }, ["self", "base", "numberOfDigits", "aBlock/1"]),
  "{ :self :base :numberOfDigits :aBlock/1 |\n\t\tlet x = self.abs;\n\t\tnumberOfDigits.timesRepeat {\n\t\t\taBlock(x % base);\n\t\t\tx := x // base\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerDigitsReverseDo",
  ["self", "base", "numberOfDigits", "aBlock/1"],
  sl.annotateFunction(function (_self, _base, _numberOfDigits, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _base, _numberOfDigits, _aBlock_1",
    ); /* Statements */
    let _x = _abs_1(_self);
    return _timesRepeat_2(
      _numberOfDigits,
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_1(_percentSign_2(_x, _base));
        return _x = _solidusSolidus_2(_x, _base);
      }, []),
    );
  }, ["self", "base", "numberOfDigits", "aBlock/1"]),
  "{ :self :base :numberOfDigits :aBlock/1 |\n\t\tlet x = self.abs;\n\t\tnumberOfDigits.timesRepeat {\n\t\t\taBlock(x % base);\n\t\t\tx := x // base\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerExponent",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _answer = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _n,
          _circumflexAccent_2(_b, _plusSign_2(_answer, 1n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, []),
    );
    return _answer;
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet answer = 0L;\n\t\t{\n\t\t\tn.divisible(b ^ (answer + 1L))\n\t\t}.whileTrue {\n\t\t\tanswer := answer + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerExponent",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _answer = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _n,
          _circumflexAccent_2(_b, _plusSign_2(_answer, 1n)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, []),
    );
    return _answer;
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet answer = 0L;\n\t\t{\n\t\t\tn.divisible(b ^ (answer + 1L))\n\t\t}.whileTrue {\n\t\t\tanswer := answer + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerLength_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerLength(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerLength_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerLength(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerReverse",
  ["self", "base", "length"],
  sl.annotateFunction(function (_self, _base, _length) {
    /* Statements */
    return _fromDigits_2(
      _reverse_1(_integerDigits_3(_self, _base, _length)),
      _base,
    );
  }, ["self", "base", "length"]),
  "{ :self :base :length |\n\t\tself.integerDigits(base, length).reverse.fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerReverse",
  ["self", "base", "length"],
  sl.annotateFunction(function (_self, _base, _length) {
    /* Statements */
    return _fromDigits_2(
      _reverse_1(_integerDigits_3(_self, _base, _length)),
      _base,
    );
  }, ["self", "base", "length"]),
  "{ :self :base :length |\n\t\tself.integerDigits(base, length).reverse.fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerReverse",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _fromDigits_2(_reverse_1(_integerDigits_2(_self, _base)), _base);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).reverse.fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerReverse",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _fromDigits_2(_reverse_1(_integerDigits_2(_self, _base)), _base);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).reverse.fromDigits(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerReverse",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerReverse_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerReverse(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerReverse",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerReverse_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerReverse(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "integerString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerString(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "integerString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerString(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _greaterThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.sum > (2 * n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _greaterThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.sum > (2 * n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isAmicablePair",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_m))), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_n))), _m);
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tm.divisors.allButLast.sum = n & {\n\t\t\tn.divisors.allButLast.sum = m\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isAmicablePair",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_m))), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_n))), _m);
      }, []),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\tm.divisors.allButLast.sum = n & {\n\t\t\tn.divisors.allButLast.sum = m\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isByte",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBetween_3(_self, 0n, 255n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\tself.isBetween(0, 255)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isByte",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBetween_3(_self, 0n, 255n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\tself.isBetween(0, 255)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isColossallyAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 224403121196654400n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isColossallyAbundantNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          160626866400n,
          321253732800n,
          9316358251200n,
          288807105787200n,
          2021649740510400n,
          6064949221531200n,
          224403121196654400n,
        ], _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 224403121196654400L).if {\n\t\t\tn.error('isColossallyAbundantNumber: domain error')\n\t\t} {\n\t\t\t[\n\t\t\t\t2, 6, 12, 60, 120,\n\t\t\t\t360, 2520, 5040, 55440, 720720,\n\t\t\t\t1441440, 4324320, 21621600, 367567200, 6983776800,\n\t\t\t\t160626866400, 321253732800, 9316358251200, 288807105787200, 2021649740510400,\n\t\t\t\t6064949221531200, 224403121196654400L\n\t\t\t].includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isColossallyAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 224403121196654400n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isColossallyAbundantNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          160626866400n,
          321253732800n,
          9316358251200n,
          288807105787200n,
          2021649740510400n,
          6064949221531200n,
          224403121196654400n,
        ], _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 224403121196654400L).if {\n\t\t\tn.error('isColossallyAbundantNumber: domain error')\n\t\t} {\n\t\t\t[\n\t\t\t\t2, 6, 12, 60, 120,\n\t\t\t\t360, 2520, 5040, 55440, 720720,\n\t\t\t\t1441440, 4324320, 21621600, 367567200, 6983776800,\n\t\t\t\t160626866400, 321253732800, 9316358251200, 288807105787200, 2021649740510400,\n\t\t\t\t6064949221531200, 224403121196654400L\n\t\t\t].includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isCongruence",
  ["b", "x", "m"],
  sl.annotateFunction(function (_b, _x, _m) {
    /* Statements */
    let _c = _percentSign_2(_x, _m);
    return _equalsSign_2(_percentSign_2(_b, _m), _c);
  }, ["b", "x", "m"]),
  "{ :b :x :m |\n\t\tlet c = x % m;\n\t\t(b % m) = c\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isCongruence",
  ["b", "x", "m"],
  sl.annotateFunction(function (_b, _x, _m) {
    /* Statements */
    let _c = _percentSign_2(_x, _m);
    return _equalsSign_2(_percentSign_2(_b, _m), _c);
  }, ["b", "x", "m"]),
  "{ :b :x :m |\n\t\tlet c = x % m;\n\t\t(b % m) = c\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isCubeFree",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let __SplUnused13 = _at_2(__SplVar7, 1n);
    let _d = _at_2(__SplVar7, 2n);
    return _lessThanSign_2(_max_1(_d), 3n);
  }, ["n"]),
  "{ :n |\n\t\tlet [_, d] = n.factorInteger.transpose;\n\t\td.max < 3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isCubeFree",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let __SplUnused13 = _at_2(__SplVar7, 1n);
    let _d = _at_2(__SplVar7, 2n);
    return _lessThanSign_2(_max_1(_d), 3n);
  }, ["n"]),
  "{ :n |\n\t\tlet [_, d] = n.factorInteger.transpose;\n\t\td.max < 3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isCubicResidue",
  ["q", "p"],
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(0n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_cube_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
  "{ :q :p |\n\t\tlet r = q.mod(p);\n\t\t0L.to(p - 1L).anySatisfy { :x |\n\t\t\tx.cube.mod(p) = r\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isCubicResidue",
  ["q", "p"],
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(0n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_cube_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
  "{ :q :p |\n\t\tlet r = q.mod(p);\n\t\t0L.to(p - 1L).anySatisfy { :x |\n\t\t\tx.cube.mod(p) = r\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isDeficientNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lessThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.sum < (2 * n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isDeficientNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _lessThanSign_2(_sum_1(_divisors_1(_n)), _asterisk_2(2n, _n));
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.sum < (2 * n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isDyadicRational",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isDyadicRational",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isFundamentalDiscriminant",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _verticalLine_2(
            _equalsSign_2(_percentSign_2(_n, 4n), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _m = _percentSign_2(_n, 16n);
              return _verticalLine_2(
                _equalsSign_2(_m, 8n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_m, 12n);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSquareFree_1(
          _solidusSolidus_2(
            _n,
            _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
          ),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn != 1L & {\n\t\t\tn % 4L = 1L | {\n\t\t\t\tlet m = n % 16L;\n\t\t\t\tm = 8L | {\n\t\t\t\t\tm = 12L\n\t\t\t\t}\n\t\t\t}\n\t\t} & {\n\t\t\t(n // (2L ^ n.integerExponent(2L))).isSquareFree\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isFundamentalDiscriminant",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _verticalLine_2(
            _equalsSign_2(_percentSign_2(_n, 4n), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _m = _percentSign_2(_n, 16n);
              return _verticalLine_2(
                _equalsSign_2(_m, 8n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_m, 12n);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSquareFree_1(
          _solidusSolidus_2(
            _n,
            _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
          ),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn != 1L & {\n\t\t\tn % 4L = 1L | {\n\t\t\t\tlet m = n % 16L;\n\t\t\t\tm = 8L | {\n\t\t\t\t\tm = 12L\n\t\t\t\t}\n\t\t\t}\n\t\t} & {\n\t\t\t(n // (2L ^ n.integerExponent(2L))).isSquareFree\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isHappyNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _last_1(_perfectDigitalInvariantSequence_3(_self, 10n, 2n)),
      1n,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.perfectDigitalInvariantSequence(10, 2).last = 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isHappyNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _last_1(_perfectDigitalInvariantSequence_3(_self, 10n, 2n)),
      1n,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.perfectDigitalInvariantSequence(10, 2).last = 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isHarmonicDivisorNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isIntegerValuedNumber_1(
      _solidus_2(
        _asterisk_2(_n, _divisorSigma_2(0n, _n)),
        _divisorSigma_2(1n, _n),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn * divisorSigma(0, n)\n\t\t\t/\n\t\t\tdivisorSigma(1, n)\n\t\t).isIntegerValuedNumber\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isHarmonicDivisorNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isIntegerValuedNumber_1(
      _solidus_2(
        _asterisk_2(_n, _divisorSigma_2(0n, _n)),
        _divisorSigma_2(1n, _n),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn * divisorSigma(0, n)\n\t\t\t/\n\t\t\tdivisorSigma(1, n)\n\t\t).isIntegerValuedNumber\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isHighlyAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _sum_1(_divisors_1(_n));
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _greaterThanSign_2(_k, _sum_1(_divisors_1(_i)));
      }, ["i"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.divisors.sum;\n\t\t1.to(n - 1).allSatisfy { :i |\n\t\t\tk > i.divisors.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isHighlyAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _sum_1(_divisors_1(_n));
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _greaterThanSign_2(_k, _sum_1(_divisors_1(_i)));
      }, ["i"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.divisors.sum;\n\t\t1.to(n - 1).allSatisfy { :i |\n\t\t\tk > i.divisors.sum\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isHighlyCompositeNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _divisorSigma_2(0n, _self);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_n, _divisorSigma_2(0n, _each));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = 0.divisorSigma(self);\n\t\t1.to(self - 1).allSatisfy { :each |\n\t\t\tn > 0.divisorSigma(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isHighlyCompositeNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _divisorSigma_2(0n, _self);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_n, _divisorSigma_2(0n, _each));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = 0.divisorSigma(self);\n\t\t1.to(self - 1).allSatisfy { :each |\n\t\t\tn > 0.divisorSigma(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isIntegerSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_sqrt_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\tself.sqrt.isIntegerValuedNumber\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isIntegerSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_sqrt_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\tself.sqrt.isIntegerValuedNumber\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isKaprekarNumber",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _n = _integerLength_2(_self, _base);
    let _d = _integerDigits_2(_circumflexAccent_2(_self, _power), _base);
    let _p = _fromDigits_2(_last_2(_d, _n), _base);
    let _q = _fromDigits_2(_dropLast_2(_d, _n), _base);
    return _equalsSign_2(_plusSign_2(_p, _q), _self);
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet n = self.integerLength(base);\n\t\tlet d = (self ^ power).integerDigits(base);\n\t\tlet p = d.last(n).fromDigits(base);\n\t\tlet q = d.dropLast(n).fromDigits(base);\n\t\t(p + q) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isKaprekarNumber",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _n = _integerLength_2(_self, _base);
    let _d = _integerDigits_2(_circumflexAccent_2(_self, _power), _base);
    let _p = _fromDigits_2(_last_2(_d, _n), _base);
    let _q = _fromDigits_2(_dropLast_2(_d, _n), _base);
    return _equalsSign_2(_plusSign_2(_p, _q), _self);
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet n = self.integerLength(base);\n\t\tlet d = (self ^ power).integerDigits(base);\n\t\tlet p = d.last(n).fromDigits(base);\n\t\tlet q = d.dropLast(n).fromDigits(base);\n\t\t(p + q) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isKaprekarNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isKaprekarNumber_3(_self, 10n, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.isKaprekarNumber(10, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isKaprekarNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isKaprekarNumber_3(_self, 10n, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.isKaprekarNumber(10, 2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isKeithNumber",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _integerDigits_2(_n, _b);
    let _t = _size_1(_d);
    let _x = _last_1(_d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _sum_1(_last_2(_d, _t));
        return _addInPlace_2(_d, _x);
      }, []),
    );
    return (_equalsSign_2(_x, _n));
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet d = n.integerDigits(b);\n\t\tlet t = d.size;\n\t\tlet x = d.last;\n\t\t{\n\t\t\tx < n\n\t\t}.whileTrue {\n\t\t\tx := d.last(t).sum;\n\t\t\td.add!(x)\n\t\t};\n\t\t(x = n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isKeithNumber",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _integerDigits_2(_n, _b);
    let _t = _size_1(_d);
    let _x = _last_1(_d);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _x = _sum_1(_last_2(_d, _t));
        return _addInPlace_2(_d, _x);
      }, []),
    );
    return (_equalsSign_2(_x, _n));
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet d = n.integerDigits(b);\n\t\tlet t = d.size;\n\t\tlet x = d.last;\n\t\t{\n\t\t\tx < n\n\t\t}.whileTrue {\n\t\t\tx := d.last(t).sum;\n\t\t\td.add!(x)\n\t\t};\n\t\t(x = n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isKeithNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isKeithNumber_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.isKeithNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isKeithNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isKeithNumber_2(_n, 10n);
  }, ["n"]),
  "{ :n |\n\t\tn.isKeithNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isNarcissisticNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _power = _integerLength_2(_self, _base);
    return _equalsSign_2(
      _sum_1(_circumflexAccent_2(_integerDigits_2(_self, _base), _power)),
      _self,
    );
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet power = self.integerLength(base);\n\t\t(self.integerDigits(base) ^ power).sum = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isNarcissisticNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _power = _integerLength_2(_self, _base);
    return _equalsSign_2(
      _sum_1(_circumflexAccent_2(_integerDigits_2(_self, _base), _power)),
      _self,
    );
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet power = self.integerLength(base);\n\t\t(self.integerDigits(base) ^ power).sum = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isNarcissisticNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNarcissisticNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isNarcissisticNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isNarcissisticNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNarcissisticNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isNarcissisticNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPalindrome",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _isPalindrome_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).isPalindrome\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPalindrome",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _isPalindrome_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).isPalindrome\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPalindrome",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPalindrome_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isPalindrome(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPalindrome",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPalindrome_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isPalindrome(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPerfectCube",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isNearInteger_2(_cubeRoot_1(_n), _times_2(1n, _power_2(10n, -14n)));
  }, ["n"]),
  "{ :n |\n\t\tn.cubeRoot.isNearInteger(1E-14)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPerfectCube",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isNearInteger_2(_cubeRoot_1(_n), _times_2(1n, _power_2(10n, -14n)));
  }, ["n"]),
  "{ :n |\n\t\tn.cubeRoot.isNearInteger(1E-14)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPerfectDigitalInvariant",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    return _equalsSign_2(
      _perfectDigitalInvariantFunction_3(_self, _base, _power),
      _self,
    );
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tself.perfectDigitalInvariantFunction(base, power) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPerfectDigitalInvariant",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    return _equalsSign_2(
      _perfectDigitalInvariantFunction_3(_self, _base, _power),
      _self,
    );
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tself.perfectDigitalInvariantFunction(base, power) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPerfectNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_self))), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.divisors.allButLast.sum = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPerfectNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_sum_1(_allButLast_1(_divisors_1(_self))), _self);
  }, ["self"]),
  "{ :self |\n\t\tself.divisors.allButLast.sum = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPerfectPower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha = _column_2(_factorInteger_1(_self), 2n);
        return _greaterThanSign_2(_gcd_1(_alpha), 1n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self >= 4) & {\n\t\t\tlet alpha = self.factorInteger.column(2);\n\t\t\talpha.gcd > 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPerfectPower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha = _column_2(_factorInteger_1(_self), 2n);
        return _greaterThanSign_2(_gcd_1(_alpha), 1n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self >= 4) & {\n\t\t\tlet alpha = self.factorInteger.column(2);\n\t\t\talpha.gcd > 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPerfectSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNearInteger_2(_sqrt_1(_self), _times_2(1n, _power_2(10n, -14n)));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.isNearInteger(1E-14)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPerfectSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNearInteger_2(_sqrt_1(_self), _times_2(1n, _power_2(10n, -14n)));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.isNearInteger(1E-14)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPositiveOddInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositiveInteger & {\n\t\t\tself % 2 = 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPositiveOddInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositiveInteger & {\n\t\t\tself % 2 = 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPrimitiveAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _allButLast_1(_divisors_1(_n)),
          _isDeficientNumber_1,
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isAbundantNumber & {\n\t\t\tn.divisors.allButLast.allSatisfy(isDeficientNumber/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPrimitiveAbundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _allButLast_1(_divisors_1(_n)),
          _isDeficientNumber_1,
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isAbundantNumber & {\n\t\t\tn.divisors.allButLast.allSatisfy(isDeficientNumber/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPrimitivePythagoreanTriple",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isCoprime_2(_a, _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(
                _sum_1(_boole_1(_collect_2([_a, _b], _isOdd_1))),
                1n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _plusSign_2(_square_1(_a), _square_1(_b)),
                  _square_1(_c),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t[a, b, c].allSatisfy(isIntegerValuedNumber/1) & {\n\t\t\ta.isCoprime(b) & {\n\t\t\t\t[a, b].collect(isOdd/1).boole.sum = 1 & {\n\t\t\t\t\t(a.square + b.square) = c.square\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPrimitivePythagoreanTriple",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isCoprime_2(_a, _b),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(
                _sum_1(_boole_1(_collect_2([_a, _b], _isOdd_1))),
                1n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _plusSign_2(_square_1(_a), _square_1(_b)),
                  _square_1(_c),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t[a, b, c].allSatisfy(isIntegerValuedNumber/1) & {\n\t\t\ta.isCoprime(b) & {\n\t\t\t\t[a, b].collect(isOdd/1).boole.sum = 1 & {\n\t\t\t\t\t(a.square + b.square) = c.square\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPrimitivePythagoreanTriple",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPrimitivePythagoreanTriple_3(
      _a,
      _b,
      _sqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tisPrimitivePythagoreanTriple(a, b, (a.square + b.square).sqrt)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPrimitivePythagoreanTriple",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPrimitivePythagoreanTriple_3(
      _a,
      _b,
      _sqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tisPrimitivePythagoreanTriple(a, b, (a.square + b.square).sqrt)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPronicNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _isqrt_1(_self);
    return _equalsSign_2(_self, _asterisk_2(_x, _plusSign_2(_x, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.isqrt;\n\t\tself = (x * (x + 1))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPronicNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _isqrt_1(_self);
    return _equalsSign_2(_self, _asterisk_2(_x, _plusSign_2(_x, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.isqrt;\n\t\tself = (x * (x + 1))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPseudoperfectNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _anySatisfy_2(
      _powerSet_1(_allButLast_1(_divisors_1(_self))),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_sum_1(_each), _self);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.divisors\n\t\t.allButLast\n\t\t.powerSet\n\t\t.anySatisfy { :each |\n\t\t\teach.sum = self\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPseudoperfectNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _anySatisfy_2(
      _powerSet_1(_allButLast_1(_divisors_1(_self))),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_sum_1(_each), _self);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.divisors\n\t\t.allButLast\n\t\t.powerSet\n\t\t.anySatisfy { :each |\n\t\t\teach.sum = self\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPythagoreanTriple",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _plusSign_2(_square_1(_a), _square_1(_b)),
          _square_1(_c),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t[a, b, c].allSatisfy(isIntegerValuedNumber/1) & {\n\t\t\t(a.square + b.square) = c.square\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPythagoreanTriple",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _plusSign_2(_square_1(_a), _square_1(_b)),
          _square_1(_c),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t[a, b, c].allSatisfy(isIntegerValuedNumber/1) & {\n\t\t\t(a.square + b.square) = c.square\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isPythagoreanTriple",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPythagoreanTriple_3(
      _a,
      _b,
      _isqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tisPythagoreanTriple(a, b, (a.square + b.square).isqrt)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isPythagoreanTriple",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _isPythagoreanTriple_3(
      _a,
      _b,
      _isqrt_1(_plusSign_2(_square_1(_a), _square_1(_b))),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tisPythagoreanTriple(a, b, (a.square + b.square).isqrt)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isQuadraticResidue",
  ["q", "p"],
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(1n, _floor_1(_solidus_2(_p, 2n))),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_square_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
  "{ :q :p |\n\t\tlet r = q.mod(p);\n\t\t1L.to((p / 2L).floor).anySatisfy { :x |\n\t\t\tx.square.mod(p) = r\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isQuadraticResidue",
  ["q", "p"],
  sl.annotateFunction(function (_q, _p) {
    /* Statements */
    let _r = _mod_2(_q, _p);
    return _anySatisfy_2(
      _to_2(1n, _floor_1(_solidus_2(_p, 2n))),
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _equalsSign_2(_mod_2(_square_1(_x), _p), _r);
      }, ["x"]),
    );
  }, ["q", "p"]),
  "{ :q :p |\n\t\tlet r = q.mod(p);\n\t\t1L.to((p / 2L).floor).anySatisfy { :x |\n\t\t\tx.square.mod(p) = r\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isRefactorableNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _divisible_2(_self, _size_1(_divisors_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.divisible(\n\t\t\tself.divisors.size\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isRefactorableNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _divisible_2(_self, _size_1(_divisors_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.divisible(\n\t\t\tself.divisors.size\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isRegularNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), 5n);
  }, ["self"]),
  "{ :self |\n\t\tself.primeLimit <= 5\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isRegularNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), 5n);
  }, ["self"]),
  "{ :self |\n\t\tself.primeLimit <= 5\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isRepeatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod > 0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isRepeatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod > 0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isRoughNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _allSatisfy_2(
      _primeFactors_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeFactors.allSatisfy { :each |\n\t\t\teach >= k\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isRoughNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _allSatisfy_2(
      _primeFactors_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeFactors.allSatisfy { :each |\n\t\t\teach >= k\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSinglyEven",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isEven_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_divisible_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEven & {\n\t\t\tself.divisible(4).not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSinglyEven",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isEven_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_divisible_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEven & {\n\t\t\tself.divisible(4).not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSmoothNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), _k);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeLimit <= k\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSmoothNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), _k);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeLimit <= k\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSphenicNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isAlmostPrime_2(_self, 3n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSquareFree & {\n\t\t\tself.isAlmostPrime(3)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSphenicNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isAlmostPrime_2(_self, 3n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSquareFree & {\n\t\t\tself.isAlmostPrime(3)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSquareFree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _noneSatisfy_2(
          _allButFirst_1(_divisors_1(_abs_1(_self))),
          _isPerfectSquare_1,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tfalse\n\t\t} {\n\t\t\tself.abs.divisors.allButFirst.noneSatisfy(isPerfectSquare/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSquareFree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _noneSatisfy_2(
          _allButFirst_1(_divisors_1(_abs_1(_self))),
          _isPerfectSquare_1,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tfalse\n\t\t} {\n\t\t\tself.abs.divisors.allButFirst.noneSatisfy(isPerfectSquare/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSumOfTwoSquares",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _select_2(
        _factorInteger_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_percentSign_2(_at_2(_each, 1n), 4n), 3n);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isEven_1(_at_2(_each, 2n));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.factorInteger.select { :each |\n\t\t\t(each[1] % 4) = 3\n\t\t}.allSatisfy { :each |\n\t\t\teach[2].isEven\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSumOfTwoSquares",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _select_2(
        _factorInteger_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_percentSign_2(_at_2(_each, 1n), 4n), 3n);
        }, ["each"]),
      ),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isEven_1(_at_2(_each, 2n));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.factorInteger.select { :each |\n\t\t\t(each[1] % 4) = 3\n\t\t}.allSatisfy { :each |\n\t\t\teach[2].isEven\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSumProductNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    return _equalsSign_2(_asterisk_2(_sum_1(_d), _product_1(_d)), _self);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet d = self.integerDigits(base);\n\t\t(d.sum * d.product) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSumProductNumber",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _d = _integerDigits_2(_self, _base);
    return _equalsSign_2(_asterisk_2(_sum_1(_d), _product_1(_d)), _self);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tlet d = self.integerDigits(base);\n\t\t(d.sum * d.product) = self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSumProductNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSumProductNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isSumProductNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSumProductNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSumProductNumber_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.isSumProductNumber(10)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSuperabundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _x = _solidus_2(_sum_1(_divisors_1(_n)), _n);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _y = _solidus_2(_sum_1(_divisors_1(_k)), _k);
        return _greaterThanSign_2(_x, _y);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet x = n.divisors.sum / n;\n\t\t1.to(n - 1).allSatisfy { :k |\n\t\t\tlet y = k.divisors.sum / k;\n\t\t\tx > y\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSuperabundantNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _x = _solidus_2(_sum_1(_divisors_1(_n)), _n);
    return _allSatisfy_2(
      _to_2(1n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        let _y = _solidus_2(_sum_1(_divisors_1(_k)), _k);
        return _greaterThanSign_2(_x, _y);
      }, ["k"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet x = n.divisors.sum / n;\n\t\t1.to(n - 1).allSatisfy { :k |\n\t\t\tlet y = k.divisors.sum / k;\n\t\t\tx > y\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSuperiorHighlyCompositeNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 6064949221531200n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isSuperiorHighlyCompositeNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          13967553600n,
          321253732800n,
          2248776129600n,
          65214507758400n,
          195643523275200n,
          6064949221531200n,
        ], _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 6064949221531200).if {\n\t\t\tn.error('isSuperiorHighlyCompositeNumber: domain error')\n\t\t} {\n\t\t\t[\n\t\t\t\t2, 6, 12, 60, 120,\n\t\t\t\t360, 2520, 5040, 55440, 720720,\n\t\t\t\t1441440, 4324320, 21621600, 367567200, 6983776800,\n\t\t\t\t13967553600, 321253732800, 2248776129600, 65214507758400, 195643523275200,\n\t\t\t\t6064949221531200\n\t\t\t].includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSuperiorHighlyCompositeNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 6064949221531200n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "isSuperiorHighlyCompositeNumber: domain error");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2([
          2n,
          6n,
          12n,
          60n,
          120n,
          360n,
          2520n,
          5040n,
          55440n,
          720720n,
          1441440n,
          4324320n,
          21621600n,
          367567200n,
          6983776800n,
          13967553600n,
          321253732800n,
          2248776129600n,
          65214507758400n,
          195643523275200n,
          6064949221531200n,
        ], _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 6064949221531200).if {\n\t\t\tn.error('isSuperiorHighlyCompositeNumber: domain error')\n\t\t} {\n\t\t\t[\n\t\t\t\t2, 6, 12, 60, 120,\n\t\t\t\t360, 2520, 5040, 55440, 720720,\n\t\t\t\t1441440, 4324320, 21621600, 367567200, 6983776800,\n\t\t\t\t13967553600, 321253732800, 2248776129600, 65214507758400, 195643523275200,\n\t\t\t\t6064949221531200\n\t\t\t].includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isSuperparticular",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_self, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself = 2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isSuperparticular",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_self, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself = 2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isTerminatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod = 0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isTerminatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod = 0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isTriangularNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSquare_1(_plusSign_2(_asterisk_2(_self, 8n), 1n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 8 + 1).isSquare\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isTriangularNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSquare_1(_plusSign_2(_asterisk_2(_self, 8n), 1n));
  }, ["self"]),
  "{ :self |\n\t\t(self * 8 + 1).isSquare\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isUnhappyNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isHappyNumber_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.isHappyNumber.not\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isUnhappyNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isHappyNumber_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.isHappyNumber.not\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "isWeirdNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPseudoperfectNumber_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isAbundantNumber & {\n\t\t\tself.isPseudoperfectNumber.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "isWeirdNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isAbundantNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPseudoperfectNumber_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isAbundantNumber & {\n\t\t\tself.isPseudoperfectNumber.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "jacobiSymbol",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _isOdd_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _product_1(
              _collect_2(
                _factorInteger_1(_m),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _circumflexAccent_2(
                    _legendreSymbol_2(_n, _at_2(_each, 1n)),
                    _at_2(_each, 2n),
                  );
                }, ["each"]),
              ),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _m], "jacobiSymbol: even m?");
      }, []),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\tm.isOdd.if {\n\t\t\tm.isOne.if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tm.factorInteger.collect { :each |\n\t\t\t\t\tn.legendreSymbol(each[1]) ^ each[2]\n\t\t\t\t}.product\n\t\t\t}\n\t\t} {\n\t\t\t[n, m].error('jacobiSymbol: even m?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "jacobiSymbol",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _if_3(
      _isOdd_1(_m),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_m),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _product_1(
              _collect_2(
                _factorInteger_1(_m),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _circumflexAccent_2(
                    _legendreSymbol_2(_n, _at_2(_each, 1n)),
                    _at_2(_each, 2n),
                  );
                }, ["each"]),
              ),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _m], "jacobiSymbol: even m?");
      }, []),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\tm.isOdd.if {\n\t\t\tm.isOne.if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tm.factorInteger.collect { :each |\n\t\t\t\t\tn.legendreSymbol(each[1]) ^ each[2]\n\t\t\t\t}.product\n\t\t\t}\n\t\t} {\n\t\t\t[n, m].error('jacobiSymbol: even m?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "jordanTotient",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _jordanTotient_2(_k, _i);
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _asterisk_2(
              _circumflexAccent_2(_d, _k),
              _moebiusMu_1(_solidusSolidus_2(_n, _d)),
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\tn.isCollection.if {\n\t\t\tn.collect { :i |\n\t\t\t\tjordanTotient(k, i)\n\t\t\t}\n\t\t} {\n\t\t\tn.divisorSum { :d |\n\t\t\t\t(d ^ k) * (n // d).moebiusMu\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "jordanTotient",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _jordanTotient_2(_k, _i);
          }, ["i"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisorSum_2(
          _n,
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _asterisk_2(
              _circumflexAccent_2(_d, _k),
              _moebiusMu_1(_solidusSolidus_2(_n, _d)),
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\tn.isCollection.if {\n\t\t\tn.collect { :i |\n\t\t\t\tjordanTotient(k, i)\n\t\t\t}\n\t\t} {\n\t\t\tn.divisorSum { :d |\n\t\t\t\t(d ^ k) * (n // d).moebiusMu\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "kroneckerSymbol",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _isPositive_1(_b),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _jacobiSymbol_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _r = _percentSign_2(_a, 8n);
                return _if_3(
                  _verticalLine_2(
                    _equalsSign_2(_r, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_r, 7n);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n));
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      0n,
                      _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n)),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  0n,
                  _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b)),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Integer_1(_boole_1(_equalsSign_2(_abs_1(_a), 1n)));
          }, []),
        );
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tb.isPositive.if {\n\t\t\tb.isOdd.if {\n\t\t\t\ta.jacobiSymbol(b)\n\t\t\t} {\n\t\t\t\ta.isEven.if {\n\t\t\t\t\t0L\n\t\t\t\t} {\n\t\t\t\t\tlet r = a % 8;\n\t\t\t\t\t(r = 1 | { r = 7 }).if {\n\t\t\t\t\t\ta.kroneckerSymbol(b // 2)\n\t\t\t\t\t} {\n\t\t\t\t\t\t0  - a.kroneckerSymbol(b // 2)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tb.isNegative.if {\n\t\t\t\ta.isNegative.if {\n\t\t\t\t\t0 - a.kroneckerSymbol(0 - b)\n\t\t\t\t} {\n\t\t\t\t\ta.kroneckerSymbol(0 - b)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tInteger((a.abs = 1).boole)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "kroneckerSymbol",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _isPositive_1(_b),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _jacobiSymbol_2(_a, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isEven_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _r = _percentSign_2(_a, 8n);
                return _if_3(
                  _verticalLine_2(
                    _equalsSign_2(_r, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_r, 7n);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n));
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      0n,
                      _kroneckerSymbol_2(_a, _solidusSolidus_2(_b, 2n)),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_b),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_a),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  0n,
                  _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b)),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _kroneckerSymbol_2(_a, _hyphenMinus_2(0n, _b));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Integer_1(_boole_1(_equalsSign_2(_abs_1(_a), 1n)));
          }, []),
        );
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tb.isPositive.if {\n\t\t\tb.isOdd.if {\n\t\t\t\ta.jacobiSymbol(b)\n\t\t\t} {\n\t\t\t\ta.isEven.if {\n\t\t\t\t\t0L\n\t\t\t\t} {\n\t\t\t\t\tlet r = a % 8;\n\t\t\t\t\t(r = 1 | { r = 7 }).if {\n\t\t\t\t\t\ta.kroneckerSymbol(b // 2)\n\t\t\t\t\t} {\n\t\t\t\t\t\t0  - a.kroneckerSymbol(b // 2)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tb.isNegative.if {\n\t\t\t\ta.isNegative.if {\n\t\t\t\t\t0 - a.kroneckerSymbol(0 - b)\n\t\t\t\t} {\n\t\t\t\t\ta.kroneckerSymbol(0 - b)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tInteger((a.abs = 1).boole)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "lcm",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLcm_2(_self, _anInteger);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anInteger, _self, _lcm_2);
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tanInteger.isIntegerValuedNumber.if {\n\t\t\tself.uncheckedLcm(anInteger)\n\t\t} {\n\t\t\tanInteger.adaptToIntegerAndApply(self, lcm/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "lcm",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLcm_2(_self, _anInteger);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anInteger, _self, _lcm_2);
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tanInteger.isIntegerValuedNumber.if {\n\t\t\tself.uncheckedLcm(anInteger)\n\t\t} {\n\t\t\tanInteger.adaptToIntegerAndApply(self, lcm/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "leadingDigit",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _first_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "leadingDigit",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _first_1(_integerDigits_2(_self, _base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.integerDigits(base).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "legendreSymbol",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _e = _solidusSolidus_2(_hyphenMinus_2(_p, 1n), 2n);
    let _r = _powerMod_3(_a, _e, _p);
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_r, _p);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["a", "p"]),
  "{ :a :p |\n\t\tlet e = (p - 1L) // 2L;\n\t\tlet r = powerMod(a, e, p);\n\t\t(r > 1L).if { r - p } { r }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "legendreSymbol",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _e = _solidusSolidus_2(_hyphenMinus_2(_p, 1n), 2n);
    let _r = _powerMod_3(_a, _e, _p);
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_r, _p);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
    );
  }, ["a", "p"]),
  "{ :a :p |\n\t\tlet e = (p - 1L) // 2L;\n\t\tlet r = powerMod(a, e, p);\n\t\t(r > 1L).if { r - p } { r }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "minimalResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _p = _percentSign_2(_self, _modulus);
    let _q = _hyphenMinus_2(_p, _modulus);
    return _if_3(
      _lessThanSign_2(_p, _abs_1(_q)),
      sl.annotateFunction(function () {
        /* Statements */
        return _p;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tlet p = self % modulus;\n\t\tlet q = p - modulus;\n\t\t(p < q.abs).if {\n\t\t\tp\n\t\t} {\n\t\t\tq\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "minimalResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _p = _percentSign_2(_self, _modulus);
    let _q = _hyphenMinus_2(_p, _modulus);
    return _if_3(
      _lessThanSign_2(_p, _abs_1(_q)),
      sl.annotateFunction(function () {
        /* Statements */
        return _p;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tlet p = self % modulus;\n\t\tlet q = p - modulus;\n\t\t(p < q.abs).if {\n\t\t\tp\n\t\t} {\n\t\t\tq\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "modularInverse",
  ["a", "n"],
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    let _t = 0n;
    let _t1 = 1n;
    let _r = _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
    let _r1 = _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(
          _hyphenMinus_2(_n, _percentSign_2(_negate_1(_a), _n)),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(_a, _n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r1, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r, _r1);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar8 = [
            _t1,
            _hyphenMinus_2(_t, _asterisk_2(_quotient, _t1)),
          ];
          _t = _at_2(__SplVar8, 1n);
          return _t1 = _at_2(__SplVar8, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar9 = [
            _r1,
            _hyphenMinus_2(_r, _asterisk_2(_quotient, _r1)),
          ];
          _r = _at_2(__SplVar9, 1n);
          return _r1 = _at_2(__SplVar9, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("modularInverse: not invertible");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _lessThanSign_2(_t, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        return _t;
      }, []),
    );
  }, ["a", "n"]),
  "{ :a :n |\n\t\tlet t = 0L;\n\t\tlet t1 = 1L;\n\t\tlet r = (n < 0L).if { n.negate } { n };\n\t\tlet r1 = (a < 0L).if { (n - (a.negate % n)) % n } { a % n };\n\t\t{\n\t\t\tr1 != 0L\n\t\t}.whileTrue {\n\t\t\tlet quotient = r // r1;\n\t\t\t[t, t1] := [t1, t - (quotient * t1)];\n\t\t\t[r, r1] := [r1, r - (quotient * r1)]\n\t\t};\n\t\t(r > 1L).if {\n\t\t\t'modularInverse: not invertible'.error\n\t\t} {\n\t\t\t(t < 0L).ifTrue {\n\t\t\t\tt := t + n\n\t\t\t};\n\t\t\t(n < 0L).ifTrue {\n\t\t\t\tt := t + n\n\t\t\t};\n\t\t\tt\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "modularInverse",
  ["a", "n"],
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    let _t = 0n;
    let _t1 = 1n;
    let _r = _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
    let _r1 = _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(
          _hyphenMinus_2(_n, _percentSign_2(_negate_1(_a), _n)),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _percentSign_2(_a, _n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_r1, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quotient = _solidusSolidus_2(_r, _r1);
        _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar8 = [
            _t1,
            _hyphenMinus_2(_t, _asterisk_2(_quotient, _t1)),
          ];
          _t = _at_2(__SplVar8, 1n);
          return _t1 = _at_2(__SplVar8, 2n);
        }, []));
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar9 = [
            _r1,
            _hyphenMinus_2(_r, _asterisk_2(_quotient, _r1)),
          ];
          _r = _at_2(__SplVar9, 1n);
          return _r1 = _at_2(__SplVar9, 2n);
        }, []));
      }, []),
    );
    return _if_3(
      _greaterThanSign_2(_r, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("modularInverse: not invertible");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _lessThanSign_2(_t, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t = _plusSign_2(_t, _n);
          }, []),
        );
        return _t;
      }, []),
    );
  }, ["a", "n"]),
  "{ :a :n |\n\t\tlet t = 0L;\n\t\tlet t1 = 1L;\n\t\tlet r = (n < 0L).if { n.negate } { n };\n\t\tlet r1 = (a < 0L).if { (n - (a.negate % n)) % n } { a % n };\n\t\t{\n\t\t\tr1 != 0L\n\t\t}.whileTrue {\n\t\t\tlet quotient = r // r1;\n\t\t\t[t, t1] := [t1, t - (quotient * t1)];\n\t\t\t[r, r1] := [r1, r - (quotient * r1)]\n\t\t};\n\t\t(r > 1L).if {\n\t\t\t'modularInverse: not invertible'.error\n\t\t} {\n\t\t\t(t < 0L).ifTrue {\n\t\t\t\tt := t + n\n\t\t\t};\n\t\t\t(n < 0L).ifTrue {\n\t\t\t\tt := t + n\n\t\t\t};\n\t\t\tt\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativeDigitalRoot",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _product_1));
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, product/1).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativeDigitalRoot",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _first_1(_digitalRootSet_3(_x, _b, _product_1));
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, product/1).first\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativeDigitalRoot",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _multiplicativeDigitalRoot_2(_x, 10n);
  }, ["x"]),
  "{ :x |\n\t\tx.multiplicativeDigitalRoot(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativeDigitalRoot",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _multiplicativeDigitalRoot_2(_x, 10n);
  }, ["x"]),
  "{ :x |\n\t\tx.multiplicativeDigitalRoot(10L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativeOrder",
  ["k", "n", "r"],
  sl.annotateFunction(function (_k, _n, _r) {
    /* Statements */
    _k = _Integer_1(_k);
    _r = _percentSign_2(_r, _n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isCoprime_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _one_1(_k);
            _whileFalse_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(
                  _r,
                  _percentSign_2(_circumflexAccent_2(_k, _m), _n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _m = _plusSign_2(_m, 1n);
              }, []),
            );
            return _m;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["k", "n", "r"]),
  "{ :k :n :r |\n\t\tk := Integer(k);\n\t\tr := r % n;\n\t\t(n = 1).if {\n\t\t\t1L\n\t\t} {\n\t\t\tk.isCoprime(n).if {\n\t\t\t\tlet m = k.one;\n\t\t\t\t{\n\t\t\t\t\tr.includes(k ^ m % n)\n\t\t\t\t}.whileFalse {\n\t\t\t\t\tm := m + 1L\n\t\t\t\t};\n\t\t\t\tm\n\t\t\t} {\n\t\t\t\tnil\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativeOrder",
  ["k", "n", "r"],
  sl.annotateFunction(function (_k, _n, _r) {
    /* Statements */
    _k = _Integer_1(_k);
    _r = _percentSign_2(_r, _n);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isCoprime_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _one_1(_k);
            _whileFalse_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _includes_2(
                  _r,
                  _percentSign_2(_circumflexAccent_2(_k, _m), _n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _m = _plusSign_2(_m, 1n);
              }, []),
            );
            return _m;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["k", "n", "r"]),
  "{ :k :n :r |\n\t\tk := Integer(k);\n\t\tr := r % n;\n\t\t(n = 1).if {\n\t\t\t1L\n\t\t} {\n\t\t\tk.isCoprime(n).if {\n\t\t\t\tlet m = k.one;\n\t\t\t\t{\n\t\t\t\t\tr.includes(k ^ m % n)\n\t\t\t\t}.whileFalse {\n\t\t\t\t\tm := m + 1L\n\t\t\t\t};\n\t\t\t\tm\n\t\t\t} {\n\t\t\t\tnil\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativeOrder",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _multiplicativeOrder_3(_k, _n, [1n]);
  }, ["k", "n"]),
  "{ :k :n |\n\t\tk.multiplicativeOrder(n, [1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativeOrder",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _multiplicativeOrder_3(_k, _n, [1n]);
  }, ["k", "n"]),
  "{ :k :n |\n\t\tk.multiplicativeOrder(n, [1L])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativePersistence",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _product_1))),
      1n,
    );
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, product/1).second.size - 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativePersistence",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _hyphenMinus_2(
      _size_1(_second_1(_digitalRootSet_3(_x, _b, _product_1))),
      1n,
    );
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.digitalRootSet(b, product/1).second.size - 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "multiplicativeSuborder",
  ["a", "n"],
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _greaterThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_gcd_2(_a, _n), 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _detect_2(
          _to_2(1n, Infinity),
          sl.annotateFunction(function (_e) {
            /* Statements */
            let _r = _percentSign_2(_circumflexAccent_2(_a, _e), _n);
            return _verticalLine_2(
              _equalsSign_2(_r, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_r, _m);
              }, []),
            );
          }, ["e"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["a", "n"]),
  "{ :a :n |\n\t\t(\n\t\t\tn > 1L & {\n\t\t\t\ta.gcd(n) = 1L\n\t\t\t}\n\t\t).if {\n\t\t\tlet m = n - 1L;\n\t\t\t1L.to(Infinity).detect { :e |\n\t\t\t\tlet r = (a ^ e) % n;\n\t\t\t\tr = 1L | { r = m }\n\t\t\t}\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "multiplicativeSuborder",
  ["a", "n"],
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _greaterThanSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_gcd_2(_a, _n), 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _hyphenMinus_2(_n, 1n);
        return _detect_2(
          _to_2(1n, Infinity),
          sl.annotateFunction(function (_e) {
            /* Statements */
            let _r = _percentSign_2(_circumflexAccent_2(_a, _e), _n);
            return _verticalLine_2(
              _equalsSign_2(_r, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_r, _m);
              }, []),
            );
          }, ["e"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["a", "n"]),
  "{ :a :n |\n\t\t(\n\t\t\tn > 1L & {\n\t\t\t\ta.gcd(n) = 1L\n\t\t\t}\n\t\t).if {\n\t\t\tlet m = n - 1L;\n\t\t\t1L.to(Infinity).detect { :e |\n\t\t\t\tlet r = (a ^ e) % n;\n\t\t\t\tr = 1L | { r = m }\n\t\t\t}\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "negabinaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _plusSign_2(_abs_1(_n), 1.0);
    let _b = _plusSign_2(_log_2(_a, 4.0), 2.0);
    let _c = _hyphenMinus_2(_circumflexAccent_2(4.0, _floorFloat_1(_b)), 1.0);
    let _d = _asterisk_2(_solidus_2(_c, 3.0), 2.0);
    return _integerDigits_2(_bitXor_2(_plusSign_2(_n, _d), _d), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet a = n.abs + 1.0;\n\t\tlet b = a.log(4.0) + 2.0;\n\t\tlet c = (4.0 ^ b.floorFloat) - 1.0;\n\t\tlet d = c / 3.0 * 2.0;\n\t\t(n + d).bitXor(d).integerDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "negabinaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _plusSign_2(_abs_1(_n), 1.0);
    let _b = _plusSign_2(_log_2(_a, 4.0), 2.0);
    let _c = _hyphenMinus_2(_circumflexAccent_2(4.0, _floorFloat_1(_b)), 1.0);
    let _d = _asterisk_2(_solidus_2(_c, 3.0), 2.0);
    return _integerDigits_2(_bitXor_2(_plusSign_2(_n, _d), _d), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet a = n.abs + 1.0;\n\t\tlet b = a.log(4.0) + 2.0;\n\t\tlet c = (4.0 ^ b.floorFloat) - 1.0;\n\t\tlet d = c / 3.0 * 2.0;\n\t\t(n + d).bitXor(d).integerDigits(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "numberDigit",
  ["x", "n", "b"],
  sl.annotateFunction(function (_x, _n, _b) {
    /* Statements */
    _x = _abs_1(_x);
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _numberDigit_3(_x, _m, _b);
          }, ["m"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            _timesRepeat_2(
              _n,
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _solidusSolidus_2(_x, _b);
              }, []),
            );
            return _percentSign_2(_x, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_x, "numberDigit: not integer");
          }, []),
        );
      }, []),
    );
  }, ["x", "n", "b"]),
  "{ :x :n :b |\n\t\tx := x.abs;\n\t\tn.isCollection.if {\n\t\t\tn.collect { :m |\n\t\t\t\tx.numberDigit(m, b)\n\t\t\t}\n\t\t} {\n\t\t\tx.isIntegerValuedNumber.if {\n\t\t\t\tn.timesRepeat {\n\t\t\t\t\tx := x // b\n\t\t\t\t};\n\t\t\t\tx % b\n\t\t\t} {\n\t\t\t\tx.error('numberDigit: not integer')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "numberDigit",
  ["x", "n", "b"],
  sl.annotateFunction(function (_x, _n, _b) {
    /* Statements */
    _x = _abs_1(_x);
    return _if_3(
      _isCollection_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _n,
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _numberDigit_3(_x, _m, _b);
          }, ["m"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            _timesRepeat_2(
              _n,
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _solidusSolidus_2(_x, _b);
              }, []),
            );
            return _percentSign_2(_x, _b);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_x, "numberDigit: not integer");
          }, []),
        );
      }, []),
    );
  }, ["x", "n", "b"]),
  "{ :x :n :b |\n\t\tx := x.abs;\n\t\tn.isCollection.if {\n\t\t\tn.collect { :m |\n\t\t\t\tx.numberDigit(m, b)\n\t\t\t}\n\t\t} {\n\t\t\tx.isIntegerValuedNumber.if {\n\t\t\t\tn.timesRepeat {\n\t\t\t\t\tx := x // b\n\t\t\t\t};\n\t\t\t\tx % b\n\t\t\t} {\n\t\t\t\tx.error('numberDigit: not integer')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "numberOfCompositions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n));
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* (n - 1).factorial / ((k - 1).factorial * (n - k).factorial) */\n\t\tbinomial(n - 1L, k - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "numberOfCompositions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n));
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* (n - 1).factorial / ((k - 1).factorial * (n - k).factorial) */\n\t\tbinomial(n - 1L, k - 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "numberOfCompositionsWeak",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_plusSign_2(_n, _k), 1n), _n);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* (n + k - 1).factorial / (n.factorial * (k - 1).factorial) */\n\t\tbinomial(n + k - 1L, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "numberOfCompositionsWeak",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _binomial_2(_hyphenMinus_2(_plusSign_2(_n, _k), 1n), _n);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* (n + k - 1).factorial / (n.factorial * (k - 1).factorial) */\n\t\tbinomial(n + k - 1L, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "numberOfDigitsInBase",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _numberOfDigitsInBase_2(_negate_1(_self), _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _radix),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isPowerOfTwo_1(_radix),
              sl.annotateFunction(function () {
                /* Statements */
                return _quotient_2(
                  _hyphenMinus_2(
                    _plusSign_2(_highBit_1(_self), _highBit_1(_radix)),
                    2n,
                  ),
                  _hyphenMinus_2(_highBit_1(_radix), 1n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _q = _self;
                let _total = 0n;
                _whileFalse_1(sl.annotateFunction(function () {
                  /* Statements */
                  let _nDigits = _if_3(
                    _equalsSign_2(_radix, 10n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _plusSign_2(
                        _greaterThanSignGreaterThanSign_2(
                          _asterisk_2(
                            _hyphenMinus_2(_highBit_1(_q), 1n),
                            1233n,
                          ),
                          12n,
                        ),
                        1n,
                      );
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _quotient_2(_highBit_1(_q), _highBit_1(_radix));
                    }, []),
                  );
                  _total = _plusSign_2(_total, _nDigits);
                  _q = _quotient_2(_q, _raisedToInteger_2(_radix, _nDigits));
                  return (_lessThanSign_2(_q, _radix));
                }, []));
                return _if_3(
                  _equalsSign_2(_q, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _total;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_total, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.isNegative.if {\n\t\t\tself.negate.numberOfDigitsInBase(radix)\n\t\t} {\n\t\t\t(self < radix).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tradix.isPowerOfTwo.if {\n\t\t\t\t\t(self.highBit + radix.highBit - 2L).quotient(\n\t\t\t\t\t\tradix.highBit - 1L\n\t\t\t\t\t)\n\t\t\t\t} {\n\t\t\t\t\tlet q = self;\n\t\t\t\t\tlet total = 0L;\n\t\t\t\t\t{\n\t\t\t\t\t\tlet nDigits = (radix = 10L).if {\n\t\t\t\t\t\t\t((q.highBit - 1L) * 1233L >> 12L) + 1L\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tq.highBit.quotient(radix.highBit)\n\t\t\t\t\t\t};\n\t\t\t\t\t\ttotal := total + nDigits;\n\t\t\t\t\t\tq := q.quotient(radix.raisedToInteger(nDigits));\n\t\t\t\t\t\t(q < radix)\n\t\t\t\t\t}.whileFalse;\n\t\t\t\t\t(q = 0L).if {\n\t\t\t\t\t\ttotal\n\t\t\t\t\t} {\n\t\t\t\t\t\ttotal + 1L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "numberOfDigitsInBase",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _numberOfDigitsInBase_2(_negate_1(_self), _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _radix),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isPowerOfTwo_1(_radix),
              sl.annotateFunction(function () {
                /* Statements */
                return _quotient_2(
                  _hyphenMinus_2(
                    _plusSign_2(_highBit_1(_self), _highBit_1(_radix)),
                    2n,
                  ),
                  _hyphenMinus_2(_highBit_1(_radix), 1n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _q = _self;
                let _total = 0n;
                _whileFalse_1(sl.annotateFunction(function () {
                  /* Statements */
                  let _nDigits = _if_3(
                    _equalsSign_2(_radix, 10n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _plusSign_2(
                        _greaterThanSignGreaterThanSign_2(
                          _asterisk_2(
                            _hyphenMinus_2(_highBit_1(_q), 1n),
                            1233n,
                          ),
                          12n,
                        ),
                        1n,
                      );
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _quotient_2(_highBit_1(_q), _highBit_1(_radix));
                    }, []),
                  );
                  _total = _plusSign_2(_total, _nDigits);
                  _q = _quotient_2(_q, _raisedToInteger_2(_radix, _nDigits));
                  return (_lessThanSign_2(_q, _radix));
                }, []));
                return _if_3(
                  _equalsSign_2(_q, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _total;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_total, 1n);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.isNegative.if {\n\t\t\tself.negate.numberOfDigitsInBase(radix)\n\t\t} {\n\t\t\t(self < radix).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tradix.isPowerOfTwo.if {\n\t\t\t\t\t(self.highBit + radix.highBit - 2L).quotient(\n\t\t\t\t\t\tradix.highBit - 1L\n\t\t\t\t\t)\n\t\t\t\t} {\n\t\t\t\t\tlet q = self;\n\t\t\t\t\tlet total = 0L;\n\t\t\t\t\t{\n\t\t\t\t\t\tlet nDigits = (radix = 10L).if {\n\t\t\t\t\t\t\t((q.highBit - 1L) * 1233L >> 12L) + 1L\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tq.highBit.quotient(radix.highBit)\n\t\t\t\t\t\t};\n\t\t\t\t\t\ttotal := total + nDigits;\n\t\t\t\t\t\tq := q.quotient(radix.raisedToInteger(nDigits));\n\t\t\t\t\t\t(q < radix)\n\t\t\t\t\t}.whileFalse;\n\t\t\t\t\t(q = 0L).if {\n\t\t\t\t\t\ttotal\n\t\t\t\t\t} {\n\t\t\t\t\t\ttotal + 1L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "oddPart",
  ["n"],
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
        return _solidus_2(
          _n,
          _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0).if {\n\t\t\t0\n\t\t} {\n\t\t\tn / (2 ^ n.integerExponent(2))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "oddPart",
  ["n"],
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
        return _solidus_2(
          _n,
          _circumflexAccent_2(2n, _integerExponent_2(_n, 2n)),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0).if {\n\t\t\t0\n\t\t} {\n\t\t\tn / (2 ^ n.integerExponent(2))\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "onesComplement",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _a = _twosComplement_2(_self, _wordSize);
    return _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_a, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet a = self.twosComplement(wordSize);\n\t\t(a < 0).if {\n\t\t\ta + 1\n\t\t} {\n\t\t\ta\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "onesComplement",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _a = _twosComplement_2(_self, _wordSize);
    return _if_3(
      _lessThanSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_a, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet a = self.twosComplement(wordSize);\n\t\t(a < 0).if {\n\t\t\ta + 1\n\t\t} {\n\t\t\ta\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "perfectDigitalInvariantFunction",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _sum = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _sum = _plusSign_2(
          _sum,
          _circumflexAccent_2(_percentSign_2(_self, _base), _power),
        );
        return _self = _solidusSolidus_2(_self, _base);
      }, []),
    );
    return _sum;
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet sum = 0;\n\t\t{ self > 0 }.whileTrue {\n\t\t\tsum := sum + ((self % base) ^ power);\n\t\t\tself := self // base\n\t\t};\n\t\tsum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "perfectDigitalInvariantFunction",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
    /* Statements */
    let _sum = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _sum = _plusSign_2(
          _sum,
          _circumflexAccent_2(_percentSign_2(_self, _base), _power),
        );
        return _self = _solidusSolidus_2(_self, _base);
      }, []),
    );
    return _sum;
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet sum = 0;\n\t\t{ self > 0 }.whileTrue {\n\t\t\tsum := sum + ((self % base) ^ power);\n\t\t\tself := self // base\n\t\t};\n\t\tsum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "perfectDigitalInvariantSequence",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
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
        return _self = _perfectDigitalInvariantFunction_3(_self, _base, _power);
      }, []),
    );
    return _answer;
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet answer = [];\n\t\t{ answer.includes(self) }.whileFalse {\n\t\t\tanswer.add!(self);\n\t\t\tself := self.perfectDigitalInvariantFunction(base, power)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "perfectDigitalInvariantSequence",
  ["self", "base", "power"],
  sl.annotateFunction(function (_self, _base, _power) {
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
        return _self = _perfectDigitalInvariantFunction_3(_self, _base, _power);
      }, []),
    );
    return _answer;
  }, ["self", "base", "power"]),
  "{ :self :base :power |\n\t\tlet answer = [];\n\t\t{ answer.includes(self) }.whileFalse {\n\t\t\tanswer.add!(self);\n\t\t\tself := self.perfectDigitalInvariantFunction(base, power)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "perfectNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _at_2([
      6n,
      28n,
      496n,
      8128n,
      33550336n,
      8589869056n,
      137438691328n,
      2305843008139952128n,
      2658455991569831744654692615953842176n,
      191561942608236107294793378084303638130997321548169216n,
    ], _n);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t6,\n\t\t\t28,\n\t\t\t496,\n\t\t\t8128,\n\t\t\t33550336,\n\t\t\t8589869056,\n\t\t\t137438691328,\n\t\t\t2305843008139952128L,\n\t\t\t2658455991569831744654692615953842176L,\n\t\t\t191561942608236107294793378084303638130997321548169216L\n\t\t].at(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "perfectNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _at_2([
      6n,
      28n,
      496n,
      8128n,
      33550336n,
      8589869056n,
      137438691328n,
      2305843008139952128n,
      2658455991569831744654692615953842176n,
      191561942608236107294793378084303638130997321548169216n,
    ], _n);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t6,\n\t\t\t28,\n\t\t\t496,\n\t\t\t8128,\n\t\t\t33550336,\n\t\t\t8589869056,\n\t\t\t137438691328,\n\t\t\t2305843008139952128L,\n\t\t\t2658455991569831744654692615953842176L,\n\t\t\t191561942608236107294793378084303638130997321548169216L\n\t\t].at(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "perfectPower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _factorInteger_1(_self);
        let _b = _column_2(_a, 2n);
        let _c = _gcd_1(_b);
        return _if_3(
          _greaterThanSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _column_2(_a, 1n);
            return [_product_1(_d), _c];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 4L).if {\n\t\t\tnil\n\t\t} {\n\t\t\tlet a = self.factorInteger;\n\t\t\tlet b = a.column(2L);\n\t\t\tlet c = b.gcd;\n\t\t\t(c > 1L).if {\n\t\t\t\tlet d = a.column(1L);\n\t\t\t\t[d.product, c]\n\t\t\t} {\n\t\t\t\tnil\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "perfectPower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _factorInteger_1(_self);
        let _b = _column_2(_a, 2n);
        let _c = _gcd_1(_b);
        return _if_3(
          _greaterThanSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _column_2(_a, 1n);
            return [_product_1(_d), _c];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 4L).if {\n\t\t\tnil\n\t\t} {\n\t\t\tlet a = self.factorInteger;\n\t\t\tlet b = a.column(2L);\n\t\t\tlet c = b.gcd;\n\t\t\t(c > 1L).if {\n\t\t\t\tlet d = a.column(1L);\n\t\t\t\t[d.product, c]\n\t\t\t} {\n\t\t\t\tnil\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "positiveResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _n = _percentSign_2(_self, _modulus);
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _modulus;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tlet n = self % modulus;\n\t\tn.isZero.if {\n\t\t\tmodulus\n\t\t} {\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "positiveResidue",
  ["self", "modulus"],
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    let _n = _percentSign_2(_self, _modulus);
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _modulus;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "modulus"]),
  "{ :self :modulus |\n\t\tlet n = self % modulus;\n\t\tn.isZero.if {\n\t\t\tmodulus\n\t\t} {\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "primitivePythagoreanTriples",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _plusSign_2(_asterisk_2(2n, _k), 1n);
    let _n = _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_k, 2n)), _m);
    let _t = [[3n, 4n, 5n]];
    let _i = 4n;
    let _j = 5n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_gcd_2(_i, _j), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _h = _sqrt_1(
              _plusSign_2(
                _circumflexAccent_2(_i, 2n),
                _circumflexAccent_2(_j, 2n),
              ),
            );
            return _ifTrue_2(
              _ampersand_2(
                _isIntegerValuedNumber_1(_h),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_j, _n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_t, [_i, _j, _h]);
              }, []),
            );
          }, []),
        );
        return _if_3(
          _lessThanSign_2(_j, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _j = _plusSign_2(_j, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_i, 1n);
          }, []),
        );
      }, []),
    );
    return _select_2(
      _t,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _lessThanSign_2(_at_2(_p, 1n), _m);
      }, ["p"]),
    );
  }, ["k"]),
  "{ :k |\n\t\tlet m = (2 * k) + 1;\n\t\tlet n = (2 * (k ^ 2)) + m;\n\t\tlet t = [[3, 4, 5]];\n\t\tlet i = 4;\n\t\tlet j = 5;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\t(gcd(i, j) = 1).ifTrue {\n\t\t\t\tlet h = sqrt((i ^ 2) + (j ^ 2));\n\t\t\t\t(h.isIntegerValuedNumber & { j < n }).ifTrue {\n\t\t\t\t\tt.add!([i, j, h])\n\t\t\t\t}\n\t\t\t};\n\t\t\t(j < n).if {\n\t\t\t\tj := j + 2\n\t\t\t} {\n\t\t\t\ti := i + 1;\n\t\t\t\tj := i + 1\n\t\t\t}\n\t\t};\n\t\tt.select { :p |\n\t\t\tp[1] < m\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "primitivePythagoreanTriples",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _m = _plusSign_2(_asterisk_2(2n, _k), 1n);
    let _n = _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_k, 2n)), _m);
    let _t = [[3n, 4n, 5n]];
    let _i = 4n;
    let _j = 5n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_gcd_2(_i, _j), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _h = _sqrt_1(
              _plusSign_2(
                _circumflexAccent_2(_i, 2n),
                _circumflexAccent_2(_j, 2n),
              ),
            );
            return _ifTrue_2(
              _ampersand_2(
                _isIntegerValuedNumber_1(_h),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_j, _n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_t, [_i, _j, _h]);
              }, []),
            );
          }, []),
        );
        return _if_3(
          _lessThanSign_2(_j, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _j = _plusSign_2(_j, 2n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_i, 1n);
          }, []),
        );
      }, []),
    );
    return _select_2(
      _t,
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _lessThanSign_2(_at_2(_p, 1n), _m);
      }, ["p"]),
    );
  }, ["k"]),
  "{ :k |\n\t\tlet m = (2 * k) + 1;\n\t\tlet n = (2 * (k ^ 2)) + m;\n\t\tlet t = [[3, 4, 5]];\n\t\tlet i = 4;\n\t\tlet j = 5;\n\t\t{\n\t\t\ti < n\n\t\t}.whileTrue {\n\t\t\t(gcd(i, j) = 1).ifTrue {\n\t\t\t\tlet h = sqrt((i ^ 2) + (j ^ 2));\n\t\t\t\t(h.isIntegerValuedNumber & { j < n }).ifTrue {\n\t\t\t\t\tt.add!([i, j, h])\n\t\t\t\t}\n\t\t\t};\n\t\t\t(j < n).if {\n\t\t\t\tj := j + 2\n\t\t\t} {\n\t\t\t\ti := i + 1;\n\t\t\t\tj := i + 1\n\t\t\t}\n\t\t};\n\t\tt.select { :p |\n\t\t\tp[1] < m\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "printStringHexadecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radixString_2(_self, 16n);
  }, ["self"]),
  "{ :self |\n\t\tself.radixString(16)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "printStringHexadecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radixString_2(_self, 16n);
  }, ["self"]),
  "{ :self |\n\t\tself.radixString(16)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "quadraticNonresidues",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _reject_2(
      _to_2(2n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
  "{ :p |\n\t\t2.to(p - 1).reject { :q |\n\t\t\tisQuadraticResidue(q, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "quadraticNonresidues",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _reject_2(
      _to_2(2n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
  "{ :p |\n\t\t2.to(p - 1).reject { :q |\n\t\t\tisQuadraticResidue(q, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "quadraticResidues",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _select_2(
      _to_2(1n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
  "{ :p |\n\t\t1.to(p - 1).select { :q |\n\t\t\tisQuadraticResidue(q, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "quadraticResidues",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _select_2(
      _to_2(1n, _hyphenMinus_2(_p, 1n)),
      sl.annotateFunction(function (_q) {
        /* Statements */
        return _isQuadraticResidue_2(_q, _p);
      }, ["q"]),
    );
  }, ["p"]),
  "{ :p |\n\t\t1.to(p - 1).select { :q |\n\t\t\tisQuadraticResidue(q, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "ramanujanTau",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _asterisk_2(_Fraction_2(65n, 756n), _divisorSigma_2(11n, _n));
    let _b = _asterisk_2(_Fraction_2(691n, 756n), _divisorSigma_2(5n, _n));
    let _c = _asterisk_2(
      _Fraction_2(691n, 3n),
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _divisorSigma_2(5n, _k),
            _divisorSigma_2(5n, _hyphenMinus_2(_n, _k)),
          );
        }, ["k"]),
      ),
    );
    return _hyphenMinus_2(_plusSign_2(_a, _b), _c);
  }, ["n"]),
  "{ :n |\n\t\tlet a = 65/756 * divisorSigma(11L, n);\n\t\tlet b = 691/756 * divisorSigma(5L, n);\n\t\tlet c = 691/3 * 1L.to(n - 1L).sum { :k |\n\t\t\tdivisorSigma(5L, k) * divisorSigma(5L, n - k)\n\t\t};\n\t\ta + b - c\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "ramanujanTau",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _asterisk_2(_Fraction_2(65n, 756n), _divisorSigma_2(11n, _n));
    let _b = _asterisk_2(_Fraction_2(691n, 756n), _divisorSigma_2(5n, _n));
    let _c = _asterisk_2(
      _Fraction_2(691n, 3n),
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _divisorSigma_2(5n, _k),
            _divisorSigma_2(5n, _hyphenMinus_2(_n, _k)),
          );
        }, ["k"]),
      ),
    );
    return _hyphenMinus_2(_plusSign_2(_a, _b), _c);
  }, ["n"]),
  "{ :n |\n\t\tlet a = 65/756 * divisorSigma(11L, n);\n\t\tlet b = 691/756 * divisorSigma(5L, n);\n\t\tlet c = 691/3 * 1L.to(n - 1L).sum { :k |\n\t\t\tdivisorSigma(5L, k) * divisorSigma(5L, n - k)\n\t\t};\n\t\ta + b - c\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "ramanujansSum",
  ["q", "n"],
  sl.annotateFunction(function (_q, _n) {
    /* Statements */
    return _round_1(
      _real_1(_sum_2(
        _to_2(1n, _q),
        sl.annotateFunction(function (_a) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_gcd_2(_a, _q), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(
                _asterisk_2(
                  _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _solidus_2(_a, _q)),
                  _n,
                ),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, ["a"]),
      )),
    );
  }, ["q", "n"]),
  "{ :q :n |\n\t\t1.to(q).sum { :a |\n\t\t\t(a.gcd(q) = 1).if {\n\t\t\t\t(2I.pi * (a / q) * n).exp\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}.real.round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "ramanujansSum",
  ["q", "n"],
  sl.annotateFunction(function (_q, _n) {
    /* Statements */
    return _round_1(
      _real_1(_sum_2(
        _to_2(1n, _q),
        sl.annotateFunction(function (_a) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_gcd_2(_a, _q), 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(
                _asterisk_2(
                  _asterisk_2(_pi_1(_Complex_2(0.0, 2.0)), _solidus_2(_a, _q)),
                  _n,
                ),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, ["a"]),
      )),
    );
  }, ["q", "n"]),
  "{ :q :n |\n\t\t1.to(q).sum { :a |\n\t\t\t(a.gcd(q) = 1).if {\n\t\t\t\t(2I.pi * (a / q) * n).exp\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}.real.round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "reducedResidueSystem",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isCoprime_2(_each, _self);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0.to(self - 1).select { :each |\n\t\t\teach.isCoprime(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "reducedResidueSystem",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _to_2(0n, _hyphenMinus_2(_self, 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isCoprime_2(_each, _self);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t0.to(self - 1).select { :each |\n\t\t\teach.isCoprime(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "romanDigitsForOn",
  ["self", "digits", "base", "aCollection"],
  sl.annotateFunction(function (_self, _digits, _base, _aCollection) {
    /* Statements */
    let _n = _solidusSolidus_2(
      _percentSign_2(_self, _asterisk_2(_base, 10n)),
      _base,
    );
    return _if_3(
      _equalsSign_2(_n, 9n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addAllInPlace_2(_aCollection, [
          _last_1(_digits),
          _first_1(_digits),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addAllInPlace_2(_aCollection, [
              _last_1(_digits),
              _second_1(_digits),
            ]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _greaterThanSign_2(_n, 4n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _second_1(_digits));
              }, []),
            );
            return _timesRepeat_2(
              _percentSign_2(_n, 5n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _last_1(_digits));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "digits", "base", "aCollection"]),
  "{ :self :digits :base :aCollection |\n\t\tlet n = self % (base * 10) // base;\n\t\t(n = 9).if {\n\t\t\taCollection.addAll!([digits.last, digits.first])\n\t\t} {\n\t\t\t(n = 4).if {\n\t\t\t\taCollection.addAll!([digits.last, digits.second])\n\t\t\t} {\n\t\t\t\t(n > 4).ifTrue {\n\t\t\t\t\taCollection.add!(digits.second)\n\t\t\t\t};\n\t\t\t\t(n % 5).timesRepeat {\n\t\t\t\t\taCollection.add!(digits.last)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "romanDigitsForOn",
  ["self", "digits", "base", "aCollection"],
  sl.annotateFunction(function (_self, _digits, _base, _aCollection) {
    /* Statements */
    let _n = _solidusSolidus_2(
      _percentSign_2(_self, _asterisk_2(_base, 10n)),
      _base,
    );
    return _if_3(
      _equalsSign_2(_n, 9n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addAllInPlace_2(_aCollection, [
          _last_1(_digits),
          _first_1(_digits),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addAllInPlace_2(_aCollection, [
              _last_1(_digits),
              _second_1(_digits),
            ]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _greaterThanSign_2(_n, 4n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _second_1(_digits));
              }, []),
            );
            return _timesRepeat_2(
              _percentSign_2(_n, 5n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_aCollection, _last_1(_digits));
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "digits", "base", "aCollection"]),
  "{ :self :digits :base :aCollection |\n\t\tlet n = self % (base * 10) // base;\n\t\t(n = 9).if {\n\t\t\taCollection.addAll!([digits.last, digits.first])\n\t\t} {\n\t\t\t(n = 4).if {\n\t\t\t\taCollection.addAll!([digits.last, digits.second])\n\t\t\t} {\n\t\t\t\t(n > 4).ifTrue {\n\t\t\t\t\taCollection.add!(digits.second)\n\t\t\t\t};\n\t\t\t\t(n % 5).timesRepeat {\n\t\t\t\t\taCollection.add!(digits.last)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "romanDigitsOn",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _integer = _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_aCollection, _asciiValue_1("-"));
        return _negate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
    _timesRepeat_2(
      _solidusSolidus_2(_integer, 1000n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_aCollection, _asciiValue_1("M"));
      }, []),
    );
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("MDC"), 100n, _aCollection);
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("CLX"), 10n, _aCollection);
    return _romanDigitsForOn_4(
      _integer,
      _asciiByteArray_1("XVI"),
      1n,
      _aCollection,
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tlet integer = self.isNegative.if {\n\t\t\taCollection.add!('-'.asciiValue);\n\t\t\tself.negate\n\t\t} {\n\t\t\tself\n\t\t};\n\t\t(integer // 1000).timesRepeat {\n\t\t\taCollection.add!('M'.asciiValue)\n\t\t};\n\t\tinteger.romanDigitsForOn('MDC'.asciiByteArray, 100, aCollection);\n\t\tinteger.romanDigitsForOn('CLX'.asciiByteArray, 10, aCollection);\n\t\tinteger.romanDigitsForOn('XVI'.asciiByteArray, 1, aCollection)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "romanDigitsOn",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _integer = _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_aCollection, _asciiValue_1("-"));
        return _negate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
    _timesRepeat_2(
      _solidusSolidus_2(_integer, 1000n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_aCollection, _asciiValue_1("M"));
      }, []),
    );
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("MDC"), 100n, _aCollection);
    _romanDigitsForOn_4(_integer, _asciiByteArray_1("CLX"), 10n, _aCollection);
    return _romanDigitsForOn_4(
      _integer,
      _asciiByteArray_1("XVI"),
      1n,
      _aCollection,
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tlet integer = self.isNegative.if {\n\t\t\taCollection.add!('-'.asciiValue);\n\t\t\tself.negate\n\t\t} {\n\t\t\tself\n\t\t};\n\t\t(integer // 1000).timesRepeat {\n\t\t\taCollection.add!('M'.asciiValue)\n\t\t};\n\t\tinteger.romanDigitsForOn('MDC'.asciiByteArray, 100, aCollection);\n\t\tinteger.romanDigitsForOn('CLX'.asciiByteArray, 10, aCollection);\n\t\tinteger.romanDigitsForOn('XVI'.asciiByteArray, 1, aCollection)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "romanNumeral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return "N";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asciiStringBuilder_1(
          sl.annotateFunction(function (_aCollection) {
            /* Statements */
            return _romanDigitsOn_2(_self, _aCollection);
          }, ["aCollection"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t'N'\n\t\t} {\n\t\t\t{ :aCollection |\n\t\t\t\tromanDigitsOn(self, aCollection)\n\t\t\t}.asciiStringBuilder\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "romanNumeral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return "N";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asciiStringBuilder_1(
          sl.annotateFunction(function (_aCollection) {
            /* Statements */
            return _romanDigitsOn_2(_self, _aCollection);
          }, ["aCollection"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t'N'\n\t\t} {\n\t\t\t{ :aCollection |\n\t\t\t\tromanDigitsOn(self, aCollection)\n\t\t\t}.asciiStringBuilder\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "rudinShapiro",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _integerDigits_2(_n, 2n);
    let _k = _size_1(_b);
    return _circumflexAccent_2(
      -1n,
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_k, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _asterisk_2(_at_2(_b, _i), _at_2(_b, _plusSign_2(_i, 1n)));
        }, ["i"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet b = n.integerDigits(2L);\n\t\tlet k = b.size;\n\t\t-1L ^ 1L.to(k - 1L).sum { :i |\n\t\t\tb[i] * b[i + 1L]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "rudinShapiro",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _b = _integerDigits_2(_n, 2n);
    let _k = _size_1(_b);
    return _circumflexAccent_2(
      -1n,
      _sum_2(
        _to_2(1n, _hyphenMinus_2(_k, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _asterisk_2(_at_2(_b, _i), _at_2(_b, _plusSign_2(_i, 1n)));
        }, ["i"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet b = n.integerDigits(2L);\n\t\tlet k = b.size;\n\t\t-1L ^ 1L.to(k - 1L).sum { :i |\n\t\t\tb[i] * b[i + 1L]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "rulerFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerExponent_2(_asterisk_2(2n, _n), 2n);
  }, ["n"]),
  "{ :n |\n\t\t(2 * n).integerExponent(2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "rulerFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerExponent_2(_asterisk_2(2n, _n), 2n);
  }, ["n"]),
  "{ :n |\n\t\t(2 * n).integerExponent(2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "signedGcd",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_gcd_2(_negate_1(_self), _negate_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _gcd_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t(\n\t\t\tself.isNegative & {\n\t\t\t\taNumber.isNegative\n\t\t\t}\n\t\t).if {\n\t\t\tself.negate.gcd(aNumber.negate).negate\n\t\t} {\n\t\t\tself.gcd(aNumber)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "signedGcd",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_gcd_2(_negate_1(_self), _negate_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _gcd_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t(\n\t\t\tself.isNegative & {\n\t\t\t\taNumber.isNegative\n\t\t\t}\n\t\t).if {\n\t\t\tself.negate.gcd(aNumber.negate).negate\n\t\t} {\n\t\t\tself.gcd(aNumber)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "signedLcm",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_lcm_2(_abs_1(_self), _abs_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t(\n\t\t\tself.isNegative | {\n\t\t\t\taNumber.isNegative\n\t\t\t}\n\t\t).if {\n\t\t\tself.abs.lcm(aNumber.abs).negate\n\t\t} {\n\t\t\tself.lcm(aNumber)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "signedLcm",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isNegative_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aNumber);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_lcm_2(_abs_1(_self), _abs_1(_aNumber)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lcm_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t(\n\t\t\tself.isNegative | {\n\t\t\t\taNumber.isNegative\n\t\t\t}\n\t\t).if {\n\t\t\tself.abs.lcm(aNumber.abs).negate\n\t\t} {\n\t\t\tself.lcm(aNumber)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "squareFreePart",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let _p = _at_2(__SplVar10, 1n);
    let _e = _at_2(__SplVar10, 2n);
    return _product_1(_circumflexAccent_2(_p, _percentSign_2(_e, 2n)));
  }, ["n"]),
  "{ :n |\n\t\tlet [p, e] = n.factorInteger.transpose;\n\t\t(p ^ (e % 2)).product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "squareFreePart",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_transpose_1(_factorInteger_1(_n)), 2n);
    let _p = _at_2(__SplVar10, 1n);
    let _e = _at_2(__SplVar10, 2n);
    return _product_1(_circumflexAccent_2(_p, _percentSign_2(_e, 2n)));
  }, ["n"]),
  "{ :n |\n\t\tlet [p, e] = n.factorInteger.transpose;\n\t\t(p ^ (e % 2)).product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "squarePyramidalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _asterisk_2(
        _asterisk_2(_n, _plusSign_2(_n, 1n)),
        _plusSign_2(_asterisk_2(2n, _n), 1n),
      ),
      6n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(n * (n + 1) * ((2 * n) + 1)) / 6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "squarePyramidalNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _asterisk_2(
        _asterisk_2(_n, _plusSign_2(_n, 1n)),
        _plusSign_2(_asterisk_2(2n, _n), 1n),
      ),
      6n,
    );
  }, ["n"]),
  "{ :n |\n\t\t(n * (n + 1) * ((2 * n) + 1)) / 6\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "squaresR",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _d,
          [
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _boole_1(_isIntegerValuedNumber_1(_sqrt_1(_n))),
                  2n,
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                let _f_1 = sl.annotateFunction(function (_c) {
                  /* Statements */
                  return _count_2(
                    _divisors_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_x, 4n), _c);
                    }, ["x"]),
                  );
                }, ["c"]);
                sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
                return _asterisk_2(4n, _hyphenMinus_2(_f_1(1n), _f_1(3n)));
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _plusSign_2(_integerSquareRoot_1(_n), 1n);
                return _plusSign_2(
                  _squaresR_2(2n, _n),
                  _lessThanSignLessThanSign_2(
                    _sum_2(
                      _Range_2(1n, _m),
                      sl.annotateFunction(function (_k) {
                        /* Statements */
                        return _squaresR_2(
                          2n,
                          _hyphenMinus_2(_n, _circumflexAccent_2(_k, 2n)),
                        );
                      }, ["k"]),
                    ),
                    1n,
                  ),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  8n,
                  _sum_1(
                    _select_2(
                      _divisors_1(_n),
                      sl.annotateFunction(function (_x) {
                        /* Statements */
                        return _not_1(_divisible_2(_x, 4n));
                      }, ["x"]),
                    ),
                  ),
                );
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_d, "squaresR: d≠{1,2,4}");
          }, []),
        );
      }, []),
    );
  }, ["d", "n"]),
  "{ :d :n |\n\t\t(n = 0).if {\n\t\t\t1\n\t\t} {\n\t\t\td.caseOf(\n\t\t\t\t[\n\t\t\t\t\t1 -> {\n\t\t\t\t\t\tn.sqrt.isIntegerValuedNumber.boole * 2\n\t\t\t\t\t},\n\t\t\t\t\t2 -> {\n\t\t\t\t\t\tlet f = { :c |\n\t\t\t\t\t\t\tn.divisors.count { :x |\n\t\t\t\t\t\t\t\t(x % 4) = c\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t\t4 * (f(1) - f(3))\n\t\t\t\t\t},\n\t\t\t\t\t3 -> {\n\t\t\t\t\t\tlet m = n.integerSquareRoot + 1;\n\t\t\t\t\t\t2.squaresR(n) + (\n\t\t\t\t\t\t\t1:m.sum { :k |\n\t\t\t\t\t\t\t\t2.squaresR(n - (k ^ 2))\n\t\t\t\t\t\t\t} << 1\n\t\t\t\t\t\t)\n\t\t\t\t\t},\n\t\t\t\t\t4 -> {\n\t\t\t\t\t\t8 * n.divisors.select { :x |\n\t\t\t\t\t\t\tx.divisible(4).not\n\t\t\t\t\t\t}.sum\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t) {\n\t\t\t\td.error('squaresR: d≠{1,2,4}')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "squaresR",
  ["d", "n"],
  sl.annotateFunction(function (_d, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _d,
          [
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _boole_1(_isIntegerValuedNumber_1(_sqrt_1(_n))),
                  2n,
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                let _f_1 = sl.annotateFunction(function (_c) {
                  /* Statements */
                  return _count_2(
                    _divisors_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_x, 4n), _c);
                    }, ["x"]),
                  );
                }, ["c"]);
                sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
                return _asterisk_2(4n, _hyphenMinus_2(_f_1(1n), _f_1(3n)));
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              3n,
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _plusSign_2(_integerSquareRoot_1(_n), 1n);
                return _plusSign_2(
                  _squaresR_2(2n, _n),
                  _lessThanSignLessThanSign_2(
                    _sum_2(
                      _Range_2(1n, _m),
                      sl.annotateFunction(function (_k) {
                        /* Statements */
                        return _squaresR_2(
                          2n,
                          _hyphenMinus_2(_n, _circumflexAccent_2(_k, 2n)),
                        );
                      }, ["k"]),
                    ),
                    1n,
                  ),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  8n,
                  _sum_1(
                    _select_2(
                      _divisors_1(_n),
                      sl.annotateFunction(function (_x) {
                        /* Statements */
                        return _not_1(_divisible_2(_x, 4n));
                      }, ["x"]),
                    ),
                  ),
                );
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_d, "squaresR: d≠{1,2,4}");
          }, []),
        );
      }, []),
    );
  }, ["d", "n"]),
  "{ :d :n |\n\t\t(n = 0).if {\n\t\t\t1\n\t\t} {\n\t\t\td.caseOf(\n\t\t\t\t[\n\t\t\t\t\t1 -> {\n\t\t\t\t\t\tn.sqrt.isIntegerValuedNumber.boole * 2\n\t\t\t\t\t},\n\t\t\t\t\t2 -> {\n\t\t\t\t\t\tlet f = { :c |\n\t\t\t\t\t\t\tn.divisors.count { :x |\n\t\t\t\t\t\t\t\t(x % 4) = c\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t};\n\t\t\t\t\t\t4 * (f(1) - f(3))\n\t\t\t\t\t},\n\t\t\t\t\t3 -> {\n\t\t\t\t\t\tlet m = n.integerSquareRoot + 1;\n\t\t\t\t\t\t2.squaresR(n) + (\n\t\t\t\t\t\t\t1:m.sum { :k |\n\t\t\t\t\t\t\t\t2.squaresR(n - (k ^ 2))\n\t\t\t\t\t\t\t} << 1\n\t\t\t\t\t\t)\n\t\t\t\t\t},\n\t\t\t\t\t4 -> {\n\t\t\t\t\t\t8 * n.divisors.select { :x |\n\t\t\t\t\t\t\tx.divisible(4).not\n\t\t\t\t\t\t}.sum\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t) {\n\t\t\t\td.error('squaresR: d≠{1,2,4}')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "subdivide",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Range_3(
      _Fraction_2(0n, 1n),
      _Fraction_2(1n, 1n),
      _Fraction_2(1n, _self),
    );
  }, ["self"]),
  "{ :self |\n\t\tRange(0/1, 1/1, Fraction(1L, self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "subdivide",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Range_3(
      _Fraction_2(0n, 1n),
      _Fraction_2(1n, 1n),
      _Fraction_2(1n, _self),
    );
  }, ["self"]),
  "{ :self |\n\t\tRange(0/1, 1/1, Fraction(1L, self))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "ternaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 3n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(3)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "ternaryExpansion",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _integerDigits_2(_n, 3n);
  }, ["n"]),
  "{ :n |\n\t\tn.integerDigits(3)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "theodorusSpiral",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _theta = 0n;
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = [_sqrt_1(_i), _theta];
        _theta = _plusSign_2(_theta, _arcTan_1(_solidus_2(1n, _sqrt_1(_i))));
        return _fromPolarCoordinates_1(_p);
      }, ["i"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet theta = 0;\n\t\t1.toCollect(n) { :i |\n\t\t\tlet p = [i.sqrt theta];\n\t\t\ttheta := theta + (1 / i.sqrt).arcTan;\n\t\t\tp.fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "theodorusSpiral",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _theta = 0n;
    return _toCollect_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = [_sqrt_1(_i), _theta];
        _theta = _plusSign_2(_theta, _arcTan_1(_solidus_2(1n, _sqrt_1(_i))));
        return _fromPolarCoordinates_1(_p);
      }, ["i"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet theta = 0;\n\t\t1.toCollect(n) { :i |\n\t\t\tlet p = [i.sqrt theta];\n\t\t\ttheta := theta + (1 / i.sqrt).arcTan;\n\t\t\tp.fromPolarCoordinates\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "threeDigitName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _units = [
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    let _decades = [
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _answer = null;
      _ifTrue_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1("");
        }, []),
      );
      _ifTrue_2(
        _greaterThanSign_2(_self, 99n),
        sl.annotateFunction(function () {
          /* Statements */
          _answer = _plusSignPlusSign_2(
            _at_2(_units, _solidusSolidus_2(_self, 100n)),
            " hundred",
          );
          _ifFalse_2(
            _equalsSign_2(_percentSign_2(_self, 100n), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _answer = _plusSignPlusSign_2(
                _plusSignPlusSign_2(_answer, " "),
                _threeDigitName_1(_percentSign_2(_self, 100n)),
              );
            }, []),
          );
          return _return_1(_answer);
        }, []),
      );
      _ifTrue_2(
        _lessThanSign_2(_self, 20n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(_at_2(_units, _self));
        }, []),
      );
      _answer = _at_2(
        _decades,
        _hyphenMinus_2(_solidusSolidus_2(_self, 10n), 1n),
      );
      _ifFalse_2(
        _equalsSign_2(_percentSign_2(_self, 10n), 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _answer = _plusSignPlusSign_2(
            _plusSignPlusSign_2(_answer, "-"),
            _at_2(_units, _percentSign_2(_self, 10n)),
          );
        }, []),
      );
      return _return_1(_answer);
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\tlet units = [\n\t\t\t'one', 'two', 'three', 'four', 'five',\n\t\t\t'six', 'seven', 'eight', 'nine', 'ten',\n\t\t\t'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',\n\t\t\t'sixteen', 'seventeen', 'eighteen', 'nineteen'\n\t\t];\n\t\tlet decades = [\n\t\t\t'twenty', 'thirty', 'forty', 'fifty',\n\t\t\t'sixty', 'seventy', 'eighty', 'ninety'\n\t\t];\n\t\twithReturn { :return/1 |\n\t\t\tlet answer = nil;\n\t\t\t(self = 0).ifTrue {\n\t\t\t\t''.return\n\t\t\t};\n\t\t\t(self > 99).ifTrue {\n\t\t\t\tanswer := (units[self // 100]) ++' hundred';\n\t\t\t\t((self % 100) = 0).ifFalse {\n\t\t\t\t\tanswer := answer ++ ' ' ++ (self % 100).threeDigitName\n\t\t\t\t};\n\t\t\t\tanswer.return\n\t\t\t};\n\t\t\t(self < 20).ifTrue {\n\t\t\t\tunits[self].return\n\t\t\t};\n\t\t\tanswer := decades[self // 10 - 1];\n\t\t\t((self % 10) = 0).ifFalse {\n\t\t\t\tanswer := answer ++ '-' ++ (units[self % 10])\n\t\t\t};\n\t\t\tanswer.return\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "threeDigitName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _units = [
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    let _decades = [
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _answer = null;
      _ifTrue_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1("");
        }, []),
      );
      _ifTrue_2(
        _greaterThanSign_2(_self, 99n),
        sl.annotateFunction(function () {
          /* Statements */
          _answer = _plusSignPlusSign_2(
            _at_2(_units, _solidusSolidus_2(_self, 100n)),
            " hundred",
          );
          _ifFalse_2(
            _equalsSign_2(_percentSign_2(_self, 100n), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _answer = _plusSignPlusSign_2(
                _plusSignPlusSign_2(_answer, " "),
                _threeDigitName_1(_percentSign_2(_self, 100n)),
              );
            }, []),
          );
          return _return_1(_answer);
        }, []),
      );
      _ifTrue_2(
        _lessThanSign_2(_self, 20n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(_at_2(_units, _self));
        }, []),
      );
      _answer = _at_2(
        _decades,
        _hyphenMinus_2(_solidusSolidus_2(_self, 10n), 1n),
      );
      _ifFalse_2(
        _equalsSign_2(_percentSign_2(_self, 10n), 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _answer = _plusSignPlusSign_2(
            _plusSignPlusSign_2(_answer, "-"),
            _at_2(_units, _percentSign_2(_self, 10n)),
          );
        }, []),
      );
      return _return_1(_answer);
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\tlet units = [\n\t\t\t'one', 'two', 'three', 'four', 'five',\n\t\t\t'six', 'seven', 'eight', 'nine', 'ten',\n\t\t\t'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',\n\t\t\t'sixteen', 'seventeen', 'eighteen', 'nineteen'\n\t\t];\n\t\tlet decades = [\n\t\t\t'twenty', 'thirty', 'forty', 'fifty',\n\t\t\t'sixty', 'seventy', 'eighty', 'ninety'\n\t\t];\n\t\twithReturn { :return/1 |\n\t\t\tlet answer = nil;\n\t\t\t(self = 0).ifTrue {\n\t\t\t\t''.return\n\t\t\t};\n\t\t\t(self > 99).ifTrue {\n\t\t\t\tanswer := (units[self // 100]) ++' hundred';\n\t\t\t\t((self % 100) = 0).ifFalse {\n\t\t\t\t\tanswer := answer ++ ' ' ++ (self % 100).threeDigitName\n\t\t\t\t};\n\t\t\t\tanswer.return\n\t\t\t};\n\t\t\t(self < 20).ifTrue {\n\t\t\t\tunits[self].return\n\t\t\t};\n\t\t\tanswer := decades[self // 10 - 1];\n\t\t\t((self % 10) = 0).ifFalse {\n\t\t\t\tanswer := answer ++ '-' ++ (units[self % 10])\n\t\t\t};\n\t\t\tanswer.return\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "timesRepeat",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    let _remaining = _self;
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_remaining, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_0();
        return _remaining = _hyphenMinus_2(_remaining, 1n);
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tlet remaining = self;\n\t\t{\n\t\t\tremaining > 0\n\t\t}.whileTrue {\n\t\t\taBlock();\n\t\t\tremaining := remaining - 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "timesRepeat",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    let _remaining = _self;
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_remaining, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aBlock_0();
        return _remaining = _hyphenMinus_2(_remaining, 1n);
      }, []),
    );
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tlet remaining = self;\n\t\t{\n\t\t\tremaining > 0\n\t\t}.whileTrue {\n\t\t\taBlock();\n\t\t\tremaining := remaining - 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "toCollect",
  ["start", "end", "aBlock/1"],
  sl.annotateFunction(function (_start, _end, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _start, _end, _aBlock_1",
    ); /* Statements */
    let _size = _plusSign_2(_hyphenMinus_2(_end, _start), 1n);
    return _if_3(
      _lessThanSign_2(_size, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_size, null);
        let _i = 1n;
        let _j = _start;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _size);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_answer, _i, _aBlock_1(_j));
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["start", "end", "aBlock/1"]),
  "{ :start :end :aBlock/1 |\n\t\tlet size = end - start + 1L;\n\t\t(size < 1L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet answer = List(size, nil);\n\t\t\tlet i = 1L;\n\t\t\tlet j = start;\n\t\t\t{\n\t\t\t\ti <= size\n\t\t\t}.whileTrue {\n\t\t\t\tanswer[i] := aBlock(j);\n\t\t\t\ti := i + 1L;\n\t\t\t\tj := j + 1L\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "toCollect",
  ["start", "end", "aBlock/1"],
  sl.annotateFunction(function (_start, _end, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _start, _end, _aBlock_1",
    ); /* Statements */
    let _size = _plusSign_2(_hyphenMinus_2(_end, _start), 1n);
    return _if_3(
      _lessThanSign_2(_size, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _List_2(_size, null);
        let _i = 1n;
        let _j = _start;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _size);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_answer, _i, _aBlock_1(_j));
            _i = _plusSign_2(_i, 1n);
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["start", "end", "aBlock/1"]),
  "{ :start :end :aBlock/1 |\n\t\tlet size = end - start + 1L;\n\t\t(size < 1L).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet answer = List(size, nil);\n\t\t\tlet i = 1L;\n\t\t\tlet j = start;\n\t\t\t{\n\t\t\t\ti <= size\n\t\t\t}.whileTrue {\n\t\t\t\tanswer[i] := aBlock(j);\n\t\t\t\ti := i + 1L;\n\t\t\t\tj := j + 1L\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "tonelliShanksAlgorithm",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_legendreSymbol_2(_n, _p), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _p], "tonelliShanksAlgorithm: not square");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _hyphenMinus_2(_p, 1n);
        let _s = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isEven_1(_q);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _solidus_2(_q, 2n);
            return _s = _plusSign_2(_s, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_s, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _powerMod_3(_n, _solidus_2(_plusSign_2(_p, 1n), 4n), _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = 2n;
            let _m = _s;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSign_2(_z, _p),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _legendreSymbol_2(_z, _p),
                      -1n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _z = _plusSign_2(_z, 1n);
              }, []),
            );
            let _c = _powerMod_3(_z, _q, _p);
            let _r = _powerMod_3(_n, _solidus_2(_plusSign_2(_q, 1n), 2n), _p);
            let _t = _powerMod_3(_n, _q, _p);
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(
                  _percentSign_2(_hyphenMinus_2(_t, 1n), _p),
                  0n,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _t2 = _percentSign_2(_circumflexAccent_2(_t, 2n), _p);
                let _i = 1n;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ampersand_2(
                      _lessThanSign_2(_i, _m),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _exclamationMarkEqualsSign_2(
                          _percentSign_2(_hyphenMinus_2(_t2, 1n), _p),
                          0n,
                        );
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _t2 = _percentSign_2(_circumflexAccent_2(_t2, 2n), _p);
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
                let _b = _powerMod_3(
                  _c,
                  _circumflexAccent_2(
                    2n,
                    _hyphenMinus_2(_hyphenMinus_2(_m, _i), 1n),
                  ),
                  _p,
                );
                _r = _percentSign_2(_asterisk_2(_r, _b), _p);
                _c = _percentSign_2(_circumflexAccent_2(_b, 2n), _p);
                _t = _percentSign_2(_asterisk_2(_t, _c), _p);
                return _m = _i;
              }, []),
            );
            return _r;
          }, []),
        );
      }, []),
    );
  }, ["n", "p"]),
  "{ :n :p |\n\t\t(legendreSymbol(n, p) != 1L).if {\n\t\t\t[n, p].error('tonelliShanksAlgorithm: not square')\n\t\t} {\n\t\t\tlet q = p - 1L;\n\t\t\tlet s = 0L;\n\t\t\t{ q.isEven }.whileTrue {\n\t\t\t\tq := q / 2L;\n\t\t\t\ts := s + 1L\n\t\t\t};\n\t\t\t(s = 1L).if {\n\t\t\t\tpowerMod(n, (p + 1L) / 4L, p)\n\t\t\t} {\n\t\t\t\tlet z = 2L;\n\t\t\t\tlet m = s;\n\t\t\t\t{\n\t\t\t\t\tz < p & {\n\t\t\t\t\t\tlegendreSymbol(z, p) != -1L\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tz := z + 1L\n\t\t\t\t};\n\t\t\t\tlet c = powerMod(z, q, p);\n\t\t\t\tlet r = powerMod(n, (q + 1L) / 2L, p);\n\t\t\t\tlet t = powerMod(n, q, p);\n\t\t\t\t{\n\t\t\t\t\t(t - 1L) % p != 0L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlet t2 = (t ^ 2L) % p;\n\t\t\t\t\tlet i = 1L;\n\t\t\t\t\t{\n\t\t\t\t\t\ti < m & {\n\t\t\t\t\t\t\t(t2 - 1L) % p != 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tt2 := (t2 ^ 2L) % p;\n\t\t\t\t\t\ti := i + 1L\n\t\t\t\t\t};\n\t\t\t\t\tlet b = powerMod(c, 2L ^ (m - i - 1L), p);\n\t\t\t\t\tr := (r * b) % p;\n\t\t\t\t\tc := (b ^ 2L) % p;\n\t\t\t\t\tt := (t * c) % p;\n\t\t\t\t\tm := i\n\t\t\t\t};\n\t\t\t\tr\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "tonelliShanksAlgorithm",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_legendreSymbol_2(_n, _p), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _p], "tonelliShanksAlgorithm: not square");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _hyphenMinus_2(_p, 1n);
        let _s = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isEven_1(_q);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _solidus_2(_q, 2n);
            return _s = _plusSign_2(_s, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_s, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _powerMod_3(_n, _solidus_2(_plusSign_2(_p, 1n), 4n), _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = 2n;
            let _m = _s;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSign_2(_z, _p),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _legendreSymbol_2(_z, _p),
                      -1n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _z = _plusSign_2(_z, 1n);
              }, []),
            );
            let _c = _powerMod_3(_z, _q, _p);
            let _r = _powerMod_3(_n, _solidus_2(_plusSign_2(_q, 1n), 2n), _p);
            let _t = _powerMod_3(_n, _q, _p);
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(
                  _percentSign_2(_hyphenMinus_2(_t, 1n), _p),
                  0n,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _t2 = _percentSign_2(_circumflexAccent_2(_t, 2n), _p);
                let _i = 1n;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ampersand_2(
                      _lessThanSign_2(_i, _m),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _exclamationMarkEqualsSign_2(
                          _percentSign_2(_hyphenMinus_2(_t2, 1n), _p),
                          0n,
                        );
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _t2 = _percentSign_2(_circumflexAccent_2(_t2, 2n), _p);
                    return _i = _plusSign_2(_i, 1n);
                  }, []),
                );
                let _b = _powerMod_3(
                  _c,
                  _circumflexAccent_2(
                    2n,
                    _hyphenMinus_2(_hyphenMinus_2(_m, _i), 1n),
                  ),
                  _p,
                );
                _r = _percentSign_2(_asterisk_2(_r, _b), _p);
                _c = _percentSign_2(_circumflexAccent_2(_b, 2n), _p);
                _t = _percentSign_2(_asterisk_2(_t, _c), _p);
                return _m = _i;
              }, []),
            );
            return _r;
          }, []),
        );
      }, []),
    );
  }, ["n", "p"]),
  "{ :n :p |\n\t\t(legendreSymbol(n, p) != 1L).if {\n\t\t\t[n, p].error('tonelliShanksAlgorithm: not square')\n\t\t} {\n\t\t\tlet q = p - 1L;\n\t\t\tlet s = 0L;\n\t\t\t{ q.isEven }.whileTrue {\n\t\t\t\tq := q / 2L;\n\t\t\t\ts := s + 1L\n\t\t\t};\n\t\t\t(s = 1L).if {\n\t\t\t\tpowerMod(n, (p + 1L) / 4L, p)\n\t\t\t} {\n\t\t\t\tlet z = 2L;\n\t\t\t\tlet m = s;\n\t\t\t\t{\n\t\t\t\t\tz < p & {\n\t\t\t\t\t\tlegendreSymbol(z, p) != -1L\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tz := z + 1L\n\t\t\t\t};\n\t\t\t\tlet c = powerMod(z, q, p);\n\t\t\t\tlet r = powerMod(n, (q + 1L) / 2L, p);\n\t\t\t\tlet t = powerMod(n, q, p);\n\t\t\t\t{\n\t\t\t\t\t(t - 1L) % p != 0L\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlet t2 = (t ^ 2L) % p;\n\t\t\t\t\tlet i = 1L;\n\t\t\t\t\t{\n\t\t\t\t\t\ti < m & {\n\t\t\t\t\t\t\t(t2 - 1L) % p != 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tt2 := (t2 ^ 2L) % p;\n\t\t\t\t\t\ti := i + 1L\n\t\t\t\t\t};\n\t\t\t\t\tlet b = powerMod(c, 2L ^ (m - i - 1L), p);\n\t\t\t\t\tr := (r * b) % p;\n\t\t\t\t\tc := (b ^ 2L) % p;\n\t\t\t\t\tt := (t * c) % p;\n\t\t\t\t\tm := i\n\t\t\t\t};\n\t\t\t\tr\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "totientSummatoryFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(_to_2(1n, _n), _eulerPhi_1);
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).sum(eulerPhi/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "totientSummatoryFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sum_2(_to_2(1n, _n), _eulerPhi_1);
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).sum(eulerPhi/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "twosComplement",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _m = _circumflexAccent_2(2n, _wordSize);
    let _u = _percentSign_2(_self, _m);
    return _if_3(
      _greaterThanSignEqualsSign_2(_u, _solidus_2(_m, 2n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_u, _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _u;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet m = 2L ^ wordSize;\n\t\tlet u = self % m;\n\t\t(u >= (m / 2L)).if {\n\t\t\tu - m\n\t\t} {\n\t\t\tu\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "twosComplement",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _m = _circumflexAccent_2(2n, _wordSize);
    let _u = _percentSign_2(_self, _m);
    return _if_3(
      _greaterThanSignEqualsSign_2(_u, _solidus_2(_m, 2n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_u, _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _u;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet m = 2L ^ wordSize;\n\t\tlet u = self % m;\n\t\t(u >= (m / 2L)).if {\n\t\t\tu - m\n\t\t} {\n\t\t\tu\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "twosComplementBitwise",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _bitMask = _hyphenMinus_2(
      _lessThanSignLessThanSign_2(1n, _wordSize),
      1n,
    );
    let _signBit = _lessThanSignLessThanSign_2(
      1n,
      _hyphenMinus_2(_wordSize, 1n),
    );
    let _n = _bitAnd_2(_self, _bitMask);
    return _if_3(
      _exclamationMarkEqualsSign_2(_bitAnd_2(_n, _signBit), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_n, _lessThanSignLessThanSign_2(1n, _wordSize));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet bitMask = (1 << wordSize) - 1;\n\t\tlet signBit = 1 << (wordSize - 1);\n\t\tlet n = self.bitAnd(bitMask);\n\t\t(n.bitAnd(signBit) != 0).if {\n\t\t\tn - (1 << wordSize)\n\t\t} {\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "twosComplementBitwise",
  ["self", "wordSize"],
  sl.annotateFunction(function (_self, _wordSize) {
    /* Statements */
    let _bitMask = _hyphenMinus_2(
      _lessThanSignLessThanSign_2(1n, _wordSize),
      1n,
    );
    let _signBit = _lessThanSignLessThanSign_2(
      1n,
      _hyphenMinus_2(_wordSize, 1n),
    );
    let _n = _bitAnd_2(_self, _bitMask);
    return _if_3(
      _exclamationMarkEqualsSign_2(_bitAnd_2(_n, _signBit), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_n, _lessThanSignLessThanSign_2(1n, _wordSize));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["self", "wordSize"]),
  "{ :self :wordSize |\n\t\tlet bitMask = (1 << wordSize) - 1;\n\t\tlet signBit = 1 << (wordSize - 1);\n\t\tlet n = self.bitAnd(bitMask);\n\t\t(n.bitAnd(signBit) != 0).if {\n\t\t\tn - (1 << wordSize)\n\t\t} {\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "unaryExpansion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unaryExpansion");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositiveInteger.if {\n\t\t\tList(self, 1)\n\t\t} {\n\t\t\tself.error('unaryExpansion')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "unaryExpansion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositiveInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unaryExpansion");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositiveInteger.if {\n\t\t\tList(self, 1)\n\t\t} {\n\t\t\tself.error('unaryExpansion')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "uncheckedLcm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_a, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_b, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _ab = _asterisk_2(_a, _b);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _b;
            _b = _percentSign_2(_a, _c);
            return _a = _c;
          }, []),
        );
        return _abs_1(_solidusSolidus_2(_ab, _a));
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(\n\t\t\ta = 0L | {\n\t\t\t\tb = 0L\n\t\t\t}\n\t\t).if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet ab = a * b;\n\t\t\t{\n\t\t\t\tb = 0L\n\t\t\t}.whileFalse {\n\t\t\t\tlet c = b;\n\t\t\t\tb := a % c;\n\t\t\t\ta := c\n\t\t\t};\n\t\t\t(ab // a).abs\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "uncheckedLcm",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_a, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_b, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _ab = _asterisk_2(_a, _b);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_b, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _b;
            _b = _percentSign_2(_a, _c);
            return _a = _c;
          }, []),
        );
        return _abs_1(_solidusSolidus_2(_ab, _a));
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(\n\t\t\ta = 0L | {\n\t\t\t\tb = 0L\n\t\t\t}\n\t\t).if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet ab = a * b;\n\t\t\t{\n\t\t\t\tb = 0L\n\t\t\t}.whileFalse {\n\t\t\t\tlet c = b;\n\t\t\t\tb := a % c;\n\t\t\t\ta := c\n\t\t\t};\n\t\t\t(ab // a).abs\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "unitaryDivisors",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _select_2(
      _divisors_1(_n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _equalsSign_2(_gcd_2(_d, _solidusSolidus_2(_n, _d)), 1n);
      }, ["d"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.select { :d |\n\t\t\td.gcd(n // d) = 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "unitaryDivisors",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _select_2(
      _divisors_1(_n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _equalsSign_2(_gcd_2(_d, _solidusSolidus_2(_n, _d)), 1n);
      }, ["d"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.divisors.select { :d |\n\t\t\td.gcd(n // d) = 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "unitaryPhi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _factorInteger_1(_n),
          sl.annotateFunction(function (_x) {
            /* Statements */
            let __SplVar11 = _assertIsOfSize_2(_x, 2n);
            let _p = _at_2(__SplVar11, 1n);
            let _e = _at_2(__SplVar11, 2n);
            return _hyphenMinus_2(_circumflexAccent_2(_p, _e), 1n);
          }, ["x"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 1).if {\n\t\t\t1\n\t\t} {\n\t\t\tn.factorInteger.product { :x |\n\t\t\t\tlet [p, e] = x;\n\t\t\t\tp ^ e - 1\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "unitaryPhi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _factorInteger_1(_n),
          sl.annotateFunction(function (_x) {
            /* Statements */
            let __SplVar11 = _assertIsOfSize_2(_x, 2n);
            let _p = _at_2(__SplVar11, 1n);
            let _e = _at_2(__SplVar11, 2n);
            return _hyphenMinus_2(_circumflexAccent_2(_p, _e), 1n);
          }, ["x"]),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 1).if {\n\t\t\t1\n\t\t} {\n\t\t\tn.factorInteger.product { :x |\n\t\t\t\tlet [p, e] = x;\n\t\t\t\tp ^ e - 1\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "unusedIntegerSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "integerSquareRoot: negative");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _self;
        let _z = _self;
        let _r = _zero_1(_self);
        let _q = _one_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_q, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _q = _bitShiftLeft_2(_q, 2n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_q, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _t = _hyphenMinus_2(_x, _r);
            _q = _bitShiftRight_2(_q, 2n);
            _t = _hyphenMinus_2(_t, _q);
            _r = _bitShiftRight_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_t, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x = _t;
                return _r = _plusSign_2(_r, _q);
              }, []),
            );
          }, []),
        );
        return _r;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0).if {\n\t\t\tself.error('integerSquareRoot: negative')\n\t\t} {\n\t\t\tlet x = self;\n\t\t\tlet z = self;\n\t\t\tlet r = self.zero;\n\t\t\tlet q = self.one;\n\t\t\t{ q <= x }.whileTrue {\n\t\t\t\tq := q.bitShiftLeft(2)\n\t\t\t};\n\t\t\t{ q > 1 }.whileTrue {\n\t\t\t\tlet t = x - r;\n\t\t\t\tq := q.bitShiftRight(2);\n\t\t\t\tt := t - q;\n\t\t\t\tr := r.bitShiftRight(1);\n\t\t\t\t(t >= 0).ifTrue {\n\t\t\t\t\tx := t;\n\t\t\t\t\tr := r + q\n\t\t\t\t}\n\t\t\t};\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "unusedIntegerSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "integerSquareRoot: negative");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _self;
        let _z = _self;
        let _r = _zero_1(_self);
        let _q = _one_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_q, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _q = _bitShiftLeft_2(_q, 2n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_q, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _t = _hyphenMinus_2(_x, _r);
            _q = _bitShiftRight_2(_q, 2n);
            _t = _hyphenMinus_2(_t, _q);
            _r = _bitShiftRight_2(_r, 1n);
            return _ifTrue_2(
              _greaterThanSignEqualsSign_2(_t, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _x = _t;
                return _r = _plusSign_2(_r, _q);
              }, []),
            );
          }, []),
        );
        return _r;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0).if {\n\t\t\tself.error('integerSquareRoot: negative')\n\t\t} {\n\t\t\tlet x = self;\n\t\t\tlet z = self;\n\t\t\tlet r = self.zero;\n\t\t\tlet q = self.one;\n\t\t\t{ q <= x }.whileTrue {\n\t\t\t\tq := q.bitShiftLeft(2)\n\t\t\t};\n\t\t\t{ q > 1 }.whileTrue {\n\t\t\t\tlet t = x - r;\n\t\t\t\tq := q.bitShiftRight(2);\n\t\t\t\tt := t - q;\n\t\t\t\tr := r.bitShiftRight(1);\n\t\t\t\t(t >= 0).ifTrue {\n\t\t\t\t\tx := t;\n\t\t\t\t\tr := r + q\n\t\t\t\t}\n\t\t\t};\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "withoutTrailingZeroes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidusSolidus_2(
      _self,
      _circumflexAccent_2(10n, _integerExponent_2(_self, 10n)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself // (10L ^ self.integerExponent(10L))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "withoutTrailingZeroes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidusSolidus_2(
      _self,
      _circumflexAccent_2(10n, _integerExponent_2(_self, 10n)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself // (10L ^ self.integerExponent(10L))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "wrapIndex",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _plusSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), _size), 1n);
  }, ["self", "size"]),
  "{ :self :size |\n\t\tself - 1L % size + 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "wrapIndex",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _plusSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), _size), 1n);
  }, ["self", "size"]),
  "{ :self :size |\n\t\tself - 1L % size + 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitAt",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _value = _Integer_1(_self);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_value, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(-256n, _bitAnd_2(_value, 255n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(_value, 255n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_value, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _digitAt_2(
              _plusSign_2(_hyphenMinus_2(-256n, _bitShift_2(_value, -8n)), 1n),
              _hyphenMinus_2(_n, 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(
              _bitShift_2(_value, _hyphenMinus_2(8n, _bitShift_2(_n, 3n))),
              255n,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet value = Integer(self);\n\t\t(n = 1L).if {\n\t\t\t(value < 0L).if {\n\t\t\t\t-256L - value.bitAnd(255L)\n\t\t\t} {\n\t\t\t\tvalue.bitAnd(255L)\n\t\t\t}\n\t\t} {\n\t\t\t(value < 0L).if {\n\t\t\t\t(-256L - value.bitShift(-8L) + 1L).digitAt(n - 1L)\n\t\t\t} {\n\t\t\t\tvalue.bitShift(8L - n.bitShift(3L)).bitAnd(255L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitAt",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _value = _Integer_1(_self);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_value, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(-256n, _bitAnd_2(_value, 255n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(_value, 255n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_value, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _digitAt_2(
              _plusSign_2(_hyphenMinus_2(-256n, _bitShift_2(_value, -8n)), 1n),
              _hyphenMinus_2(_n, 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(
              _bitShift_2(_value, _hyphenMinus_2(8n, _bitShift_2(_n, 3n))),
              255n,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tlet value = Integer(self);\n\t\t(n = 1L).if {\n\t\t\t(value < 0L).if {\n\t\t\t\t-256L - value.bitAnd(255L)\n\t\t\t} {\n\t\t\t\tvalue.bitAnd(255L)\n\t\t\t}\n\t\t} {\n\t\t\t(value < 0L).if {\n\t\t\t\t(-256L - value.bitShift(-8L) + 1L).digitAt(n - 1L)\n\t\t\t} {\n\t\t\t\tvalue.bitShift(8L - n.bitShift(3L)).bitAnd(255L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "digitLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _value = _Integer_1(_self);
    let _length = 1n;
    _ifTrue_2(
      _lessThanSign_2(_value, -255n),
      sl.annotateFunction(function () {
        /* Statements */
        _length = 2n;
        return _value = _plusSign_2(
          _hyphenMinus_2(-256n, _bitShift_2(_self, -8n)),
          1n,
        );
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_value, 255n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _value = _bitShift_2(_value, -8n);
        return _length = _plusSign_2(_length, 1n);
      }, []),
    );
    return _length;
  }, ["self"]),
  "{ :self |\n\t\tlet value = Integer(self);\n\t\tlet length = 1L;\n\t\t(value < -255L).ifTrue {\n\t\t\tlength := 2L;\n\t\t\tvalue := (-256L - self.bitShift(-8L)) + 1L\n\t\t};\n\t\t{\n\t\t\tvalue > 255L\n\t\t}.whileTrue {\n\t\t\tvalue := value.bitShift(-8L);\n\t\t\tlength := length + 1L\n\t\t};\n\t\tlength\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "digitLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _value = _Integer_1(_self);
    let _length = 1n;
    _ifTrue_2(
      _lessThanSign_2(_value, -255n),
      sl.annotateFunction(function () {
        /* Statements */
        _length = 2n;
        return _value = _plusSign_2(
          _hyphenMinus_2(-256n, _bitShift_2(_self, -8n)),
          1n,
        );
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_value, 255n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _value = _bitShift_2(_value, -8n);
        return _length = _plusSign_2(_length, 1n);
      }, []),
    );
    return _length;
  }, ["self"]),
  "{ :self |\n\t\tlet value = Integer(self);\n\t\tlet length = 1L;\n\t\t(value < -255L).ifTrue {\n\t\t\tlength := 2L;\n\t\t\tvalue := (-256L - self.bitShift(-8L)) + 1L\n\t\t};\n\t\t{\n\t\t\tvalue > 255L\n\t\t}.whileTrue {\n\t\t\tvalue := value.bitShift(-8L);\n\t\t\tlength := length + 1L\n\t\t};\n\t\tlength\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerFunctions",
  "binaryRunLengthDecode",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _size_1(_self);
        let _b = _reshape_2([1n, 0n], [_k]);
        return _binaryContraction_1(_replicate_2(_b, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isEmpty.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet k = self.size;\n\t\t\tlet b = [1L 0L].reshape([k]);\n\t\t\tb.replicate(self).binaryContraction\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerFunctions",
  "integerString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _integerString_2(_each, _radix);
      }, ["each"]),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.collect { :each |\n\t\t\teach.integerString(radix)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerFunctions",
  "isAmicablePair",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar12 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar12, 1n);
    let _n = _at_2(__SplVar12, 2n);
    return _isAmicablePair_2(_m, _n);
  }, ["self"]),
  "{ :self |\n\t\tlet [m, n] = self;\n\t\tisAmicablePair(m, n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "IntegerFunctions",
  "isIntegerArray",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isArray_3(_self, _arrayDepth_1(_self), _isIntegerValuedNumber_1);
  }, ["self"]),
  "{ :self |\n\t\tself.isArray(self.arrayDepth, isIntegerValuedNumber/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "IntegerFunctions",
  "figurateNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "Triangular",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(3n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Square",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(4n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Pentagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(5n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hexagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(6n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Heptagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(7n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Octagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(8n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Enneagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(9n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Decagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(10n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hendecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(11n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Dodecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(12n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tridecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(13n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tetradecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(14n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Pentadecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(15n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Hexadecagonal",
        sl.annotateFunction(function () {
          /* Statements */
          return _polygonalNumber_1(16n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CenteredDodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _asterisk_2(
              _plusSign_2(_asterisk_2(2n, _n), 1n),
              _plusSign_2(
                _plusSign_2(
                  _asterisk_2(5n, _circumflexAccent_2(_n, 2n)),
                  _asterisk_2(5n, _n),
                ),
                1n,
              ),
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "CenteredOctahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            let _a = _asterisk_2(4n, _circumflexAccent_2(_n, 3n));
            let _b = _asterisk_2(-6n, _circumflexAccent_2(_n, 2n));
            let _c = _asterisk_2(8n, _n);
            return _solidus_2(
              _hyphenMinus_2(_plusSign_2(_plusSign_2(_a, _b), _c), 3n),
              3n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Dodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _asterisk_2(_n, _hyphenMinus_2(_asterisk_2(3n, _n), 1n)),
                _hyphenMinus_2(_asterisk_2(3n, _n), 2n),
              ),
              2n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Icosahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _n,
                _plusSign_2(
                  _hyphenMinus_2(
                    _asterisk_2(5n, _circumflexAccent_2(_n, 2n)),
                    _asterisk_2(5n, _n),
                  ),
                  2n,
                ),
              ),
              2n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Octahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _plusSign_2(_asterisk_2(2n, _circumflexAccent_2(_n, 3n)), _n),
              3n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "RhombicDodecahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _hyphenMinus_2(
              _circumflexAccent_2(_n, 4n),
              _circumflexAccent_2(_hyphenMinus_2(_n, 1n), 4n),
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Tetrahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _asterisk_2(_n, _plusSign_2(_n, 1n)),
                _plusSign_2(_n, 2n),
              ),
              6n,
            );
          }, ["n"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "TruncatedOctahedral",
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_n) {
            /* Statements */
            return _hyphenMinus_2(
              _plusSign_2(
                _hyphenMinus_2(
                  _asterisk_2(16n, _circumflexAccent_2(_n, 3n)),
                  _asterisk_2(33n, _circumflexAccent_2(_n, 2n)),
                ),
                _asterisk_2(24n, _n),
              ),
              6n,
            );
          }, ["n"]);
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tself.caseOf(\n\t\t\t[\n\t\t\t\t'Triangular' -> { 3.polygonalNumber },\n\t\t\t\t'Square' -> { 4.polygonalNumber },\n\t\t\t\t'Pentagonal' -> { 5.polygonalNumber },\n\t\t\t\t'Hexagonal' -> { 6.polygonalNumber },\n\t\t\t\t'Heptagonal' -> { 7.polygonalNumber },\n\t\t\t\t'Octagonal' -> { 8.polygonalNumber },\n\t\t\t\t'Enneagonal' -> { 9.polygonalNumber },\n\t\t\t\t'Decagonal' ->  { 10.polygonalNumber },\n\t\t\t\t'Hendecagonal' -> { 11.polygonalNumber },\n\t\t\t\t'Dodecagonal' -> { 12.polygonalNumber },\n\t\t\t\t'Tridecagonal' -> { 13.polygonalNumber },\n\t\t\t\t'Tetradecagonal' -> { 14.polygonalNumber },\n\t\t\t\t'Pentadecagonal' -> { 15.polygonalNumber },\n\t\t\t\t'Hexadecagonal' -> { 16.polygonalNumber },\n\t\t\t\t'CenteredDodecahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(2 * n + 1) * (5 * (n ^ 2) + (5 * n) + 1)\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'CenteredOctahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tlet a = 4 * (n ^ 3);\n\t\t\t\t\t\tlet b = -6 * (n ^ 2);\n\t\t\t\t\t\tlet c = 8 * n;\n\t\t\t\t\t\t(a + b + c - 3) / 3\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Dodecahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tn * (3 * n - 1) * (3 * n - 2) / 2\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Icosahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tn * (5 * (n ^ 2) - (5 * n) + 2) / 2\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Octahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(2 * (n ^ 3) + n) / 3\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'RhombicDodecahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(n ^ 4) - ((n - 1) ^ 4)\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Tetrahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\tn * (n + 1) * (n + 2) / 6\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'TruncatedOctahedral' -> {\n\t\t\t\t\t{ :n |\n\t\t\t\t\t\t(16 * (n ^ 3)) - (33 * (n ^ 2)) + (24 * n) - 6\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "figurateNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _f_1 = _figurateNumber_1(_k);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tlet f/1 = k.figurateNumber;\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "figurateNumber",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _f_1 = _figurateNumber_1(_k);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tlet f/1 = k.figurateNumber;\n\t\tf(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "IntegerFunctions",
  "akiyamaTanigawaFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "akiyamaTanigawaFunction",
      sl.annotateFunction(function () {
        /* Statements */
        let _a_2 = _memoize_2(
          sl.annotateFunction(function (_n, _m) {
            /* Statements */
            return _if_3(
              _equalsSign_2(_n, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(1n, _plusSign_2(_m, 1n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _plusSign_2(_m, 1n),
                  _hyphenMinus_2(
                    _a_2(_hyphenMinus_2(_n, 1n), _m),
                    _a_2(_hyphenMinus_2(_n, 1n), _plusSign_2(_m, 1n)),
                  ),
                );
              }, []),
            );
          }, ["n", "m"]),
          true,
        );
        sl.splArityCheck(_a_2, 2, "Initializer: _a_2");
        return _a_2;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('akiyamaTanigawaFunction') {\n\t\t\tlet a/2 = { :n :m |\n\t\t\t\t(n = 0L).if {\n\t\t\t\t\t1L / (m + 1L)\n\t\t\t\t} {\n\t\t\t\t\t(m + 1L) * (a(n - 1L, m) - a(n - 1L, m + 1L))\n\t\t\t\t}\n\t\t\t}.memoize(true);\n\t\t\ta/2\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "IntegerFunctions",
  "akiyamaTanigawaNumber",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _f_2 = _akiyamaTanigawaFunction_1(_system);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_Integer_1(_n), _Integer_1(_m));
  }, ["n", "m"]),
  "{ :n :m |\n\t\tlet f/2 = system.akiyamaTanigawaFunction;\n\t\tf(Integer(n), Integer(m))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "IntegerFunctions",
  "akiyamaTanigawaNumber",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    let _f_2 = _akiyamaTanigawaFunction_1(_system);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_Integer_1(_n), _Integer_1(_m));
  }, ["n", "m"]),
  "{ :n :m |\n\t\tlet f/2 = system.akiyamaTanigawaFunction;\n\t\tf(Integer(n), Integer(m))\n\t}",
);
