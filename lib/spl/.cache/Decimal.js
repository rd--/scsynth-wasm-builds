/*  Requires: Float Fraction Integer List String System  */

sl.addType(
  false,
  "Decimal",
  "Decimal",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["decimalFraction", "scale"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Decimal",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Decimal",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Decimal",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Decimal",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Decimal",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "Decimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _Decimal_2(_decimalFraction_1(_self), _scale);
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tDecimal(\n\t\t\tself.decimalFraction,\n\t\t\tscale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "rescaleDecimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _Decimal_2(_decimalFraction_1(_self), _scale);
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tDecimal(\n\t\t\tself.decimalFraction,\n\t\t\tscale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "Float",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.decimalFraction)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "F",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.decimalFraction)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "decimalToFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self.decimalFraction)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_decimalFraction_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>Integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.decimalFraction)\n\t\t} {\n\t\t\tself.error('Decimal>>Integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_decimalFraction_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>Integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.decimalFraction)\n\t\t} {\n\t\t\tself.error('Decimal>>Integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "decimalToInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_decimalFraction_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>Integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.decimalFraction)\n\t\t} {\n\t\t\tself.error('Decimal>>Integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "SmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSmallInteger(Integer(self))\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "decimalToSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tSmallInteger(Integer(self))\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "absoluteValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _abs_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.abs,\n\t\t\tself.scale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "abs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _abs_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.abs,\n\t\t\tself.scale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "adaptToFractionAndApply",
  ["self", "aFraction", "aBlock/2"],
  sl.annotateFunction(function (_self, _aFraction, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aFraction, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Decimal_2(_aFraction, _scale_1(_self)), _self);
  }, ["self", "aFraction", "aBlock/2"]),
  "{ :self :aFraction :aBlock/2 |\n\t\taBlock(\n\t\t\tDecimal(aFraction, self.scale),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "adaptToIntegerAndApply",
  ["self", "anInteger", "aBlock/2"],
  sl.annotateFunction(function (_self, _anInteger, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anInteger, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Decimal_2(_anInteger, 0n), _self);
  }, ["self", "anInteger", "aBlock/2"]),
  "{ :self :anInteger :aBlock/2 |\n\t\taBlock(\n\t\t\tDecimal(anInteger, 0L),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "adaptToNumberAndApply",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_Decimal_2(_aNumber, 0n), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Decimal>>adaptToNumberAndApply: not integer", [
          _aNumber,
        ]);
      }, []),
    );
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\t/* Model: SmallInteger | Integer */\n\t\taNumber.isInteger.if {\n\t\t\taBlock(\n\t\t\t\tDecimal(aNumber, 0L),\n\t\t\t\tself\n\t\t\t)\n\t\t} {\n\t\t\tself.error('Decimal>>adaptToNumberAndApply: not integer', [aNumber])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "ceiling",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_ceiling_1(_decimalFraction_1(_self)), 0n);
  }, ["self"]),
  "{ :self |\n\t\tDecimal(self.decimalFraction.ceiling, 0L)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "continuedFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuedFraction_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.continuedFraction\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "decimalToFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _decimalFraction_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "denominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _denominator_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.denominator\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "divide",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isDecimal_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _divideDecimal_3(_self, _operand, _max_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToDecimalAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\toperand.isDecimal.if {\n\t\t\t\tdivideDecimal(self, operand, max/2)\n\t\t\t} {\n\t\t\t\toperand.adaptToDecimalAndApply(self, divide/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "solidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isDecimal_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _divideDecimal_3(_self, _operand, _max_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToDecimalAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\toperand.isDecimal.if {\n\t\t\t\tdivideDecimal(self, operand, max/2)\n\t\t\t} {\n\t\t\t\toperand.adaptToDecimalAndApply(self, divide/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "divideDecimal",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _Decimal_2(
      _solidus_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
      _aBlock_2(_scale_1(_self), _scale_1(_operand)),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\tDecimal(\n\t\t\tself.decimalFraction / operand.decimalFraction,\n\t\t\taBlock(self.scale, operand.scale)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "floor",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.floor\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "fractionalPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(
      _fractionalPart_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tDecimal(\n\t\t\tself.decimalFraction.fractionalPart,\n\t\t\tself.scale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "integerDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_realDigits_1(_self), 2n);
    let _d = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_List_2(_abs_1(_n), 0n), _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _d;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [d, n] = self.realDigits;\n\t\t(n < 0L).if {\n\t\t\tList(n.abs, 0L) ++ d\n\t\t} {\n\t\t\td\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "decimalExpansion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_realDigits_1(_self), 2n);
    let _d = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_List_2(_abs_1(_n), 0n), _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _d;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [d, n] = self.realDigits;\n\t\t(n < 0L).if {\n\t\t\tList(n.abs, 0L) ++ d\n\t\t} {\n\t\t\td\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "integerPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerPart_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.integerPart\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "truncate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerPart_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.integerPart\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isCloseBy",
  ["self", "aNumber", "epsilon"],
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _isCloseBy_3(_Float_1(_self), _Float_1(_aNumber), _epsilon);
  }, ["self", "aNumber", "epsilon"]),
  "{ :self :aNumber :epsilon |\n\t\tFloat(self).isCloseBy(\n\t\t\tFloat(aNumber),\n\t\t\tepsilon\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isEqualBy",
  ["self", "anObject", "aBlock/2"],
  sl.annotateFunction(function (_self, _anObject, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anObject, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isDecimal_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _decimalFraction_1(_self),
          _decimalFraction_1(_anObject),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNumber_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToDecimalAndApply_3(_anObject, _self, _aBlock_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isDecimal.if {\n\t\t\tself.decimalFraction = anObject.decimalFraction\n\t\t} {\n\t\t\tanObject.isNumber.if {\n\t\t\t\tanObject.adaptToDecimalAndApply(self, aBlock/2)\n\t\t\t} {\n\t\t\t\tfalse\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isExact",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.isIntegerValuedNumber\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isLess",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLessOn_3(_self, _operand, _decimalFraction_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tisLessOn(self, operand, decimalFraction/1)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "lessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLessOn_3(_self, _operand, _decimalFraction_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tisLessOn(self, operand, decimalFraction/1)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, isLess/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isNegative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNegative_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.isNegative\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isPowerOfTwo",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPowerOfTwo_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.isPowerOfTwo\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isRealValuedNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "isSmallIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSmallIntegerValuedNumber_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.isSmallIntegerValuedNumber\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "negate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _negate_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.negate,\n\t\t\tself.scale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "hyphenMinus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _negate_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.negate,\n\t\t\tself.scale\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "normalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalInteger_1(_Integer_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tInteger(self).normalInteger\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "numerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _numerator_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.numerator\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "one",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_Fraction_2(1n, 1n), _scale_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDecimal(1/1, self.scale)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "plus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _plusSign_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _plus_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tuncheckedDecimal(\n\t\t\t\tself.decimalFraction + operand.decimalFraction,\n\t\t\t\tself.scale.max(operand.scale)\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, plus/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "plusSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _plusSign_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _plus_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tuncheckedDecimal(\n\t\t\t\tself.decimalFraction + operand.decimalFraction,\n\t\t\t\tself.scale.max(operand.scale)\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, plus/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "power",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "power");
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t/* Model: SmallInteger | Integer */\n\t\taNumber.isInteger.if {\n\t\t\tself.raisedToInteger(aNumber)\n\t\t} {\n\t\t\tself.unimplementedCase('power')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "circumflexAccent",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "power");
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t/* Model: SmallInteger | Integer */\n\t\taNumber.isInteger.if {\n\t\t\tself.raisedToInteger(aNumber)\n\t\t} {\n\t\t\tself.unimplementedCase('power')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "precision",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _integerLength_2(_truncate_1(_self), 10n),
      _scale_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.truncate.integerLength(10L) + self.scale\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _scale = _scale_1(_self);
    return _if_3(
      _isZero_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(
          _integerString_2(_Integer_1(_integerPart_1(_self)), 10n),
          "D",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _fraction = _decimalFraction_1(_self);
        return _format_2("%%.%D", [
          _if_3(
            _isNegative_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return "-";
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return "";
            }, []),
          ),
          _integerString_2(_abs_1(_integerPart_1(_fraction)), 10n),
          _padLeft_3(
            _integerString_2(
              _L_1(
                _asterisk_2(
                  _abs_1(_fractionalPart_1(_fraction)),
                  _circumflexAccent_2(10n, _scale),
                ),
              ),
              10n,
            ),
            [_scale],
            "0",
          ),
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet scale = self.scale;\n\t\tscale.isZero.if {\n\t\t\tInteger(self.integerPart)\n\t\t\t.integerString(10L) ++ 'D'\n\t\t} {\n\t\t\tlet fraction = self.decimalFraction;\n\t\t\t'%%.%D'.format(\n\t\t\t\t[\n\t\t\t\t\tself.isNegative.if {\n\t\t\t\t\t\t'-'\n\t\t\t\t\t} {\n\t\t\t\t\t\t''\n\t\t\t\t\t},\n\t\t\t\t\tfraction\n\t\t\t\t\t.integerPart\n\t\t\t\t\t.abs\n\t\t\t\t\t.integerString(10L),\n\t\t\t\t\t(fraction.fractionalPart.abs * (10L ^ scale))\n\t\t\t\t\t.L\n\t\t\t\t\t.integerString(10L)\n\t\t\t\t\t.padLeft([scale], '0')\n\t\t\t\t]\n\t\t\t)\n\t\t}\n\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "raisedToInteger",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _uncheckedDecimal_2(
      _raisedToInteger_2(_decimalFraction_1(_self), _aNumber),
      _if_3(
        _isIntegerValuedNumber_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _scale_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_scale_1(_self), _aNumber);
        }, []),
      ),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.raisedToInteger(aNumber),\n\t\t\tself.isIntegerValuedNumber.if {\n\t\t\t\tself.scale\n\t\t\t} {\n\t\t\t\tself.scale * aNumber\n\t\t\t}\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "realDigits",
  ["self", "base", "size"],
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _realDigits_3(_decimalFraction_1(_self), _base, _size);
  }, ["self", "base", "size"]),
  "{ :self :base :size |\n\t\tself.decimalFraction.realDigits(base, size)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "realDigits",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_plusSign_2(_scale_1(_self), 1n), 0n), 1n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _abs_1(_unscaledInteger_1(_self));
        return [
          _integerDigits_2(_u, 10n),
          _hyphenMinus_2(_integerLength_2(_u, 10n), _scale_1(_self)),
        ];
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t[List(self.scale + 1, 0L), 1L]\n\t\t} {\n\t\t\tlet u = self.unscaledInteger.abs;\n\t\t\t[\n\t\t\t\tu.integerDigits(10L),\n\t\t\t\tu.integerLength(10L) - self.scale\n\t\t\t]\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "reciprocal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>reciprocal: zero divide");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Decimal_2(
          _reciprocal_1(_decimalFraction_1(_self)),
          _if_3(
            _isZero_1(_scale_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _defaultDecimalScale_1(_system);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _scale_1(_self);
            }, []),
          ),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tself.error('Decimal>>reciprocal: zero divide')\n\t\t} {\n\t\t\tDecimal(\n\t\t\t\tself.decimalFraction.reciprocal,\n\t\t\t\tself.scale.isZero.if {\n\t\t\t\t\tsystem.defaultDecimalScale\n\t\t\t\t} {\n\t\t\t\t\tself.scale\n\t\t\t\t}\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "solidus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>reciprocal: zero divide");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Decimal_2(
          _reciprocal_1(_decimalFraction_1(_self)),
          _if_3(
            _isZero_1(_scale_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _defaultDecimalScale_1(_system);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _scale_1(_self);
            }, []),
          ),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tself.error('Decimal>>reciprocal: zero divide')\n\t\t} {\n\t\t\tDecimal(\n\t\t\t\tself.decimalFraction.reciprocal,\n\t\t\t\tself.scale.isZero.if {\n\t\t\t\t\tsystem.defaultDecimalScale\n\t\t\t\t} {\n\t\t\t\t\tself.scale\n\t\t\t\t}\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "round",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_1(_decimalFraction_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.decimalFraction.round\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "square",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _square_1(_decimalFraction_1(_self)),
      _asterisk_2(_scale_1(_self), 2n),
    );
  }, ["self"]),
  "{ :self |\n\t\tuncheckedDecimal(\n\t\t\tself.decimalFraction.square,\n\t\t\tself.scale * 2\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "subtract",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _hyphenMinus_2(
            _decimalFraction_1(_self),
            _decimalFraction_1(_operand),
          ),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _subtract_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tuncheckedDecimal(\n\t\t\t\tself.decimalFraction - operand.decimalFraction,\n\t\t\t\tself.scale.max(operand.scale)\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, subtract/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "hyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _hyphenMinus_2(
            _decimalFraction_1(_self),
            _decimalFraction_1(_operand),
          ),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _subtract_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\tuncheckedDecimal(\n\t\t\t\tself.decimalFraction - operand.decimalFraction,\n\t\t\t\tself.scale.max(operand.scale)\n\t\t\t)\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, subtract/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "times",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _timesDecimal_3(_self, _operand, _max_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _times_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\ttimesDecimal(self, operand, max/2) /* plus/2 */\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, times/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "asterisk",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _timesDecimal_3(_self, _operand, _max_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _times_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isDecimal.if {\n\t\t\ttimesDecimal(self, operand, max/2) /* plus/2 */\n\t\t} {\n\t\t\toperand.adaptToDecimalAndApply(self, times/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "timesDecimal",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _Decimal_2(
      _asterisk_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
      _aBlock_2(_scale_1(_self), _scale_1(_operand)),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\tDecimal(\n\t\t\tself.decimalFraction * operand.decimalFraction,\n\t\t\taBlock(self.scale, operand.scale)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "truncateScale",
  ["self", "k", "mode/1"],
  sl.annotateFunction(function (_self, _k, _mode_1) {
    sl.splArityCheck(
      _mode_1,
      1,
      "Block definition: _self, _k, _mode_1",
    ); /* Statements */
    let _s = _scale_1(_self);
    return _if_3(
      _lessThanSign_2(_k, _s),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _decimalFraction_1(_self);
        let _n = _numerator_1(_f);
        let _d = _denominator_1(_f);
        let _i = _asterisk_2(_n, _solidus_2(_circumflexAccent_2(10n, _s), _d));
        let _j = _circumflexAccent_2(10n, _hyphenMinus_2(_s, _k));
        return _Decimal_2(
          _Fraction_2(
            _mode_1(_solidus_2(_i, _j)),
            _circumflexAccent_2(10n, _k),
          ),
          _k,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, _s),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "truncateScale: k > s");
          }, []),
        );
      }, []),
    );
  }, ["self", "k", "mode/1"]),
  "{ :self :k :mode/1 |\n\t\tlet s = self.scale;\n\t\t(k < s).if {\n\t\t\tlet f = self.decimalFraction;\n\t\t\tlet n = f.numerator;\n\t\t\tlet d = f.denominator;\n\t\t\tlet i = n * ((10L ^ s) / d);\n\t\t\tlet j = 10L ^ (s - k);\n\t\t\tDecimal(\n\t\t\t\tFraction(\n\t\t\t\t\tmode(i / j),\n\t\t\t\t\t10L ^ k\n\t\t\t\t),\n\t\t\t\tk\n\t\t\t)\n\t\t} {\n\t\t\t(k = s).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\tself.error('truncateScale: k > s')\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "truncateScale",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _truncateScale_3(_self, _k, _truncate_1);
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.truncateScale(k, truncate/1)\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "unscaledInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(
      _asterisk_2(
        _decimalFraction_1(_self),
        _circumflexAccent_2(10n, _scale_1(_self)),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.decimalFraction * (10L ^ self.scale)).L\n\t}",
);

sl.addMethodToExistingType(
  "Decimal",
  "Decimal",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_Fraction_2(0n, 1n), _scale_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDecimal(0/1, self.scale)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Decimal",
  "Decimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isCollection_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _scale,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _Decimal_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _deriveDecimalFraction_2(_self, _scale),
          _Integer_1(_scale),
        );
      }, []),
    );
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tscale.isCollection.if {\n\t\t\tscale.collect { :each |\n\t\t\t\tDecimal(self, each)\n\t\t\t}\n\t\t} {\n\t\t\tuncheckedDecimal(\n\t\t\t\tself.deriveDecimalFraction(scale),\n\t\t\t\tInteger(scale)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Decimal",
  "adaptToDecimalAndApply",
  ["self", "receiver", "aBlock/2"],
  sl.annotateFunction(function (_self, _receiver, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _receiver, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_receiver, _Decimal_2(_self, _scale_1(_receiver)));
  }, ["self", "receiver", "aBlock/2"]),
  "{ :self :receiver :aBlock/2 |\n\t\taBlock(\n\t\t\treceiver,\n\t\t\tDecimal(self, receiver.scale)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Decimal",
  "fractionToDecimal",
  ["self", "defaultScale"],
  sl.annotateFunction(function (_self, _defaultScale) {
    /* Statements */
    let _d = _denominator_1(_self);
    let _k = _if_3(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_d, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isZero_1(_powerMod_3(10n, _d, _d));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_primeSignature_1(_d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_defaultScale);
      }, []),
    );
    return _uncheckedDecimal_2(_self, _k);
  }, ["self", "defaultScale"]),
  "{ :self :defaultScale |\n\t\tlet d = self.denominator;\n\t\tlet k = (\n\t\t\td != 1L& {\n\t\t\t\tpowerMod(10L, d, d).isZero\n\t\t\t}\n\t\t).if {\n\t\t\td.primeSignature.first\n\t\t} {\n\t\t\tInteger(defaultScale)\n\t\t};\n\t\tuncheckedDecimal(self, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Decimal",
  "uncheckedDecimal",
  ["fraction", "scale"],
  sl.annotateFunction(function (_fraction, _scale) {
    /* Statements */
    return _initializeSlots_3(_newDecimal_0(), _fraction, _scale);
  }, ["fraction", "scale"]),
  "{ :fraction :scale |\n\t\tnewDecimal().initializeSlots(\n\t\t\tfraction,\n\t\t\tscale\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Decimal",
  "Decimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isCollection_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _scale,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _Decimal_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDecimal_2(_Fraction_2(_self, 1n), _scale);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Decimal_2(_deriveDecimalFraction_2(_self, _scale), _scale);
          }, []),
        );
      }, []),
    );
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tscale.isCollection.if {\n\t\t\tscale.collect { :each |\n\t\t\t\tDecimal(self, each)\n\t\t\t}\n\t\t} {\n\t\t\t/* Model: SmallInteger | Integer */\n\t\t\tself.isInteger.if {\n\t\t\t\tuncheckedDecimal(\n\t\t\t\t\tFraction(self, 1L),\n\t\t\t\t\tscale\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tDecimal(\n\t\t\t\t\tself.deriveDecimalFraction(\n\t\t\t\t\t\tscale\n\t\t\t\t\t),\n\t\t\t\t\tscale\n\t\t\t\t)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Decimal",
  "adaptToDecimalAndApply",
  ["self", "receiver", "aBlock/2"],
  sl.annotateFunction(function (_self, _receiver, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _receiver, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Float_1(_receiver), _self);
  }, ["self", "receiver", "aBlock/2"]),
  "{ :self :receiver :aBlock/2 |\n\t\t/* Model: SmallInteger | Integer */\n\t\taBlock(\n\t\t\tFloat(receiver),\n\t\t\tself\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Decimal",
  "Decimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _uncheckedDecimal_2(_Fraction_2(_self, 1n), _scale);
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tuncheckedDecimal(\n\t\t\tFraction(self, 1L),\n\t\t\tscale\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Decimal",
  "integerToDecimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _uncheckedDecimal_2(_Fraction_2(_self, 1n), _scale);
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tuncheckedDecimal(\n\t\t\tFraction(self, 1L),\n\t\t\tscale\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Decimal",
  "adaptToDecimalAndApply",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_aNumber, _Decimal_2(_self, 0n));
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\taBlock(aNumber, Decimal(self, 0L))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Decimal",
  "adaptToDecimalAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_operand, _each);
      }, ["each"]),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\tself.collect { :each |\n\t\t\taBlock(operand, each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Decimal",
  "truncateScale",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _truncateScale_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
  "{ :self :k |\n\t\tself.collect { :each |\n\t\t\teach.truncateScale(k)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Decimal",
  "Decimal",
  ["self", "scale"],
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_scale, _self, _Decimal_2);
  }, ["self", "scale"]),
  "{ :self :scale |\n\t\tscale.adaptToCollectionAndApply(self, Decimal/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Decimal",
  "Decimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar2, 1n);
        let _s = _at_2(__SplVar2, 2n);
        return _Decimal_2(_x, _s);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [x, s] = each;\n\t\t\tDecimal(x, s)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Decimal",
  "parseDecimal",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    let _parts = _splitOn_2(_self, "D");
    return _if_3(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _parseDecimalWithScale_3(
          _at_2(_parts, 1n),
          _if_3(
            _isEmpty_1(_at_2(_parts, 2n)),
            sl.annotateFunction(function () {
              /* Statements */
              return null;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _parseDecimalInteger_2(
                _at_2(_parts, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _error_2(_self, "parseDecimal: invalid scale");
                }, []),
              );
            }, []),
          ),
          _elseClause_0,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tlet parts = self.splitOn('D');\n\t\t(parts.size = 2L).if {\n\t\t\tparseDecimalWithScale(\n\t\t\t\tparts[1],\n\t\t\t\tparts[2].isEmpty.if {\n\t\t\t\t\tnil\n\t\t\t\t} {\n\t\t\t\t\tparts[2].parseDecimalInteger {\n\t\t\t\t\t\tself.error('parseDecimal: invalid scale')\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\telseClause/0\n\t\t\t)\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Decimal",
  "parseDecimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimal_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseDecimal");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseDecimal {\n\t\t\tself.error('String>>parseDecimal')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Decimal",
  "parseDecimalWithScale",
  ["self", "scaleOrNil", "elseClause/0"],
  sl.annotateFunction(function (_self, _scaleOrNil, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _scaleOrNil, _elseClause_0",
    ); /* Statements */
    let _parts = _splitOn_2(_self, ".");
    return _caseOf_3(
      _size_1(_parts),
      [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDecimal_2(
              _uncheckedFraction_2(
                _parseInteger_2(_at_2(_parts, 1n), _elseClause_0),
                1n,
              ),
              _ifNil_2(
                _scaleOrNil,
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0n;
                }, []),
              ),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            let _sign = _if_3(
              _beginsWith_2(_self, "-"),
              sl.annotateFunction(function () {
                /* Statements */
                return -1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
            let _i = _parseInteger_2(_at_2(_parts, 1n), _elseClause_0);
            let _f = _copySign_2(
              _sign,
              _parseInteger_2(_at_2(_parts, 2n), _elseClause_0),
            );
            let _k = _size_1(_at_2(_parts, 2n));
            _ifNotNil_2(
              _scaleOrNil,
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_scaleOrNil, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _f = _asterisk_2(
                      _f,
                      _circumflexAccent_2(10n, _hyphenMinus_2(_scaleOrNil, _k)),
                    );
                    return _k = _scaleOrNil;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_2(_self, "parseDecimal: invalid scale");
                  }, []),
                );
              }, []),
            );
            return _uncheckedDecimal_2(
              _plusSign_2(_i, _Fraction_2(_f, _circumflexAccent_2(10n, _k))),
              _k,
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "scaleOrNil", "elseClause/0"]),
  "{ :self :scaleOrNil :elseClause/0 |\n\t\tlet parts = self.splitOn('.');\n\t\tparts.size.caseOf(\n\t\t\t[\n\t\t\t\t1L -> {\n\t\t\t\t\tuncheckedDecimal(\n\t\t\t\t\t\tuncheckedFraction(\n\t\t\t\t\t\t\tparts[1].parseInteger(elseClause/0),\n\t\t\t\t\t\t\t1L\n\t\t\t\t\t\t),\n\t\t\t\t\t\tscaleOrNil.ifNil { 0L }\n\t\t\t\t\t)\n\t\t\t\t},\n\t\t\t\t2L -> {\n\t\t\t\t\tlet sign = self.beginsWith('-').if { -1L } { 1L };\n\t\t\t\t\tlet i = parts[1].parseInteger(elseClause/0);\n\t\t\t\t\tlet f = sign.copySign(parts[2].parseInteger(elseClause/0));\n\t\t\t\t\tlet k = parts[2].size;\n\t\t\t\t\tscaleOrNil.ifNotNil {\n\t\t\t\t\t\t(scaleOrNil >= k).if {\n\t\t\t\t\t\t\tf := f * (10L ^ (scaleOrNil - k));\n\t\t\t\t\t\t\tk := scaleOrNil\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tself.error('parseDecimal: invalid scale')\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\tuncheckedDecimal(\n\t\t\t\t\t\ti + Fraction(f, 10L ^ k),\n\t\t\t\t\t\tk\n\t\t\t\t\t)\n\t\t\t\t}\n\t\t\t]\n\t\t) {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Decimal",
  "defaultDecimalScale",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 28n;
  }, ["unused"]),
  "{ :unused |\n\t\t28L\n\t}",
);
