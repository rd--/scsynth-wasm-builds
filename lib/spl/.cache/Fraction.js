sl.addType(
  false,
  "Fraction",
  "Fraction",
  [
    "@Object",
    "@Store",
    "@Copy",
    "@Equal",
    "@Compare",
    "@Number",
    "@ImplicitFloat",
    "@ImplicitInteger",
  ],
  ["numerator", "denominator"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@ImplicitFloat",
  "Fraction",
);

sl.copyTraitMethodsToType(
  "@ImplicitInteger",
  "Fraction",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "Float",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _Float_1(_numerator_1(_self)),
      _Float_1(_denominator_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.numerator)\n\t\t/\n\t\tFloat(self.denominator)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "F",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _Float_1(_numerator_1(_self)),
      _Float_1(_denominator_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.numerator)\n\t\t/\n\t\tFloat(self.denominator)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "fractionToFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _Float_1(_numerator_1(_self)),
      _Float_1(_denominator_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.numerator)\n\t\t/\n\t\tFloat(self.denominator)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "I",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedComplex_2(0.0, _Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tuncheckedComplex(\n\t\t\t0.0,\n\t\t\tFloat(self)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>Integer: not integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isOne.if {\n\t\t\tself.numerator\n\t\t} {\n\t\t\tself.error('Fraction>>Integer: not integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>Integer: not integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isOne.if {\n\t\t\tself.numerator\n\t\t} {\n\t\t\tself.error('Fraction>>Integer: not integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "fractionToInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>Integer: not integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isOne.if {\n\t\t\tself.numerator\n\t\t} {\n\t\t\tself.error('Fraction>>Integer: not integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["numerator", _Integer_1(_numerator_1(_self))], [
      "denominator",
      _Integer_1(_denominator_1(_self)),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(\n\t\t\tnumerator: self.numerator.Integer,\n\t\t\tdenominator: self.denominator.Integer\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "fractionToRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["numerator", _Integer_1(_numerator_1(_self))], [
      "denominator",
      _Integer_1(_denominator_1(_self)),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(\n\t\t\tnumerator: self.numerator.Integer,\n\t\t\tdenominator: self.denominator.Integer\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "SmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSmallInteger(Integer(self))\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "fractionToSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSmallInteger(Integer(self))\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "adaptToIntegerAndApply",
  ["self", "anInteger", "aBlock/2"],
  sl.annotateFunction(function (_self, _anInteger, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anInteger, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_uncheckedFraction_2(_Integer_1(_anInteger), 1n), _self);
  }, ["self", "anInteger", "aBlock/2"]),
  "{ :self :anInteger :aBlock/2 |\n\t\taBlock(\n\t\t\tuncheckedFraction(\n\t\t\t\tInteger(anInteger),\n\t\t\t\t1L\n\t\t\t),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "adaptToNumberAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_operand, _Float_1(_self));
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\t/* Model: SmallInteger | Integer */\n\t\taBlock(\n\t\t\toperand,\n\t\t\tFloat(self)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "arithmeticDerivative",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isZeroOrOne_1(_abs_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(_arithmeticDerivative_1(_negate_1(_n)));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _f = _factorInteger_1(_n);
            let _a = _sum_1(_collect_2(
              _f,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _Fraction_2(_at_2(_x, 2n), _at_2(_x, 1n));
              }, ["x"]),
            ));
            return _asterisk_2(_a, _n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.abs.isZeroOrOne.if {\n\t\t\tn.zero\n\t\t} {\n\t\t\t(n < 0).if {\n\t\t\t\tn.negate.arithmeticDerivative.negate\n\t\t\t} {\n\t\t\t\tlet f = n.factorInteger;\n\t\t\t\tlet a = f.collect { :x |\n\t\t\t\t\tFraction(x[2], x[1])\n\t\t\t\t}.sum;\n\t\t\t\ta * n\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "ceiling",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ceilingDivide_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.ceilingDivide(\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "continuedFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _integerPart_1(_self);
    let _f = _hyphenMinus_2(_self, _i);
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _continuedFraction_1(_plusSign_2(1n, _f));
        _putInPlace_3(
          _answer,
          1n,
          _hyphenMinus_2(_plusSign_2(_at_2(_answer, 1n), _i), 1n),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isZero_1(_f));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _i);
            _f = _solidus_2(1n, _f);
            _i = _integerPart_1(_f);
            return _f = _hyphenMinus_2(_f, _i);
          }, []),
        );
        _addInPlace_2(_answer, _i);
        return _answer;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet i = self.integerPart;\n\t\tlet f = self - i;\n\t\tself.isNegative.if {\n\t\t\tlet answer = (1L + f).continuedFraction;\n\t\t\tanswer[1] := answer[1] + i - 1L;\n\t\t\tanswer\n\t\t} {\n\t\t\tlet answer = [];\n\t\t\t{\n\t\t\t\tf.isZero.not\n\t\t\t}.whileTrue {\n\t\t\t\tanswer.add!(i);\n\t\t\t\tf := 1L / f;\n\t\t\t\ti := f.integerPart;\n\t\t\t\tf := f - i\n\t\t\t};\n\t\t\tanswer.add!(i);\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "decimalExpansion",
  ["self", "places"],
  sl.annotateFunction(function (_self, _places) {
    /* Statements */
    return _allButLast_1(
      _decimalExpansion_1(_Decimal_2(_self, _plusSign_2(_places, 1n))),
    );
  }, ["self", "places"]),
  "{ :self :places |\n\t\tDecimal(self, places + 1)\n\t\t.decimalExpansion\n\t\t.allButLast\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "decimalPeriod",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _denominator_1(_self);
    return _if_3(
      _isZero_1(_powerMod_3(10n, _n, _n)),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _circumflexAccent_2(2n, _integerExponent_2(_n, 2n));
        let _b = _circumflexAccent_2(5n, _integerExponent_2(_n, 5n));
        let _c = _solidus_2(_solidus_2(_n, _a), _b);
        return _multiplicativeOrder_2(10n, _c);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.denominator;\n\t\tpowerMod(10L, n, n).isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet a = 2L ^ integerExponent(n, 2L);\n\t\t\tlet b = 5L ^ integerExponent(n, 5L);\n\t\t\tlet c = n / a / b;\n\t\t\tmultiplicativeOrder(10L, c)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "divide",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _self,
          _uncheckedFraction_2(1n, _Integer_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_self, _reciprocal_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tself * uncheckedFraction(\n\t\t\t\t1L,\n\t\t\t\tInteger(operand)\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself * operand.reciprocal\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, divide/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "solidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _self,
          _uncheckedFraction_2(1n, _Integer_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_self, _reciprocal_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tself * uncheckedFraction(\n\t\t\t\t1L,\n\t\t\t\tInteger(operand)\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself * operand.reciprocal\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, divide/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "Fraction",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _self,
          _uncheckedFraction_2(1n, _Integer_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_self, _reciprocal_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tself * uncheckedFraction(\n\t\t\t\t1L,\n\t\t\t\tInteger(operand)\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself * operand.reciprocal\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, divide/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "dividesImmediately",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isPrime_1(_solidus_2(_self, _operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(self / operand).isPrime\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "engelExpansion",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isZero_1(_x));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _y = _ceiling_1(_solidus_2(1n, _x));
        _addInPlace_2(_a, _y);
        return _x = _hyphenMinus_2(_asterisk_2(_x, _y), 1n);
      }, []),
    );
    return _a;
  }, ["x"]),
  "{ :x |\n\t\tlet a = [];\n\t\t{\n\t\t\tx.isZero.not\n\t\t}.whileTrue {\n\t\t\tlet y = (1L / x).ceiling;\n\t\t\ta.add!(y);\n\t\t\tx := x * y - 1L\n\t\t};\n\t\ta\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "floor",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floorDivide_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.floorDivide(\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "fullSimplify",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _simplify_1(_self);
    return _if_3(
      _isOne_1(_denominator_1(_answer)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_answer);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self.simplify;\n\t\tanswer.denominator.isOne.if {\n\t\t\tanswer.numerator\n\t\t} {\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "gcd",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _gcd_2(_denominator_1(_self), _denominator_1(_operand));
        let _a = _asterisk_2(
          _numerator_1(_self),
          _solidusSolidus_2(_denominator_1(_operand), _d),
        );
        let _b = _asterisk_2(
          _numerator_1(_operand),
          _solidusSolidus_2(_denominator_1(_self), _d),
        );
        let _c = _asterisk_2(
          _solidusSolidus_2(_denominator_1(_self), _d),
          _denominator_1(_operand),
        );
        return _uncheckedFraction_2(_gcd_2(_a, _b), _c);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _gcd_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tlet d = self.denominator.gcd(operand.denominator);\n\t\t\tlet a = self.numerator * (operand.denominator // d);\n\t\t\tlet b = operand.numerator * (self.denominator // d);\n\t\t\tlet c = self.denominator // d * operand.denominator;\n\t\t\tuncheckedFraction(\n\t\t\t\tgcd(a, b),\n\t\t\t\tc\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, gcd/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "integerPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quotient_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.quotient(\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "truncate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quotient_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.quotient(\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "integerSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_sqrt_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.floor\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_sqrt_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.floor\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isAdjacentFraction",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isOne_1(_abs_1(_numerator_1(_hyphenMinus_2(_operand, _self))));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(operand - self).numerator.abs.isOne\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isDyadicRational",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPowerOfTwo_1(_denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isPowerOfTwo\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_numerator_1(_self), _numerator_1(_anObject)),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _denominator_1(_self),
                  _denominator_1(_anObject),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_anObject, _self, _aBlock_2);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isNumber.if {\n\t\t\tanObject.isFraction.if {\n\t\t\t\tself.numerator = anObject.numerator & {\n\t\t\t\t\tself.denominator = anObject.denominator\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tanObject.adaptToFractionAndApply(self, aBlock/2)\n\t\t\t}\n\t\t} {\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isEven",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isEven_1);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumberAnd(isEven/1)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isExact",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isFareyPair",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(_numeratorDenominator_1(_operand), 2n);
    let _c = _at_2(__SplVar2, 1n);
    let _d = _at_2(__SplVar2, 2n);
    let _e = _hyphenMinus_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d));
    return _isOne_1(_e);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tlet [a, b] = self.numeratorDenominator;\n\t\tlet [c, d] = operand.numeratorDenominator;\n\t\tlet e = (b * c) - (a * d);\n\t\te.isOne\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isFinite",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOne_1(_denominator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isOne\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isIntegerValuedNumberAnd",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _ampersand_2(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_1(_numerator_1(_self));
      }, []),
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.denominator.isOne & {\n\t\t\taBlock(self.numerator)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isLess",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _asterisk_2(_numerator_1(_self), _denominator_1(_operand));
        let _b = _asterisk_2(_numerator_1(_operand), _denominator_1(_self));
        return _lessThanSign_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tlet a = self.numerator * operand.denominator;\n\t\t\tlet b = operand.numerator * self.denominator;\n\t\t\ta < b\n\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "lessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _asterisk_2(_numerator_1(_self), _denominator_1(_operand));
        let _b = _asterisk_2(_numerator_1(_operand), _denominator_1(_self));
        return _lessThanSign_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tlet a = self.numerator * operand.denominator;\n\t\t\tlet b = operand.numerator * self.denominator;\n\t\t\ta < b\n\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isNaN",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isNegative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNegative_1(_numerator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.isNegative\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isOdd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isOdd_1);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumberAnd(isOdd/1)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isPhiWeightedMediantNoble",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isOne_1(
      _abs_1(
        _hyphenMinus_2(
          _asterisk_2(_numerator_1(_self), _denominator_1(_operand)),
          _asterisk_2(_denominator_1(_self), _numerator_1(_operand)),
        ),
      ),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t(\n\t\t\t(self.numerator * operand.denominator)\n\t\t\t-\n\t\t\t(self.denominator * operand.numerator)\n\t\t).abs.isOne\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isPowerOfTwo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isPowerOfTwo_1);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumberAnd(isPowerOfTwo/1)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isPrime",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isPrime_1);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumberAnd(isPrime/1)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isRational",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isRealValuedNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isRepeatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod > 0L\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isSmallIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallIntegerValuedNumber_1(_numerator_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber & {\n\t\t\tself.numerator.isSmallIntegerValuedNumber\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isSquareSuperparticular",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSuperparticular_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSquareFree_1(_numerator_1(_self)));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSuperparticular & {\n\t\t\tself.numerator.isSquareFree.not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isSuperparticular",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _hyphenMinus_2(_numerator_1(_self), 1n),
      _denominator_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.numerator - 1L = self.denominator\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isSuperpartient",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSuperparticular_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself > 1L & {\n\t\t\tself.isSuperparticular.not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isTerminatingDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_decimalPeriod_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalPeriod.isZero\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isUnitFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOne_1(_numerator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.isOne\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isVeryClose",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _equalsSign_2(_self, _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself = operand\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "isZero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_numerator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.isZero\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "lcm",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _solidusSolidus_2(_self, _gcd_2(_self, _operand)),
          _operand,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _lcm_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tself // self.gcd(operand) * operand\n\t\t} {\n\t\t\toperand.adaptToFractionAndApply(self, lcm/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "limitDenominator",
  ["self", "maxDenominator"],
  sl.annotateFunction(function (_self, _maxDenominator) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_maxDenominator, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "limitDenominator: illegal maxDenominator");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_denominator_1(_self), _maxDenominator),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p0 = 0n;
            let _q0 = 1n;
            let _p1 = 1n;
            let _q1 = 0n;
            let _n = _numerator_1(_self);
            let _d = _denominator_1(_self);
            let _continue = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _continue;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _a = _solidusSolidus_2(_n, _d);
                let _q2 = _plusSign_2(_q0, _asterisk_2(_a, _q1));
                return _if_3(
                  _greaterThanSign_2(_q2, _maxDenominator),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _continue = false;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _nullaryApply_1(sl.annotateFunction(function () {
                      /* Statements */
                      let __SplVar3 = [
                        _p1,
                        _q1,
                        _plusSign_2(_p0, _asterisk_2(_a, _p1)),
                        _q2,
                        _d,
                        _hyphenMinus_2(_n, _asterisk_2(_a, _d)),
                      ];
                      _p0 = _at_2(__SplVar3, 1n);
                      _q0 = _at_2(__SplVar3, 2n);
                      _p1 = _at_2(__SplVar3, 3n);
                      _q1 = _at_2(__SplVar3, 4n);
                      _n = _at_2(__SplVar3, 5n);
                      return _d = _at_2(__SplVar3, 6n);
                    }, []));
                  }, []),
                );
              }, []),
            );
            let _k = _solidusSolidus_2(
              _hyphenMinus_2(_maxDenominator, _q0),
              _q1,
            );
            let _bound1 = _uncheckedFraction_2(
              _plusSign_2(_p0, _asterisk_2(_k, _p1)),
              _plusSign_2(_q0, _asterisk_2(_k, _q1)),
            );
            let _bound2 = _uncheckedFraction_2(_p1, _q1);
            return _if_3(
              _lessThanSignEqualsSign_2(
                _abs_1(_hyphenMinus_2(_bound2, _self)),
                _abs_1(_hyphenMinus_2(_bound1, _self)),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _bound2;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _bound1;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "maxDenominator"]),
  "{ :self :maxDenominator |\n\t\t(maxDenominator < 1L).if {\n\t\t\tself.error('limitDenominator: illegal maxDenominator')\n\t\t} {\n\t\t\t(self.denominator <= maxDenominator).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\tlet p0 = 0L;\n\t\t\t\tlet q0 = 1L;\n\t\t\t\tlet p1 = 1L;\n\t\t\t\tlet q1 = 0L;\n\t\t\t\tlet n = self.numerator;\n\t\t\t\tlet d = self.denominator;\n\t\t\t\tlet continue = true;\n\t\t\t\t{\n\t\t\t\t\tcontinue\n\t\t\t\t}.whileTrue {\n\t\t\t\t\tlet a = n // d;\n\t\t\t\t\tlet q2 = q0 + (a * q1);\n\t\t\t\t\t(q2 > maxDenominator).if {\n\t\t\t\t\t\tcontinue := false\n\t\t\t\t\t} {\n\t\t\t\t\t\t[p0, q0, p1, q1, n, d] := [p1, q1, p0 + (a * p1), q2, d, n - (a * d)]\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tlet k = (maxDenominator - q0) // q1;\n\t\t\t\tlet bound1 = uncheckedFraction(\n\t\t\t\t\tp0 + (k * p1),\n\t\t\t\t\tq0 + (k * q1)\n\t\t\t\t);\n\t\t\t\tlet bound2 = uncheckedFraction(\n\t\t\t\t\tp1,\n\t\t\t\t\tq1\n\t\t\t\t);\n\t\t\t\t((bound2 - self).abs <= (bound1 - self).abs).if {\n\t\t\t\t\tbound2\n\t\t\t\t} {\n\t\t\t\t\tbound1\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "mediant",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _Fraction_2(
      _plusSign_2(_numerator_1(_self), _numerator_1(_operand)),
      _plusSign_2(_denominator_1(_self), _denominator_1(_operand)),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tFraction(\n\t\t\tself.numerator + operand.numerator,\n\t\t\tself.denominator + operand.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "minkowskiQuestionMark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _continuedFraction_1(_self);
    let _a0 = _removeFirstInPlace_1(_a);
    let _m = _size_1(_a);
    return _plusSign_2(
      _a0,
      _asterisk_2(
        2n,
        _sum_2(
          _listRange_2(1n, _m),
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _circumflexAccent_2(-1n, _plusSign_2(_n, 1n)),
              _circumflexAccent_2(2n, _sum_1(_take_2(_a, _n))),
            );
          }, ["n"]),
        ),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.continuedFraction;\n\t\tlet a0 = a.removeFirst!;\n\t\tlet m = a.size;\n\t\ta0 + (\n\t\t\t2L * [1L .. m].sum { :n |\n\t\t\t\t(-1L ^ (n + 1L)) / (2L ^ a.take(n).sum)\n\t\t\t}\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "negate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFraction_2(
      _negate_1(_numerator_1(_self)),
      _denominator_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFraction(\n\t\t\tself.numerator.negate,\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "hyphenMinus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFraction_2(
      _negate_1(_numerator_1(_self)),
      _denominator_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFraction(\n\t\t\tself.numerator.negate,\n\t\t\tself.denominator\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "normalFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalize_1(_copy_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.copy.normalize\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "normalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tInteger(self).normalInteger\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "normalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>normalize: zeroDenominatorError");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _asterisk_2(
          _numerator_1(_self),
          _sign_1(_denominator_1(_self)),
        );
        let _y = _abs_1(_denominator_1(_self));
        let _d = _gcd_2(_x, _y);
        _numeratorMutateInPlace_2(_self, _solidusSolidus_2(_x, _d));
        _denominatorMutateInPlace_2(_self, _solidusSolidus_2(_y, _d));
        return _self;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isZero.if {\n\t\t\tself.error('Fraction>>normalize: zeroDenominatorError')\n\t\t} {\n\t\t\tlet x = self.numerator * self.denominator.sign;\n\t\t\tlet y = self.denominator.abs;\n\t\t\tlet d = x.gcd(y);\n\t\t\tself.numerator := x // d;\n\t\t\tself.denominator := y // d;\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "numeratorDenominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_numerator_1(_self), _denominator_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.numerator, self.denominator]\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "components",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_numerator_1(_self), _denominator_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.numerator, self.denominator]\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "one",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(1n, 1n);
  }, ["self"]),
  "{ :self |\n\t\t1/1\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "phiWeightedMediant",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _weightedMediant_4(_self, _operand, 1n, _goldenRatio_1(1n));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.weightedMediant(operand, 1, 1.goldenRatio)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "plus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _plusSign_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _Integer_1(_operand)),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _gcd_2(_denominator_1(_self), _denominator_1(_operand));
            let _d1 = _solidusSolidus_2(_denominator_1(_operand), _d);
            let _d2 = _solidusSolidus_2(_denominator_1(_self), _d);
            let _n = _plusSign_2(
              _asterisk_2(_numerator_1(_self), _d1),
              _asterisk_2(_numerator_1(_operand), _d2),
            );
            _d1 = _asterisk_2(_d1, _d2);
            _d2 = _gcd_2(_n, _d);
            _n = _solidusSolidus_2(_n, _d2);
            _d = _asterisk_2(_d1, _solidusSolidus_2(_d, _d2));
            return _if_3(
              _isOne_1(_d),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, _d);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _plus_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tself.numerator + (self.denominator * Integer(operand)),\n\t\t\t\tself.denominator\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tlet d = self.denominator.gcd(operand.denominator);\n\t\t\t\tlet d1 = operand.denominator // d;\n\t\t\t\tlet d2 = self.denominator // d;\n\t\t\t\tlet n = (self.numerator * d1) + (operand.numerator * d2);\n\t\t\t\td1 := d1 * d2;\n\t\t\t\td2 := n.gcd(d);\n\t\t\t\tn := n // d2;\n\t\t\t\td := d1 * (d // d2);\n\t\t\t\td.isOne.if {\n\t\t\t\t\t/* preference: answer proper integer */\n\t\t\t\t\tuncheckedFraction(n, 1L)\n\t\t\t\t} {\n\t\t\t\t\tuncheckedFraction(n, d)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, plus/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "plusSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _plusSign_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _Integer_1(_operand)),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _gcd_2(_denominator_1(_self), _denominator_1(_operand));
            let _d1 = _solidusSolidus_2(_denominator_1(_operand), _d);
            let _d2 = _solidusSolidus_2(_denominator_1(_self), _d);
            let _n = _plusSign_2(
              _asterisk_2(_numerator_1(_self), _d1),
              _asterisk_2(_numerator_1(_operand), _d2),
            );
            _d1 = _asterisk_2(_d1, _d2);
            _d2 = _gcd_2(_n, _d);
            _n = _solidusSolidus_2(_n, _d2);
            _d = _asterisk_2(_d1, _solidusSolidus_2(_d, _d2));
            return _if_3(
              _isOne_1(_d),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, _d);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _plus_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tself.numerator + (self.denominator * Integer(operand)),\n\t\t\t\tself.denominator\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tlet d = self.denominator.gcd(operand.denominator);\n\t\t\t\tlet d1 = operand.denominator // d;\n\t\t\t\tlet d2 = self.denominator // d;\n\t\t\t\tlet n = (self.numerator * d1) + (operand.numerator * d2);\n\t\t\t\td1 := d1 * d2;\n\t\t\t\td2 := n.gcd(d);\n\t\t\t\tn := n // d2;\n\t\t\t\td := d1 * (d // d2);\n\t\t\t\td.isOne.if {\n\t\t\t\t\t/* preference: answer proper integer */\n\t\t\t\t\tuncheckedFraction(n, 1L)\n\t\t\t\t} {\n\t\t\t\t\tuncheckedFraction(n, d)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, plus/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "power",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(
                  _uncheckedComplex_2(_Float_1(_self), 0.0),
                  _operand,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFraction_2(_self, _operand);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _power_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tself.raisedToInteger(\n\t\t\t\toperand\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself.isNegative.if {\n\t\t\t\t\tuncheckedComplex(Float(self), 0.0) ^ operand\n\t\t\t\t} {\n\t\t\t\t\tself.raisedToFraction(operand)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, power/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "circumflexAccent",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(
                  _uncheckedComplex_2(_Float_1(_self), 0.0),
                  _operand,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFraction_2(_self, _operand);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _power_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tself.raisedToInteger(\n\t\t\t\toperand\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself.isNegative.if {\n\t\t\t\t\tuncheckedComplex(Float(self), 0.0) ^ operand\n\t\t\t\t} {\n\t\t\t\t\tself.raisedToFraction(operand)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, power/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "raisedToFraction",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _rootNumerator = _truncate_1(
      _nthRoot_2(_numerator_1(_self), _denominator_1(_operand)),
    );
    let _rootDenominator = _truncate_1(
      _nthRoot_2(_denominator_1(_self), _denominator_1(_operand)),
    );
    let _root = _Fraction_2(_rootNumerator, _rootDenominator);
    return _if_3(
      _equalsSign_2(_raisedToInteger_2(_root, _denominator_1(_operand)), _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_root, _numerator_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_Float_1(_self), _Float_1(_operand));
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tlet rootNumerator = self.numerator.nthRoot(operand.denominator).truncate;\n\t\tlet rootDenominator = self.denominator.nthRoot(operand.denominator).truncate;\n\t\tlet root = Fraction(rootNumerator, rootDenominator);\n\t\t(root.raisedToInteger(operand.denominator) = self).if {\n\t\t\troot.raisedToInteger(operand.numerator)\n\t\t} {\n\t\t\tFloat(self) ^ Float(operand)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "raisedToInteger",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(1n, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_operand, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _raisedToInteger_2(
              _reciprocal_1(_self),
              _negate_1(_operand),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFraction_2(
              _raisedToInteger_2(_numerator_1(_self), _operand),
              _raisedToInteger_2(_denominator_1(_self), _operand),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isZero.if {\n\t\t\t1/1\n\t\t} {\n\t\t\t(operand < 0).if {\n\t\t\t\tself.reciprocal.raisedToInteger(operand.negate)\n\t\t\t} {\n\t\t\t\tuncheckedFraction(\n\t\t\t\t\tself.numerator.raisedToInteger(operand),\n\t\t\t\t\tself.denominator.raisedToInteger(operand)\n\t\t\t\t)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "rationalize",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _rationalize_2(_Float_1(_self), _Float_1(_epsilon));
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tFloat(self).rationalize(\n\t\t\tFloat(epsilon)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "rationalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "realDigits",
  ["self", "base", "size"],
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_size, 0n), 1n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _abs_1(_self);
        let _l = _floor_1(_log_2(_x, _base));
        let _a = _truncate_1(_floor_1(_x));
        let _b = _if_3(
          _equalsSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerDigits_2(_a, _base);
          }, []),
        );
        let _c = _asterisk_2(_hyphenMinus_2(_x, _a), _base);
        let _d = _truncate_1(
          _floor_1(_nestList_3(
            sl.annotateFunction(function (_x) {
              /* Statements */
              let _d = _floor_1(_x);
              return _asterisk_2(_hyphenMinus_2(_x, _d), _base);
            }, ["x"]),
            _c,
            _hyphenMinus_2(_hyphenMinus_2(_size, _size_1(_b)), 1n),
          )),
        );
        return [_plusSignPlusSign_2(_b, _d), _plusSign_2(_l, 1n)];
      }, []),
    );
  }, ["self", "base", "size"]),
  "{ :self :base :size |\n\t\tself.isZero.if {\n\t\t\t[List(size, 0L), 1L]\n\t\t} {\n\t\t\tlet x = self.abs;\n\t\t\tlet l = x.log(base).floor;\n\t\t\tlet a = x.floor.truncate;\n\t\t\tlet b = (a = 0L).if { [] } { a.integerDigits(base) };\n\t\t\tlet c = (x - a) * base;\n\t\t\tlet d = { :x |\n\t\t\t\tlet d = x.floor;\n\t\t\t\t(x - d) * base\n\t\t\t}.nestList(\n\t\t\t\tc,\n\t\t\t\tsize - b.size - 1L\n\t\t\t).floor.truncate;\n\t\t\t[b ++ d, l + 1L]\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "reciprocal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_abs_1(_numerator_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _asterisk_2(_denominator_1(_self), _numerator_1(_self)),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_denominator_1(_self), _numerator_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.abs.isOne.if {\n\t\t\t/* preference: answer proper integer */\n\t\t\tuncheckedFraction(\n\t\t\t\tself.denominator * self.numerator,\n\t\t\t\t1L\n\t\t\t)\n\t\t} {\n\t\t\tFraction(\n\t\t\t\tself.denominator,\n\t\t\t\tself.numerator\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "solidus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_abs_1(_numerator_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _asterisk_2(_denominator_1(_self), _numerator_1(_self)),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_denominator_1(_self), _numerator_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.numerator.abs.isOne.if {\n\t\t\t/* preference: answer proper integer */\n\t\t\tuncheckedFraction(\n\t\t\t\tself.denominator * self.numerator,\n\t\t\t\t1L\n\t\t\t)\n\t\t} {\n\t\t\tFraction(\n\t\t\t\tself.denominator,\n\t\t\t\tself.numerator\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "round",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar4, 1n);
    let _d = _at_2(__SplVar4, 2n);
    _ifTrue_2(
      _lessThanSign_2(_d, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _negate_1(_n);
        return _d = _negate_1(_d);
      }, []),
    );
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _plusSign_2(_n, _solidusSolidus_2(_d, 2n)),
          _d,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(
          _solidusSolidus_2(
            _plusSign_2(_negate_1(_n), _solidusSolidus_2(_d, 2n)),
            _d,
          ),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [n, d] = self.numeratorDenominator;\n\t\t(d < 0L).ifTrue {\n\t\t\tn := -n;\n\t\t\td := -d\n\t\t};\n\t\t(n >= 0L).if {\n\t\t\t(n + (d // 2L)) // d\n\t\t} {\n\t\t\t((-n + (d // 2L)) // d).negate\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "simplify",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simplifyInPlace_1(_copy_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.copy.simplify!\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "simplifyInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _copySign_2(_numerator_1(_self), Infinity);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _asterisk_2(
          _numerator_1(_self),
          _sign_1(_denominator_1(_self)),
        );
        let _y = _abs_1(_denominator_1(_self));
        let _d = _gcd_2(_x, _y);
        _numeratorMutateInPlace_2(_self, _solidusSolidus_2(_x, _d));
        _denominatorMutateInPlace_2(_self, _solidusSolidus_2(_y, _d));
        return _if_3(
          _isOne_1(_denominator_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.denominator.isZero.if {\n\t\t\t/* self.error('Fraction>>simplify: zeroDenominatorError') */\n\t\t\tself.numerator.copySign(Infinity)\n\t\t} {\n\t\t\tlet x = self.numerator * self.denominator.sign;\n\t\t\tlet y = self.denominator.abs;\n\t\t\tlet d = x.gcd(y);\n\t\t\tself.numerator := x // d;\n\t\t\tself.denominator := y // d;\n\t\t\tself.denominator.isOne.if {\n\t\t\t\t/* preference: answer proper integer */\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\tself\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "sternBrocotChildren",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _continuedFraction_1(_self);
    let _b = _copy_1(_a);
    _putInPlace_3(_a, _size_1(_a), _plusSign_2(_at_2(_a, _size_1(_a)), 1n));
    _putInPlace_3(_b, _size_1(_a), _hyphenMinus_2(_at_2(_b, _size_1(_a)), 1n));
    _addInPlace_2(_b, 2n);
    return _sort_1([
      _fromContinuedFraction_1(_a),
      _fromContinuedFraction_1(_b),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.continuedFraction;\n\t\tlet b = a.copy;\n\t\ta[a.size] := a[a.size] + 1L;\n\t\tb[a.size] := b[a.size] - 1L;\n\t\tb.add!(2L);\n\t\t[\n\t\t\ta.fromContinuedFraction,\n\t\t\tb.fromContinuedFraction\n\t\t].sort\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "sternBrocotLevel",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalInteger_1(_sum_1(_continuedFraction_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.continuedFraction.sum.normalInteger\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "sternBrocotParent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_1(_self);
        let _n = _size_1(_c);
        _putInPlace_3(_c, _n, _hyphenMinus_2(_at_2(_c, _n), 1n));
        return _fromContinuedFraction_1(_c);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isOne.if {\n\t\t\tself\n\t\t} {\n\t\t\tlet c = self.continuedFraction;\n\t\t\tlet n = c.size;\n\t\t\tc[n] := c[n] - 1L;\n\t\t\tc.fromContinuedFraction\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "sternBrocotPath",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      _sternBrocotParent_1,
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _not_1(_isOne_1(_x));
      }, ["x"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tsternBrocotParent/1.nestWhileList(self) { :x |\n\t\t\tx.isOne.not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringLiteral\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _integerString_2(_numerator_1(_self), 10n),
      _integerString_2(_denominator_1(_self), 10n),
    ], "/");
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.numerator.integerString(10),\n\t\t\tself.denominator.integerString(10)\n\t\t].stringIntercalate('/')\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "storeStringLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _integerString_2(_numerator_1(_self), 10n),
      _integerString_2(_denominator_1(_self), 10n),
    ], "/");
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.numerator.integerString(10),\n\t\t\tself.denominator.integerString(10)\n\t\t].stringIntercalate('/')\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "subtract",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _hyphenMinus_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _Integer_1(_operand)),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_self, _negate_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _subtract_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tself.numerator - (self.denominator * Integer(operand)),\n\t\t\t\tself.denominator\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself + operand.negate\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, subtract/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "hyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _hyphenMinus_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _Integer_1(_operand)),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_self, _negate_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _subtract_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tself.numerator - (self.denominator * Integer(operand)),\n\t\t\t\tself.denominator\n\t\t\t)\n\t\t} {\n\t\t\toperand.isFraction.if {\n\t\t\t\tself + operand.negate\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, subtract/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "sylvesterExpansion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = [];
    let __SplVar5 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _x = _at_2(__SplVar5, 1n);
    let _y = _at_2(__SplVar5, 2n);
    return _if_3(
      _verticalLine_2(
        _isZero_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _isZero_1(_y);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isZero_1(_x));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _ceiling_1(_solidus_2(_y, _x));
            _addInPlace_2(_a, _Fraction_2(1n, _z));
            _x = _hyphenMinus_2(_asterisk_2(_x, _z), _y);
            return _y = _asterisk_2(_y, _z);
          }, []),
        );
        return _a;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet a = [];\n\t\tlet [x, y] = self.numeratorDenominator;\n\t\t(\n\t\t\tx.isZero | {\n\t\t\t\ty.isZero\n\t\t\t}\n\t\t).if {\n\t\t\t[]\n\t\t} {\n\t\t\t{\n\t\t\t\tx.isZero.not\n\t\t\t}.whileTrue {\n\t\t\t\tlet z = (y / x).ceiling;\n\t\t\t\ta.add!(Fraction(1, z));\n\t\t\t\tx := x * z - y;\n\t\t\t\ty := y * z\n\t\t\t};\n\t\t\ta\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "times",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _d1 = _gcd_2(_numerator_1(_self), _denominator_1(_operand));
        let _d2 = _gcd_2(_denominator_1(_self), _numerator_1(_operand));
        let _numerator = _asterisk_2(
          _solidusSolidus_2(_numerator_1(_self), _d1),
          _solidusSolidus_2(_numerator_1(_operand), _d2),
        );
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_d2, _denominator_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_d1, _denominator_1(_operand));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFraction_2(_numerator, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _numerator,
              _asterisk_2(
                _solidusSolidus_2(_denominator_1(_self), _d2),
                _solidusSolidus_2(_denominator_1(_operand), _d1),
              ),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isInteger_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _asterisk_2(_numerator_1(_self), _operand),
              _denominator_1(_self),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _times_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tlet d1 = self.numerator.gcd(operand.denominator);\n\t\t\tlet d2 = self.denominator.gcd(operand.numerator);\n\t\t\tlet numerator = (self.numerator // d1) * (operand.numerator // d2);\n\t\t\t(\n\t\t\t\td2 = self.denominator & {\n\t\t\t\t\td1 = operand.denominator\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t/* preference: answer proper integer */\n\t\t\t\tuncheckedFraction(\n\t\t\t\t\tnumerator,\n\t\t\t\t\t1L\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tFraction(\n\t\t\t\t\tnumerator,\n\t\t\t\t\t(self.denominator // d2) * (operand.denominator // d1)\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\toperand.isInteger.if {\n\t\t\t\tFraction(\n\t\t\t\t\tself.numerator * operand,\n\t\t\t\t\tself.denominator\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, times/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "asterisk",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _d1 = _gcd_2(_numerator_1(_self), _denominator_1(_operand));
        let _d2 = _gcd_2(_denominator_1(_self), _numerator_1(_operand));
        let _numerator = _asterisk_2(
          _solidusSolidus_2(_numerator_1(_self), _d1),
          _solidusSolidus_2(_numerator_1(_operand), _d2),
        );
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_d2, _denominator_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_d1, _denominator_1(_operand));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFraction_2(_numerator, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _numerator,
              _asterisk_2(
                _solidusSolidus_2(_denominator_1(_self), _d2),
                _solidusSolidus_2(_denominator_1(_operand), _d1),
              ),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isInteger_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _asterisk_2(_numerator_1(_self), _operand),
              _denominator_1(_self),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _times_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isFraction.if {\n\t\t\tlet d1 = self.numerator.gcd(operand.denominator);\n\t\t\tlet d2 = self.denominator.gcd(operand.numerator);\n\t\t\tlet numerator = (self.numerator // d1) * (operand.numerator // d2);\n\t\t\t(\n\t\t\t\td2 = self.denominator & {\n\t\t\t\t\td1 = operand.denominator\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\t/* preference: answer proper integer */\n\t\t\t\tuncheckedFraction(\n\t\t\t\t\tnumerator,\n\t\t\t\t\t1L\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tFraction(\n\t\t\t\t\tnumerator,\n\t\t\t\t\t(self.denominator // d2) * (operand.denominator // d1)\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\toperand.isInteger.if {\n\t\t\t\tFraction(\n\t\t\t\t\tself.numerator * operand,\n\t\t\t\t\tself.denominator\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\toperand.adaptToFractionAndApply(self, times/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "unicodeFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _indexOf_2(_unicodeFractionsTable_1(_system), _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.unicodeFractionsTable.indexOf(self)\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "weightedMediant",
  ["self", "operand", "m", "n"],
  sl.annotateFunction(function (_self, _operand, _m, _n) {
    /* Statements */
    let _a = _numerator_1(_self);
    let _b = _denominator_1(_self);
    let _c = _numerator_1(_operand);
    let _d = _denominator_1(_operand);
    return _if_3(
      _ampersandAmpersand_2(_isFraction_1(_m), _isFraction_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _plusSign_2(_asterisk_2(_m, _a), _asterisk_2(_n, _c)),
          _plusSign_2(_asterisk_2(_m, _b), _asterisk_2(_n, _d)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _plusSign_2(
            _asterisk_2(_m, _Float_1(_a)),
            _asterisk_2(_n, _Float_1(_c)),
          ),
          _plusSign_2(
            _asterisk_2(_m, _Float_1(_b)),
            _asterisk_2(_n, _Float_1(_d)),
          ),
        );
      }, []),
    );
  }, ["self", "operand", "m", "n"]),
  "{ :self :operand :m :n |\n\t\tlet a = self.numerator;\n\t\tlet b = self.denominator;\n\t\tlet c = operand.numerator;\n\t\tlet d = operand.denominator;\n\t\t(m.isFraction && n.isFraction).if {\n\t\t\t((m * a) + (n * c)) / ((m * b) + (n * d))\n\t\t} {\n\t\t\t(\n\t\t\t\t(m * Float(a)) + (n * Float(c))\n\t\t\t)\n\t\t\t/\n\t\t\t(\n\t\t\t\t(m * Float(b)) + (n * Float(d))\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Fraction",
  "Fraction",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(0n, 1n);
  }, ["self"]),
  "{ :self |\n\t\t0/1\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Cache",
  "Fraction",
  "unicodeFractionsTable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeFractionsTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["⅒", _Fraction_2(1n, 10n)],
          ["⅑", _Fraction_2(1n, 9n)],
          ["⅛", _Fraction_2(1n, 8n)],
          ["⅐", _Fraction_2(1n, 7n)],
          ["⅙", _Fraction_2(1n, 6n)],
          ["⅕", _Fraction_2(1n, 5n)],
          ["¼", _Fraction_2(1n, 4n)],
          ["⅓", _Fraction_2(1n, 3n)],
          ["⅜", _Fraction_2(3n, 8n)],
          ["⅖", _Fraction_2(2n, 5n)],
          ["½", _Fraction_2(1n, 2n)],
          ["⅗", _Fraction_2(3n, 5n)],
          ["⅝", _Fraction_2(5n, 8n)],
          ["⅔", _Fraction_2(2n, 3n)],
          ["¾", _Fraction_2(3n, 4n)],
          ["⅘", _Fraction_2(4n, 5n)],
          ["⅚", _Fraction_2(5n, 6n)],
          ["⅞", _Fraction_2(7n, 8n)],
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('unicodeFractionsTable') {\n\t\t\t(\n\t\t\t\t'⅒': 1/10, /* 0.1 */\n\t\t\t\t'⅑': 1/9, /* 1.111 */\n\t\t\t\t'⅛': 1/8, /* 0.125 */\n\t\t\t\t'⅐': 1/7, /* 0.142 */\n\t\t\t\t'⅙': 1/6, /* 0.166 */\n\t\t\t\t'⅕': 1/5, /* 0.2 */\n\t\t\t\t'¼': 1/4, /* 0.25 */\n\t\t\t\t'⅓': 1/3, /* 0.333 */\n\t\t\t\t'⅜': 3/8, /* 0.375 */\n\t\t\t\t'⅖': 2/5, /* 0.4 */\n\t\t\t\t'½': 1/2, /* 0.5 */\n\t\t\t\t'⅗': 3/5, /* 0.6 */\n\t\t\t\t'⅝': 5/8, /* 0.625 */\n\t\t\t\t'⅔': 2/3, /* 0.666 */\n\t\t\t\t'¾': 3/4, /* 0.75 */\n\t\t\t\t'⅘': 4/5, /* 0.8 */\n\t\t\t\t'⅚': 5/6, /* 0.833 */\n\t\t\t\t'⅞': 7/8 /* 0.875 */\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "Fraction",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_denominator),
      sl.annotateFunction(function () {
        /* Statements */
        return _simplifyInPlace_1(
          _uncheckedFraction_2(_numerator, _Integer_1(_denominator)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_denominator, _numerator, _Fraction_2);
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tdenominator.isIntegerValuedNumber.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tnumerator,\n\t\t\t\tInteger(denominator)\n\t\t\t).simplify!\n\t\t} {\n\t\t\tdenominator.adaptToIntegerAndApply(\n\t\t\t\tnumerator,\n\t\t\t\tFraction/2\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "R",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_denominator),
      sl.annotateFunction(function () {
        /* Statements */
        return _simplifyInPlace_1(
          _uncheckedFraction_2(_numerator, _Integer_1(_denominator)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_denominator, _numerator, _Fraction_2);
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tdenominator.isIntegerValuedNumber.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tnumerator,\n\t\t\t\tInteger(denominator)\n\t\t\t).simplify!\n\t\t} {\n\t\t\tdenominator.adaptToIntegerAndApply(\n\t\t\t\tnumerator,\n\t\t\t\tFraction/2\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "adaptToFractionAndApply",
  ["self", "aFraction", "aBlock/2"],
  sl.annotateFunction(function (_self, _aFraction, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aFraction, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_aFraction, _uncheckedFraction_2(_self, 1n));
  }, ["self", "aFraction", "aBlock/2"]),
  "{ :self :aFraction :aBlock/2 |\n\t\taBlock(\n\t\t\taFraction,\n\t\t\tuncheckedFraction(self, 1L)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "Fraction",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isNaN_1(_numerator),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_Integer_1(_numerator), _denominator);
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tnumerator.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\tFraction(Integer(numerator), denominator)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "R",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isNaN_1(_numerator),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_Integer_1(_numerator), _denominator);
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tnumerator.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\tFraction(Integer(numerator), denominator)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "adaptToFractionAndApply",
  ["self", "aFraction", "aBlock/2"],
  sl.annotateFunction(function (_self, _aFraction, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aFraction, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Float_1(_aFraction), _self);
  }, ["self", "aFraction", "aBlock/2"]),
  "{ :self :aFraction :aBlock/2 |\n\t\taBlock(\n\t\t\tFloat(aFraction),\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "arithmeticDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Integer_1(_arithmeticDerivative_1(_Fraction_2(_self, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tFraction(self, 1L)\n\t\t.arithmeticDerivative\n\t\t.Integer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "arithmeticDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Integer_1(_arithmeticDerivative_1(_Fraction_2(_self, 1n)));
  }, ["self"]),
  "{ :self |\n\t\tFraction(self, 1L)\n\t\t.arithmeticDerivative\n\t\t.Integer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "checkedFraction",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isInteger_1(_denominator),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _Integer_1(_numerator),
          _Integer_1(_denominator),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_numerator, _denominator], "checkedFraction");
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tdenominator.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tInteger(numerator),\n\t\t\t\tInteger(denominator)\n\t\t\t)\n\t\t} {\n\t\t\t[numerator, denominator].error('checkedFraction')\n\t\t\t/* denominator.adaptToNumberAndApply(numerator, Fraction/2) */\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "checkedFraction",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isInteger_1(_denominator),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _Integer_1(_numerator),
          _Integer_1(_denominator),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_numerator, _denominator], "checkedFraction");
      }, []),
    );
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tdenominator.isInteger.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tInteger(numerator),\n\t\t\t\tInteger(denominator)\n\t\t\t)\n\t\t} {\n\t\t\t[numerator, denominator].error('checkedFraction')\n\t\t\t/* denominator.adaptToNumberAndApply(numerator, Fraction/2) */\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "integerToFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFraction_2(_Integer_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFraction(\n\t\t\tInteger(self),\n\t\t\t1L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "integerToFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFraction_2(_Integer_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tuncheckedFraction(\n\t\t\tInteger(self),\n\t\t\t1L\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "numeratorDenominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_Integer_1(_self), 1n];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tInteger(self),\n\t\t\t1L\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "numeratorDenominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_Integer_1(_self), 1n];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tInteger(self),\n\t\t\t1L\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "uncheckedFraction",
  ["numerator", "denominator"],
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _initializeSlots_3(_newFraction_0(), _numerator, _denominator);
  }, ["numerator", "denominator"]),
  "{ :numerator :denominator |\n\t\tnewFraction().initializeSlots(\n\t\t\tnumerator,\n\t\t\tdenominator\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Fraction",
  "Fraction",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Fraction_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, Fraction/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Fraction",
  "R",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Fraction_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, Fraction/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Fraction",
  "adaptToFractionAndApply",
  ["self", "aFraction", "aBlock/2"],
  sl.annotateFunction(function (_self, _aFraction, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aFraction, _aBlock_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_aFraction, _each);
      }, ["each"]),
    );
  }, ["self", "aFraction", "aBlock/2"]),
  "{ :self :aFraction :aBlock/2 |\n\t\tself.collect { :each |\n\t\t\taBlock(aFraction, each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fraction",
  "Fraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar6 = _assertIsOfSize_2(_each, 2n);
        let _n = _at_2(__SplVar6, 1n);
        let _d = _at_2(__SplVar6, 2n);
        return _Fraction_2(_n, _d);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [n, d] = each;\n\t\t\tFraction(n, d)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fraction",
  "listToFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar6 = _assertIsOfSize_2(_each, 2n);
        let _n = _at_2(__SplVar6, 1n);
        let _d = _at_2(__SplVar6, 2n);
        return _Fraction_2(_n, _d);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [n, d] = each;\n\t\t\tFraction(n, d)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Fraction",
  "lambdomaMatrix",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar7, 1n);
    let _n = _at_2(__SplVar7, 2n);
    return _table_3(
      _swap_1(_Fraction_2),
      _listRange_2(1n, _m),
      _listRange_2(1n, _n),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [m, n] = self;\n\t\tFraction/2\n\t\t.swap\n\t\t.table([1 .. m], [1 .. n])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "adaptToFractionAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Float_1(_operand), _self);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\t/* Model: SmallInteger | Integer */\n\t\taBlock(\n\t\t\tFloat(operand),\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "rationalize",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _isInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_2(_abs_1(_self), 16n);
        let _l = _semiconvergents_2(_c, _epsilon);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Block definition: _return_1",
          ); /* Statements */
          _do_2(
            _l,
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _ifTrue_2(
                _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _r)), _epsilon),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_copySign_2(_self, _r));
                }, []),
              );
            }, ["r"]),
          );
          return _copySign_2(_self, _last_1(_l));
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tself.isInteger.if {\n\t\t\tFraction(self, 1L)\n\t\t} {\n\t\t\tlet c = self.abs.continuedFraction(16);\n\t\t\tlet l = c.semiconvergents(epsilon);\n\t\t\twithReturn { :return/1 |\n\t\t\t\tl.do { :r |\n\t\t\t\t\t((self - r).abs < epsilon).ifTrue {\n\t\t\t\t\t\tself.copySign(r).return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tself.copySign(l.last)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "rationalize",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _isInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_2(_abs_1(_self), 16n);
        let _l = _semiconvergents_2(_c, _epsilon);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Block definition: _return_1",
          ); /* Statements */
          _do_2(
            _l,
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _ifTrue_2(
                _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _r)), _epsilon),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_copySign_2(_self, _r));
                }, []),
              );
            }, ["r"]),
          );
          return _copySign_2(_self, _last_1(_l));
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tself.isInteger.if {\n\t\t\tFraction(self, 1L)\n\t\t} {\n\t\t\tlet c = self.abs.continuedFraction(16);\n\t\t\tlet l = c.semiconvergents(epsilon);\n\t\t\twithReturn { :return/1 |\n\t\t\t\tl.do { :r |\n\t\t\t\t\t((self - r).abs < epsilon).ifTrue {\n\t\t\t\t\t\tself.copySign(r).return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tself.copySign(l.last)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "approximateFraction",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _isInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_2(_abs_1(_self), 16n);
        let _l = _semiconvergents_2(_c, _epsilon);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Block definition: _return_1",
          ); /* Statements */
          _do_2(
            _l,
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _ifTrue_2(
                _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _r)), _epsilon),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_copySign_2(_self, _r));
                }, []),
              );
            }, ["r"]),
          );
          return _copySign_2(_self, _last_1(_l));
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tself.isInteger.if {\n\t\t\tFraction(self, 1L)\n\t\t} {\n\t\t\tlet c = self.abs.continuedFraction(16);\n\t\t\tlet l = c.semiconvergents(epsilon);\n\t\t\twithReturn { :return/1 |\n\t\t\t\tl.do { :r |\n\t\t\t\t\t((self - r).abs < epsilon).ifTrue {\n\t\t\t\t\t\tself.copySign(r).return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tself.copySign(l.last)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "approximateFraction",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _isInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_2(_abs_1(_self), 16n);
        let _l = _semiconvergents_2(_c, _epsilon);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Block definition: _return_1",
          ); /* Statements */
          _do_2(
            _l,
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _ifTrue_2(
                _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _r)), _epsilon),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_copySign_2(_self, _r));
                }, []),
              );
            }, ["r"]),
          );
          return _copySign_2(_self, _last_1(_l));
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tself.isInteger.if {\n\t\t\tFraction(self, 1L)\n\t\t} {\n\t\t\tlet c = self.abs.continuedFraction(16);\n\t\t\tlet l = c.semiconvergents(epsilon);\n\t\t\twithReturn { :return/1 |\n\t\t\t\tl.do { :r |\n\t\t\t\t\t((self - r).abs < epsilon).ifTrue {\n\t\t\t\t\t\tself.copySign(r).return\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tself.copySign(l.last)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "rationalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rationalize_2(_self, _times_2(1n, _power_2(10n, -5n)));
  }, ["self"]),
  "{ :self |\n\t\tself.rationalize(1E-5)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "rationalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rationalize_2(_self, _times_2(1n, _power_2(10n, -5n)));
  }, ["self"]),
  "{ :self |\n\t\tself.rationalize(1E-5)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Fraction",
  "isFractionString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[-]?[0-9]+/[0-9]+$");
  }, ["self"]),
  "{ :self |\n\t\tself.matchesRegularExpression('^[-]?[0-9]+/[0-9]+$')\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Fraction",
  "parseFraction",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _parseFractionSeparatedBy_3(_self, "/", _elseClause_0);
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.parseFractionSeparatedBy('/', elseClause/0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Fraction",
  "parseFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseFraction_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseFraction: parse failed");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseFraction {\n\t\t\tself.error('parseFraction: parse failed')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Fraction",
  "parseFractionSeparatedBy",
  ["self", "separator", "elseClause/0"],
  sl.annotateFunction(function (_self, _separator, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _separator, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _includesSubstring_2(_self, _separator),
      sl.annotateFunction(function () {
        /* Statements */
        let _parts = _splitOn_2(_self, _separator);
        return _if_3(
          _equalsSign_2(_size_1(_parts), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _parseInteger_2(_at_2(_parts, 1n), _elseClause_0),
              _parseInteger_2(_at_2(_parts, 2n), _elseClause_0),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isDecimalIntegerString_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_parseInteger_1(_self), 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _elseClause_0();
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "separator", "elseClause/0"]),
  "{ :self :separator :elseClause/0 |\n\t\tself.includesSubstring(separator).if {\n\t\t\tlet parts = self.splitOn(separator);\n\t\t\t(parts.size = 2).if {\n\t\t\t\tFraction(\n\t\t\t\t\tparts[1].parseInteger(elseClause/0),\n\t\t\t\t\tparts[2].parseInteger(elseClause/0)\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tself.isDecimalIntegerString.if {\n\t\t\t\t\tuncheckedFraction(\n\t\t\t\t\t\tself.parseInteger,\n\t\t\t\t\t\t1L\n\t\t\t\t\t)\n\t\t\t\t} {\n\t\t\t\t\telseClause()\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Fraction",
  "deriveDecimalFraction",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _deriveFractionOver_2(
      _self,
      _circumflexAccent_2(10n, _Integer_1(_scale)),
    );
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tself.deriveFractionOver(10L ^ Integer(scale))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "deriveDecimalFraction",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _deriveFractionOver_2(
      _self,
      _circumflexAccent_2(10n, _Integer_1(_scale)),
    );
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tself.deriveFractionOver(10L ^ Integer(scale))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Fraction",
  "deriveFractionOver",
  ["self", "denominator"],
  sl.annotateFunction(function (_self, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_Integer_1(_self), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(
          _round_1(_asterisk_2(_self, _Integer_1(_denominator))),
          _denominator,
        );
      }, []),
    );
  }, ["self", "denominator"]),
  "{ :self :denominator |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tInteger(self),\n\t\t\t\t1L\n\t\t\t)\n\t\t} {\n\t\t\tFraction(\n\t\t\t\t(self * Integer(denominator)).round,\n\t\t\t\tdenominator\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "deriveFractionOver",
  ["self", "denominator"],
  sl.annotateFunction(function (_self, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_Integer_1(_self), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(
          _round_1(_asterisk_2(_self, _Integer_1(_denominator))),
          _denominator,
        );
      }, []),
    );
  }, ["self", "denominator"]),
  "{ :self :denominator |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tuncheckedFraction(\n\t\t\t\tInteger(self),\n\t\t\t\t1L\n\t\t\t)\n\t\t} {\n\t\t\tFraction(\n\t\t\t\t(self * Integer(denominator)).round,\n\t\t\t\tdenominator\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "Fraction",
  "parseFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(_at_2(_self, "numerator"), _at_2(_self, "denominator"));
  }, ["self"]),
  "{ :self |\n\t\tFraction(\n\t\t\tself['numerator'],\n\t\t\tself['denominator']\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "fareyApproximants",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _p = _Fraction_2(_floor_1(_x), 1n);
    let _q = _plusSign_2(_p, 1n);
    let _a = [_p, _q];
    _timesRepeat_2(
      _hyphenMinus_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _detectLast_2(
          _a,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _lessThanSign_2(_y, _x);
          }, ["y"]),
        );
        let _q = _detectLast_2(
          _a,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _greaterThanSign_2(_y, _x);
          }, ["y"]),
        );
        return _addInPlace_2(_a, _mediant_2(_p, _q));
      }, []),
    );
    return _a;
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet p = Fraction(x.floor, 1L);\n\t\tlet q = p + 1;\n\t\tlet a = [p, q];\n\t\t(n - 2).timesRepeat {\n\t\t\tlet p = a.detectLast { :y |\n\t\t\t\ty < x\n\t\t\t};\n\t\t\tlet q = a.detectLast { :y |\n\t\t\t\ty > x\n\t\t\t};\n\t\t\ta.add!(p.mediant(q))\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Fraction",
  "fareyConvergence",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _n1 = 0n;
    let _d1 = 1n;
    let _n9 = 1n;
    let _d9 = 1n;
    let _f = 0n;
    let _fp = _fractionalPart_1(_x);
    let _a = [
      _Fraction_2(
        _if_3(
          _greaterThanSign_2(_asterisk_2(2n, _fp), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ceiling_1(_x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _floor_1(_x);
          }, []),
        ),
        1n,
      ),
    ];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_plusSign_2(_d1, _d9), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a1 = _Fraction_2(_n1, _d1);
        let _a9 = _Fraction_2(_n9, _d9);
        let _n0 = _plusSign_2(_n1, _n9);
        let _d0 = _plusSign_2(_d1, _d9);
        let _a0 = _Fraction_2(_n0, _d0);
        _if_3(
          _lessThanSign_2(_a0, _fp),
          sl.annotateFunction(function () {
            /* Statements */
            _a1 = _a0;
            _n1 = _n0;
            return _d1 = _d0;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _a9 = _a0;
            _n9 = _n0;
            return _d9 = _d0;
          }, []),
        );
        return _ifTrue_2(
          _greaterThanSign_2(
            _abs_1(_hyphenMinus_2(_fp, _f)),
            _abs_1(_hyphenMinus_2(_fp, _a0)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _f = _a0;
            return _addInPlace_2(_a, _plusSign_2(_a0, _integerPart_1(_x)));
          }, []),
        );
      }, []),
    );
    return _a;
  }, ["x", "n"]),
  "{ :x :n |\n\t\tlet n1 = 0L;\n\t\tlet d1 = 1L;\n\t\tlet n9 = 1L;\n\t\tlet d9 = 1L;\n\t\tlet f = 0L;\n\t\tlet fp = x.fractionalPart;\n\t\tlet a = [\n\t\t\tFraction(\n\t\t\t\t(2L * fp > 1L).if { x.ceiling } { x.floor },\n\t\t\t\t1L\n\t\t\t)\n\t\t];\n\t\t{\n\t\t\td1 + d9 < n\n\t\t}.whileTrue {\n\t\t\tlet a1 = Fraction(n1, d1);\n\t\t\tlet a9 = Fraction(n9, d9);\n\t\t\tlet n0 = n1 + n9;\n\t\t\tlet d0 = d1 + d9;\n\t\t\tlet a0 = Fraction(n0, d0);\n\t\t\t(a0 < fp).if {\n\t\t\t\ta1 := a0;\n\t\t\t\tn1 := n0;\n\t\t\t\td1 := d0\n\t\t\t} {\n\t\t\t\ta9 := a0;\n\t\t\t\tn9 := n0;\n\t\t\t\td9 := d0\n\t\t\t};\n\t\t\t(abs(fp - f) > abs(fp - a0)).ifTrue {\n\t\t\t\tf := a0;\n\t\t\t\ta.add!(a0 + x.integerPart)\n\t\t\t}\n\t\t};\n\t\ta\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Fraction",
  "raisedToFraction",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _raisedToFraction_2(_uncheckedFraction_2(_self, 1n), _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tuncheckedFraction(self, 1L)\n\t\t.raisedToFraction(operand)\n\t}",
);
