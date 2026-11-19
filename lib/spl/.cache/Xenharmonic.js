/*  Requires: Fraction  */

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "plompLeveltDissonance",
  ["f1", "f2", "u1", "u2"],
  sl.annotateFunction(function (_f1, _f2, _u1, _u2) {
    /* Statements */
    let _a = -3.51;
    let _b = -5.75;
    let _dStar = 0.24;
    let _s1 = 0.0207;
    let _s2 = 18.96;
    let _c1 = 5.0;
    let _c2 = -5.0;
    let _s = _solidus_2(
      _dStar,
      _plusSign_2(_asterisk_2(_s1, _min_2(_f1, _f2)), _s2),
    );
    let _fDif = _abs_1(_hyphenMinus_2(_f2, _f1));
    let _e1 = _asterisk_2(_c1, _exp_1(_asterisk_2(_asterisk_2(_a, _s), _fDif)));
    let _e2 = _asterisk_2(_c2, _exp_1(_asterisk_2(_asterisk_2(_b, _s), _fDif)));
    return _asterisk_2(_asterisk_2(_u1, _u2), _plusSign_2(_e1, _e2));
  }, ["f1", "f2", "u1", "u2"]),
  "{ :f1 :f2 :u1 :u2 |\n\t\tlet a = -3.51;\n\t\tlet b = -5.75;\n\t\tlet dStar = 0.24;\n\t\tlet s1 = 0.0207;\n\t\tlet s2 = 18.96;\n\t\tlet c1 = 5.0;\n\t\tlet c2 = -5.0;\n\t\tlet s = dStar / ((s1 * min(f1, f2)) + s2);\n\t\tlet fDif = abs(f2 - f1);\n\t\tlet e1 = c1 * exp(a * s * fDif);\n\t\tlet e2 = c2 * exp(b * s * fDif);\n\t\tu1 * u2 * (e1 + e2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Xenharmonic",
  "setharesDissonance",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _sum_1(_sum_1(_table_3(
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_a, 2n);
        let _f1 = _at_2(__SplVar1, 1n);
        let _u1 = _at_2(__SplVar1, 2n);
        let __SplVar2 = _assertIsOfSize_2(_b, 2n);
        let _f2 = _at_2(__SplVar2, 1n);
        let _u2 = _at_2(__SplVar2, 2n);
        return _plompLeveltDissonance_4(_f1, _f2, _u1, _u2);
      }, ["a", "b"]),
      _p,
      _q,
    )));
  }, ["p", "q"]),
  "{ :p :q |\n\t\t{ :a :b |\n\t\t\tlet [f1, u1] = a;\n\t\t\tlet [f2, u2] = b;\n\t\t\tplompLeveltDissonance(f1, f2, u1, u2)\n\t\t}.table(p, q).sum.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "barlowDisharmonicity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(0n, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(1n, _barlowHarmonicity_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\t0/1\n\t\t} {\n\t\t\t1 / self.barlowHarmonicity\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "barlowHarmonicity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _barlowIndigestibility_1(_numerator_1(_self));
        let _p = _barlowIndigestibility_1(_denominator_1(_self));
        return _solidus_2(_sign_1(_hyphenMinus_2(_q, _p)), _plusSign_2(_p, _q));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\tlet q = self.numerator.barlowIndigestibility;\n\t\t\tlet p = self.denominator.barlowIndigestibility;\n\t\t\t(q - p).sign / (p + q)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "benedettiHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator * self.denominator\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "eulerGradusSuavitatis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    return _if_3(
      _isCoprime_2(_n, _d),
      sl.annotateFunction(function () {
        /* Statements */
        let _factors = _plusSignPlusSign_2(
          _primeFactors_1(_n),
          _primeFactors_1(_d),
        );
        return _plusSign_2(
          _hyphenMinus_2(_sum_1(_factors), _size_1(_factors)),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Fraction>>eulerGradusSuavitatis: n/d not coprime",
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.numerator;\n\t\tlet d = self.denominator;\n\t\tn.isCoprime(d).if {\n\t\t\tlet factors = n.primeFactors ++ d.primeFactors;\n\t\t\tfactors.sum - factors.size + 1\n\t\t} {\n\t\t\tself.error('Fraction>>eulerGradusSuavitatis: n/d not coprime')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "isPythagorean",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.primeLimit <= 3\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "keesSemiHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _numeratorDenominator_1(_withoutFactorsOfTwo_1(_self)),
      2n,
    );
    let _n = _at_2(__SplVar3, 1n);
    let _d = _at_2(__SplVar3, 2n);
    return _max_2(_n, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet [n, d] = self.withoutFactorsOfTwo.numeratorDenominator;\n\t\tn.max(d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "octaveReduce",
  ["self", "octaveRatio"],
  sl.annotateFunction(function (_self, _octaveRatio) {
    /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _asterisk_2(_self, _octaveRatio);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_self, _octaveRatio);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _solidus_2(_self, _octaveRatio);
      }, []),
    );
    return _self;
  }, ["self", "octaveRatio"]),
  "{ :self :octaveRatio |\n\t\t{ self < 1L }.whileTrue {\n\t\t\tself := self * octaveRatio\n\t\t};\n\t\t{ self >= octaveRatio }.whileTrue {\n\t\t\tself := self / octaveRatio\n\t\t};\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "octaveReduce",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _octaveReduce_2(_self, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.octaveReduce(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "octaveReduceLogRule",
  ["self", "octaveRatio"],
  sl.annotateFunction(function (_self, _octaveRatio) {
    /* Statements */
    let _exponent = _negate_1(_floor_1(_log_2(_self, _octaveRatio)));
    return _asterisk_2(
      _self,
      _circumflexAccent_2(_Fraction_2(2n, 1n), _exponent),
    );
  }, ["self", "octaveRatio"]),
  "{ :self :octaveRatio |\n\t\tlet exponent = self.log(octaveRatio).floor.negate;\n\t\tself * (2/1 ^ exponent)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "tenneyHeight",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _log_2(
      _asterisk_2(_numerator_1(_self), _denominator_1(_self)),
      _base,
    );
  }, ["self", "base"]),
  "{ :self :base |\n\t\t(self.numerator * self.denominator).log(base)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "tenneyHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tenneyHeight_2(_self, 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.tenneyHeight(2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "weilHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      _log2_1(_max_2(_numerator_1(_self), _denominator_1(_self))),
      2n,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.max(self.denominator).log2 * 2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "wilsonHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(
      _primeFactors_1(_asterisk_2(_numerator_1(_self), _denominator_1(_self))),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.numerator * self.denominator).primeFactors.sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Xenharmonic",
  "withoutFactorsOfTwo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _product_1(
        _reject_2(
          _primeFactors_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _includes_2([_Fraction_2(1n, 2n), 2n], _each);
          }, ["each"]),
        ),
      ),
      1n,
    );
  }, ["self"]),
  "{ :self |\n\t\tself.primeFactors.reject { :each |\n\t\t\t[1/2 2].includes(each)\n\t\t}.product / 1L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "barlowIndigestibility",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _if_3(
      _isOne_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _solidus_2(_square_1(_hyphenMinus_2(_p, 1n)), _p),
              2n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sum_1(
              _collect_2(
                _primeFactors_1(_p),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _solidus_2(_square_1(_hyphenMinus_2(_n, 1n)), _n),
                    2n,
                  );
                }, ["n"]),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
  "{ :p |\n\t\tp.isOne.if {\n\t\t\t0L\n\t\t} {\n\t\t\tp.isPrime.if {\n\t\t\t\t(p - 1L).square / p * 2L\n\t\t\t} {\n\t\t\t\tp.primeFactors.collect { :n |\n\t\t\t\t\t(n - 1L).square / n * 2L\n\t\t\t\t}.sum\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "barlowIndigestibility",
  ["p"],
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _if_3(
      _isOne_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _solidus_2(_square_1(_hyphenMinus_2(_p, 1n)), _p),
              2n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sum_1(
              _collect_2(
                _primeFactors_1(_p),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _solidus_2(_square_1(_hyphenMinus_2(_n, 1n)), _n),
                    2n,
                  );
                }, ["n"]),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
  "{ :p |\n\t\tp.isOne.if {\n\t\t\t0L\n\t\t} {\n\t\t\tp.isPrime.if {\n\t\t\t\t(p - 1L).square / p * 2L\n\t\t\t} {\n\t\t\t\tp.primeFactors.collect { :n |\n\t\t\t\t\t(n - 1L).square / n * 2L\n\t\t\t\t}.sum\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "eulerGradusSuavitatis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _factors = _primeFactors_1(_self);
        return _plusSign_2(
          _hyphenMinus_2(_sum_1(_factors), _size_1(_factors)),
          1n,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet factors = self.primeFactors;\n\t\t\tfactors.sum - factors.size + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "eulerGradusSuavitatis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _factors = _primeFactors_1(_self);
        return _plusSign_2(
          _hyphenMinus_2(_sum_1(_factors), _size_1(_factors)),
          1n,
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet factors = self.primeFactors;\n\t\t\tfactors.sum - factors.size + 1L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "octaveReduce",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "octaveReduce: not integer");
      }, []),
    );
    return _octaveReduce_2(_Fraction_2(_self, 1n), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.ifFalse {\n\t\t\tself.error('octaveReduce: not integer')\n\t\t};\n\t\tFraction(self, 1L).octaveReduce(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "octaveReduce",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "octaveReduce: not integer");
      }, []),
    );
    return _octaveReduce_2(_Fraction_2(_self, 1n), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.ifFalse {\n\t\t\tself.error('octaveReduce: not integer')\n\t\t};\n\t\tFraction(self, 1L).octaveReduce(2L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "benedettiHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _benedettiHeight_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(benedettiHeight/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "eulerGradusSuavitatis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _eulerGradusSuavitatis_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(eulerGradusSuavitatis/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "keesSemiHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _keesSemiHeight_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(keesSemiHeight/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "octaveReduce",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _octaveReduce_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(octaveReduce/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "tenneyHeight",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _tenneyHeight_2(_each, _base);
      }, ["each"]),
    );
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.collect { :each |\n\t\t\teach.tenneyHeight(base)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "tenneyHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _tenneyHeight_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(tenneyHeight/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "weilHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _weilHeight_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(weilHeight/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "wilsonHeight",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _wilsonHeight_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(wilsonHeight/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Xenharmonic",
  "kurenniemiMajorMinorIndex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _l = _log_1(_lcm_1(_self));
    let _g = _log_1(_gcd_1(_self));
    return _solidus_2(
      _sum_1(_collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _rescale_3(_log_1(_each), [_g, _l], [-1n, 1n]);
        }, ["each"]),
      )),
      _size_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet l = self.lcm.log;\n\t\tlet g = self.gcd.log;\n\t\tself.collect { :each |\n\t\t\teach.log.rescale([g, l], [-1, 1])\n\t\t}.sum / self.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "diaschisma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(2048n, 2025n), _self);
  }, ["self"]),
  "{ :self |\n\t\t2048/2025 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "diesis",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(128n, 125n), _self);
  }, ["self"]),
  "{ :self |\n\t\t128/125 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "holdersComma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_nthRoot_2(2n, 53n), _self);
  }, ["self"]),
  "{ :self |\n\t\t2.nthRoot(53) ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "mercatorsComma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(
      _Fraction_2(_circumflexAccent_2(3n, 53n), _circumflexAccent_2(2n, 84n)),
      _self,
    );
  }, ["self"]),
  "{ :self |\n\t\tFraction(3L ^ 53L, 2L ^ 84L) ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "pythagoreanChroma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(2187n, 2048n), _self);
  }, ["self"]),
  "{ :self |\n\t\t2187/2048 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "pythagoreanComma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(531441n, 524288n), _self);
  }, ["self"]),
  "{ :self |\n\t\t531441/524288 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "pythagoreanLimma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(256n, 243n), _self);
  }, ["self"]),
  "{ :self |\n\t\t256/243 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "ragisma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(4375n, 4374n), _self);
  }, ["self"]),
  "{ :self |\n\t\t4375/4374 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "schisma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(32805n, 32768n), _self);
  }, ["self"]),
  "{ :self |\n\t\t32805/32768 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "septimalComma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(64n, 63n), _self);
  }, ["self"]),
  "{ :self |\n\t\t64/63 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Xenharmonic",
  "syntonicComma",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(81n, 80n), _self);
  }, ["self"]),
  "{ :self |\n\t\t81/80 ^ self\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "tonalityDiamond",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _listThenTo_3(1n, 3n, _self);
    let _o = _sort_1(_collect_2(
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _octaveReduce_1(_i);
      }, ["i"]),
    ));
    let _u = _solidus_2(1n, _o);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _octaveReduce_1(_asterisk_2(_i, _j));
      }, ["i", "j"]),
      _u,
      _o,
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = [1L, 3L .. self];\n\t\tlet o = n.collect { :i |\n\t\t\ti.octaveReduce\n\t\t}.sort;\n\t\tlet u = 1L / o;\n\t\t{ :i :j |\n\t\t\t(i * j).octaveReduce\n\t\t}.table(u, o)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "tonalityDiamond",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _listThenTo_3(1n, 3n, _self);
    let _o = _sort_1(_collect_2(
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _octaveReduce_1(_i);
      }, ["i"]),
    ));
    let _u = _solidus_2(1n, _o);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _octaveReduce_1(_asterisk_2(_i, _j));
      }, ["i", "j"]),
      _u,
      _o,
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = [1L, 3L .. self];\n\t\tlet o = n.collect { :i |\n\t\t\ti.octaveReduce\n\t\t}.sort;\n\t\tlet u = 1L / o;\n\t\t{ :i :j |\n\t\t\t(i * j).octaveReduce\n\t\t}.table(u, o)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "yunikSwiftConsonanceTable",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _first_2(
      _reverse_1(
        _sortOnInPlace_2(
          _catenate_1(
            _toCollect_3(
              2n,
              _self,
              sl.annotateFunction(function (_n) {
                /* Statements */
                let _m = _ceiling_1(_solidus_2(_n, 2n));
                return _collect_2(
                  _select_2(
                    _Range_2(_m, _hyphenMinus_2(_n, 1n)),
                    sl.annotateFunction(function (_d) {
                      /* Statements */
                      return _isCoprime_2(_d, _n);
                    }, ["d"]),
                  ),
                  sl.annotateFunction(function (_d) {
                    /* Statements */
                    return _hyphenMinusGreaterThanSign_2(
                      _solidus_2(_n, _d),
                      _solidus_1(_sqrt_1(_asterisk_2(_n, _d))),
                    );
                  }, ["d"]),
                );
              }, ["n"]),
            ),
          ),
          _value_1,
        ),
      ),
      _operand,
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t2L.toCollect(self) { :n |\n\t\t\tlet m = (n / 2L).ceiling;\n\t\t\tRange(m, n - 1L).select { :d |\n\t\t\t\td.isCoprime(n)\n\t\t\t}.collect { :d |\n\t\t\t\t(n / d)\n\t\t\t\t->\n\t\t\t\t(n * d).sqrt./\n\t\t\t}\n\t\t}.catenate.sortOn!(value/1).reverse.first(operand)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "yunikSwiftConsonanceTable",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _first_2(
      _reverse_1(
        _sortOnInPlace_2(
          _catenate_1(
            _toCollect_3(
              2n,
              _self,
              sl.annotateFunction(function (_n) {
                /* Statements */
                let _m = _ceiling_1(_solidus_2(_n, 2n));
                return _collect_2(
                  _select_2(
                    _Range_2(_m, _hyphenMinus_2(_n, 1n)),
                    sl.annotateFunction(function (_d) {
                      /* Statements */
                      return _isCoprime_2(_d, _n);
                    }, ["d"]),
                  ),
                  sl.annotateFunction(function (_d) {
                    /* Statements */
                    return _hyphenMinusGreaterThanSign_2(
                      _solidus_2(_n, _d),
                      _solidus_1(_sqrt_1(_asterisk_2(_n, _d))),
                    );
                  }, ["d"]),
                );
              }, ["n"]),
            ),
          ),
          _value_1,
        ),
      ),
      _operand,
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t2L.toCollect(self) { :n |\n\t\t\tlet m = (n / 2L).ceiling;\n\t\t\tRange(m, n - 1L).select { :d |\n\t\t\t\td.isCoprime(n)\n\t\t\t}.collect { :d |\n\t\t\t\t(n / d)\n\t\t\t\t->\n\t\t\t\t(n * d).sqrt./\n\t\t\t}\n\t\t}.catenate.sortOn!(value/1).reverse.first(operand)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Xenharmonic",
  "yunikSwiftScaleMerit",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = _solidus_2(1200n, _k);
    return _solidus_2(
      _sum_1(
        _collect_2(
          _yunikSwiftConsonanceTable_2(21n, 50n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _sum_2(
              _to_2(1n, _hyphenMinus_2(_k, 1n)),
              sl.annotateFunction(function (_i) {
                /* Statements */
                let _r = _centsToRatio_1(_asterisk_2(_s, _i));
                return _if_3(
                  _lessThanSign_2(
                    _abs_1(_relativeChange_2(_key_1(_j), _r)),
                    0.005,
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _value_1(_j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0.0;
                  }, []),
                );
              }, ["i"]),
            );
          }, ["j"]),
        ),
      ),
      _k,
    );
  }, ["k"]),
  "{ :k |\n\t\tlet s = 1200L / k;\n\t\tyunikSwiftConsonanceTable(21L, 50L).collect { :j |\n\t\t\t1L.to(k - 1L).sum { :i |\n\t\t\t\tlet r = (s * i).centsToRatio;\n\t\t\t\t(j.key.relativeChange(r).abs < 0.005).if {\n\t\t\t\t\tj.value\n\t\t\t\t} {\n\t\t\t\t\t0.0\n\t\t\t\t}\n\t\t\t}\n\t\t}.sum / k\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Xenharmonic",
  "yunikSwiftScaleMerit",
  ["k"],
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = _solidus_2(1200n, _k);
    return _solidus_2(
      _sum_1(
        _collect_2(
          _yunikSwiftConsonanceTable_2(21n, 50n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _sum_2(
              _to_2(1n, _hyphenMinus_2(_k, 1n)),
              sl.annotateFunction(function (_i) {
                /* Statements */
                let _r = _centsToRatio_1(_asterisk_2(_s, _i));
                return _if_3(
                  _lessThanSign_2(
                    _abs_1(_relativeChange_2(_key_1(_j), _r)),
                    0.005,
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _value_1(_j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0.0;
                  }, []),
                );
              }, ["i"]),
            );
          }, ["j"]),
        ),
      ),
      _k,
    );
  }, ["k"]),
  "{ :k |\n\t\tlet s = 1200L / k;\n\t\tyunikSwiftConsonanceTable(21L, 50L).collect { :j |\n\t\t\t1L.to(k - 1L).sum { :i |\n\t\t\t\tlet r = (s * i).centsToRatio;\n\t\t\t\t(j.key.relativeChange(r).abs < 0.005).if {\n\t\t\t\t\tj.value\n\t\t\t\t} {\n\t\t\t\t\t0.0\n\t\t\t\t}\n\t\t\t}\n\t\t}.sum / k\n\t}",
);
