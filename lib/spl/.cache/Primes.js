/*  Requires: Cache Collection Fraction Integer  */

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "assertIsPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assert {\n\t\t\tself.isPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "assertIsPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assert {\n\t\t\tself.isPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "carmichaelLambda",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _eulerPhi_1(_n);
        return _if_3(
          _verticalLine_2(
            _includes_2([1n, 2n, 4n], _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isPrimePower_1(_n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _e;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isIntegerValuedNumber_1(_log_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(_e, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _lcm_1(
                  _collect_2(
                    _factorInteger_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _carmichaelLambda_1(
                        _circumflexAccent_2(_at_2(_x, 1n), _at_2(_x, 2n)),
                      );
                    }, ["x"]),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "carmichaelLambda: negative");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 0).if {\n\t\t\tlet e = n.eulerPhi;\n\t\t\t(\n\t\t\t\t[1 2 4].includes(n) | {\n\t\t\t\t\tn.isOdd & {\n\t\t\t\t\t\tn.isPrimePower\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\te\n\t\t\t} {\n\t\t\t\tn.log(2).isIntegerValuedNumber.if {\n\t\t\t\t\te / 2\n\t\t\t\t} {\n\t\t\t\t\tn.factorInteger.collect { :x |\n\t\t\t\t\t\t(x[1] ^ x[2]).carmichaelLambda\n\t\t\t\t\t}.lcm\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tn.error('carmichaelLambda: negative')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "carmichaelLambda",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _eulerPhi_1(_n);
        return _if_3(
          _verticalLine_2(
            _includes_2([1n, 2n, 4n], _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isPrimePower_1(_n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _e;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isIntegerValuedNumber_1(_log_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(_e, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _lcm_1(
                  _collect_2(
                    _factorInteger_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _carmichaelLambda_1(
                        _circumflexAccent_2(_at_2(_x, 1n), _at_2(_x, 2n)),
                      );
                    }, ["x"]),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "carmichaelLambda: negative");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n > 0).if {\n\t\t\tlet e = n.eulerPhi;\n\t\t\t(\n\t\t\t\t[1 2 4].includes(n) | {\n\t\t\t\t\tn.isOdd & {\n\t\t\t\t\t\tn.isPrimePower\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\te\n\t\t\t} {\n\t\t\t\tn.log(2).isIntegerValuedNumber.if {\n\t\t\t\t\te / 2\n\t\t\t\t} {\n\t\t\t\t\tn.factorInteger.collect { :x |\n\t\t\t\t\t\t(x[1] ^ x[2]).carmichaelLambda\n\t\t\t\t\t}.lcm\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tn.error('carmichaelLambda: negative')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "compositePi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _size_1(
      _select_2(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _fixedPoint_2(
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _plusSign_2(_plusSign_2(_i, _primePi_1(_x)), 1n);
              }, ["x"]),
              _plusSign_2(_plusSign_2(_i, _primePi_1(_i)), 1n),
            );
          }, ["i"]),
        ),
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, ["x"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t1.toCollect(n) { :i |\n\t\t\t{ :x |\n\t\t\t\ti + x.primePi + 1\n\t\t\t}.fixedPoint(i + i.primePi + 1)\n\t\t}.select { :x |\n\t\t\tx <= n\n\t\t}.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "compositePi",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _size_1(
      _select_2(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _fixedPoint_2(
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _plusSign_2(_plusSign_2(_i, _primePi_1(_x)), 1n);
              }, ["x"]),
              _plusSign_2(_plusSign_2(_i, _primePi_1(_i)), 1n),
            );
          }, ["i"]),
        ),
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, ["x"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t1.toCollect(n) { :i |\n\t\t\t{ :x |\n\t\t\t\ti + x.primePi + 1\n\t\t\t}.fixedPoint(i + i.primePi + 1)\n\t\t}.select { :x |\n\t\t\tx <= n\n\t\t}.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "copelandErdosSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_prime_1(_i), 10n));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tlet i = 1L;\n\t\t{ answer.size < n }.whileTrue {\n\t\t\tanswer.addAll!(\n\t\t\t\ti.prime.integerDigits(10L)\n\t\t\t);\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "copelandErdosSequence",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_prime_1(_i), 10n));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tlet i = 1L;\n\t\t{ answer.size < n }.whileTrue {\n\t\t\tanswer.addAll!(\n\t\t\t\ti.prime.integerDigits(10L)\n\t\t\t);\n\t\t\ti := i + 1L\n\t\t};\n\t\tanswer.take(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "distinctPrimeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_Set_1(_primeFactorization_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.Set.List\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "distinctPrimeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_Set_1(_primeFactorization_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.Set.List\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "euclidNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _plusSign_2(1n, _primorial_1(_n));
  }, ["n"]),
  "{ :n |\n\t\t1 + n.primorial\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "euclidNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _plusSign_2(1n, _primorial_1(_n));
  }, ["n"]),
  "{ :n |\n\t\t1 + n.primorial\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "factorInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _if_3(
      _includes_2([-1n, 0n, 1n], _i),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_i, 1n]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _factorInteger_1(_negate_1(_self));
            _addFirstInPlace_2(_answer, [-1n, 1n]);
            return _answer;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(
              _sortedElements_1(_primeFactorization_1(_self)),
              _keyAndValue_1,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet i = Integer(self);\n\t\t[-1L 0L 1L].includes(i).if {\n\t\t\t[[i, 1L]]\n\t\t} {\n\t\t\tself.isNegative.if {\n\t\t\t\tlet answer = self.negate.factorInteger;\n\t\t\t\tanswer.addFirst!([-1L, 1L]);\n\t\t\t\tanswer\n\t\t\t} {\n\t\t\t\tself.primeFactorization\n\t\t\t\t.sortedElements\n\t\t\t\t.collect(keyAndValue/1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "factorInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _if_3(
      _includes_2([-1n, 0n, 1n], _i),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_i, 1n]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _factorInteger_1(_negate_1(_self));
            _addFirstInPlace_2(_answer, [-1n, 1n]);
            return _answer;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(
              _sortedElements_1(_primeFactorization_1(_self)),
              _keyAndValue_1,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet i = Integer(self);\n\t\t[-1L 0L 1L].includes(i).if {\n\t\t\t[[i, 1L]]\n\t\t} {\n\t\t\tself.isNegative.if {\n\t\t\t\tlet answer = self.negate.factorInteger;\n\t\t\t\tanswer.addFirst!([-1L, 1L]);\n\t\t\t\tanswer\n\t\t\t} {\n\t\t\t\tself.primeFactorization\n\t\t\t\t.sortedElements\n\t\t\t\t.collect(keyAndValue/1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "fermatQuotient",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _n = _hyphenMinus_2(
      _circumflexAccent_2(_a, _hyphenMinus_2(_p, 1n)),
      1n,
    );
    return _solidusSolidus_2(_n, _p);
  }, ["a", "p"]),
  "{ :a :p |\n\t\tlet n = a ^ (p - 1L) - 1L;\n\t\tn // p\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "fermatQuotient",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _n = _hyphenMinus_2(
      _circumflexAccent_2(_a, _hyphenMinus_2(_p, 1n)),
      1n,
    );
    return _solidusSolidus_2(_n, _p);
  }, ["a", "p"]),
  "{ :a :p |\n\t\tlet n = a ^ (p - 1L) - 1L;\n\t\tn // p\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "fortunateNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = _primorial_1(_n);
    return _hyphenMinus_2(_nextPrime_1(_plusSign_2(_p, 1n)), _p);
  }, ["n"]),
  "{ :n |\n\t\tlet p = primorial(n);\n\t\tnextPrime(p + 1L) - p\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "fortunateNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = _primorial_1(_n);
    return _hyphenMinus_2(_nextPrime_1(_plusSign_2(_p, 1n)), _p);
  }, ["n"]),
  "{ :n |\n\t\tlet p = primorial(n);\n\t\tnextPrime(p + 1L) - p\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "greatestPrimeFactor",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _last_1(_primeFactors_1(_n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tn.primeFactors.last\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "greatestPrimeFactor",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _last_1(_primeFactors_1(_n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tn.primeFactors.last\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "indexOfPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _binarySearch_2(
      _cachedPrimesListExtendedToPrime_2(_system, _self),
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.cachedPrimesListExtendedToPrime(self)\n\t\t.binarySearch(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "indexOfPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _binarySearch_2(
      _cachedPrimesListExtendedToPrime_2(_system, _self),
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.cachedPrimesListExtendedToPrime(self)\n\t\t.binarySearch(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "interprime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _prime_1(_plusSign_2(_n, 1n));
    let _b = _prime_1(_plusSign_2(_n, 2n));
    return _solidus_2(_plusSign_2(_a, _b), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet a = (n + 1L).prime;\n\t\tlet b = (n + 2L).prime;\n\t\t(a + b) / 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "interprime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _prime_1(_plusSign_2(_n, 1n));
    let _b = _prime_1(_plusSign_2(_n, 2n));
    return _solidus_2(_plusSign_2(_a, _b), 2n);
  }, ["n"]),
  "{ :n |\n\t\tlet a = (n + 1L).prime;\n\t\tlet b = (n + 2L).prime;\n\t\t(a + b) / 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isAlmostPrime",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _equalsSign_2(_size_1(_primeFactors_1(_self)), _k);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeFactors.size = k\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isAlmostPrime",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _equalsSign_2(_size_1(_primeFactors_1(_self)), _k);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.primeFactors.size = k\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isBalancedPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance = 0\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isBalancedPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance = 0\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isCarmichaelNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _carmichaelLambda_1(_n);
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, _m), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.carmichaelLambda;\n\t\t((n % m) = 1) & {\n\t\t\tn.isPrime.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isCarmichaelNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _carmichaelLambda_1(_n);
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, _m), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.carmichaelLambda;\n\t\t((n % m) = 1) & {\n\t\t\tn.isPrime.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isChenPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isPrime_1(_plusSign_2(_self, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _isSemiprime_1(_plusSign_2(_self, 2n));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t(self + 2).isPrime | {\n\t\t\t\t(self + 2).isSemiprime\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isChenPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isPrime_1(_plusSign_2(_self, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _isSemiprime_1(_plusSign_2(_self, 2n));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t(self + 2).isPrime | {\n\t\t\t\t(self + 2).isSemiprime\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isComposite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _abs_1(_self);
    return _if_3(
      _lessThanSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.abs;\n\t\t(n < 3).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tn.isPrime.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isComposite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _abs_1(_self);
    return _if_3(
      _lessThanSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.abs;\n\t\t(n < 3).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tn.isPrime.not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isCoprime",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _equalsSign_2(_gcd_2(_self, _anInteger), 1n);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.gcd(anInteger) = 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isCoprime",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _equalsSign_2(_gcd_2(_self, _anInteger), 1n);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.gcd(anInteger) = 1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isFullReptendPrime",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _equalsSign_2(
      _multiplicativeOrder_2(_p, _n),
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "p"]),
  "{ :n :p |\n\t\tmultiplicativeOrder(p, n) = (n - 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isFullReptendPrime",
  ["n", "p"],
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _equalsSign_2(
      _multiplicativeOrder_2(_p, _n),
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "p"]),
  "{ :n :p |\n\t\tmultiplicativeOrder(p, n) = (n - 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isFullReptendPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, 7n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _includes_2(_primitiveRootList_1(_self), 10n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself = 7 | {\n\t\t\tself.isPrime & {\n\t\t\t\tself.primitiveRootList.includes(10)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isFullReptendPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, 7n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _includes_2(_primitiveRootList_1(_self), 10n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself = 7 | {\n\t\t\tself.isPrime & {\n\t\t\t\tself.primitiveRootList.includes(10)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isGaussianPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGaussianPrime_1(_Complex_2(_self, 0n));
  }, ["self"]),
  "{ :self |\n\t\tComplex(self, 0).isGaussianPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isGaussianPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGaussianPrime_1(_Complex_2(_self, 0n));
  }, ["self"]),
  "{ :self |\n\t\tComplex(self, 0).isGaussianPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isLesserCousinPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_plusSign_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t(self + 4).isPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isLesserCousinPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_plusSign_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t(self + 4).isPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isLesserTwinPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_plusSign_2(_self, 2n), _nextPrime_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\tself + 2L = self.nextPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isLesserTwinPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_plusSign_2(_self, 2n), _nextPrime_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\tself + 2L = self.nextPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isLucasCarmichaelNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isPrime_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _transpose_1(_factorInteger_1(_n));
        let _a = _unique_2(_at_2(_f, 2n), _equalsSignEqualsSign_2);
        return _ampersand_2(
          _equalsSign_2(_a, [1n]),
          sl.annotateFunction(function () {
            /* Statements */
            let _b = _unique_2(
              _percentSign_2(
                _plusSign_2(_n, 1n),
                _plusSign_2(_at_2(_f, 1n), 1n),
              ),
              _equalsSignEqualsSign_2,
            );
            return _equalsSign_2(_b, [0n]);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.not & {\n\t\t\tlet f = n.factorInteger.transpose;\n\t\t\tlet a = f[2].unique(==);\n\t\t\ta = [1L] & {\n\t\t\t\tlet b = ((n + 1L) % (f[1] + 1L)).unique(==);\n\t\t\t\tb = [0L]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isLucasCarmichaelNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isPrime_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _transpose_1(_factorInteger_1(_n));
        let _a = _unique_2(_at_2(_f, 2n), _equalsSignEqualsSign_2);
        return _ampersand_2(
          _equalsSign_2(_a, [1n]),
          sl.annotateFunction(function () {
            /* Statements */
            let _b = _unique_2(
              _percentSign_2(
                _plusSign_2(_n, 1n),
                _plusSign_2(_at_2(_f, 1n), 1n),
              ),
              _equalsSignEqualsSign_2,
            );
            return _equalsSign_2(_b, [0n]);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.not & {\n\t\t\tlet f = n.factorInteger.transpose;\n\t\t\tlet a = f[2].unique(==);\n\t\t\ta = [1L] & {\n\t\t\t\tlet b = ((n + 1L) % (f[1] + 1L)).unique(==);\n\t\t\t\tb = [0L]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isPowerfulNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _valuesAndCounts_1(_primeFactorization_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_each, 1n);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.valuesAndCounts.allSatisfy { :each |\n\t\t\teach > 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isPowerfulNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _valuesAndCounts_1(_primeFactorization_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_each, 1n);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.valuesAndCounts.allSatisfy { :each |\n\t\t\teach > 1\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isPrimeTrialDivision_1(_n);
  }, ["n"]),
  "{ :n |\n\t\tn.isPrimeTrialDivision\n\t\t/*\n\t\tn.isInteger & {\n\t\t\t(n > 1) & {\n\t\t\t\tn.isSmallPrime | {\n\t\t\t\t\tn.isSmallPrimeMultiple.not & {\n\t\t\t\t\t\tn.isPrimeTrialDivision\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\t*/\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isPrimeTrialDivision_1(_n);
  }, ["n"]),
  "{ :n |\n\t\tn.isPrimeTrialDivision\n\t\t/*\n\t\tn.isInteger & {\n\t\t\t(n > 1) & {\n\t\t\t\tn.isSmallPrime | {\n\t\t\t\t\tn.isSmallPrimeMultiple.not & {\n\t\t\t\t\t\tn.isPrimeTrialDivision\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\t*/\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isPrimeTrialDivision",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_percentSign_2(_self, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_self, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _limit = _isqrt_1(_self);
                return _noneSatisfy_2(
                  _toBy_3(3n, _limit, 2n),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_self, _each), 0n);
                  }, ["each"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\t(self <= 1L).if {\n\t\t\t\tfalse\n\t\t\t} {\n\t\t\t\t(self % 2L = 0L).if {\n\t\t\t\t\tself = 2L\n\t\t\t\t} {\n\t\t\t\t\tlet limit = self.isqrt;\n\t\t\t\t\t3L.toBy(limit, 2L).noneSatisfy { :each |\n\t\t\t\t\t\tself % each = 0L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isPrimeTrialDivision",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_percentSign_2(_self, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_self, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _limit = _isqrt_1(_self);
                return _noneSatisfy_2(
                  _toBy_3(3n, _limit, 2n),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_self, _each), 0n);
                  }, ["each"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\t(self <= 1L).if {\n\t\t\t\tfalse\n\t\t\t} {\n\t\t\t\t(self % 2L = 0L).if {\n\t\t\t\t\tself = 2L\n\t\t\t\t} {\n\t\t\t\t\tlet limit = self.isqrt;\n\t\t\t\t\t3L.toBy(limit, 2L).noneSatisfy { :each |\n\t\t\t\t\t\tself % each = 0L\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isPrimeWilson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _plusSign_2(_factorial_1(_hyphenMinus_2(_self, 1n)), 1n),
          _self,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2L).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t((self - 1L).factorial + 1L).divisible(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isPrimeWilson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _plusSign_2(_factorial_1(_hyphenMinus_2(_self, 1n)), 1n),
          _self,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2L).if {\n\t\t\tfalse\n\t\t} {\n\t\t\t((self - 1L).factorial + 1L).divisible(self)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isProperPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, 10n), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isFullReptendPrime_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n % 10L) = 1L & {\n\t\t\tn.isFullReptendPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isProperPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, 10n), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isFullReptendPrime_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n % 10L) = 1L & {\n\t\t\tn.isFullReptendPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isPythagoreanPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), 4n), 0n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t((self - 1L) % 4L) = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isPythagoreanPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), 4n), 0n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrime & {\n\t\t\t((self - 1L) % 4L) = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isRegularPrime",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_p, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(
                    _asterisk_2(2n, _k),
                    _hyphenMinus_2(_p, 3n),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _percentSign_2(
                        _numerator_1(_bernoulliNumber_1(_asterisk_2(2n, _k))),
                        _p,
                      ),
                      0n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _plusSign_2(_k, 1n);
              }, []),
            );
            return _greaterThanSign_2(
              _asterisk_2(2n, _k),
              _hyphenMinus_2(_p, 3n),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
  "{ :p |\n\t\tp > 2L & {\n\t\t\tp.isPrime & {\n\t\t\t\tlet k = 1L;\n\t\t\t\t{\n\t\t\t\t\t(2L * k) <= (p - 3L) & {\n\t\t\t\t\t\t(2L * k)\n\t\t\t\t\t\t.bernoulliNumber\n\t\t\t\t\t\t.numerator % p != 0L\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tk := k + 1L\n\t\t\t\t};\n\t\t\t\t(2L * k) > (p - 3L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isRegularPrime",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_p, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(
                    _asterisk_2(2n, _k),
                    _hyphenMinus_2(_p, 3n),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _percentSign_2(
                        _numerator_1(_bernoulliNumber_1(_asterisk_2(2n, _k))),
                        _p,
                      ),
                      0n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _plusSign_2(_k, 1n);
              }, []),
            );
            return _greaterThanSign_2(
              _asterisk_2(2n, _k),
              _hyphenMinus_2(_p, 3n),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
  "{ :p |\n\t\tp > 2L & {\n\t\t\tp.isPrime & {\n\t\t\t\tlet k = 1L;\n\t\t\t\t{\n\t\t\t\t\t(2L * k) <= (p - 3L) & {\n\t\t\t\t\t\t(2L * k)\n\t\t\t\t\t\t.bernoulliNumber\n\t\t\t\t\t\t.numerator % p != 0L\n\t\t\t\t\t}\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tk := k + 1L\n\t\t\t\t};\n\t\t\t\t(2L * k) > (p - 3L)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isSemiprime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _equalsSign_2(_sum_1(_column_2(_factorInteger_1(_n), 2n)), 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.factorInteger.column(2L).sum = 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isSemiprime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _equalsSign_2(_sum_1(_column_2(_factorInteger_1(_n), 2n)), 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.factorInteger.column(2L).sum = 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isSmallPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_n, 212n),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_smallPrimes_1(_system), _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn < 212L & {\n\t\t\tsystem.smallPrimes.includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isSmallPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_n, 212n),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_smallPrimes_1(_system), _n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn < 212L & {\n\t\t\tsystem.smallPrimes.includes(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isSmallPrimeMultiple",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _anySatisfy_2(
      _smallPrimes_1(_system),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, _p), 0n);
      }, ["p"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tsystem.smallPrimes.anySatisfy { :p |\n\t\t\tn % p = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isSmallPrimeMultiple",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _anySatisfy_2(
      _smallPrimes_1(_system),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, _p), 0n);
      }, ["p"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tsystem.smallPrimes.anySatisfy { :p |\n\t\t\tn % p = 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isSternPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _isqrt_1(_solidus_2(_n, 2n));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _not_1(
                  _isPrime_1(
                    _hyphenMinus_2(_n, _asterisk_2(2n, _square_1(_k))),
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _hyphenMinus_2(_k, 1n);
          }, []),
        );
        return _isZero_1(_k);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime & {\n\t\t\tlet k = (n / 2L).isqrt;\n\t\t\t{\n\t\t\t\tk > 0L & {\n\t\t\t\t\t(n - (2L * k.square)).isPrime.not\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k - 1L\n\t\t\t};\n\t\t\tk.isZero\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isSternPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _isqrt_1(_solidus_2(_n, 2n));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _not_1(
                  _isPrime_1(
                    _hyphenMinus_2(_n, _asterisk_2(2n, _square_1(_k))),
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _hyphenMinus_2(_k, 1n);
          }, []),
        );
        return _isZero_1(_k);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime & {\n\t\t\tlet k = (n / 2L).isqrt;\n\t\t\t{\n\t\t\t\tk > 0L & {\n\t\t\t\t\t(n - (2L * k.square)).isPrime.not\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\tk := k - 1L\n\t\t\t};\n\t\t\tk.isZero\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isStrongPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3L) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance > 0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isStrongPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3L) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance > 0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isStrongPseudoprime",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEven_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _not_1(_isPrime_1(_n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _s = _integerExponent_2(_hyphenMinus_2(_n, 1n), 2n);
            let _d = _solidus_2(
              _hyphenMinus_2(_n, 1n),
              _circumflexAccent_2(2n, _s),
            );
            return _verticalLine_2(
              _equalsSign_2(_powerMod_3(_b, _d, _n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _anySatisfy_2(
                  _to_2(1n, _s),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    let _z = _asterisk_2(
                      _d,
                      _circumflexAccent_2(2n, _hyphenMinus_2(_i, 1n)),
                    );
                    return _equalsSign_2(
                      _powerMod_3(_b, _z, _n),
                      _hyphenMinus_2(_n, 1n),
                    );
                  }, ["i"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tn.isEven.not & {\n\t\t\tn.isPrime.not & {\n\t\t\t\tlet s = integerExponent(n - 1L, 2L);\n\t\t\t\tlet d = (n - 1L) / (2L ^ s);\n\t\t\t\tpowerMod(b, d, n) = 1L | {\n\t\t\t\t\t1L.to(s).anySatisfy { :i |\n\t\t\t\t\t\tlet z = d * (2L ^ (i - 1L));\n\t\t\t\t\t\tpowerMod(b, z, n) = (n - 1L)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isStrongPseudoprime",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEven_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _not_1(_isPrime_1(_n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _s = _integerExponent_2(_hyphenMinus_2(_n, 1n), 2n);
            let _d = _solidus_2(
              _hyphenMinus_2(_n, 1n),
              _circumflexAccent_2(2n, _s),
            );
            return _verticalLine_2(
              _equalsSign_2(_powerMod_3(_b, _d, _n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _anySatisfy_2(
                  _to_2(1n, _s),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    let _z = _asterisk_2(
                      _d,
                      _circumflexAccent_2(2n, _hyphenMinus_2(_i, 1n)),
                    );
                    return _equalsSign_2(
                      _powerMod_3(_b, _z, _n),
                      _hyphenMinus_2(_n, 1n),
                    );
                  }, ["i"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "b"]),
  "{ :n :b |\n\t\tn.isEven.not & {\n\t\t\tn.isPrime.not & {\n\t\t\t\tlet s = integerExponent(n - 1L, 2L);\n\t\t\t\tlet d = (n - 1L) / (2L ^ s);\n\t\t\t\tpowerMod(b, d, n) = 1L | {\n\t\t\t\t\t1L.to(s).anySatisfy { :i |\n\t\t\t\t\t\tlet z = d * (2L ^ (i - 1L));\n\t\t\t\t\t\tpowerMod(b, z, n) = (n - 1L)\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isWeakPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3L) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance < 0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isWeakPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n >= 3L) & {\n\t\t\tn.isPrime & {\n\t\t\t\tn.primeBalance < 0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "leastPrimeFactor",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 2n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 3n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 3n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 5n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 5n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _withReturn_1(sl.annotateFunction(function (_return_1) {
            sl.splArityCheck(
              _return_1,
              1,
              "Block definition: _return_1",
            ); /* Statements */
            let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
            let _k = 7n;
            let _i = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _divisible_2(_n, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _return_1(_k);
                  }, []),
                );
                _k = _plusSign_2(_k, _at_2(_inc, _i));
                return _i = _if_3(
                  _lessThanSign_2(_i, 8n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_i, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 1n;
                  }, []),
                );
              }, []),
            );
            return _n;
          }, ["return/1"]));
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n < 2L } -> { 1L },\n\t\t\t{ divisible(n, 2L) } -> { 2L },\n\t\t\t{ divisible(n, 3L) } -> { 3L },\n\t\t\t{ divisible(n, 5L) } -> { 5L },\n\t\t\t{ true } -> {\n\t\t\t\twithReturn { :return/1 |\n\t\t\t\t\tlet inc = [4L 2L 4L 2L 4L 6L 2L 6L];\n\t\t\t\t\tlet k = 7L;\n\t\t\t\t\tlet i = 1L;\n\t\t\t\t\t{\n\t\t\t\t\t\tk * k <= n\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tdivisible(n, k).ifTrue {\n\t\t\t\t\t\t\tk.return\n\t\t\t\t\t\t};\n\t\t\t\t\t\tk := k + inc[i];\n\t\t\t\t\t\ti := (i < 8L).if { i + 1L } { 1L }\n\t\t\t\t\t};\n\t\t\t\t\tn\n\t\t\t\t}\n\t\t\t}\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "leastPrimeFactor",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 2n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 3n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 3n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 5n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 5n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _withReturn_1(sl.annotateFunction(function (_return_1) {
            sl.splArityCheck(
              _return_1,
              1,
              "Block definition: _return_1",
            ); /* Statements */
            let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
            let _k = 7n;
            let _i = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _divisible_2(_n, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _return_1(_k);
                  }, []),
                );
                _k = _plusSign_2(_k, _at_2(_inc, _i));
                return _i = _if_3(
                  _lessThanSign_2(_i, 8n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_i, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 1n;
                  }, []),
                );
              }, []),
            );
            return _n;
          }, ["return/1"]));
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n < 2L } -> { 1L },\n\t\t\t{ divisible(n, 2L) } -> { 2L },\n\t\t\t{ divisible(n, 3L) } -> { 3L },\n\t\t\t{ divisible(n, 5L) } -> { 5L },\n\t\t\t{ true } -> {\n\t\t\t\twithReturn { :return/1 |\n\t\t\t\t\tlet inc = [4L 2L 4L 2L 4L 6L 2L 6L];\n\t\t\t\t\tlet k = 7L;\n\t\t\t\t\tlet i = 1L;\n\t\t\t\t\t{\n\t\t\t\t\t\tk * k <= n\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tdivisible(n, k).ifTrue {\n\t\t\t\t\t\t\tk.return\n\t\t\t\t\t\t};\n\t\t\t\t\t\tk := k + inc[i];\n\t\t\t\t\t\ti := (i < 8L).if { i + 1L } { 1L }\n\t\t\t\t\t};\n\t\t\t\t\tn\n\t\t\t\t}\n\t\t\t}\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "leastPrimeFactorList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _lp = _List_2(_n, 0n);
    let _pr = [];
    _putInPlace_3(_lp, 1n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = 1n;
        let _break = false;
        _ifTrue_2(
          _equalsSign_2(_at_2(_lp, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _i, _i);
            return _addInPlace_2(_pr, _i);
          }, []),
        );
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _break,
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_asterisk_2(_i, _at_2(_pr, _j)), _n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _asterisk_2(_i, _at_2(_pr, _j)), _at_2(_pr, _j));
            _ifTrue_2(
              _equalsSign_2(_at_2(_pr, _j), _at_2(_lp, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _break = true;
              }, []),
            );
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return [_lp, _pr];
  }, ["n"]),
  "{ :n |\n\t\tlet lp = List(n, 0L);\n\t\tlet pr = [];\n\t\tlp[1L] := 1L;\n\t\t2L.toDo(n) { :i |\n\t\t\tlet j = 1L;\n\t\t\tlet break = false;\n\t\t\t(lp[i] = 0L).ifTrue {\n\t\t\t\tlp[i] := i;\n\t\t\t\tpr.add!(i)\n\t\t\t};\n\t\t\t{\n\t\t\t\tbreak | {\n\t\t\t\t\ti * pr[j] > n\n\t\t\t\t}\n\t\t\t}.whileFalse {\n\t\t\t\tlp[i * pr[j]] := pr[j];\n\t\t\t\t(pr[j] = lp[i]).ifTrue {\n\t\t\t\t\tbreak := true\n\t\t\t\t};\n\t\t\t\tj := j + 1L\n\t\t\t}\n\t\t};\n\t\t[lp, pr]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "leastPrimeFactorList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _lp = _List_2(_n, 0n);
    let _pr = [];
    _putInPlace_3(_lp, 1n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = 1n;
        let _break = false;
        _ifTrue_2(
          _equalsSign_2(_at_2(_lp, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _i, _i);
            return _addInPlace_2(_pr, _i);
          }, []),
        );
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _break,
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_asterisk_2(_i, _at_2(_pr, _j)), _n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _asterisk_2(_i, _at_2(_pr, _j)), _at_2(_pr, _j));
            _ifTrue_2(
              _equalsSign_2(_at_2(_pr, _j), _at_2(_lp, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _break = true;
              }, []),
            );
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return [_lp, _pr];
  }, ["n"]),
  "{ :n |\n\t\tlet lp = List(n, 0L);\n\t\tlet pr = [];\n\t\tlp[1L] := 1L;\n\t\t2L.toDo(n) { :i |\n\t\t\tlet j = 1L;\n\t\t\tlet break = false;\n\t\t\t(lp[i] = 0L).ifTrue {\n\t\t\t\tlp[i] := i;\n\t\t\t\tpr.add!(i)\n\t\t\t};\n\t\t\t{\n\t\t\t\tbreak | {\n\t\t\t\t\ti * pr[j] > n\n\t\t\t\t}\n\t\t\t}.whileFalse {\n\t\t\t\tlp[i * pr[j]] := pr[j];\n\t\t\t\t(pr[j] = lp[i]).ifTrue {\n\t\t\t\t\tbreak := true\n\t\t\t\t};\n\t\t\t\tj := j + 1L\n\t\t\t}\n\t\t};\n\t\t[lp, pr]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "liouvilleFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _circumflexAccent_2(-1n, _primeOmega_1(_i));
      }, ["i"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).sum { :i |\n\t\t\t-1L ^ i.primeOmega\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "liouvilleFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _circumflexAccent_2(-1n, _primeOmega_1(_i));
      }, ["i"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).sum { :i |\n\t\t\t-1L ^ i.primeOmega\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "liouvilleLambda",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEven_1(_size_1(_primeFactors_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors.size.isEven.if {\n\t\t\t1L\n\t\t} {\n\t\t\t-1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "liouvilleLambda",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEven_1(_size_1(_primeFactors_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors.size.isEven.if {\n\t\t\t1L\n\t\t} {\n\t\t\t-1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "luckyNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = _listThenTo_3(1n, 3n, _n);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_j, _size_1(_l)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_at_2(_l, _j), _size_1(_l));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _Range_3(
          _at_2(_l, _j),
          _size_1(_l),
          _hyphenMinus_2(_at_2(_l, _j), 1n),
        );
        _collect_2(
          _i,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _uncheckedRemoveAt_2(_l, _k);
          }, ["k"]),
        );
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L, 3L .. n];\n\t\tlet j = 2L;\n\t\t{\n\t\t\tj < l.size & {\n\t\t\t\tl[j] <= l.size\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tlet i = Range(l[j], l.size, l[j] - 1L);\n\t\t\ti.collect { :k |\n\t\t\t\tl.uncheckedRemoveAt(k)\n\t\t\t};\n\t\t\tj := j + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "luckyNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = _listThenTo_3(1n, 3n, _n);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_j, _size_1(_l)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_at_2(_l, _j), _size_1(_l));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _Range_3(
          _at_2(_l, _j),
          _size_1(_l),
          _hyphenMinus_2(_at_2(_l, _j), 1n),
        );
        _collect_2(
          _i,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _uncheckedRemoveAt_2(_l, _k);
          }, ["k"]),
        );
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
  "{ :n |\n\t\tlet l = [1L, 3L .. n];\n\t\tlet j = 2L;\n\t\t{\n\t\t\tj < l.size & {\n\t\t\t\tl[j] <= l.size\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tlet i = Range(l[j], l.size, l[j] - 1L);\n\t\t\ti.collect { :k |\n\t\t\t\tl.uncheckedRemoveAt(k)\n\t\t\t};\n\t\t\tj := j + 1L\n\t\t};\n\t\tl\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "ludicNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _t = _listRange_2(2n, _n);
    let _r = [1n];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_size_1(_t), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _at_2(_t, 1n);
        _addInPlace_2(_r, _k);
        return _removeAtAllInPlace_2(_t, _Range_3(1n, _size_1(_t), _k));
      }, []),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet t = [2L .. n];\n\t\tlet r = [1L];\n\t\t{\n\t\t\tt.size > 0L\n\t\t}.whileTrue {\n\t\t\tlet k = t[1L];\n\t\t\tr.add!(k);\n\t\t\tt.removeAtAll!(\n\t\t\t\tRange(1L, t.size, k)\n\t\t\t)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "ludicNumbers",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _t = _listRange_2(2n, _n);
    let _r = [1n];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_size_1(_t), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _at_2(_t, 1n);
        _addInPlace_2(_r, _k);
        return _removeAtAllInPlace_2(_t, _Range_3(1n, _size_1(_t), _k));
      }, []),
    );
    return _r;
  }, ["n"]),
  "{ :n |\n\t\tlet t = [2L .. n];\n\t\tlet r = [1L];\n\t\t{\n\t\t\tt.size > 0L\n\t\t}.whileTrue {\n\t\t\tlet k = t[1L];\n\t\t\tr.add!(k);\n\t\t\tt.removeAtAll!(\n\t\t\t\tRange(1L, t.size, k)\n\t\t\t)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "mangoldtLambda",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _primeFactors = _factorInteger_1(_n);
    let _isPrimePower = _ampersand_2(
      _equalsSign_2(_size_1(_primeFactors), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
    );
    return _if_3(
      _isPrimePower,
      sl.annotateFunction(function () {
        /* Statements */
        return _log_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet primeFactors = n.factorInteger;\n\t\tlet isPrimePower = primeFactors.size = 1L & {\n\t\t\tprimeFactors[1][1].isPrime\n\t\t};\n\t\tisPrimePower.if {\n\t\t\tprimeFactors[1][1].log\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "mangoldtLambda",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _primeFactors = _factorInteger_1(_n);
    let _isPrimePower = _ampersand_2(
      _equalsSign_2(_size_1(_primeFactors), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
    );
    return _if_3(
      _isPrimePower,
      sl.annotateFunction(function () {
        /* Statements */
        return _log_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet primeFactors = n.factorInteger;\n\t\tlet isPrimePower = primeFactors.size = 1L & {\n\t\t\tprimeFactors[1][1].isPrime\n\t\t};\n\t\tisPrimePower.if {\n\t\t\tprimeFactors[1][1].log\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "mertensFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _moebiusMu_1(_k);
      }, ["k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).sum { :k |\n\t\t\tk.moebiusMu\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "mertensFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _moebiusMu_1(_k);
      }, ["k"]),
    );
  }, ["self"]),
  "{ :self |\n\t\t1L.to(self).sum { :k |\n\t\t\tk.moebiusMu\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "millerRabinPrimalityTest",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _ifTrue_2(
        _equalsSign_2(_self, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      _ifTrue_2(
        _lessThanSignEqualsSign_2(_self, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _ifTrue_2(
        _isEven_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      let _d = _hyphenMinus_2(_self, 1n);
      let _s = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_reverseSolidusReverseSolidus_2(_d, 2n), 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _d = _solidusSolidus_2(_d, 2n);
          return _s = _plusSign_2(_s, 1n);
        }, []),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _k = _hyphenMinus_2(_k, 1n);
          return _greaterThanSignEqualsSign_2(_k, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _randomSmallInteger_3(_system, [2n, _hyphenMinus_2(_self, 2n)], [
              1n,
            ]),
            1n,
          );
          let _a = _at_2(__SplVar1, 1n);
          let _x = _reverseSolidusReverseSolidus_2(
            _circumflexAccent_2(_a, _d),
            _self,
          );
          return _ifFalse_2(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _r = -1n;
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  _r = _plusSign_2(_r, 1n);
                  return _ampersand_2(
                    _lessThanSign_2(_r, _s),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _exclamationMarkEqualsSign_2(
                        _x,
                        _hyphenMinus_2(_self, 1n),
                      );
                    }, []),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _x = _reverseSolidusReverseSolidus_2(
                    _circumflexAccent_2(_x, 2n),
                    _self,
                  );
                }, []),
              );
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_x, _hyphenMinus_2(_self, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, []),
          );
        }, []),
      );
      return true;
    }, ["return/1"]));
  }, ["self", "k"]),
  "{ :self :k |\n\t\twithReturn { :return/1 |\n\t\t\t(self = 1L).ifTrue {\n\t\t\t\tfalse.return\n\t\t\t};\n\t\t\t(self <= 3L).ifTrue {\n\t\t\t\ttrue.return\n\t\t\t};\n\t\t\tself.isEven.ifTrue {\n\t\t\t\tfalse.return\n\t\t\t};\n\t\t\tlet d = self - 1L;\n\t\t\tlet s = 0L;\n\t\t\t{\n\t\t\t\td \\\\ 2L = 0L\n\t\t\t}.whileTrue {\n\t\t\t\td := d // 2L;\n\t\t\t\ts := s + 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tk := k - 1L;\n\t\t\t\tk >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet [a] = system.randomSmallInteger([2L, self - 2L], [1L]);\n\t\t\t\tlet x = (a ^ d) \\\\ self;\n\t\t\t\t(x = 1L).ifFalse {\n\t\t\t\t\tlet r = -1L;\n\t\t\t\t\t{\n\t\t\t\t\t\tr := r + 1L;\n\t\t\t\t\t\tr < s & {\n\t\t\t\t\t\t\tx != (self - 1L)\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tx := (x ^ 2L) \\\\ self\n\t\t\t\t\t};\n\t\t\t\t\t(x != (self - 1L)).ifTrue {\n\t\t\t\t\t\tfalse.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "millerRabinPrimalityTest",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _ifTrue_2(
        _equalsSign_2(_self, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      _ifTrue_2(
        _lessThanSignEqualsSign_2(_self, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _ifTrue_2(
        _isEven_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      let _d = _hyphenMinus_2(_self, 1n);
      let _s = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_reverseSolidusReverseSolidus_2(_d, 2n), 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _d = _solidusSolidus_2(_d, 2n);
          return _s = _plusSign_2(_s, 1n);
        }, []),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _k = _hyphenMinus_2(_k, 1n);
          return _greaterThanSignEqualsSign_2(_k, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _randomSmallInteger_3(_system, [2n, _hyphenMinus_2(_self, 2n)], [
              1n,
            ]),
            1n,
          );
          let _a = _at_2(__SplVar1, 1n);
          let _x = _reverseSolidusReverseSolidus_2(
            _circumflexAccent_2(_a, _d),
            _self,
          );
          return _ifFalse_2(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _r = -1n;
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  _r = _plusSign_2(_r, 1n);
                  return _ampersand_2(
                    _lessThanSign_2(_r, _s),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _exclamationMarkEqualsSign_2(
                        _x,
                        _hyphenMinus_2(_self, 1n),
                      );
                    }, []),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _x = _reverseSolidusReverseSolidus_2(
                    _circumflexAccent_2(_x, 2n),
                    _self,
                  );
                }, []),
              );
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_x, _hyphenMinus_2(_self, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, []),
          );
        }, []),
      );
      return true;
    }, ["return/1"]));
  }, ["self", "k"]),
  "{ :self :k |\n\t\twithReturn { :return/1 |\n\t\t\t(self = 1L).ifTrue {\n\t\t\t\tfalse.return\n\t\t\t};\n\t\t\t(self <= 3L).ifTrue {\n\t\t\t\ttrue.return\n\t\t\t};\n\t\t\tself.isEven.ifTrue {\n\t\t\t\tfalse.return\n\t\t\t};\n\t\t\tlet d = self - 1L;\n\t\t\tlet s = 0L;\n\t\t\t{\n\t\t\t\td \\\\ 2L = 0L\n\t\t\t}.whileTrue {\n\t\t\t\td := d // 2L;\n\t\t\t\ts := s + 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tk := k - 1L;\n\t\t\t\tk >= 0L\n\t\t\t}.whileTrue {\n\t\t\t\tlet [a] = system.randomSmallInteger([2L, self - 2L], [1L]);\n\t\t\t\tlet x = (a ^ d) \\\\ self;\n\t\t\t\t(x = 1L).ifFalse {\n\t\t\t\t\tlet r = -1L;\n\t\t\t\t\t{\n\t\t\t\t\t\tr := r + 1L;\n\t\t\t\t\t\tr < s & {\n\t\t\t\t\t\t\tx != (self - 1L)\n\t\t\t\t\t\t}\n\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\tx := (x ^ 2L) \\\\ self\n\t\t\t\t\t};\n\t\t\t\t\t(x != (self - 1L)).ifTrue {\n\t\t\t\t\t\tfalse.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "moebiusMu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _liouvilleLambda_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSquareFree.if {\n\t\t\tself.liouvilleLambda\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "moebiusMu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _liouvilleLambda_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSquareFree.if {\n\t\t\tself.liouvilleLambda\n\t\t} {\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "nearestPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _nextPrime_1(_n);
        let _b = _prime_1(_hyphenMinus_2(_primePi_1(_a), 1n));
        return _if_3(
          _lessThanSign_2(_a, _hyphenMinus_2(_asterisk_2(2n, _n), _b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 2L).if {\n\t\t\t2L\n\t\t} {\n\t\t\tlet a = n.nextPrime;\n\t\t\tlet b = (a.primePi - 1L).prime;\n\t\t\t(a < (2L * n - b)).if {\n\t\t\t\ta\n\t\t\t} {\n\t\t\t\tb\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "nearestPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _nextPrime_1(_n);
        let _b = _prime_1(_hyphenMinus_2(_primePi_1(_a), 1n));
        return _if_3(
          _lessThanSign_2(_a, _hyphenMinus_2(_asterisk_2(2n, _n), _b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 2L).if {\n\t\t\t2L\n\t\t} {\n\t\t\tlet a = n.nextPrime;\n\t\t\tlet b = (a.primePi - 1L).prime;\n\t\t\t(a < (2L * n - b)).if {\n\t\t\t\ta\n\t\t\t} {\n\t\t\t\tb\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "nextPrime",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _s = _sign_1(_k);
    let _m = _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _nextPrime_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        -1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _previousPrime_1(_n);
        }, []),
      ),
    ]);
    return _if_3(
      _equalsSign_2(_abs_1(_k), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _m;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextPrime_2(_m, _hyphenMinus_2(_k, _s));
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet s = k.sign;\n\t\tlet m = s.caseOf(\n\t\t\t[\n\t\t\t\t1L -> { n.nextPrime },\n\t\t\t\t-1L -> { n.previousPrime }\n\t\t\t]\n\t\t);\n\t\t(k.abs = 1L).if {\n\t\t\tm\n\t\t} {\n\t\t\tm.nextPrime(k - s)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "nextPrime",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _s = _sign_1(_k);
    let _m = _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _nextPrime_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        -1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _previousPrime_1(_n);
        }, []),
      ),
    ]);
    return _if_3(
      _equalsSign_2(_abs_1(_k), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _m;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextPrime_2(_m, _hyphenMinus_2(_k, _s));
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet s = k.sign;\n\t\tlet m = s.caseOf(\n\t\t\t[\n\t\t\t\t1L -> { n.nextPrime },\n\t\t\t\t-1L -> { n.previousPrime }\n\t\t\t]\n\t\t);\n\t\t(k.abs = 1L).if {\n\t\t\tm\n\t\t} {\n\t\t\tm.nextPrime(k - s)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "nextPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_floor_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 2L).if {\n\t\t\t2L\n\t\t} {\n\t\t\tn := n.floor + 1L;\n\t\t\tn.isEven.ifTrue {\n\t\t\t\tn := n + 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tn.isPrime\n\t\t\t}.whileFalse {\n\t\t\t\tn := n + 2L\n\t\t\t};\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "nextPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_floor_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n < 2L).if {\n\t\t\t2L\n\t\t} {\n\t\t\tn := n.floor + 1L;\n\t\t\tn.isEven.ifTrue {\n\t\t\t\tn := n + 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tn.isPrime\n\t\t\t}.whileFalse {\n\t\t\t\tn := n + 2L\n\t\t\t};\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "nonPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _fixedPoint_2(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_plusSign_2(_n, _primePi_1(_x)), 1n);
      }, ["x"]),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\tn + x.primePi + 1L\n\t\t}.fixedPoint(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "nonPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _fixedPoint_2(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_plusSign_2(_n, _primePi_1(_x)), 1n);
      }, ["x"]),
      _n,
    );
  }, ["n"]),
  "{ :n |\n\t\t{ :x |\n\t\t\tn + x.primePi + 1L\n\t\t}.fixedPoint(n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "previousPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return 2n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_n, "previousPrime");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _hyphenMinus_2(_ceiling_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 3L).if {\n\t\t\t(n = 3L).if {\n\t\t\t\t2L\n\t\t\t} {\n\t\t\t\tn.error('previousPrime')\n\t\t\t}\n\t\t} {\n\t\t\tn := n.ceiling - 1L;\n\t\t\tn.isEven.ifTrue {\n\t\t\t\tn := n - 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tn.isPrime\n\t\t\t}.whileFalse {\n\t\t\t\tn := n - 2L\n\t\t\t};\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "previousPrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return 2n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_n, "previousPrime");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _hyphenMinus_2(_ceiling_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n <= 3L).if {\n\t\t\t(n = 3L).if {\n\t\t\t\t2L\n\t\t\t} {\n\t\t\t\tn.error('previousPrime')\n\t\t\t}\n\t\t} {\n\t\t\tn := n.ceiling - 1L;\n\t\t\tn.isEven.ifTrue {\n\t\t\t\tn := n - 1L\n\t\t\t};\n\t\t\t{\n\t\t\t\tn.isPrime\n\t\t\t}.whileFalse {\n\t\t\t\tn := n - 2L\n\t\t\t};\n\t\t\tn\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "prime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _self);
        return _at_2(_primesList, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "prime?");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositive.if {\n\t\t\tlet primesList = system.cachedPrimesListExtendedToIndex(self);\n\t\t\tprimesList[self]\n\t\t} {\n\t\t\tself.error('prime?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "prime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _self);
        return _at_2(_primesList, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "prime?");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPositive.if {\n\t\t\tlet primesList = system.cachedPrimesListExtendedToIndex(self);\n\t\t\tprimesList[self]\n\t\t} {\n\t\t\tself.error('prime?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeBalance",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _primePi_1(_n);
    let _a = _prime_1(_hyphenMinus_2(_k, 1n));
    let _b = _prime_1(_plusSign_2(_k, 1n));
    return _lessThanSignEqualsSignGreaterThanSign_2(
      _hyphenMinus_2(_n, _a),
      _hyphenMinus_2(_b, _n),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.primePi;\n\t\tlet a = (k - 1L).prime;\n\t\tlet b = (k + 1L).prime;\n\t\t(n - a) <=> (b - n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeBalance",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _primePi_1(_n);
    let _a = _prime_1(_hyphenMinus_2(_k, 1n));
    let _b = _prime_1(_plusSign_2(_k, 1n));
    return _lessThanSignEqualsSignGreaterThanSign_2(
      _hyphenMinus_2(_n, _a),
      _hyphenMinus_2(_b, _n),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet k = n.primePi;\n\t\tlet a = (k - 1L).prime;\n\t\tlet b = (k + 1L).prime;\n\t\t(n - a) <=> (b - n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeDistance",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _abs_1(_hyphenMinus_2(_n, _nearestPrime_1(_n)));
  }, ["n"]),
  "{ :n |\n\t\t(n - n.nearestPrime).abs\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeDistance",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _abs_1(_hyphenMinus_2(_n, _nearestPrime_1(_n)));
  }, ["n"]),
  "{ :n |\n\t\t(n - n.nearestPrime).abs\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeDivisors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _column_2(_factorInteger_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.factorInteger.column(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeDivisors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _column_2(_factorInteger_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.factorInteger.column(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeFactorization",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Multiset_2(_primeFactors_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tMultiset(self.primeFactors, ==)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeFactorization",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Multiset_2(_primeFactors_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
  "{ :self |\n\t\tMultiset(self.primeFactors, ==)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeFactors",
  ["self", "rule"],
  sl.annotateFunction(function (_self, _rule) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2(
        "Extended",
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              let _factors = _primeFactors_1(_negate_1(_i));
              _addFirstInPlace_2(_factors, -1n);
              return _factors;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_i, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_self];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _uncheckedPrimeFactors_1(_i);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Standard",
        sl.annotateFunction(function () {
          /* Statements */
          return _primeFactors_1(_i);
        }, []),
      ),
    ]);
  }, ["self", "rule"]),
  "{ :self :rule |\n\t\tlet i = Integer(self);\n\t\trule.caseOf(\n\t\t\t[\n\t\t\t\t'Extended' -> {\n\t\t\t\t\t(i < 0).if {\n\t\t\t\t\t\tlet factors = i.negate.primeFactors;\n\t\t\t\t\t\tfactors.addFirst!(-1L);\n\t\t\t\t\t\tfactors\n\t\t\t\t\t} {\n\t\t\t\t\t\t(i < 2).if {\n\t\t\t\t\t\t\t[self]\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\ti.uncheckedPrimeFactors\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Standard' -> {\n\t\t\t\t\ti.primeFactors\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeFactors",
  ["self", "rule"],
  sl.annotateFunction(function (_self, _rule) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2(
        "Extended",
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              let _factors = _primeFactors_1(_negate_1(_i));
              _addFirstInPlace_2(_factors, -1n);
              return _factors;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_i, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_self];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _uncheckedPrimeFactors_1(_i);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Standard",
        sl.annotateFunction(function () {
          /* Statements */
          return _primeFactors_1(_i);
        }, []),
      ),
    ]);
  }, ["self", "rule"]),
  "{ :self :rule |\n\t\tlet i = Integer(self);\n\t\trule.caseOf(\n\t\t\t[\n\t\t\t\t'Extended' -> {\n\t\t\t\t\t(i < 0).if {\n\t\t\t\t\t\tlet factors = i.negate.primeFactors;\n\t\t\t\t\t\tfactors.addFirst!(-1L);\n\t\t\t\t\t\tfactors\n\t\t\t\t\t} {\n\t\t\t\t\t\t(i < 2).if {\n\t\t\t\t\t\t\t[self]\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\ti.uncheckedPrimeFactors\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t'Standard' -> {\n\t\t\t\t\ti.primeFactors\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsPositiveInteger_2(_self, "primeFactors");
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPrimeFactors_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assertIsPositiveInteger('primeFactors');\n\t\t(self < 2).if {\n\t\t\t[]\n\t\t} {\n\t\t\tself.uncheckedPrimeFactors\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsPositiveInteger_2(_self, "primeFactors");
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPrimeFactors_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assertIsPositiveInteger('primeFactors');\n\t\t(self < 2).if {\n\t\t\t[]\n\t\t} {\n\t\t\tself.uncheckedPrimeFactors\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeFactorsTrialDivision",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _m = 3n;
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_m, _m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_n, _m), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _m);
            return _n = _solidusSolidus_2(_n, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _m = _plusSign_2(_m, 2n);
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\tlet m = 3L;\n\t\tlet answer = [];\n\t\t{\n\t\t\tn % 2L = 0\n\t\t}.whileTrue {\n\t\t\tanswer.add!(2L);\n\t\t\tn := n // 2L\n\t\t};\n\t\t{\n\t\t\tm * m <= n\n\t\t}.whileTrue {\n\t\t\t(n % m = 0).if {\n\t\t\t\tanswer.add!(m);\n\t\t\t\tn := n // m\n\t\t\t} {\n\t\t\t\tm := m + 2L\n\t\t\t}\n\t\t};\n\t\t(n != 1L).ifTrue {\n\t\t\tanswer.add!(n)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeFactorsTrialDivision",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _m = 3n;
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_m, _m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_n, _m), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _m);
            return _n = _solidusSolidus_2(_n, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _m = _plusSign_2(_m, 2n);
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _n);
      }, []),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\tlet m = 3L;\n\t\tlet answer = [];\n\t\t{\n\t\t\tn % 2L = 0\n\t\t}.whileTrue {\n\t\t\tanswer.add!(2L);\n\t\t\tn := n // 2L\n\t\t};\n\t\t{\n\t\t\tm * m <= n\n\t\t}.whileTrue {\n\t\t\t(n % m = 0).if {\n\t\t\t\tanswer.add!(m);\n\t\t\t\tn := n // m\n\t\t\t} {\n\t\t\t\tm := m + 2L\n\t\t\t}\n\t\t};\n\t\t(n != 1L).ifTrue {\n\t\t\tanswer.add!(n)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeFactorsWheel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
    let _factors = [];
    let _k = 7n;
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 3n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 3n);
        return _n = _solidusSolidus_2(_n, 3n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 5n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 5n);
        return _n = _solidusSolidus_2(_n, 5n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _divisible_2(_n, _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_factors, _k);
            return _n = _solidusSolidus_2(_n, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _k = _plusSign_2(_k, _at_2(_inc, _i));
            return _i = _if_3(
              _lessThanSign_2(_i, 8n),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSign_2(_i, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_factors, _n);
      }, []),
    );
    return _factors;
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\tlet inc = [4L 2L 4L 2L 4L 6L 2L 6L];\n\t\tlet factors = [];\n\t\tlet k = 7L;\n\t\tlet i = 1;\n\t\t{\n\t\t\tdivisible(n, 2L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(2L);\n\t\t\tn := n // 2L\n\t\t};\n\t\t{\n\t\t\tdivisible(n, 3L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(3L);\n\t\t\tn := n // 3L\n\t\t};\n\t\t{\n\t\t\tdivisible(n, 5L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(5L);\n\t\t\tn := n // 5L\n\t\t};\n\t\t{\n\t\t\tk * k <= n\n\t\t}.whileTrue {\n\t\t\tdivisible(n, k).if {\n\t\t\t\tfactors.add!(k);\n\t\t\t\tn := n // k\n\t\t\t} {\n\t\t\t\tk := k + inc[i];\n\t\t\t\ti := (i < 8).if { i + 1 } { 1 }\n\t\t\t}\n\t\t};\n\t\t(n > 1L).ifTrue {\n\t\t\tfactors.add!(n)\n\t\t};\n\t\tfactors\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeFactorsWheel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
    let _factors = [];
    let _k = 7n;
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 3n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 3n);
        return _n = _solidusSolidus_2(_n, 3n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 5n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 5n);
        return _n = _solidusSolidus_2(_n, 5n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _divisible_2(_n, _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_factors, _k);
            return _n = _solidusSolidus_2(_n, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _k = _plusSign_2(_k, _at_2(_inc, _i));
            return _i = _if_3(
              _lessThanSign_2(_i, 8n),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSign_2(_i, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_factors, _n);
      }, []),
    );
    return _factors;
  }, ["self"]),
  "{ :self |\n\t\tlet n = Integer(self);\n\t\tlet inc = [4L 2L 4L 2L 4L 6L 2L 6L];\n\t\tlet factors = [];\n\t\tlet k = 7L;\n\t\tlet i = 1;\n\t\t{\n\t\t\tdivisible(n, 2L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(2L);\n\t\t\tn := n // 2L\n\t\t};\n\t\t{\n\t\t\tdivisible(n, 3L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(3L);\n\t\t\tn := n // 3L\n\t\t};\n\t\t{\n\t\t\tdivisible(n, 5L)\n\t\t}.whileTrue {\n\t\t\tfactors.add!(5L);\n\t\t\tn := n // 5L\n\t\t};\n\t\t{\n\t\t\tk * k <= n\n\t\t}.whileTrue {\n\t\t\tdivisible(n, k).if {\n\t\t\t\tfactors.add!(k);\n\t\t\t\tn := n // k\n\t\t\t} {\n\t\t\t\tk := k + inc[i];\n\t\t\t\ti := (i < 8).if { i + 1 } { 1 }\n\t\t\t}\n\t\t};\n\t\t(n > 1L).ifTrue {\n\t\t\tfactors.add!(n)\n\t\t};\n\t\tfactors\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeGap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_prime_1(_plusSign_2(_self, 1n)), _prime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t(self + 1).prime - self.prime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeGap",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_prime_1(_plusSign_2(_self, 1n)), _prime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t(self + 1).prime - self.prime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_uncheckedPrimeFactors_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2).if {\n\t\t\t0\n\t\t} {\n\t\t\tself.uncheckedPrimeFactors.max\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_uncheckedPrimeFactors_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 2).if {\n\t\t\t0\n\t\t} {\n\t\t\tself.uncheckedPrimeFactors.max\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeNu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_valuesAndCounts_1(_primeFactorization_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.valuesAndCounts.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeNu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_valuesAndCounts_1(_primeFactorization_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactorization.valuesAndCounts.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeOmega",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_primeFactors_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeOmega",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_primeFactors_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primePi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _wheelSieveDo_2(
      _floor_1(_self),
      sl.annotateFunction(function (_unusedItem) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["unusedItem"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = 0L;\n\t\tself.floor.wheelSieveDo { :unusedItem |\n\t\t\tanswer := answer + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primePi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _wheelSieveDo_2(
      _floor_1(_self),
      sl.annotateFunction(function (_unusedItem) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["unusedItem"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = 0L;\n\t\tself.floor.wheelSieveDo { :unusedItem |\n\t\t\tanswer := answer + 1L\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeSignature",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sort_2(_column_2(_factorInteger_1(_self), 2n), _isGreater_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\t[]\n\t\t} {\n\t\t\tself.factorInteger.column(2).sort(isGreater/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeSignature",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sort_2(_column_2(_factorInteger_1(_self), 2n), _isGreater_2);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\t[]\n\t\t} {\n\t\t\tself.factorInteger.column(2).sort(isGreater/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primesBetween",
  ["iMin", "iMax"],
  sl.annotateFunction(function (_iMin, _iMax) {
    /* Statements */
    let _startIndex = _if_3(
      _isPrime_1(_iMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_iMin);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_nextPrime_1(_iMin));
      }, []),
    );
    return _copyFromTo_3(
      _cachedPrimesList_1(_system),
      _startIndex,
      _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_iMax)), 1n),
    );
  }, ["iMin", "iMax"]),
  "{ :iMin :iMax |\n\t\tlet startIndex = iMin.isPrime.if {\n\t\t\tiMin.indexOfPrime\n\t\t} {\n\t\t\tiMin.nextPrime.indexOfPrime\n\t\t};\n\t\tsystem.cachedPrimesList.copyFromTo(\n\t\t\tstartIndex,\n\t\t\tiMax.nextPrime.indexOfPrime - 1L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primesBetween",
  ["iMin", "iMax"],
  sl.annotateFunction(function (_iMin, _iMax) {
    /* Statements */
    let _startIndex = _if_3(
      _isPrime_1(_iMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_iMin);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_nextPrime_1(_iMin));
      }, []),
    );
    return _copyFromTo_3(
      _cachedPrimesList_1(_system),
      _startIndex,
      _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_iMax)), 1n),
    );
  }, ["iMin", "iMax"]),
  "{ :iMin :iMax |\n\t\tlet startIndex = iMin.isPrime.if {\n\t\t\tiMin.indexOfPrime\n\t\t} {\n\t\t\tiMin.nextPrime.indexOfPrime\n\t\t};\n\t\tsystem.cachedPrimesList.copyFromTo(\n\t\t\tstartIndex,\n\t\t\tiMax.nextPrime.indexOfPrime - 1L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primesList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _take_2(_cachedPrimesListExtendedToIndex_2(_system, _self), _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.cachedPrimesListExtendedToIndex(self)\n\t\t.take(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primesList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _take_2(_cachedPrimesListExtendedToIndex_2(_system, _self), _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.cachedPrimesListExtendedToIndex(self)\n\t\t.take(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primesUpTo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _nextPrime_1(_self);
    let _b = _hyphenMinus_2(_indexOfPrime_1(_a), 1n);
    let _c = _cachedPrimesList_1(_system);
    return _copyFromTo_3(_c, 1n, _b);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.nextPrime;\n\t\tlet b = a.indexOfPrime - 1L;\n\t\tlet c = system.cachedPrimesList;\n\t\tc.copyFromTo(1,\tb)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primesUpTo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _nextPrime_1(_self);
    let _b = _hyphenMinus_2(_indexOfPrime_1(_a), 1n);
    let _c = _cachedPrimesList_1(_system);
    return _copyFromTo_3(_c, 1n, _b);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.nextPrime;\n\t\tlet b = a.indexOfPrime - 1L;\n\t\tlet c = system.cachedPrimesList;\n\t\tc.copyFromTo(1,\tb)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primesUpToDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _k = _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_self)), 1n);
    let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _k);
    return _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_1(_at_2(_primesList, _index));
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet k = self.nextPrime.indexOfPrime - 1L;\n\t\tlet primesList = system.cachedPrimesListExtendedToIndex(k);\n\t\t1L.toDo(k) { :index |\n\t\t\taBlock(primesList[index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primesUpToDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _k = _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_self)), 1n);
    let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _k);
    return _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aBlock_1(_at_2(_primesList, _index));
      }, ["index"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet k = self.nextPrime.indexOfPrime - 1L;\n\t\tlet primesList = system.cachedPrimesListExtendedToIndex(k);\n\t\t1L.toDo(k) { :index |\n\t\t\taBlock(primesList[index])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primitiveRootList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _e = _eulerPhi_1(_n);
    let _p = _primeFactors_1(_e);
    return _select_2(
      _select_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_g) {
          /* Statements */
          return _isCoprime_2(_g, _n);
        }, ["g"]),
      ),
      sl.annotateFunction(function (_g) {
        /* Statements */
        return _allSatisfy_2(
          _collect_2(
            _p,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _powerMod_3(_g, _solidus_2(_e, _i), _n);
            }, ["i"]),
          ),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _greaterThanSign_2(_m, 1n);
          }, ["m"]),
        );
      }, ["g"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet e = n.eulerPhi;\n\t\tlet p = e.primeFactors;\n\t\t1L.to(n - 1L).select { :g |\n\t\t\tg.isCoprime(n)\n\t\t}.select { :g |\n\t\t\tp.collect { :i |\n\t\t\t\tg.powerMod(e / i, n)\n\t\t\t}.allSatisfy { :m |\n\t\t\t\tm > 1L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primitiveRootList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _e = _eulerPhi_1(_n);
    let _p = _primeFactors_1(_e);
    return _select_2(
      _select_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_g) {
          /* Statements */
          return _isCoprime_2(_g, _n);
        }, ["g"]),
      ),
      sl.annotateFunction(function (_g) {
        /* Statements */
        return _allSatisfy_2(
          _collect_2(
            _p,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _powerMod_3(_g, _solidus_2(_e, _i), _n);
            }, ["i"]),
          ),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _greaterThanSign_2(_m, 1n);
          }, ["m"]),
        );
      }, ["g"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tlet e = n.eulerPhi;\n\t\tlet p = e.primeFactors;\n\t\t1L.to(n - 1L).select { :g |\n\t\t\tg.isCoprime(n)\n\t\t}.select { :g |\n\t\t\tp.collect { :i |\n\t\t\t\tg.powerMod(e / i, n)\n\t\t\t}.allSatisfy { :m |\n\t\t\t\tm > 1L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_2(_to_2(1n, _n), _prime_1);
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).product(prime/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_2(_to_2(1n, _n), _prime_1);
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).product(prime/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "radical",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_primeDivisors_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.primeDivisors.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "radical",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_primeDivisors_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.primeDivisors.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfAtkin",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _sieveOfAtkinDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
  "{ :limit |\n\t\tlet p = [];\n\t\tlimit.sieveOfAtkinDo { :i |\n\t\t\tp.add!(i)\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfAtkin",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _sieveOfAtkinDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
  "{ :limit |\n\t\tlet p = [];\n\t\tlimit.sieveOfAtkinDo { :i |\n\t\t\tp.add!(i)\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfAtkinDo",
  ["limit", "aBlock/1"],
  sl.annotateFunction(function (_limit, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _limit, _aBlock_1",
    ); /* Statements */
    let _a = _List_2(_plusSign_2(_limit, 1n), false);
    let _k = _integerSquareRoot_1(_limit);
    _ifTrue_2(
      _greaterThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 2n, true);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_limit, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 3n, true);
      }, []),
    );
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_y) {
            /* Statements */
            let _n = _plusSign_2(
              _asterisk_2(_asterisk_2(4n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _verticalLine_2(
                    _equalsSign_2(_percentSign_2(_n, 12n), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 5n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _plusSign_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_percentSign_2(_n, 12n), 7n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _hyphenMinus_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            return _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _lessThanSignEqualsSign_2(_n, _limit),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 11n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
          }, ["y"]),
        );
      }, ["x"]),
    );
    _toDo_3(
      5n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _toByDo_4(
              _asterisk_2(_i, _i),
              _limit,
              _asterisk_2(_i, _i),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(_a, _j, false);
              }, ["j"]),
            );
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      2n,
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_1(_i);
          }, []),
        );
      }, ["i"]),
    );
    return null;
  }, ["limit", "aBlock/1"]),
  "{ :limit :aBlock/1 |\n\t\tlet a = List(limit + 1, false);\n\t\tlet k = limit.integerSquareRoot;\n\t\t(limit > 2).ifTrue {\n\t\t\ta[2] := true\n\t\t};\n\t\t(limit > 3).ifTrue {\n\t\t\ta[3] := true\n\t\t};\n\t\t1.toDo(k) { :x |\n\t\t\t1.toDo(k) { :y |\n\t\t\t\tlet n = (4 * x * x) + (y * y);\n\t\t\t\t(n <= limit & { n % 12 = 1 | { n % 12 = 5 } }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t};\n\t\t\t\tn := (3 * x * x) + (y * y);\n\t\t\t\t(n <= limit & { n % 12 = 7 }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t};\n\t\t\t\tn := (3 * x * x) - (y * y);\n\t\t\t\t(x > y & { n <= limit & { n % 12 = 11 } }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t5.toDo(k) { :i |\n\t\t\ta[i].ifTrue {\n\t\t\t\t(i * i).toByDo(limit, i * i) { :j |\n\t\t\t\t\ta[j] := false\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t2.toDo(limit) { :i |\n\t\t\ta[i].ifTrue {\n\t\t\t\taBlock(i)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfAtkinDo",
  ["limit", "aBlock/1"],
  sl.annotateFunction(function (_limit, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _limit, _aBlock_1",
    ); /* Statements */
    let _a = _List_2(_plusSign_2(_limit, 1n), false);
    let _k = _integerSquareRoot_1(_limit);
    _ifTrue_2(
      _greaterThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 2n, true);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_limit, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 3n, true);
      }, []),
    );
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_y) {
            /* Statements */
            let _n = _plusSign_2(
              _asterisk_2(_asterisk_2(4n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _verticalLine_2(
                    _equalsSign_2(_percentSign_2(_n, 12n), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 5n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _plusSign_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_percentSign_2(_n, 12n), 7n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _hyphenMinus_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            return _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _lessThanSignEqualsSign_2(_n, _limit),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 11n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
          }, ["y"]),
        );
      }, ["x"]),
    );
    _toDo_3(
      5n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _toByDo_4(
              _asterisk_2(_i, _i),
              _limit,
              _asterisk_2(_i, _i),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(_a, _j, false);
              }, ["j"]),
            );
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      2n,
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_1(_i);
          }, []),
        );
      }, ["i"]),
    );
    return null;
  }, ["limit", "aBlock/1"]),
  "{ :limit :aBlock/1 |\n\t\tlet a = List(limit + 1, false);\n\t\tlet k = limit.integerSquareRoot;\n\t\t(limit > 2).ifTrue {\n\t\t\ta[2] := true\n\t\t};\n\t\t(limit > 3).ifTrue {\n\t\t\ta[3] := true\n\t\t};\n\t\t1.toDo(k) { :x |\n\t\t\t1.toDo(k) { :y |\n\t\t\t\tlet n = (4 * x * x) + (y * y);\n\t\t\t\t(n <= limit & { n % 12 = 1 | { n % 12 = 5 } }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t};\n\t\t\t\tn := (3 * x * x) + (y * y);\n\t\t\t\t(n <= limit & { n % 12 = 7 }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t};\n\t\t\t\tn := (3 * x * x) - (y * y);\n\t\t\t\t(x > y & { n <= limit & { n % 12 = 11 } }).ifTrue {\n\t\t\t\t\ta[n] := a[n].not\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t5.toDo(k) { :i |\n\t\t\ta[i].ifTrue {\n\t\t\t\t(i * i).toByDo(limit, i * i) { :j |\n\t\t\t\t\ta[j] := false\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\t2.toDo(limit) { :i |\n\t\t\ta[i].ifTrue {\n\t\t\t\taBlock(i)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfEratosthenes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _sieveOfEratosthenesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.sieveOfEratosthenesDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfEratosthenes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _sieveOfEratosthenesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tself.sieveOfEratosthenesDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfEratosthenesDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _size = _self;
    let _flags = _List_2(_size, true);
    return _toDo_3(
      2n,
      _size,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_flags, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _plusSign_2(_i, _i);
            _aBlock_1(_i);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_k, _size);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_flags, _hyphenMinus_2(_k, 1n), false);
                return _k = _plusSign_2(_k, _i);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet size = self;\n\t\tlet flags = List(size, true);\n\t\t2.toDo(size) { :i |\n\t\t\tflags[i - 1].ifTrue {\n\t\t\t\tlet k = i + i;\n\t\t\t\taBlock(i);\n\t\t\t\t{\n\t\t\t\t\tk <= size\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tflags[k - 1] := false;\n\t\t\t\t\tk := k + i\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfEratosthenesDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    let _size = _self;
    let _flags = _List_2(_size, true);
    return _toDo_3(
      2n,
      _size,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_flags, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _plusSign_2(_i, _i);
            _aBlock_1(_i);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_k, _size);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_flags, _hyphenMinus_2(_k, 1n), false);
                return _k = _plusSign_2(_k, _i);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tlet size = self;\n\t\tlet flags = List(size, true);\n\t\t2.toDo(size) { :i |\n\t\t\tflags[i - 1].ifTrue {\n\t\t\t\tlet k = i + i;\n\t\t\t\taBlock(i);\n\t\t\t\t{\n\t\t\t\t\tk <= size\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tflags[k - 1] := false;\n\t\t\t\t\tk := k + i\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfPritchard",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _itemAfter_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _plusSign_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemAfter_2, 2, "Initializer: _itemAfter_2");
    let _itemBefore_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _hyphenMinus_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemBefore_2, 2, "Initializer: _itemBefore_2");
    let _extend_3 = sl.annotateFunction(function (_c, _m, _n) {
      /* Statements */
      let _w = 1n;
      let _x = _plusSign_2(_m, 1n);
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _addInPlace_2(_c, _x);
          _w = _itemAfter_2(_c, _w);
          return _x = _plusSign_2(_m, _w);
        }, []),
      );
    }, ["c", "m", "n"]);
    sl.splArityCheck(_extend_3, 3, "Initializer: _extend_3");
    let _deleteMultiples_3 = sl.annotateFunction(function (_a, _m, _p) {
      /* Statements */
      let _w = _p;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_asterisk_2(_p, _w), _m);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _w = _itemAfter_2(_a, _w);
        }, []),
      );
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_w, 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _w = _itemBefore_2(_a, _w);
          return _removeInPlace_2(_a, _asterisk_2(_p, _w));
        }, []),
      );
    }, ["a", "m", "p"]);
    sl.splArityCheck(_deleteMultiples_3, 3, "Initializer: _deleteMultiples_3");
    return _if_3(
      _lessThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 1n;
        let _wList = _SortedList_1([1n]);
        let _length = 2n;
        let _p = 3n;
        let _pList = _SortedList_1([2n]);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_square_1(_p), _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _lessThanSign_2(_length, _limit),
              sl.annotateFunction(function () {
                /* Statements */
                let _n = _min_2(_limit, _asterisk_2(_p, _length));
                _extend_3(_wList, _length, _n);
                return _length = _n;
              }, []),
            );
            _deleteMultiples_3(_wList, _length, _p);
            _addInPlace_2(_pList, _p);
            _k = _plusSign_2(_k, 1n);
            return _p = _itemAfter_2(_wList, 1n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_length, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _extend_3(_wList, _length, _limit);
          }, []),
        );
        _addAllInPlace_2(_pList, _wList);
        _removeInPlace_2(_pList, 1n);
        return _collection_1(_pList);
      }, []),
    );
  }, ["limit"]),
  "{ :limit |\n\t\tlet itemAfter = { :c :x |\n\t\t\tlet i = c.indexOf(x);\n\t\t\tc[i + 1]\n\t\t};\n\t\tlet itemBefore = { :c :x |\n\t\t\tlet i = c.indexOf(x);\n\t\t\tc[i - 1]\n\t\t};\n\t\tlet extend = { :c :m :n |\n\t\t\tlet w = 1;\n\t\t\tlet x = m + 1;\n\t\t\t{ x <= n }.whileTrue {\n\t\t\t\tc.add!(x);\n\t\t\t\tw := c.itemAfter(w);\n\t\t\t\tx := m + w\n\t\t\t}\n\t\t};\n\t\tlet deleteMultiples = { :a :m :p |\n\t\t\tlet w = p;\n\t\t\t{ p * w <= m }.whileTrue {\n\t\t\t\tw := a.itemAfter(w)\n\t\t\t};\n\t\t\t{ w > 1 }.whileTrue {\n\t\t\t\tw := a.itemBefore(w);\n\t\t\t\ta.remove!(p * w)\n\t\t\t}\n\t\t};\n\t\t(limit < 2).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet k = 1;\n\t\t\tlet wList = SortedList([1]);\n\t\t\tlet length = 2;\n\t\t\tlet p = 3;\n\t\t\tlet pList = SortedList([2]);\n\t\t\t{ p.square <= limit}.whileTrue {\n\t\t\t\t(length < limit).ifTrue {\n\t\t\t\t\tlet n = limit.min(p * length);\n\t\t\t\t\textend(wList, length, n);\n\t\t\t\t\tlength := n\n\t\t\t\t};\n\t\t\t\tdeleteMultiples(wList, length, p);\n\t\t\t\tpList.add!(p);\n\t\t\t\tk := k + 1;\n\t\t\t\tp := wList.itemAfter(1)\n\t\t\t};\n\t\t\t(length < limit).ifTrue {\n\t\t\t\textend(wList, length, limit)\n\t\t\t};\n\t\t\tpList.addAll!(wList);\n\t\t\tpList.remove!(1);\n\t\t\tpList.collection\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfPritchard",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _itemAfter_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _plusSign_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemAfter_2, 2, "Initializer: _itemAfter_2");
    let _itemBefore_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _hyphenMinus_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemBefore_2, 2, "Initializer: _itemBefore_2");
    let _extend_3 = sl.annotateFunction(function (_c, _m, _n) {
      /* Statements */
      let _w = 1n;
      let _x = _plusSign_2(_m, 1n);
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _addInPlace_2(_c, _x);
          _w = _itemAfter_2(_c, _w);
          return _x = _plusSign_2(_m, _w);
        }, []),
      );
    }, ["c", "m", "n"]);
    sl.splArityCheck(_extend_3, 3, "Initializer: _extend_3");
    let _deleteMultiples_3 = sl.annotateFunction(function (_a, _m, _p) {
      /* Statements */
      let _w = _p;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_asterisk_2(_p, _w), _m);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _w = _itemAfter_2(_a, _w);
        }, []),
      );
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_w, 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _w = _itemBefore_2(_a, _w);
          return _removeInPlace_2(_a, _asterisk_2(_p, _w));
        }, []),
      );
    }, ["a", "m", "p"]);
    sl.splArityCheck(_deleteMultiples_3, 3, "Initializer: _deleteMultiples_3");
    return _if_3(
      _lessThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 1n;
        let _wList = _SortedList_1([1n]);
        let _length = 2n;
        let _p = 3n;
        let _pList = _SortedList_1([2n]);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_square_1(_p), _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _lessThanSign_2(_length, _limit),
              sl.annotateFunction(function () {
                /* Statements */
                let _n = _min_2(_limit, _asterisk_2(_p, _length));
                _extend_3(_wList, _length, _n);
                return _length = _n;
              }, []),
            );
            _deleteMultiples_3(_wList, _length, _p);
            _addInPlace_2(_pList, _p);
            _k = _plusSign_2(_k, 1n);
            return _p = _itemAfter_2(_wList, 1n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_length, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _extend_3(_wList, _length, _limit);
          }, []),
        );
        _addAllInPlace_2(_pList, _wList);
        _removeInPlace_2(_pList, 1n);
        return _collection_1(_pList);
      }, []),
    );
  }, ["limit"]),
  "{ :limit |\n\t\tlet itemAfter = { :c :x |\n\t\t\tlet i = c.indexOf(x);\n\t\t\tc[i + 1]\n\t\t};\n\t\tlet itemBefore = { :c :x |\n\t\t\tlet i = c.indexOf(x);\n\t\t\tc[i - 1]\n\t\t};\n\t\tlet extend = { :c :m :n |\n\t\t\tlet w = 1;\n\t\t\tlet x = m + 1;\n\t\t\t{ x <= n }.whileTrue {\n\t\t\t\tc.add!(x);\n\t\t\t\tw := c.itemAfter(w);\n\t\t\t\tx := m + w\n\t\t\t}\n\t\t};\n\t\tlet deleteMultiples = { :a :m :p |\n\t\t\tlet w = p;\n\t\t\t{ p * w <= m }.whileTrue {\n\t\t\t\tw := a.itemAfter(w)\n\t\t\t};\n\t\t\t{ w > 1 }.whileTrue {\n\t\t\t\tw := a.itemBefore(w);\n\t\t\t\ta.remove!(p * w)\n\t\t\t}\n\t\t};\n\t\t(limit < 2).if {\n\t\t\t[]\n\t\t} {\n\t\t\tlet k = 1;\n\t\t\tlet wList = SortedList([1]);\n\t\t\tlet length = 2;\n\t\t\tlet p = 3;\n\t\t\tlet pList = SortedList([2]);\n\t\t\t{ p.square <= limit}.whileTrue {\n\t\t\t\t(length < limit).ifTrue {\n\t\t\t\t\tlet n = limit.min(p * length);\n\t\t\t\t\textend(wList, length, n);\n\t\t\t\t\tlength := n\n\t\t\t\t};\n\t\t\t\tdeleteMultiples(wList, length, p);\n\t\t\t\tpList.add!(p);\n\t\t\t\tk := k + 1;\n\t\t\t\tp := wList.itemAfter(1)\n\t\t\t};\n\t\t\t(length < limit).ifTrue {\n\t\t\t\textend(wList, length, limit)\n\t\t\t};\n\t\t\tpList.addAll!(wList);\n\t\t\tpList.remove!(1);\n\t\t\tpList.collection\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "sieveOfSundaram",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _plusSign_2(_solidusSolidus_2(_hyphenMinus_2(_n, 3n), 2n), 1n);
    let _z = _List_2(_k, true);
    let _m = _plusSign_2(
      _solidusSolidus_2(_hyphenMinus_2(_integerSquareRoot_1(_n), 3n), 2n),
      1n,
    );
    let _a = [2n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _plusSign_2(_asterisk_2(2n, _i), 3n);
        let _s = _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(_p, _p), 3n), 2n);
        return _toByDo_4(
          _s,
          _hyphenMinus_2(_k, 1n),
          _p,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_z, _plusSign_2(_j, 1n), false);
          }, ["j"]),
        );
      }, ["i"]),
    );
    _withIndexDo_2(
      _z,
      sl.annotateFunction(function (_b, _i) {
        /* Statements */
        return _ifTrue_2(
          _b,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _a,
              _plusSign_2(_asterisk_2(_hyphenMinus_2(_i, 1n), 2n), 3n),
            );
          }, []),
        );
      }, ["b", "i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet k = (n - 3) // 2 + 1;\n\t\tlet z = List(k, true);\n\t\tlet m = (integerSquareRoot(n) - 3) // 2 + 1;\n\t\tlet a = [2];\n\t\t0.toDo(m - 1) { :i |\n\t\t\tlet p = 2 * i + 3;\n\t\t\tlet s = ((p * p) - 3) // 2;\n\t\t\ts.toByDo(k - 1, p) { :j |\n\t\t\t\tz[j + 1] := false\n\t\t\t}\n\t\t};\n\t\tz.withIndexDo { :b :i |\n\t\t\tb.ifTrue {\n\t\t\t\ta.add!(i - 1 * 2 + 3)\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "sieveOfSundaram",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _plusSign_2(_solidusSolidus_2(_hyphenMinus_2(_n, 3n), 2n), 1n);
    let _z = _List_2(_k, true);
    let _m = _plusSign_2(
      _solidusSolidus_2(_hyphenMinus_2(_integerSquareRoot_1(_n), 3n), 2n),
      1n,
    );
    let _a = [2n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _plusSign_2(_asterisk_2(2n, _i), 3n);
        let _s = _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(_p, _p), 3n), 2n);
        return _toByDo_4(
          _s,
          _hyphenMinus_2(_k, 1n),
          _p,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_z, _plusSign_2(_j, 1n), false);
          }, ["j"]),
        );
      }, ["i"]),
    );
    _withIndexDo_2(
      _z,
      sl.annotateFunction(function (_b, _i) {
        /* Statements */
        return _ifTrue_2(
          _b,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _a,
              _plusSign_2(_asterisk_2(_hyphenMinus_2(_i, 1n), 2n), 3n),
            );
          }, []),
        );
      }, ["b", "i"]),
    );
    return _a;
  }, ["n"]),
  "{ :n |\n\t\tlet k = (n - 3) // 2 + 1;\n\t\tlet z = List(k, true);\n\t\tlet m = (integerSquareRoot(n) - 3) // 2 + 1;\n\t\tlet a = [2];\n\t\t0.toDo(m - 1) { :i |\n\t\t\tlet p = 2 * i + 3;\n\t\t\tlet s = ((p * p) - 3) // 2;\n\t\t\ts.toByDo(k - 1, p) { :j |\n\t\t\t\tz[j + 1] := false\n\t\t\t}\n\t\t};\n\t\tz.withIndexDo { :b :i |\n\t\t\tb.ifTrue {\n\t\t\t\ta.add!(i - 1 * 2 + 3)\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "uncheckedPrimeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _index = 1n;
      let _k = _Integer_1(_self);
      let _answer = [];
      _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        let _p = _prime_1(_index);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_percentSign_2(_k, _p), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _p);
            _k = _solidusSolidus_2(_k, _p);
            return _ifTrue_2(
              _isOne_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_answer);
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_square_1(_p), _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _k);
            return _return_1(_answer);
          }, []),
        );
        return _index = _plusSign_2(_index, 1n);
      }, []));
      return _answer;
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\twithReturn { :return/1 |\n\t\t\tlet index = 1L;\n\t\t\tlet k = Integer(self);\n\t\t\tlet answer = [];\n\t\t\t{\n\t\t\t\tlet p = index.prime;\n\t\t\t\t{\n\t\t\t\t\tk % p = 0\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tanswer.add!(p);\n\t\t\t\t\tk := k // p;\n\t\t\t\t\tk.isOne.ifTrue {\n\t\t\t\t\t\tanswer.return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\t(p.square > k).ifTrue {\n\t\t\t\t\tanswer.add!(k);\n\t\t\t\t\tanswer.return\n\t\t\t\t};\n\t\t\t\tindex := index + 1\n\t\t\t}.repeatForever;\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "uncheckedPrimeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _index = 1n;
      let _k = _Integer_1(_self);
      let _answer = [];
      _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        let _p = _prime_1(_index);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_percentSign_2(_k, _p), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _p);
            _k = _solidusSolidus_2(_k, _p);
            return _ifTrue_2(
              _isOne_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_answer);
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_square_1(_p), _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _k);
            return _return_1(_answer);
          }, []),
        );
        return _index = _plusSign_2(_index, 1n);
      }, []));
      return _answer;
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\twithReturn { :return/1 |\n\t\t\tlet index = 1L;\n\t\t\tlet k = Integer(self);\n\t\t\tlet answer = [];\n\t\t\t{\n\t\t\t\tlet p = index.prime;\n\t\t\t\t{\n\t\t\t\t\tk % p = 0\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tanswer.add!(p);\n\t\t\t\t\tk := k // p;\n\t\t\t\t\tk.isOne.ifTrue {\n\t\t\t\t\t\tanswer.return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\t(p.square > k).ifTrue {\n\t\t\t\t\tanswer.add!(k);\n\t\t\t\t\tanswer.return\n\t\t\t\t};\n\t\t\t\tindex := index + 1\n\t\t\t}.repeatForever;\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "wheelSieve",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _wheelSieveDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
  "{ :limit |\n\t\tlet p = [];\n\t\tlimit.wheelSieveDo { :i |\n\t\t\tp.add!(i)\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "wheelSieve",
  ["limit"],
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _wheelSieveDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
  "{ :limit |\n\t\tlet p = [];\n\t\tlimit.wheelSieveDo { :i |\n\t\t\tp.add!(i)\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "wheelSieveDo",
  ["limit", "aBlock/1"],
  sl.annotateFunction(function (_limit, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _limit, _aBlock_1",
    ); /* Statements */
    return _ifTrue_2(
      _greaterThanSignEqualsSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _List_2(_plusSign_2(_limit, 1n), false);
        let _k = 9n;
        let _p1 = 11n;
        let _p2 = 121n;
        let _z = [
          2n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          6n,
          6n,
          2n,
          6n,
          4n,
          2n,
          6n,
          4n,
          6n,
          8n,
          4n,
          2n,
          4n,
          2n,
          4n,
          8n,
          6n,
          4n,
          6n,
          2n,
          4n,
          6n,
          2n,
          6n,
          6n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          2n,
          10n,
          2n,
          10n,
        ];
        let _w = 0n;
        let _j = 3n;
        _putInPlace_3(_c, 1n, true);
        _putInPlace_3(_c, 2n, true);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 6n);
          }, []),
        );
        _k = 25n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 10n);
          }, []),
        );
        _k = 49n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 14n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_p2, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _i = _p2;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_i, _limit);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_c, _plusSign_2(_i, 1n), true);
                return _i = _plusSign_2(_i, _asterisk_2(2n, _p1));
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ok;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _p1 = _plusSign_2(_p1, _at_2(_z, _plusSign_2(_w, 1n)));
                _w = _percentSign_2(_plusSign_2(_w, 1n), 48n);
                return _ok = _at_2(_c, _plusSign_2(_p1, 1n));
              }, []),
            );
            return _p2 = _asterisk_2(_p1, _p1);
          }, []),
        );
        _aBlock_1(2n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifFalse_2(
              _at_2(_c, _plusSign_2(_j, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aBlock_1(_j);
              }, []),
            );
            return _j = _plusSign_2(_j, 2n);
          }, []),
        );
        return null;
      }, []),
    );
  }, ["limit", "aBlock/1"]),
  "{ :limit :aBlock/1 |\n\t\t(limit >= 2L).ifTrue {\n\t\t\tlet c = List(limit + 1L, false);\n\t\t\tlet k = 9L;\n\t\t\tlet p1 = 11L;\n\t\t\tlet p2 = 121L;\n\t\t\t/* First differences of 11-rough numbers: not divisible by 2, 3, 5 or 7. https://oeis.org/A049296 */\n\t\t\tlet z = [2L 4L 2L 4L 6L 2L 6L 4L 2L 4L 6L 6L 2L 6L 4L 2L 6L 4L 6L 8L 4L 2L 4L 2L 4L 8L 6L 4L 6L 2L 4L 6L 2L 6L 6L 4L 2L 4L 6L 2L 6L 4L 2L 4L 2L 10L 2L 10L];\n\t\t\tlet w = 0L;\n\t\t\tlet j = 3L;\n\t\t\tc[1] := true;\n\t\t\tc[2] := true;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 6L\n\t\t\t};\n\t\t\tk := 25L;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 10L\n\t\t\t};\n\t\t\tk := 49L;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 14L\n\t\t\t};\n\t\t\t{\n\t\t\t\tp2 <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tlet i = p2;\n\t\t\t\tlet ok = true;\n\t\t\t\t{\n\t\t\t\t\ti <= limit\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tc[i + 1L] := true;\n\t\t\t\t\ti := i + (2L * p1)\n\t\t\t\t};\n\t\t\t\t{\n\t\t\t\t\tok\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tp1 := p1 + z[w + 1L];\n\t\t\t\t\tw := (w + 1L) % 48L;\n\t\t\t\t\tok := c[p1 + 1L]\n\t\t\t\t};\n\t\t\t\tp2 := p1 * p1\n\t\t\t};\n\t\t\taBlock(2L);\n\t\t\t{\n\t\t\t\tj <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[j + 1L].ifFalse {\n\t\t\t\t\taBlock(j)\n\t\t\t\t};\n\t\t\t\tj := j + 2L\n\t\t\t};\n\t\t\tnil\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "wheelSieveDo",
  ["limit", "aBlock/1"],
  sl.annotateFunction(function (_limit, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _limit, _aBlock_1",
    ); /* Statements */
    return _ifTrue_2(
      _greaterThanSignEqualsSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _List_2(_plusSign_2(_limit, 1n), false);
        let _k = 9n;
        let _p1 = 11n;
        let _p2 = 121n;
        let _z = [
          2n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          6n,
          6n,
          2n,
          6n,
          4n,
          2n,
          6n,
          4n,
          6n,
          8n,
          4n,
          2n,
          4n,
          2n,
          4n,
          8n,
          6n,
          4n,
          6n,
          2n,
          4n,
          6n,
          2n,
          6n,
          6n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          2n,
          10n,
          2n,
          10n,
        ];
        let _w = 0n;
        let _j = 3n;
        _putInPlace_3(_c, 1n, true);
        _putInPlace_3(_c, 2n, true);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 6n);
          }, []),
        );
        _k = 25n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 10n);
          }, []),
        );
        _k = 49n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 14n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_p2, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _i = _p2;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_i, _limit);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_c, _plusSign_2(_i, 1n), true);
                return _i = _plusSign_2(_i, _asterisk_2(2n, _p1));
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ok;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _p1 = _plusSign_2(_p1, _at_2(_z, _plusSign_2(_w, 1n)));
                _w = _percentSign_2(_plusSign_2(_w, 1n), 48n);
                return _ok = _at_2(_c, _plusSign_2(_p1, 1n));
              }, []),
            );
            return _p2 = _asterisk_2(_p1, _p1);
          }, []),
        );
        _aBlock_1(2n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifFalse_2(
              _at_2(_c, _plusSign_2(_j, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aBlock_1(_j);
              }, []),
            );
            return _j = _plusSign_2(_j, 2n);
          }, []),
        );
        return null;
      }, []),
    );
  }, ["limit", "aBlock/1"]),
  "{ :limit :aBlock/1 |\n\t\t(limit >= 2L).ifTrue {\n\t\t\tlet c = List(limit + 1L, false);\n\t\t\tlet k = 9L;\n\t\t\tlet p1 = 11L;\n\t\t\tlet p2 = 121L;\n\t\t\t/* First differences of 11-rough numbers: not divisible by 2, 3, 5 or 7. https://oeis.org/A049296 */\n\t\t\tlet z = [2L 4L 2L 4L 6L 2L 6L 4L 2L 4L 6L 6L 2L 6L 4L 2L 6L 4L 6L 8L 4L 2L 4L 2L 4L 8L 6L 4L 6L 2L 4L 6L 2L 6L 6L 4L 2L 4L 6L 2L 6L 4L 2L 4L 2L 10L 2L 10L];\n\t\t\tlet w = 0L;\n\t\t\tlet j = 3L;\n\t\t\tc[1] := true;\n\t\t\tc[2] := true;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 6L\n\t\t\t};\n\t\t\tk := 25L;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 10L\n\t\t\t};\n\t\t\tk := 49L;\n\t\t\t{\n\t\t\t\tk <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[k + 1L] := true;\n\t\t\t\tk := k + 14L\n\t\t\t};\n\t\t\t{\n\t\t\t\tp2 <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tlet i = p2;\n\t\t\t\tlet ok = true;\n\t\t\t\t{\n\t\t\t\t\ti <= limit\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tc[i + 1L] := true;\n\t\t\t\t\ti := i + (2L * p1)\n\t\t\t\t};\n\t\t\t\t{\n\t\t\t\t\tok\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tp1 := p1 + z[w + 1L];\n\t\t\t\t\tw := (w + 1L) % 48L;\n\t\t\t\t\tok := c[p1 + 1L]\n\t\t\t\t};\n\t\t\t\tp2 := p1 * p1\n\t\t\t};\n\t\t\taBlock(2L);\n\t\t\t{\n\t\t\t\tj <= limit\n\t\t\t}.whileTrue {\n\t\t\t\tc[j + 1L].ifFalse {\n\t\t\t\t\taBlock(j)\n\t\t\t\t};\n\t\t\t\tj := j + 2L\n\t\t\t};\n\t\t\tnil\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Primes",
  "isPrimePower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _primeFactors = _factorInteger_1(_self);
    return _ampersand_2(
      _equalsSign_2(_size_1(_primeFactors), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet primeFactors = self.factorInteger;\n\t\tprimeFactors.size = 1 & {\n\t\t\tprimeFactors[1][1].isPrime\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeExponents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _factorInteger_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_last_1(_p), 2n);
    let _q = _at_2(__SplVar2, 1n);
    let __SplUnused7 = _at_2(__SplVar2, 2n);
    let _m = _matrixToMap_1(_p);
    return _collect_2(
      _primesUpTo_1(_q),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atIfAbsent_3(
          _m,
          _each,
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.factorInteger;\n\t\tlet [q, _] = p.last;\n\t\tlet m = p.matrixToMap;\n\t\tq.primesUpTo.collect { :each |\n\t\t\tm.atIfAbsent(each) {\n\t\t\t\t0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "primeExponents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _factorInteger_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_last_1(_p), 2n);
    let _q = _at_2(__SplVar2, 1n);
    let __SplUnused7 = _at_2(__SplVar2, 2n);
    let _m = _matrixToMap_1(_p);
    return _collect_2(
      _primesUpTo_1(_q),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atIfAbsent_3(
          _m,
          _each,
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.factorInteger;\n\t\tlet [q, _] = p.last;\n\t\tlet m = p.matrixToMap;\n\t\tq.primesUpTo.collect { :each |\n\t\t\tm.atIfAbsent(each) {\n\t\t\t\t0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeExponents",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _factorInteger_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_last_1(_p), 2n);
    let _q = _at_2(__SplVar2, 1n);
    let __SplUnused7 = _at_2(__SplVar2, 2n);
    let _m = _matrixToMap_1(_p);
    return _collect_2(
      _primesUpTo_1(_q),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atIfAbsent_3(
          _m,
          _each,
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.factorInteger;\n\t\tlet [q, _] = p.last;\n\t\tlet m = p.matrixToMap;\n\t\tq.primesUpTo.collect { :each |\n\t\t\tm.atIfAbsent(each) {\n\t\t\t\t0L\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "factorInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    let _a = _factorInteger_1(_n);
    return _if_3(
      _equalsSign_2(_d, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _b = _factorInteger_1(_d);
        _do_2(
          _b,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _putInPlace_3(_each, 2n, _negate_1(_at_2(_each, 2n)));
          }, ["each"]),
        );
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sortByInPlace_2(_plusSignPlusSign_2(_a, _b), _precedes_2);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.numerator;\n\t\tlet d = self.denominator;\n\t\tlet a = n.factorInteger;\n\t\t(d = 1L).if {\n\t\t\ta\n\t\t} {\n\t\t\tlet b = d.factorInteger;\n\t\t\tb.do { :each |\n\t\t\t\teach[2] := each[2].negate\n\t\t\t};\n\t\t\t(n = 1L).if {\n\t\t\t\tb\n\t\t\t} {\n\t\t\t\t(a ++ b).sortBy!(precedes/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "primeFactors",
  ["self", "convention"],
  sl.annotateFunction(function (_self, _convention) {
    /* Statements */
    let _a = _primeFactors_2(_numerator_1(_self), _convention);
    let _b = _collect_2(
      _primeFactors_2(_denominator_1(_self), _convention),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedFraction_2(1n, _each);
      }, ["each"]),
    );
    return _plusSignPlusSign_2(_a, _b);
  }, ["self", "convention"]),
  "{ :self :convention |\n\t\tlet a = self.numerator.primeFactors(convention);\n\t\tlet b = self.denominator.primeFactors(convention).collect { :each |\n\t\t\tuncheckedFraction(1L, each)\n\t\t};\n\t\ta ++ b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "primeFactors",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _primeFactors_2(_self, "Standard");
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors('Standard')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "primeLimit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_2(
      _primeLimit_1(_numerator_1(_self)),
      _primeLimit_1(_denominator_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.primeLimit.max(self.denominator.primeLimit)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "primePi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _primePi_1(_floor_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.floor.primePi\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Primes",
  "gaussianPrimeSpiral",
  ["c", "k", "d"],
  sl.annotateFunction(function (_c, _k, _d) {
    /* Statements */
    let _t = _Dictionary_1([
      _hyphenMinusGreaterThanSign_2(_Complex_2(1.0, 0.0), _Complex_2(0.0, 1.0)),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(0.0, 1.0),
        _Complex_2(-1.0, 0.0),
      ),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(-1.0, 0.0),
        _Complex_2(0.0, -1.0),
      ),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(0.0, -1.0),
        _Complex_2(1.0, 0.0),
      ),
    ]);
    let _z = _plusSign_2(_c, _d);
    let _p = [_c, _z];
    let _i = 1n;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _i = _plusSign_2(_i, 1n);
        _ifTrue_2(
          _isGaussianPrime_1(_z),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_p, _z);
            return _d = _at_2(_t, _d);
          }, []),
        );
        return _z = _plusSign_2(_z, _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_z, _c);
          }, []),
        );
      }, []),
    );
    return [_p, _i];
  }, ["c", "k", "d"]),
  "{ :c :k :d |\n\t\tlet t = Dictionary[\n\t\t\t1J0 -> 0J1,\n\t\t\t0J1 -> -1J0,\n\t\t\t-1J0 -> 0J-1,\n\t\t\t0J-1 -> 1J0\n\t\t];\n\t\tlet z = c + d;\n\t\tlet p = [c, z];\n\t\tlet i = 1;\n\t\t{\n\t\t\ti := i + 1;\n\t\t\tz.isGaussianPrime.ifTrue {\n\t\t\t\tp.add!(z);\n\t\t\t\td := t.at(d)\n\t\t\t};\n\t\t\tz := z + d\n\t\t}.doWhileTrue {\n\t\t\ti < k & {\n\t\t\t\tz != c\n\t\t\t}\n\t\t};\n\t\t[p, i]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Primes",
  "gaussianPrimeSpiral",
  ["c"],
  sl.annotateFunction(function (_c) {
    /* Statements */
    return _gaussianPrimeSpiral_3(_c, 1000000n, _Complex_2(1.0, 0.0));
  }, ["c"]),
  "{ :c |\n\t\tc.gaussianPrimeSpiral(1_000_000, 1J0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Primes",
  "isComposite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isGaussianPrime_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.isGaussianPrime.not\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Primes",
  "isGaussianPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _real_1(_self);
    let _b = _imaginary_1(_self);
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _ampersand_2(
        _isPrime_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_percentSign_2(_n, 4n), 3n);
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _equalsSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_abs_1(_b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_abs_1(_b));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isPrime_1(_abs_1(_a)),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_abs_1(_a));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_plusSign_2(_square_1(_a), _square_1(_b)));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.real;\n\t\tlet b = self.imaginary;\n\t\tlet f = { :n |\n\t\t\tn.isPrime & {\n\t\t\t\t(n % 4) = 3\n\t\t\t}\n\t\t};\n\t\t(a = 0).if {\n\t\t\tb.abs.isPrime & {\n\t\t\t\tf(b.abs)\n\t\t\t}\n\t\t} {\n\t\t\t(b = 0).if {\n\t\t\t\ta.abs.isPrime & {\n\t\t\t\t\tf(a.abs)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(a.square + b.square).isPrime\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Primes",
  "isCoprime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1n,
        _hyphenMinus_2(_size_1(_self), 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _toDo_3(
            _plusSign_2(_i, 1n),
            _size_1(_self),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _ifFalse_2(
                _isCoprime_2(_at_2(_self, _i), _at_2(_self, _j)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      return true;
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(self.size - 1) { :i |\n\t\t\t\t(i + 1).toDo(self.size) { :j |\n\t\t\t\t\tself[i].isCoprime(self[j]).ifFalse {\n\t\t\t\t\t\tfalse.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\ttrue\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Primes",
  "nonPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _nonPrime_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(nonPrime/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Primes",
  "prime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _prime_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(prime/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Primes",
  "primeNu",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _primeNu_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(primeNu/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Primes",
  "primeOmega",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _primeOmega_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(primeOmega/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Primes",
  "ludicArray",
  ["shape"],
  sl.annotateFunction(function (_shape) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    let _l = _solidus_2(_square_1(_asterisk_2(_m, _n)), 2n);
    let _t = _listRange_2(2n, _l);
    let _a = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_size_1(_a), _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _at_2(_t, 1n);
        let _r = _Range_3(1n, _size_1(_t), _k);
        let _u = _rejectIndices_2(_t, _r);
        let _v = _complement_2(_t, _u);
        _addInPlace_2(_a, _first_2(_v, _n));
        return _t = _u;
      }, []),
    );
    return _a;
  }, ["shape"]),
  "{ :shape |\n\t\tlet [m, n] = shape;\n\t\tlet l = (m * n).square / 2;\n\t\tlet t = [2 .. l];\n\t\tlet a = [];\n\t\t{\n\t\t\ta.size <= m\n\t\t}.whileTrue {\n\t\t\tlet k = t[1];\n\t\t\tlet r = Range(1, t.size, k);\n\t\t\tlet u = t.rejectIndices(r);\n\t\t\tlet v = t.complement(u);\n\t\t\ta.add!(v.first(n));\n\t\t\tt := u\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Primes",
  "primesListExtendedToIndex",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _last_1(_self);
    _timesRepeat_2(
      _hyphenMinus_2(_anInteger, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        _p = _nextPrime_1(_p);
        return _addInPlace_2(_self, _p);
      }, []),
    );
    return _p;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet p = self.last;\n\t\t(anInteger - self.size).timesRepeat {\n\t\t\tp := p.nextPrime;\n\t\t\tself.add!(p)\n\t\t};\n\t\tp\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "cachedPrimesList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "primesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _wheelSieve_1(200n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('primesList') {\n\t\t\t200L.wheelSieve\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "cachedPrimesListExtendedToIndex",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _primesList = _cachedPrimesList_1(_self);
    _ifTrue_2(
      _greaterThanSign_2(_anInteger, _size_1(_primesList)),
      sl.annotateFunction(function () {
        /* Statements */
        let _limit = _ceiling_1(_max_1(_primeBounds_1(_anInteger)));
        _primesList = _wheelSieve_1(_limit);
        return _putInPlace_3(_cache_1(_self), "primesList", _primesList);
      }, []),
    );
    return _primesList;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet primesList = self.cachedPrimesList;\n\t\t(anInteger > primesList.size).ifTrue {\n\t\t\tlet limit = anInteger.primeBounds.max.ceiling;\n\t\t\tprimesList := limit.wheelSieve;\n\t\t\tself.cache.put!('primesList', primesList)\n\t\t};\n\t\tprimesList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "cachedPrimesListExtendedToPrime",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _primesList = _cachedPrimesList_1(_self);
    _ifTrue_2(
      _lessThanSign_2(_last_1(_primesList), _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        _primesList = _wheelSieve_1(_anInteger);
        return _putInPlace_3(_cache_1(_self), "primesList", _primesList);
      }, []),
    );
    return _primesList;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet primesList = self.cachedPrimesList;\n\t\t(primesList.last < anInteger).ifTrue {\n\t\t\tprimesList := anInteger.wheelSieve;\n\t\t\tself.cache.put!('primesList', primesList)\n\t\t};\n\t\tprimesList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "isCachedPrime",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _cachedPrimesList_1(_self);
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_last_1(_p), _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _binarySearch_2(_p, _anInteger),
          0n,
        );
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet p = self.cachedPrimesList;\n\t\t(p.last >= anInteger) & {\n\t\t\tp.binarySearch(anInteger) != 0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "isMultipleOfCachedPrime",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _anySatisfy_2(
      _cachedPrimesList_1(_self),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _divisible_2(_anInteger, _p);
      }, ["p"]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.cachedPrimesList.anySatisfy { :p |\n\t\t\tanInteger.divisible(p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Primes",
  "smallPrimes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "smallPrimes",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          2n,
          3n,
          5n,
          7n,
          11n,
          13n,
          17n,
          19n,
          23n,
          29n,
          31n,
          37n,
          41n,
          43n,
          47n,
          53n,
          59n,
          61n,
          67n,
          71n,
          73n,
          79n,
          83n,
          89n,
          97n,
          101n,
          103n,
          107n,
          109n,
          113n,
          127n,
          131n,
          137n,
          139n,
          149n,
          151n,
          157n,
          163n,
          167n,
          173n,
          179n,
          181n,
          191n,
          193n,
          197n,
          199n,
          211n,
        ];
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('smallPrimes') {\n\t\t\t[\n\t\t\t\t2L  3L  5L  7L 11L\n\t\t\t\t13L 17L 19L 23L 29L\n\t\t\t\t31L 37L 41L 43L 47L\n\t\t\t\t53L 59L 61L 67L 71L\n\t\t\t\t73L 79L 83L 89L 97L\n\t\t\t\t101L 103L 107L 109L 113L\n\t\t\t\t127L 131L 137L 139L 149L\n\t\t\t\t151L 157L 163L 167L 173L\n\t\t\t\t179L 181L 191L 193L 197L\n\t\t\t\t199L 211L\n\t\t\t]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@RandomNumberGenerator",
  "Primes",
  "randomPrime",
  ["self", "iMin", "iMax", "shape"],
  sl.annotateFunction(function (_self, _iMin, _iMax, _shape) {
    /* Statements */
    let _list = _primesBetween_2(_iMin, _iMax);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _randomSmallInteger_3(_self, [1n, _size_1(_list)], []);
        return _at_2(_list, _index);
      }, []),
      _shape,
    );
  }, ["self", "iMin", "iMax", "shape"]),
  "{ :self :iMin :iMax :shape |\n\t\tlet list = iMin.primesBetween(iMax);\n\t\t{\n\t\t\tlet index = self.randomSmallInteger([1, list.size], []);\n\t\t\tlist[index]\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "erdosTuranConstruction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isOdd_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isPrime_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _toCollect_3(
          0n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _plusSign_2(
              _asterisk_2(_asterisk_2(2n, _n), _k),
              _powerMod_3(_k, 2n, _n),
            );
          }, ["k"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "erdosTuranConstruction: not odd prime");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn.isOdd & {\n\t\t\t\tn.isPrime\n\t\t\t}\n\t\t).if {\n\t\t\t0.toCollect(n - 1) { :k |\n\t\t\t\t(2 * n * k) + k.powerMod(2, n)\n\t\t\t}\n\t\t} {\n\t\t\tn.error('erdosTuranConstruction: not odd prime')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "erdosTuranConstruction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isOdd_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isPrime_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _toCollect_3(
          0n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _plusSign_2(
              _asterisk_2(_asterisk_2(2n, _n), _k),
              _powerMod_3(_k, 2n, _n),
            );
          }, ["k"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "erdosTuranConstruction: not odd prime");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn.isOdd & {\n\t\t\t\tn.isPrime\n\t\t\t}\n\t\t).if {\n\t\t\t0.toCollect(n - 1) { :k |\n\t\t\t\t(2 * n * k) + k.powerMod(2, n)\n\t\t\t}\n\t\t} {\n\t\t\tn.error('erdosTuranConstruction: not odd prime')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isStrongProbablePrime",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _hyphenMinus_2(_n, 1n);
    let _s = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAnd_2(_d, 1n), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _s = _plusSign_2(_s, 1n);
        return _d = _bitShiftRightUnsigned_2(_d, 1n);
      }, []),
    );
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _x = _powerMod_3(_b, _d, _n);
      _ifTrue_2(
        _verticalLine_2(
          _equalsSign_2(_x, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_x, _hyphenMinus_2(_n, 1n));
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _toDo_3(
        1n,
        _hyphenMinus_2(_s, 1n),
        sl.annotateFunction(function (_r) {
          /* Statements */
          _x = _percentSign_2(_asterisk_2(_x, _x), _n);
          return _if_3(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(_x, _hyphenMinus_2(_n, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
            }, []),
          );
        }, ["r"]),
      );
      return false;
    }, ["return/1"]));
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet d = n - 1;\n\t\tlet s = 0;\n\t\t{\n\t\t\td.bitAnd(1) = 0\n\t\t}.whileTrue {\n\t\t\ts := s + 1;\n\t\t\td := d.bitShiftRightUnsigned(1)\n\t\t};\n\t\twithReturn { :return/1 |\n\t\t\tlet x = powerMod(b, d, n);\n\t\t\t(x = 1 | { x = (n - 1) }).ifTrue {\n\t\t\t\ttrue.return\n\t\t\t};\n\t\t\t1.toDo(s - 1) { :r |\n\t\t\t\tx := (x * x) % n;\n\t\t\t\t(x = 1).if {\n\t\t\t\t\tfalse.return\n\t\t\t\t} {\n\t\t\t\t\t(x = (n - 1)).ifTrue {\n\t\t\t\t\t\ttrue.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isStrongProbablePrime",
  ["n", "b"],
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _hyphenMinus_2(_n, 1n);
    let _s = 0n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAnd_2(_d, 1n), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _s = _plusSign_2(_s, 1n);
        return _d = _bitShiftRightUnsigned_2(_d, 1n);
      }, []),
    );
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _x = _powerMod_3(_b, _d, _n);
      _ifTrue_2(
        _verticalLine_2(
          _equalsSign_2(_x, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_x, _hyphenMinus_2(_n, 1n));
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _toDo_3(
        1n,
        _hyphenMinus_2(_s, 1n),
        sl.annotateFunction(function (_r) {
          /* Statements */
          _x = _percentSign_2(_asterisk_2(_x, _x), _n);
          return _if_3(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(_x, _hyphenMinus_2(_n, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
            }, []),
          );
        }, ["r"]),
      );
      return false;
    }, ["return/1"]));
  }, ["n", "b"]),
  "{ :n :b |\n\t\tlet d = n - 1;\n\t\tlet s = 0;\n\t\t{\n\t\t\td.bitAnd(1) = 0\n\t\t}.whileTrue {\n\t\t\ts := s + 1;\n\t\t\td := d.bitShiftRightUnsigned(1)\n\t\t};\n\t\twithReturn { :return/1 |\n\t\t\tlet x = powerMod(b, d, n);\n\t\t\t(x = 1 | { x = (n - 1) }).ifTrue {\n\t\t\t\ttrue.return\n\t\t\t};\n\t\t\t1.toDo(s - 1) { :r |\n\t\t\t\tx := (x * x) % n;\n\t\t\t\t(x = 1).if {\n\t\t\t\t\tfalse.return\n\t\t\t\t} {\n\t\t\t\t\t(x = (n - 1)).ifTrue {\n\t\t\t\t\t\ttrue.return\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isStrongProbablePrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isStrongProbablePrime_2(_n, 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.isStrongProbablePrime(2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isStrongProbablePrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isStrongProbablePrime_2(_n, 2n);
  }, ["n"]),
  "{ :n |\n\t\tn.isStrongProbablePrime(2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "optimalGolombRulers",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _table = [
      _hyphenMinusGreaterThanSign_2([1n, 0n], [0n]),
      _hyphenMinusGreaterThanSign_2([2n, 1n], [0n, 1n]),
      _hyphenMinusGreaterThanSign_2([3n, 3n], [0n, 1n, 3n]),
      _hyphenMinusGreaterThanSign_2([4n, 6n], [0n, 1n, 4n, 6n]),
      _hyphenMinusGreaterThanSign_2([5n, 11n], [[0n, 1n, 4n, 9n, 11n], [
        0n,
        2n,
        7n,
        8n,
        11n,
      ]]),
      _hyphenMinusGreaterThanSign_2([6n, 17n], [
        [0n, 1n, 4n, 10n, 12n, 17n],
        [0n, 1n, 4n, 10n, 15n, 17n],
        [0n, 1n, 8n, 11n, 13n, 17n],
        [0n, 1n, 8n, 12n, 14n, 17n],
      ]),
      _hyphenMinusGreaterThanSign_2([7n, 25n], [
        [0n, 1n, 4n, 10n, 18n, 23n, 25n],
        [0n, 1n, 7n, 11n, 20n, 23n, 25n],
        [0n, 1n, 11n, 16n, 19n, 23n, 25n],
        [0n, 2n, 3n, 10n, 16n, 21n, 25n],
        [0n, 2n, 7n, 13n, 21n, 22n, 25n],
      ]),
      _hyphenMinusGreaterThanSign_2([8n, 34n], [
        0n,
        1n,
        4n,
        9n,
        15n,
        22n,
        32n,
        34n,
      ]),
      _hyphenMinusGreaterThanSign_2([9n, 44n], [
        0n,
        1n,
        5n,
        12n,
        25n,
        27n,
        35n,
        41n,
        44n,
      ]),
      _hyphenMinusGreaterThanSign_2([10n, 55n], [
        0n,
        1n,
        6n,
        10n,
        23n,
        26n,
        34n,
        41n,
        53n,
        55n,
      ]),
      _hyphenMinusGreaterThanSign_2([11n, 72n], [[
        0n,
        1n,
        4n,
        13n,
        28n,
        33n,
        47n,
        54n,
        64n,
        70n,
        72n,
      ], [0n, 1n, 9n, 19n, 24n, 31n, 52n, 56n, 58n, 69n, 72n]]),
      _hyphenMinusGreaterThanSign_2([12n, 85n], [
        0n,
        2n,
        6n,
        24n,
        29n,
        40n,
        43n,
        55n,
        68n,
        75n,
        76n,
        85n,
      ]),
      _hyphenMinusGreaterThanSign_2([13n, 106n], [
        0n,
        2n,
        5n,
        25n,
        37n,
        43n,
        59n,
        70n,
        85n,
        89n,
        98n,
        99n,
        106n,
      ]),
      _hyphenMinusGreaterThanSign_2([14n, 127n], [
        0n,
        4n,
        6n,
        20n,
        35n,
        52n,
        59n,
        77n,
        78n,
        86n,
        89n,
        99n,
        122n,
        127n,
      ]),
      _hyphenMinusGreaterThanSign_2([15n, 151n], [
        0n,
        4n,
        20n,
        30n,
        57n,
        59n,
        62n,
        76n,
        100n,
        111n,
        123n,
        136n,
        144n,
        145n,
        151n,
      ]),
      _hyphenMinusGreaterThanSign_2([16n, 177n], [
        0n,
        1n,
        4n,
        11n,
        26n,
        32n,
        56n,
        68n,
        76n,
        115n,
        117n,
        134n,
        150n,
        163n,
        168n,
        177n,
      ]),
      _hyphenMinusGreaterThanSign_2([17n, 199n], [
        0n,
        5n,
        7n,
        17n,
        52n,
        56n,
        67n,
        80n,
        81n,
        100n,
        122n,
        138n,
        159n,
        165n,
        168n,
        191n,
        199n,
      ]),
      _hyphenMinusGreaterThanSign_2([18n, 216n], [
        0n,
        2n,
        10n,
        22n,
        53n,
        56n,
        82n,
        83n,
        89n,
        98n,
        130n,
        148n,
        153n,
        167n,
        188n,
        192n,
        205n,
        216n,
      ]),
      _hyphenMinusGreaterThanSign_2([19n, 246n], [
        0n,
        1n,
        6n,
        25n,
        32n,
        72n,
        100n,
        108n,
        120n,
        130n,
        153n,
        169n,
        187n,
        190n,
        204n,
        231n,
        233n,
        242n,
        246n,
      ]),
      _hyphenMinusGreaterThanSign_2([20n, 283n], [
        0n,
        1n,
        8n,
        11n,
        68n,
        77n,
        94n,
        116n,
        121n,
        156n,
        158n,
        179n,
        194n,
        208n,
        212n,
        228n,
        240n,
        253n,
        259n,
        283n,
      ]),
      _hyphenMinusGreaterThanSign_2([21n, 333n], [
        0n,
        2n,
        24n,
        56n,
        77n,
        82n,
        83n,
        95n,
        129n,
        144n,
        179n,
        186n,
        195n,
        255n,
        265n,
        285n,
        293n,
        296n,
        310n,
        329n,
        333n,
      ]),
      _hyphenMinusGreaterThanSign_2([22n, 356n], [
        0n,
        1n,
        9n,
        14n,
        43n,
        70n,
        106n,
        122n,
        124n,
        128n,
        159n,
        179n,
        204n,
        223n,
        253n,
        263n,
        270n,
        291n,
        330n,
        341n,
        353n,
        356n,
      ]),
      _hyphenMinusGreaterThanSign_2([23n, 372n], [
        0n,
        3n,
        7n,
        17n,
        61n,
        66n,
        91n,
        99n,
        114n,
        159n,
        171n,
        199n,
        200n,
        226n,
        235n,
        246n,
        277n,
        316n,
        329n,
        348n,
        350n,
        366n,
        372n,
      ]),
      _hyphenMinusGreaterThanSign_2([24n, 425n], [
        0n,
        9n,
        33n,
        37n,
        38n,
        97n,
        122n,
        129n,
        140n,
        142n,
        152n,
        191n,
        205n,
        208n,
        252n,
        278n,
        286n,
        326n,
        332n,
        353n,
        368n,
        384n,
        403n,
        425n,
      ]),
      _hyphenMinusGreaterThanSign_2([25n, 480n], [
        0n,
        12n,
        29n,
        39n,
        72n,
        91n,
        146n,
        157n,
        160n,
        161n,
        166n,
        191n,
        207n,
        214n,
        258n,
        290n,
        316n,
        354n,
        372n,
        394n,
        396n,
        431n,
        459n,
        467n,
        480n,
      ]),
      _hyphenMinusGreaterThanSign_2([26n, 492n], [
        0n,
        1n,
        33n,
        83n,
        104n,
        110n,
        124n,
        163n,
        185n,
        200n,
        203n,
        249n,
        251n,
        258n,
        314n,
        318n,
        343n,
        356n,
        386n,
        430n,
        440n,
        456n,
        464n,
        475n,
        487n,
        492n,
      ]),
      _hyphenMinusGreaterThanSign_2([27n, 553n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
      ]),
      _hyphenMinusGreaterThanSign_2([28n, 585n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
        585n,
      ]),
    ];
    return _detectIfFoundIfNone_4(
      _table,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_at_2(_key_1(_each), 1n), _m);
      }, ["each"]),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _r = _value_1(_each);
        return _if_3(
          _isVector_1(_r),
          sl.annotateFunction(function () {
            /* Statements */
            return [_r];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _r;
          }, []),
        );
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_m, _n], "optimalGolombRulers: no such ruler");
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\tlet table = [\n\t\t\t[1 0] -> [0],\n\t\t\t[2 1] -> [0 1],\n\t\t\t[3 3] -> [0 1 3],\n\t\t\t[4 6] -> [0 1 4 6],\n\t\t\t[5 11] -> [0 1 4 9 11; 0 2 7 8 11],\n\t\t\t[6 17] -> [0 1 4 10 12 17; 0 1 4 10 15 17; 0 1 8 11 13 17; 0 1 8 12 14 17],\n\t\t\t[7 25] -> [0 1 4 10 18 23 25; 0 1 7 11 20 23 25; 0 1 11 16 19 23 25; 0 2 3 10 16 21 25; 0 2 7 13 21 22 25],\n\t\t\t[8 34] -> [0 1 4 9 15 22 32 34],\n\t\t\t[9 44] -> [0 1 5 12 25 27 35 41 44],\n\t\t\t[10 55] -> [0 1 6 10 23 26 34 41 53 55],\n\t\t\t[11 72] -> [0 1 4 13 28 33 47 54 64 70 72; 0 1 9 19 24 31 52 56 58 69 72],\n\t\t\t[12 85] -> [0 2 6 24 29 40 43 55 68 75 76 85],\n\t\t\t[13 106] -> [0 2 5 25 37 43 59 70 85 89 98 99 106],\n\t\t\t[14 127] -> [0 4 6 20 35 52 59 77 78 86 89 99 122 127],\n\t\t\t[15 151] -> [0 4 20 30 57 59 62 76 100 111 123 136 144 145 151],\n\t\t\t[16 177] -> [0 1 4 11 26 32 56 68 76 115 117 134 150 163 168 177],\n\t\t\t[17 199] -> [0 5 7 17 52 56 67 80 81 100 122 138 159 165 168 191 199],\n\t\t\t[18 216] -> [0 2 10 22 53 56 82 83 89 98 130 148 153 167 188 192 205 216],\n\t\t\t[19 246] -> [0 1 6 25 32 72 100 108 120 130 153 169 187 190 204 231 233 242 246],\n\t\t\t[20 283] -> [0 1 8 11 68 77 94 116 121 156 158 179 194 208 212 228 240 253 259 283],\n\t\t\t[21 333] -> [0 2 24 56 77 82 83 95 129 144 179 186 195 255 265 285 293 296 310 329 333],\n\t\t\t[22 356] -> [0 1 9 14 43 70 106 122 124 128 159 179 204 223 253 263 270 291 330 341 353 356],\n\t\t\t[23 372] -> [0 3 7 17 61 66 91 99 114 159 171 199 200 226 235 246 277 316 329 348 350 366 372],\n\t\t\t[24 425] -> [0 9 33 37 38 97 122 129 140 142 152 191 205 208 252 278 286 326 332 353 368 384 403 425],\n\t\t\t[25 480] -> [0 12 29 39 72 91 146 157 160 161 166 191 207 214 258 290 316 354 372 394 396 431 459 467 480],\n\t\t\t[26 492] -> [0 1 33 83 104 110 124 163 185 200 203 249 251 258 314 318 343 356 386 430 440 456 464 475 487 492],\n\t\t\t[27 553] -> [0 3 15 41 66 95 97 106 142 152 220 221 225 242 295 330 338 354 382 388 402 415 486 504 523 546 553],\n\t\t\t[28 585] -> [0 3 15 41 66 95 97 106 142 152 220 221 225 242 295 330 338 354 382 388 402 415 486 504 523 546 553 585]\n\t\t];\n\t\ttable.detectIfFoundIfNone { :each |\n\t\t\teach.key.at(1) = m\n\t\t} { :each |\n\t\t\tlet r = each.value;\n\t\t\tr.isVector.if {\n\t\t\t\t[r]\n\t\t\t} {\n\t\t\t\tr\n\t\t\t}\n\t\t} {\n\t\t\t[m n].error('optimalGolombRulers: no such ruler')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "optimalGolombRulers",
  ["m"],
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _table = [
      _hyphenMinusGreaterThanSign_2([1n, 0n], [0n]),
      _hyphenMinusGreaterThanSign_2([2n, 1n], [0n, 1n]),
      _hyphenMinusGreaterThanSign_2([3n, 3n], [0n, 1n, 3n]),
      _hyphenMinusGreaterThanSign_2([4n, 6n], [0n, 1n, 4n, 6n]),
      _hyphenMinusGreaterThanSign_2([5n, 11n], [[0n, 1n, 4n, 9n, 11n], [
        0n,
        2n,
        7n,
        8n,
        11n,
      ]]),
      _hyphenMinusGreaterThanSign_2([6n, 17n], [
        [0n, 1n, 4n, 10n, 12n, 17n],
        [0n, 1n, 4n, 10n, 15n, 17n],
        [0n, 1n, 8n, 11n, 13n, 17n],
        [0n, 1n, 8n, 12n, 14n, 17n],
      ]),
      _hyphenMinusGreaterThanSign_2([7n, 25n], [
        [0n, 1n, 4n, 10n, 18n, 23n, 25n],
        [0n, 1n, 7n, 11n, 20n, 23n, 25n],
        [0n, 1n, 11n, 16n, 19n, 23n, 25n],
        [0n, 2n, 3n, 10n, 16n, 21n, 25n],
        [0n, 2n, 7n, 13n, 21n, 22n, 25n],
      ]),
      _hyphenMinusGreaterThanSign_2([8n, 34n], [
        0n,
        1n,
        4n,
        9n,
        15n,
        22n,
        32n,
        34n,
      ]),
      _hyphenMinusGreaterThanSign_2([9n, 44n], [
        0n,
        1n,
        5n,
        12n,
        25n,
        27n,
        35n,
        41n,
        44n,
      ]),
      _hyphenMinusGreaterThanSign_2([10n, 55n], [
        0n,
        1n,
        6n,
        10n,
        23n,
        26n,
        34n,
        41n,
        53n,
        55n,
      ]),
      _hyphenMinusGreaterThanSign_2([11n, 72n], [[
        0n,
        1n,
        4n,
        13n,
        28n,
        33n,
        47n,
        54n,
        64n,
        70n,
        72n,
      ], [0n, 1n, 9n, 19n, 24n, 31n, 52n, 56n, 58n, 69n, 72n]]),
      _hyphenMinusGreaterThanSign_2([12n, 85n], [
        0n,
        2n,
        6n,
        24n,
        29n,
        40n,
        43n,
        55n,
        68n,
        75n,
        76n,
        85n,
      ]),
      _hyphenMinusGreaterThanSign_2([13n, 106n], [
        0n,
        2n,
        5n,
        25n,
        37n,
        43n,
        59n,
        70n,
        85n,
        89n,
        98n,
        99n,
        106n,
      ]),
      _hyphenMinusGreaterThanSign_2([14n, 127n], [
        0n,
        4n,
        6n,
        20n,
        35n,
        52n,
        59n,
        77n,
        78n,
        86n,
        89n,
        99n,
        122n,
        127n,
      ]),
      _hyphenMinusGreaterThanSign_2([15n, 151n], [
        0n,
        4n,
        20n,
        30n,
        57n,
        59n,
        62n,
        76n,
        100n,
        111n,
        123n,
        136n,
        144n,
        145n,
        151n,
      ]),
      _hyphenMinusGreaterThanSign_2([16n, 177n], [
        0n,
        1n,
        4n,
        11n,
        26n,
        32n,
        56n,
        68n,
        76n,
        115n,
        117n,
        134n,
        150n,
        163n,
        168n,
        177n,
      ]),
      _hyphenMinusGreaterThanSign_2([17n, 199n], [
        0n,
        5n,
        7n,
        17n,
        52n,
        56n,
        67n,
        80n,
        81n,
        100n,
        122n,
        138n,
        159n,
        165n,
        168n,
        191n,
        199n,
      ]),
      _hyphenMinusGreaterThanSign_2([18n, 216n], [
        0n,
        2n,
        10n,
        22n,
        53n,
        56n,
        82n,
        83n,
        89n,
        98n,
        130n,
        148n,
        153n,
        167n,
        188n,
        192n,
        205n,
        216n,
      ]),
      _hyphenMinusGreaterThanSign_2([19n, 246n], [
        0n,
        1n,
        6n,
        25n,
        32n,
        72n,
        100n,
        108n,
        120n,
        130n,
        153n,
        169n,
        187n,
        190n,
        204n,
        231n,
        233n,
        242n,
        246n,
      ]),
      _hyphenMinusGreaterThanSign_2([20n, 283n], [
        0n,
        1n,
        8n,
        11n,
        68n,
        77n,
        94n,
        116n,
        121n,
        156n,
        158n,
        179n,
        194n,
        208n,
        212n,
        228n,
        240n,
        253n,
        259n,
        283n,
      ]),
      _hyphenMinusGreaterThanSign_2([21n, 333n], [
        0n,
        2n,
        24n,
        56n,
        77n,
        82n,
        83n,
        95n,
        129n,
        144n,
        179n,
        186n,
        195n,
        255n,
        265n,
        285n,
        293n,
        296n,
        310n,
        329n,
        333n,
      ]),
      _hyphenMinusGreaterThanSign_2([22n, 356n], [
        0n,
        1n,
        9n,
        14n,
        43n,
        70n,
        106n,
        122n,
        124n,
        128n,
        159n,
        179n,
        204n,
        223n,
        253n,
        263n,
        270n,
        291n,
        330n,
        341n,
        353n,
        356n,
      ]),
      _hyphenMinusGreaterThanSign_2([23n, 372n], [
        0n,
        3n,
        7n,
        17n,
        61n,
        66n,
        91n,
        99n,
        114n,
        159n,
        171n,
        199n,
        200n,
        226n,
        235n,
        246n,
        277n,
        316n,
        329n,
        348n,
        350n,
        366n,
        372n,
      ]),
      _hyphenMinusGreaterThanSign_2([24n, 425n], [
        0n,
        9n,
        33n,
        37n,
        38n,
        97n,
        122n,
        129n,
        140n,
        142n,
        152n,
        191n,
        205n,
        208n,
        252n,
        278n,
        286n,
        326n,
        332n,
        353n,
        368n,
        384n,
        403n,
        425n,
      ]),
      _hyphenMinusGreaterThanSign_2([25n, 480n], [
        0n,
        12n,
        29n,
        39n,
        72n,
        91n,
        146n,
        157n,
        160n,
        161n,
        166n,
        191n,
        207n,
        214n,
        258n,
        290n,
        316n,
        354n,
        372n,
        394n,
        396n,
        431n,
        459n,
        467n,
        480n,
      ]),
      _hyphenMinusGreaterThanSign_2([26n, 492n], [
        0n,
        1n,
        33n,
        83n,
        104n,
        110n,
        124n,
        163n,
        185n,
        200n,
        203n,
        249n,
        251n,
        258n,
        314n,
        318n,
        343n,
        356n,
        386n,
        430n,
        440n,
        456n,
        464n,
        475n,
        487n,
        492n,
      ]),
      _hyphenMinusGreaterThanSign_2([27n, 553n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
      ]),
      _hyphenMinusGreaterThanSign_2([28n, 585n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
        585n,
      ]),
    ];
    return _detectIfFoundIfNone_4(
      _table,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_at_2(_key_1(_each), 1n), _m);
      }, ["each"]),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _r = _value_1(_each);
        return _if_3(
          _isVector_1(_r),
          sl.annotateFunction(function () {
            /* Statements */
            return [_r];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _r;
          }, []),
        );
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_m, _n], "optimalGolombRulers: no such ruler");
      }, []),
    );
  }, ["m"]),
  "{ :m |\n\t\tlet table = [\n\t\t\t[1 0] -> [0],\n\t\t\t[2 1] -> [0 1],\n\t\t\t[3 3] -> [0 1 3],\n\t\t\t[4 6] -> [0 1 4 6],\n\t\t\t[5 11] -> [0 1 4 9 11; 0 2 7 8 11],\n\t\t\t[6 17] -> [0 1 4 10 12 17; 0 1 4 10 15 17; 0 1 8 11 13 17; 0 1 8 12 14 17],\n\t\t\t[7 25] -> [0 1 4 10 18 23 25; 0 1 7 11 20 23 25; 0 1 11 16 19 23 25; 0 2 3 10 16 21 25; 0 2 7 13 21 22 25],\n\t\t\t[8 34] -> [0 1 4 9 15 22 32 34],\n\t\t\t[9 44] -> [0 1 5 12 25 27 35 41 44],\n\t\t\t[10 55] -> [0 1 6 10 23 26 34 41 53 55],\n\t\t\t[11 72] -> [0 1 4 13 28 33 47 54 64 70 72; 0 1 9 19 24 31 52 56 58 69 72],\n\t\t\t[12 85] -> [0 2 6 24 29 40 43 55 68 75 76 85],\n\t\t\t[13 106] -> [0 2 5 25 37 43 59 70 85 89 98 99 106],\n\t\t\t[14 127] -> [0 4 6 20 35 52 59 77 78 86 89 99 122 127],\n\t\t\t[15 151] -> [0 4 20 30 57 59 62 76 100 111 123 136 144 145 151],\n\t\t\t[16 177] -> [0 1 4 11 26 32 56 68 76 115 117 134 150 163 168 177],\n\t\t\t[17 199] -> [0 5 7 17 52 56 67 80 81 100 122 138 159 165 168 191 199],\n\t\t\t[18 216] -> [0 2 10 22 53 56 82 83 89 98 130 148 153 167 188 192 205 216],\n\t\t\t[19 246] -> [0 1 6 25 32 72 100 108 120 130 153 169 187 190 204 231 233 242 246],\n\t\t\t[20 283] -> [0 1 8 11 68 77 94 116 121 156 158 179 194 208 212 228 240 253 259 283],\n\t\t\t[21 333] -> [0 2 24 56 77 82 83 95 129 144 179 186 195 255 265 285 293 296 310 329 333],\n\t\t\t[22 356] -> [0 1 9 14 43 70 106 122 124 128 159 179 204 223 253 263 270 291 330 341 353 356],\n\t\t\t[23 372] -> [0 3 7 17 61 66 91 99 114 159 171 199 200 226 235 246 277 316 329 348 350 366 372],\n\t\t\t[24 425] -> [0 9 33 37 38 97 122 129 140 142 152 191 205 208 252 278 286 326 332 353 368 384 403 425],\n\t\t\t[25 480] -> [0 12 29 39 72 91 146 157 160 161 166 191 207 214 258 290 316 354 372 394 396 431 459 467 480],\n\t\t\t[26 492] -> [0 1 33 83 104 110 124 163 185 200 203 249 251 258 314 318 343 356 386 430 440 456 464 475 487 492],\n\t\t\t[27 553] -> [0 3 15 41 66 95 97 106 142 152 220 221 225 242 295 330 338 354 382 388 402 415 486 504 523 546 553],\n\t\t\t[28 585] -> [0 3 15 41 66 95 97 106 142 152 220 221 225 242 295 330 338 354 382 388 402 415 486 504 523 546 553 585]\n\t\t];\n\t\ttable.detectIfFoundIfNone { :each |\n\t\t\teach.key.at(1) = m\n\t\t} { :each |\n\t\t\tlet r = each.value;\n\t\t\tr.isVector.if {\n\t\t\t\t[r]\n\t\t\t} {\n\t\t\t\tr\n\t\t\t}\n\t\t} {\n\t\t\t[m n].error('optimalGolombRulers: no such ruler')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "welchCostasArrayList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _primitiveRootList_1(_n);
        return _collect_2(
          _r,
          sl.annotateFunction(function (_g) {
            /* Statements */
            return _toCollect_3(
              1n,
              _hyphenMinus_2(_n, 1n),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _powerMod_3(_g, _i, _n);
              }, ["i"]),
            );
          }, ["g"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "welchCostasArrayList: not prime");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.if {\n\t\t\tlet r = n.primitiveRootList;\n\t\t\tr.collect { :g |\n\t\t\t\t1.toCollect(n - 1) { :i |\n\t\t\t\t\tg.powerMod(i, n)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tn.error('welchCostasArrayList: not prime')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "welchCostasArrayList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _primitiveRootList_1(_n);
        return _collect_2(
          _r,
          sl.annotateFunction(function (_g) {
            /* Statements */
            return _toCollect_3(
              1n,
              _hyphenMinus_2(_n, 1n),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _powerMod_3(_g, _i, _n);
              }, ["i"]),
            );
          }, ["g"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "welchCostasArrayList: not prime");
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isPrime.if {\n\t\t\tlet r = n.primitiveRootList;\n\t\t\tr.collect { :g |\n\t\t\t\t1.toCollect(n - 1) { :i |\n\t\t\t\t\tg.powerMod(i, n)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tn.error('welchCostasArrayList: not prime')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "welchCostasMatrixList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(
      _welchCostasArrayList_1(_n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _normalArray_1(_columnBinaryMatrix_1(_each));
      }, ["each"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.welchCostasArrayList.collect { :each |\n\t\t\teach.columnBinaryMatrix.normalArray\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "welchCostasMatrixList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(
      _welchCostasArrayList_1(_n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _normalArray_1(_columnBinaryMatrix_1(_each));
      }, ["each"]),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.welchCostasArrayList.collect { :each |\n\t\t\teach.columnBinaryMatrix.normalArray\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "welchCostasSparseArrayList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_welchCostasArrayList_1(_n), _columnBinaryMatrix_1);
  }, ["n"]),
  "{ :n |\n\t\tn.welchCostasArrayList.collect(\n\t\t\tcolumnBinaryMatrix/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "welchCostasSparseArrayList",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_welchCostasArrayList_1(_n), _columnBinaryMatrix_1);
  }, ["n"]),
  "{ :n |\n\t\tn.welchCostasArrayList.collect(\n\t\t\tcolumnBinaryMatrix/1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "ellipticCurveOverFiniteField",
  ["a", "b", "q"],
  sl.annotateFunction(function (_a, _b, _q) {
    /* Statements */
    let _p = _UnivariatePolynomial_1([_b, _a, 0n, 1n]);
    let _c = [];
    _collect_2(
      _to_2(0n, _hyphenMinus_2(_q, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _a = _at_2(_p, _x);
        let _l = _legendreSymbol_2(_a, _q);
        _ifTrue_2(
          _equalsSign_2(_l, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_c, [_x, 0n]);
          }, []),
        );
        return _ifTrue_2(
          _equalsSign_2(_l, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _tonelliShanksAlgorithm_2(_a, _q);
            let _s = _hyphenMinus_2(_q, _r);
            let _i = _min_2(_r, _s);
            let _j = _max_2(_r, _s);
            _addInPlace_2(_c, [_x, _i]);
            return _addInPlace_2(_c, [_x, _j]);
          }, []),
        );
      }, ["x"]),
    );
    return _c;
  }, ["a", "b", "q"]),
  "{ :a :b :q |\n\t\tlet p = UnivariatePolynomial([b, a, 0, 1]);\n\t\tlet c = [];\n\t\t0.to(q - 1).collect { :x |\n\t\t\tlet a = p.at(x);\n\t\t\tlet l = legendreSymbol(a, q);\n\t\t\t(l = 0).ifTrue {\n\t\t\t\tc.add!([x, 0])\n\t\t\t};\n\t\t\t(l = 1).ifTrue {\n\t\t\t\tlet r = tonelliShanksAlgorithm(a, q);\n\t\t\t\tlet s = q - r;\n\t\t\t\tlet i = r.min(s);\n\t\t\t\tlet j = r.max(s);\n\t\t\t\tc.add!([x, i]);\n\t\t\t\tc.add!([x, j])\n\t\t\t}\n\t\t};\n\t\tc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "ellipticCurveOverFiniteField",
  ["a", "b", "q"],
  sl.annotateFunction(function (_a, _b, _q) {
    /* Statements */
    let _p = _UnivariatePolynomial_1([_b, _a, 0n, 1n]);
    let _c = [];
    _collect_2(
      _to_2(0n, _hyphenMinus_2(_q, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _a = _at_2(_p, _x);
        let _l = _legendreSymbol_2(_a, _q);
        _ifTrue_2(
          _equalsSign_2(_l, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_c, [_x, 0n]);
          }, []),
        );
        return _ifTrue_2(
          _equalsSign_2(_l, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _tonelliShanksAlgorithm_2(_a, _q);
            let _s = _hyphenMinus_2(_q, _r);
            let _i = _min_2(_r, _s);
            let _j = _max_2(_r, _s);
            _addInPlace_2(_c, [_x, _i]);
            return _addInPlace_2(_c, [_x, _j]);
          }, []),
        );
      }, ["x"]),
    );
    return _c;
  }, ["a", "b", "q"]),
  "{ :a :b :q |\n\t\tlet p = UnivariatePolynomial([b, a, 0, 1]);\n\t\tlet c = [];\n\t\t0.to(q - 1).collect { :x |\n\t\t\tlet a = p.at(x);\n\t\t\tlet l = legendreSymbol(a, q);\n\t\t\t(l = 0).ifTrue {\n\t\t\t\tc.add!([x, 0])\n\t\t\t};\n\t\t\t(l = 1).ifTrue {\n\t\t\t\tlet r = tonelliShanksAlgorithm(a, q);\n\t\t\t\tlet s = q - r;\n\t\t\t\tlet i = r.min(s);\n\t\t\t\tlet j = r.max(s);\n\t\t\t\tc.add!([x, i]);\n\t\t\t\tc.add!([x, j])\n\t\t\t}\n\t\t};\n\t\tc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "nextPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextPrime_1(_floor_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.floor.nextPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Primes",
  "previousPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _previousPrime_1(_ceiling_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.ceiling.previousPrime\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeBounds",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primeLowerBound_1(_n),
      _primeUpperBound_1(_n),
    ));
  }, ["n"]),
  "{ :n |\n\t\t(n.primeLowerBound -- n.primeUpperBound)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeBounds",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primeLowerBound_1(_n),
      _primeUpperBound_1(_n),
    ));
  }, ["n"]),
  "{ :n |\n\t\t(n.primeLowerBound -- n.primeUpperBound)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeLowerBound",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 2.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 1.5),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n > 2.0 } -> { n * (n.log + n.log.log - 1.5) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeLowerBound",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 2.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 1.5),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n > 2.0 } -> { n * (n.log + n.log.log - 1.5) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primeUpperBound",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 20.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 0.5),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 6.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_n, _plusSign_2(_log_1(_n), _log_1(_log_1(_n))));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 4.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _plusSign_2(_log_1(_n), _asterisk_2(2.0, _log_1(_log_1(_n)))),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n > 20.0 } -> { n * (n.log + n.log.log - 0.5) },\n\t\t\t{ n > 6.0 } -> { n * (n.log + n.log.log) },\n\t\t\t{ n > 4.0 } -> { n * (n.log + (2.0 * n.log.log)) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primeUpperBound",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 20.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 0.5),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 6.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_n, _plusSign_2(_log_1(_n), _log_1(_log_1(_n))));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 4.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _plusSign_2(_log_1(_n), _asterisk_2(2.0, _log_1(_log_1(_n)))),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
  "{ :n |\n\t\t[\n\t\t\t{ n > 20.0 } -> { n * (n.log + n.log.log - 0.5) },\n\t\t\t{ n > 6.0 } -> { n * (n.log + n.log.log) },\n\t\t\t{ n > 4.0 } -> { n * (n.log + (2.0 * n.log.log)) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primePiBounds",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primePiLowerBound_1(_x),
      _primePiUpperBound_1(_x),
    ));
  }, ["x"]),
  "{ :x |\n\t\t(x.primePiLowerBound -- x.primePiUpperBound)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primePiBounds",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primePiLowerBound_1(_x),
      _primePiUpperBound_1(_x),
    ));
  }, ["x"]),
  "{ :x |\n\t\t(x.primePiLowerBound -- x.primePiUpperBound)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primePiLowerBound",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _plusSign_2(_log_1(_x), 2n));
        }, []),
      ),
    ]);
  }, ["x"]),
  "{ :x |\n\t\t[\n\t\t\t{ x > 55 } -> { x / (x.log + 2) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primePiLowerBound",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _plusSign_2(_log_1(_x), 2n));
        }, []),
      ),
    ]);
  }, ["x"]),
  "{ :x |\n\t\t[\n\t\t\t{ x > 55 } -> { x / (x.log + 2) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "primePiUpperBound",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _hyphenMinus_2(_log_1(_x), 4n));
        }, []),
      ),
    ]);
  }, ["x"]),
  "{ :x |\n\t\t[\n\t\t\t{ x > 55 } -> { x / (x.log - 4) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "primePiUpperBound",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _hyphenMinus_2(_log_1(_x), 4n));
        }, []),
      ),
    ]);
  }, ["x"]),
  "{ :x |\n\t\t[\n\t\t\t{ x > 55 } -> { x / (x.log - 4) }\n\t\t].which\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "brentPollardAlgorithm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedBrentPollardAlgorithm_2(
      _self,
      _circumflexAccent_2(2n, 20n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedBrentPollardAlgorithm(2 ^ 20)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "uncheckedBrentPollardAlgorithm",
  ["self", "limit"],
  sl.annotateFunction(function (_self, _limit) {
    /* Primitive */
    const n = _self;
    const maxSteps = sl.toFloat(_limit);
    function gcd(a, b) {
      while (b !== 0n) {
        const r = a % b;
        a = b;
        b = r;
      }
      return a;
    }
    function f(x, c, n) {
      let y = (x * x) % n + c;
      y = y >= n ? y - n : y;
      return y;
    }
    function absDiff(a, b) {
      return a < b ? b - a : a - b;
    }
    function internal(n, x0, c, maxSteps) {
      let hare = x0;
      let i = 0;
      let power = 1;
      let product = 1n;
      let productStartHare = hare;
      let productStartStep = i;
      let cycleFound = false;
      while (i <= maxSteps) {
        const tortoise = hare;
        do {
          hare = f(hare, c, n);
          i += 1;
          if (i <= ((power * 3) >> 2)) {
            product = 1n;
            productStartHare = hare;
            productStartStep = i;
          } else {
            const d = absDiff(hare, tortoise);
            if (product === 1n) {
              product = d;
            } else {
              product = (product * d) % n;
            }
            if (i === power || i % 128 === 0 || cycleFound) {
              const factor = gcd(product, n);
              if (factor !== 1n) {
                if (factor !== n) {
                  return factor;
                }
                if (cycleFound) {
                  return n;
                }
                cycleFound = true;
                hare = productStartHare;
                i = productStartStep;
              }
              product = 1n;
              productStartHare = hare;
              productStartStep = i;
            }
          }
        } while (i !== power);
        power <<= 1;
      }
      return 0n;
    }
    const x0 = 2n;
    let c = 0n;
    let g = n;
    do {
      c += 1n;
      if (c > n) {
        return 0n;
      }
      g = internal(n, x0, c, maxSteps);
    } while (g === n);
    return g;
  }, ["self", "limit"]),
  "{ :self :limit |\n\t\t<primitive:\n\t\t/* https://github.com/Yaffle/PollardsRho/blob/main/PollardsRho.js */\n\t\tconst n = _self;\n\t\tconst maxSteps = sl.toFloat(_limit);\n\t\tfunction gcd(a, b) {\n\t\t\twhile (b !== 0n) {\n\t\t\t\tconst r = a % b;\n\t\t\t\ta = b;\n\t\t\t\tb = r;\n\t\t\t}\n\t\t\treturn a;\n\t\t}\n\t\tfunction f(x, c, n) {\n\t\t\tlet y = (x * x) % n + c;\n\t\t\ty = y >= n ? y - n : y;\n\t\t\treturn y;\n\t\t}\n\t\tfunction absDiff(a, b) {\n\t\t\treturn a < b ? b - a : a - b;\n\t\t}\n\t\tfunction internal(n, x0, c, maxSteps) {\n\t\t\tlet hare = x0;\n\t\t\tlet i = 0;\n\t\t\tlet power = 1;\n\t\t\tlet product = 1n;\n\t\t\tlet productStartHare = hare;\n\t\t\tlet productStartStep = i;\n\t\t\tlet cycleFound = false;\n\t\t\twhile (i <= maxSteps) {\n\t\t\t\tconst tortoise = hare;\n\t\t\t\tdo {\n\t\t\t\t\thare = f(hare, c, n);\n\t\t\t\t\ti += 1;\n\t\t\t\t\tif (i <= ((power * 3) >> 2)) {\n\t\t\t\t\t\tproduct = 1n;\n\t\t\t\t\t\tproductStartHare = hare;\n\t\t\t\t\t\tproductStartStep = i;\n\t\t\t\t\t} else {\n\t\t\t\t\t\tconst d = absDiff(hare, tortoise);\n\t\t\t\t\t\tif (product === 1n) {\n\t\t\t\t\t\t\tproduct = d;\n\t\t\t\t\t\t} else {\n\t\t\t\t\t\t\tproduct = (product * d) % n;\n\t\t\t\t\t\t}\n\t\t\t\t\t\tif (i === power || i % 128 === 0 || cycleFound) {\n\t\t\t\t\t\t\tconst factor = gcd(product, n);\n\t\t\t\t\t\t\tif (factor !== 1n) {\n\t\t\t\t\t\t\t\tif (factor !== n) {\n\t\t\t\t\t\t\t\t\treturn factor;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\tif (cycleFound) {\n\t\t\t\t\t\t\t\t\treturn n;\n\t\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\t\tcycleFound = true;\n\t\t\t\t\t\t\t\thare = productStartHare;\n\t\t\t\t\t\t\t\ti = productStartStep;\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t\tproduct = 1n;\n\t\t\t\t\t\t\tproductStartHare = hare;\n\t\t\t\t\t\t\tproductStartStep = i;\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t} while (i !== power);\n\t\t\t\tpower <<= 1;\n\t\t\t}\n\t\t\treturn 0n;\n\t\t}\n\t\tconst x0 = 2n;\n\t\tlet c = 0n;\n\t\tlet g = n;\n\t\tdo {\n\t\t\tc += 1n;\n\t\t\tif (c > n) {\n\t\t\t\treturn 0n;\n\t\t\t}\n\t\t\tg = internal(n, x0, c, maxSteps);\n\t\t} while (g === n);\n\t\treturn g;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isLucasProbablePrime",
  ["n", "d"],
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _p = 1n;
    let _q = _solidusSolidus_2(_hyphenMinus_2(1n, _d), 4n);
    let _u = 0n;
    let _v = 2n;
    let _u2 = 1n;
    let _v2 = 1n;
    let _q2 = _asterisk_2(2n, _q);
    let _bits = [];
    let _t = _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
    let _h = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_t, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_bits, _percentSign_2(_t, 2n));
        return _t = _solidusSolidus_2(_t, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_h, _size_1(_bits));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _u2 = _percentSign_2(_asterisk_2(_u2, _v2), _n);
        _v2 = _percentSign_2(_hyphenMinus_2(_asterisk_2(_v2, _v2), _q2), _n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_bits, _h), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _uOld = _u;
            _u = _plusSign_2(_asterisk_2(_u2, _v), _asterisk_2(_u, _v2));
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_u, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _u = _plusSign_2(_u, _n);
              }, []),
            );
            _u = _percentSign_2(_solidusSolidus_2(_u, 2n), _n);
            _v = _plusSign_2(
              _asterisk_2(_v2, _v),
              _asterisk_2(_asterisk_2(_u2, _uOld), _d),
            );
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_v, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _v = _plusSign_2(_v, _n);
              }, []),
            );
            return _v = _percentSign_2(_solidusSolidus_2(_v, 2n), _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_h, _size_1(_bits)),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _percentSign_2(_asterisk_2(_q, _q), _n);
            return _q2 = _plusSign_2(_q, _q);
          }, []),
        );
        return _h = _plusSign_2(_h, 1n);
      }, []),
    );
    return _equalsSign_2(_u, 0n);
  }, ["n", "d"]),
  "{ :n :d |\n\t\tlet p = 1L;\n\t\tlet q = (1L - d) // 4L;\n\t\tlet u = 0L;\n\t\tlet v = 2L;\n\t\tlet u2 = 1L;\n\t\tlet v2 = 1L;\n\t\tlet q2 = 2L * q;\n\t\tlet bits = [];\n\t\tlet t = (n + 1L) // 2L;\n\t\tlet h = 1L;\n\t\t{\n\t\t\tt > 0L\n\t\t}.whileTrue {\n\t\t\tbits.add!(t % 2L);\n\t\t\tt := t // 2L\n\t\t};\n\t\t{\n\t\t\th <= bits.size\n\t\t}.whileTrue {\n\t\t\tu2 := (u2 * v2) % n;\n\t\t\tv2 := ((v2 * v2) - q2) % n;\n\t\t\t(bits[h] = 1L).ifTrue {\n\t\t\t\tlet uOld = u;\n\t\t\t\tu := (u2 * v) + (u * v2);\n\t\t\t\t(u % 2L = 0L).ifFalse {\n\t\t\t\t\tu := u + n\n\t\t\t\t};\n\t\t\t\tu := (u // 2L) % n;\n\t\t\t\tv := (v2 * v) + (u2 * uOld * d);\n\t\t\t\t(v % 2L = 0L).ifFalse {\n\t\t\t\t\tv := v + n\n\t\t\t\t};\n\t\t\t\tv := (v // 2L) % n\n\t\t\t};\n\t\t\t(h < bits.size).ifTrue {\n\t\t\t\tq := (q * q) % n;\n\t\t\t\tq2 := q + q\n\t\t\t};\n\t\t\th := h + 1L\n\t\t};\n\t\tu = 0L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isLucasProbablePrime",
  ["n", "d"],
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _p = 1n;
    let _q = _solidusSolidus_2(_hyphenMinus_2(1n, _d), 4n);
    let _u = 0n;
    let _v = 2n;
    let _u2 = 1n;
    let _v2 = 1n;
    let _q2 = _asterisk_2(2n, _q);
    let _bits = [];
    let _t = _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
    let _h = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_t, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_bits, _percentSign_2(_t, 2n));
        return _t = _solidusSolidus_2(_t, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_h, _size_1(_bits));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _u2 = _percentSign_2(_asterisk_2(_u2, _v2), _n);
        _v2 = _percentSign_2(_hyphenMinus_2(_asterisk_2(_v2, _v2), _q2), _n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_bits, _h), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _uOld = _u;
            _u = _plusSign_2(_asterisk_2(_u2, _v), _asterisk_2(_u, _v2));
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_u, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _u = _plusSign_2(_u, _n);
              }, []),
            );
            _u = _percentSign_2(_solidusSolidus_2(_u, 2n), _n);
            _v = _plusSign_2(
              _asterisk_2(_v2, _v),
              _asterisk_2(_asterisk_2(_u2, _uOld), _d),
            );
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_v, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _v = _plusSign_2(_v, _n);
              }, []),
            );
            return _v = _percentSign_2(_solidusSolidus_2(_v, 2n), _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_h, _size_1(_bits)),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _percentSign_2(_asterisk_2(_q, _q), _n);
            return _q2 = _plusSign_2(_q, _q);
          }, []),
        );
        return _h = _plusSign_2(_h, 1n);
      }, []),
    );
    return _equalsSign_2(_u, 0n);
  }, ["n", "d"]),
  "{ :n :d |\n\t\tlet p = 1L;\n\t\tlet q = (1L - d) // 4L;\n\t\tlet u = 0L;\n\t\tlet v = 2L;\n\t\tlet u2 = 1L;\n\t\tlet v2 = 1L;\n\t\tlet q2 = 2L * q;\n\t\tlet bits = [];\n\t\tlet t = (n + 1L) // 2L;\n\t\tlet h = 1L;\n\t\t{\n\t\t\tt > 0L\n\t\t}.whileTrue {\n\t\t\tbits.add!(t % 2L);\n\t\t\tt := t // 2L\n\t\t};\n\t\t{\n\t\t\th <= bits.size\n\t\t}.whileTrue {\n\t\t\tu2 := (u2 * v2) % n;\n\t\t\tv2 := ((v2 * v2) - q2) % n;\n\t\t\t(bits[h] = 1L).ifTrue {\n\t\t\t\tlet uOld = u;\n\t\t\t\tu := (u2 * v) + (u * v2);\n\t\t\t\t(u % 2L = 0L).ifFalse {\n\t\t\t\t\tu := u + n\n\t\t\t\t};\n\t\t\t\tu := (u // 2L) % n;\n\t\t\t\tv := (v2 * v) + (u2 * uOld * d);\n\t\t\t\t(v % 2L = 0L).ifFalse {\n\t\t\t\t\tv := v + n\n\t\t\t\t};\n\t\t\t\tv := (v // 2L) % n\n\t\t\t};\n\t\t\t(h < bits.size).ifTrue {\n\t\t\t\tq := (q * q) % n;\n\t\t\t\tq2 := q + q\n\t\t\t};\n\t\t\th := h + 1L\n\t\t};\n\t\tu = 0L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "isLucasProbablePrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEven_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _selfridgeMethodA_1(_n);
        return _isLucasProbablePrime_2(_n, _d);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn < 2L | {\n\t\t\t\tn.isEven\n\t\t\t}\n\t\t).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tlet d = n.selfridgeMethodA;\n\t\t\tisLucasProbablePrime(n, d)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "isLucasProbablePrime",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEven_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _selfridgeMethodA_1(_n);
        return _isLucasProbablePrime_2(_n, _d);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(\n\t\t\tn < 2L | {\n\t\t\t\tn.isEven\n\t\t\t}\n\t\t).if {\n\t\t\tfalse\n\t\t} {\n\t\t\tlet d = n.selfridgeMethodA;\n\t\t\tisLucasProbablePrime(n, d)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Primes",
  "selfridgeMethodA",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _d = 5n;
      _ifTrue_2(
        _isPerfectSquare_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(0n);
        }, []),
      );
      _toDo_3(
        1n,
        1000n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _js = _jacobiSymbol_2(_d, _n);
          _ifTrue_2(
            _ampersand_2(
              _equalsSign_2(_js, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_abs_1(_d), _n);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0n);
            }, []),
          );
          _ifTrue_2(
            _equalsSign_2(_js, -1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_d);
            }, []),
          );
          return _d = _if_3(
            _lessThanSign_2(_d, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(2n, _d);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(0n, _plusSign_2(_d, 2n));
            }, []),
          );
        }, ["i"]),
      );
      return 0n;
    }, ["return/1"]));
  }, ["n"]),
  "{ :n |\n\t\twithReturn { :return/1 |\n\t\t\tlet d = 5L;\n\t\t\tn.isPerfectSquare.ifTrue {\n\t\t\t\t0L.return\n\t\t\t};\n\t\t\t1L.toDo(1000L) { :i |\n\t\t\t\tlet js = d.jacobiSymbol(n);\n\t\t\t\t(\n\t\t\t\t\tjs = 0L & {\n\t\t\t\t\t\td.abs != n\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\t0L.return\n\t\t\t\t};\n\t\t\t\t(js = -1L).ifTrue {\n\t\t\t\t\td.return\n\t\t\t\t};\n\t\t\t\td := (d < 0L).if { 2L - d } { 0L - (d + 2L) }\n\t\t\t};\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Primes",
  "selfridgeMethodA",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _d = 5n;
      _ifTrue_2(
        _isPerfectSquare_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(0n);
        }, []),
      );
      _toDo_3(
        1n,
        1000n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _js = _jacobiSymbol_2(_d, _n);
          _ifTrue_2(
            _ampersand_2(
              _equalsSign_2(_js, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_abs_1(_d), _n);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0n);
            }, []),
          );
          _ifTrue_2(
            _equalsSign_2(_js, -1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_d);
            }, []),
          );
          return _d = _if_3(
            _lessThanSign_2(_d, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(2n, _d);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(0n, _plusSign_2(_d, 2n));
            }, []),
          );
        }, ["i"]),
      );
      return 0n;
    }, ["return/1"]));
  }, ["n"]),
  "{ :n |\n\t\twithReturn { :return/1 |\n\t\t\tlet d = 5L;\n\t\t\tn.isPerfectSquare.ifTrue {\n\t\t\t\t0L.return\n\t\t\t};\n\t\t\t1L.toDo(1000L) { :i |\n\t\t\t\tlet js = d.jacobiSymbol(n);\n\t\t\t\t(\n\t\t\t\t\tjs = 0L & {\n\t\t\t\t\t\td.abs != n\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\t0L.return\n\t\t\t\t};\n\t\t\t\t(js = -1L).ifTrue {\n\t\t\t\t\td.return\n\t\t\t\t};\n\t\t\t\td := (d < 0L).if { 2L - d } { 0L - (d + 2L) }\n\t\t\t};\n\t\t\t0L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Primes",
  "factoredInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPrimeFactorization_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar4 = _assertIsOfSize_2(_each, 2n);
            let _p = _at_2(__SplVar4, 1n);
            let _e = _at_2(__SplVar4, 2n);
            return _if_3(
              _isNegative_1(_e),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_Fraction_2(_p, 1n), _e);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_p, _e);
              }, []),
            );
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Not prime factorization");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isPrimeFactorization.if {\n\t\t\tself.product { :each |\n\t\t\t\tlet [p, e] = each;\n\t\t\t\te.isNegative.if {\n\t\t\t\t\tFraction(p, 1) ^ e\n\t\t\t\t} {\n\t\t\t\t\tp ^ e\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tself.error('Not prime factorization')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Primes",
  "isPrimeFactorization",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar5, 1n);
    let _n = _at_2(__SplVar5, 2n);
    return _ampersand_2(
      _equalsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar6 = _assertIsOfSize_2(_each, 2n);
            let _p = _at_2(__SplVar6, 1n);
            let _e = _at_2(__SplVar6, 2n);
            return _ampersand_2(
              _isPrime_1(_p),
              sl.annotateFunction(function () {
                /* Statements */
                return _isIntegerValuedNumber_1(_e);
              }, []),
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [m, n] = self.shape;\n\t\tn = 2 & {\n\t\t\tself.allSatisfy { :each |\n\t\t\t\tlet [p, e] = each;\n\t\t\t\tp.isPrime & {\n\t\t\t\t\te.isIntegerValuedNumber\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);
