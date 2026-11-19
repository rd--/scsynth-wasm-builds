/*  Requires: List Float String  */

sl.addType(
  true,
  "Integer",
  "Integer",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Binary",
    "@Number",
    "@ImplicitFloat",
  ],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Binary",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@ImplicitFloat",
  "Integer",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isLessOrEqual",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self <= _operand;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _isLessOrEqual_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand)) {\n\t\t\treturn _self <= _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, isLessOrEqual/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "lessThanSignEqualsSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self <= _operand;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _isLessOrEqual_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand)) {\n\t\t\treturn _self <= _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, isLessOrEqual/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "Float",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "F",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerToFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "SmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Integer>>SmallInteger: not small integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallIntegerValuedNumber.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself.error('Integer>>SmallInteger: not small integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerToSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Integer>>SmallInteger: not small integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallIntegerValuedNumber.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself.error('Integer>>SmallInteger: not small integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "adaptToNumberAndApply",
  ["self", "aNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aNumber, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_aNumber, _Float_1(_self));
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\t/* Model: SmallInteger | Integer */\n\t\taBlock(aNumber, Float(self))\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitAnd",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self & _operand;
    } else if (sl.isFloat(_operand)) {
      return _self & BigInt(_operand);
    }
    /* Statements */
    return _error_3(_self, "bitAnd: operand not a Integer or Float", [
      _operand,
    ]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand)) {\n\t\t\treturn _self & _operand;\n\t\t} else if(sl.isFloat(_operand)) {\n\t\t\treturn _self & BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('bitAnd: operand not a Integer or Float', [operand])\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitNot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return ~_self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn ~_self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitOr",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self | _operand;
    } else if (sl.isFloat(_operand)) {
      return _self | BigInt(_operand);
    }
    /* Statements */
    return _error_3(_self, "bitOr: operand not a Integer or Float", [_operand]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand)) {\n\t\t\treturn _self | _operand;\n\t\t} else if(sl.isFloat(_operand)) {\n\t\t\treturn _self | BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('bitOr: operand not a Integer or Float', [operand])\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitShiftLeft",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self << BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftLeft_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* Model: SmallInteger | Integer */\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self << BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, bitShiftLeft/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "lessThanSignLessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self << BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftLeft_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* Model: SmallInteger | Integer */\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self << BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, bitShiftLeft/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitShiftRight",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self >> BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftRight_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* Model: SmallInteger | Integer */\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self >> BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, bitShiftRight/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "greaterThanSignGreaterThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self >> BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftRight_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* Model: SmallInteger | Integer */\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self >> BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, bitShiftRight/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitXor",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self ^ _operand;
    } else if (sl.isFloat(_operand)) {
      return _self ^ BigInt(_operand);
    }
    /* Statements */
    return _error_3(_self, "bitXor: operand not a Integer or Float", [
      _operand,
    ]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isInteger(_operand)) {\n\t\t\treturn _self ^ _operand;\n\t\t} else if(sl.isFloat(_operand)) {\n\t\t\treturn _self ^ BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('bitXor: operand not a Integer or Float', [operand])\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "ceiling",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "ceilingDivide",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _ifTrue_2(
      _lessThanSign_2(_b, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _negate_1(_a);
        return _b = _negate_1(_b);
      }, []),
    );
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(
      _greaterThanSign_2(_r, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_q, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(b < 0L).ifTrue {\n\t\t\ta := -a;\n\t\t\tb := -b\n\t\t};\n\t\tlet q = a // b;\n\t\tlet r = a \\\\ b;\n\t\t(r > 0L).if {\n\t\t\tq + 1L\n\t\t} {\n\t\t\tq\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.integerString(10)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "countLeadingZeroes",
  ["self", "base", "wordSize"],
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _size_1(
      _takeWhile_2(_integerDigits_3(_self, _base, _wordSize), _isZero_1),
    );
  }, ["self", "base", "wordSize"]),
  "{ :self :base :wordSize |\n\t\tself.integerDigits(base, wordSize).takeWhile(isZero/1).size\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "decimalPeriod",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
  "{ :unused |\n\t\t0L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "denominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
  "{ :self |\n\t\t1L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "divide",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isInteger_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, _anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t/* Model: SmallInteger | Integer */\n\t\tanObject.isInteger.if {\n\t\t\tFraction(\n\t\t\t\tself,\n\t\t\t\tanObject\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, divide/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "solidus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isInteger_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, _anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t/* Model: SmallInteger | Integer */\n\t\tanObject.isInteger.if {\n\t\t\tFraction(\n\t\t\t\tself,\n\t\t\t\tanObject\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, divide/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "floor",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "floorDivide",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_r, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return (_exclamationMarkEqualsSign_2(
            _lessThanSign_2(_r, 0n),
            _lessThanSign_2(_b, 0n),
          ));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_q, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet q = a // b;\n\t\tlet r = a \\\\ b;\n\t\t(\n\t\t\tr != 0L & {\n\t\t\t\t((r < 0L) != (b < 0L))\n\t\t\t}\n\t\t).if  {\n\t\t\tq - 1L\n\t\t} {\n\t\t\tq\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "floorLog",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Integer>>floorLog: is only defined for x > 0", [
          _radix,
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_numberOfDigitsInBase_2(_self, _radix), 1n);
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\t(self <= 0L).if {\n\t\t\tself.error('Integer>>floorLog: is only defined for x > 0', [radix])\n\t\t} {\n\t\t\tself.numberOfDigitsInBase(radix) - 1L\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "highBitOfInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _realLength = _digitLength_1(_self);
      let _lastDigit = _digitAt_2(_self, _realLength);
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_lastDigit, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _realLength = _hyphenMinus_2(_realLength, 1n);
          return _ifTrue_2(
            _equalsSign_2(_realLength, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0n);
            }, []),
          );
        }, []),
      );
      return _plusSign_2(
        _highBitOfByte_1(_Float_1(_lastDigit)),
        _asterisk_2(8n, _hyphenMinus_2(_realLength, 1n)),
      );
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\twithReturn { :return/1 |\n\t\t\tlet realLength = self.digitLength;\n\t\t\tlet lastDigit = self.digitAt(realLength);\n\t\t\t{\n\t\t\t\tlastDigit = 0L\n\t\t\t}.whileTrue {\n\t\t\t\trealLength := realLength - 1L;\n\t\t\t\t(realLength = 0L).ifTrue {\n\t\t\t\t\t0L.return\n\t\t\t\t}\n\t\t\t};\n\t\t\tFloat(lastDigit).highBitOfByte + (8L * (realLength - 1L))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerChop",
  ["self", "unused"],
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
  "{ :self :unused |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerChop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerDigits",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isBetween_3(_radix, 2n, 36n),
          sl.annotateFunction(function () {
            /* Statements */
            return _digitValue_1(
              _characters_1(_integerString_2(_abs_1(_self), _radix)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerDigits_2(_SmallInteger_1(_self), _radix);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_radix, _self, _integerDigits_2);
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tradix.isIntegerValuedNumber.if {\n\t\t\tradix.isBetween(2L, 36L).if {\n\t\t\t\tself.abs.integerString(radix).characters.digitValue\n\t\t\t} {\n\t\t\t\tSmallInteger(self).integerDigits(radix)\n\t\t\t}\n\t\t} {\n\t\t\tradix.adaptToIntegerAndApply(self, integerDigits/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerLength",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_integerString_2(_abs_1(_self), _radix));
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tself.abs.integerString(radix).size\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerLengthDirectForm",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = 1n;
        let _m = _abs_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _m,
              _circumflexAccent_2(_radix, _n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 1n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.isZero.if {\n\t\t\t0L\n\t\t} {\n\t\t\tlet n = 1L;\n\t\t\tlet m = self.abs;\n\t\t\t{\n\t\t\t\tm >= (radix ^ n)\n\t\t\t}.whileTrue {\n\t\t\t\tn := n + 1L\n\t\t\t};\n\t\t\tn\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self < 2n) {
      return _self;
    }
    if (_self < 16n) {
      return BigInt(Math.sqrt(Number(_self)) | 0);
    }
    let x0, x1;
    if (_self < 4503599627370496n) {
      x1 = BigInt(Math.sqrt(Number(_self)) | 0) - 3n;
    } else {
      const vlen = _self.toString().length;
      if (!(vlen & 1)) {
        x1 = 10n ** (BigInt(vlen / 2));
      } else {
        x1 = 4n * 10n ** (BigInt((vlen / 2) | 0));
      }
    }
    do {
      x0 = x1;
      x1 = ((_self / x0) + x0) >> 1n;
    } while ((x0 !== x1 && x0 !== (x1 - 1n)));
    return x0;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\t/* https://github.com/Aisse-258/bigint-isqrt */\n\t\tif (_self < 2n) {\n\t\t\treturn _self;\n\t\t}\n\t\tif (_self < 16n) {\n\t\t\treturn BigInt(Math.sqrt(Number(_self)) | 0);\n\t\t}\n\t\tlet x0, x1;\n\t\tif (_self < 4503599627370496n) {\n\t\t\tx1 = BigInt(Math.sqrt(Number(_self)) | 0) - 3n;\n\t\t} else {\n\t\t\tconst vlen = _self.toString().length;\n\t\t\tif (!(vlen & 1)) {\n\t\t\t\tx1 = 10n ** (BigInt(vlen / 2));\n\t\t\t} else {\n\t\t\t\tx1 = 4n * 10n ** (BigInt((vlen / 2) | 0));\n\t\t\t}\n\t\t}\n\t\tdo {\n\t\t\tx0 = x1;\n\t\t\tx1 = ((_self / x0) + x0) >> 1n;\n\t\t} while ((x0 !== x1 && x0 !== (x1 - 1n)));\n\t\treturn x0;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self < 2n) {
      return _self;
    }
    if (_self < 16n) {
      return BigInt(Math.sqrt(Number(_self)) | 0);
    }
    let x0, x1;
    if (_self < 4503599627370496n) {
      x1 = BigInt(Math.sqrt(Number(_self)) | 0) - 3n;
    } else {
      const vlen = _self.toString().length;
      if (!(vlen & 1)) {
        x1 = 10n ** (BigInt(vlen / 2));
      } else {
        x1 = 4n * 10n ** (BigInt((vlen / 2) | 0));
      }
    }
    do {
      x0 = x1;
      x1 = ((_self / x0) + x0) >> 1n;
    } while ((x0 !== x1 && x0 !== (x1 - 1n)));
    return x0;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\t/* https://github.com/Aisse-258/bigint-isqrt */\n\t\tif (_self < 2n) {\n\t\t\treturn _self;\n\t\t}\n\t\tif (_self < 16n) {\n\t\t\treturn BigInt(Math.sqrt(Number(_self)) | 0);\n\t\t}\n\t\tlet x0, x1;\n\t\tif (_self < 4503599627370496n) {\n\t\t\tx1 = BigInt(Math.sqrt(Number(_self)) | 0) - 3n;\n\t\t} else {\n\t\t\tconst vlen = _self.toString().length;\n\t\t\tif (!(vlen & 1)) {\n\t\t\t\tx1 = 10n ** (BigInt(vlen / 2));\n\t\t\t} else {\n\t\t\t\tx1 = 4n * 10n ** (BigInt((vlen / 2) | 0));\n\t\t\t}\n\t\t}\n\t\tdo {\n\t\t\tx0 = x1;\n\t\t\tx1 = ((_self / x0) + x0) >> 1n;\n\t\t} while ((x0 !== x1 && x0 !== (x1 - 1n)));\n\t\treturn x0;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedIntegerString_2(_self, _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_radix, _self, _integerString_2);
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tradix.isIntegerValuedNumber.if {\n\t\t\tself.uncheckedIntegerString(radix)\n\t\t} {\n\t\t\tradix.adaptToIntegerAndApply(self, integerString/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isEqual",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self === BigInt(_operand);
    }
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _isEqual_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self === BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.isNumber & {\n\t\t\toperand.adaptToIntegerAndApply(self, isEqual/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "equalsSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self === BigInt(_operand);
    }
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _isEqual_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self === BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.isNumber & {\n\t\t\toperand.adaptToIntegerAndApply(self, isEqual/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isEven",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_percentSign_2(_self, 2n), 0n);
  }, ["self"]),
  "{ :self |\n\t\t(self % 2L) = 0L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isExact",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isFinite",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isInteger",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isIntegerValuedNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isLess",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self < BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _isLess_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self < BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, isLess/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "lessThanSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self < BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _isLess_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self < BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, isLess/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isLiteral",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isNaN",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isNearInteger",
  ["unusedSelf", "unusedEpsilon"],
  sl.annotateFunction(function (_unusedSelf, _unusedEpsilon) {
    /* Statements */
    return true;
  }, ["unusedSelf", "unusedEpsilon"]),
  "{ :unusedSelf :unusedEpsilon |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isOdd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
  }, ["self"]),
  "{ :self |\n\t\t(self % 2L) = 1L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isRational",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isRealValuedNumber",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isRepeatingDecimal",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isSimilar",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _tilde_2(_Float_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tFloat(self) ~ anObject\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "tilde",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _tilde_2(_Float_1(_self), _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tFloat(self) ~ anObject\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isSmallIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(
      _abs_1(_self),
      _hyphenMinus_2(_circumflexAccent_2(2n, 53n), 1n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.abs <= (2L ^ 53L - 1L)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isSquare",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _integerSquareRoot_1(_n);
    return _equalsSign_2(_asterisk_2(_m, _m), _n);
  }, ["n"]),
  "{ :n |\n\t\tlet m = n.integerSquareRoot;\n\t\t(m * m) = n\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isTerminatingDecimal",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "isVeryClose",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _equalsSign_2(_self, _aNumber);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself = aNumber\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "mod",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      const i = BigInt(_anObject);
      return ((_self % i) + i) % i;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _mod_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\tconst i = BigInt(_anObject);\n\t\t\treturn ((_self % i) + i) % i;\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "percentSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      const i = BigInt(_anObject);
      return ((_self % i) + i) % i;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _mod_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\tconst i = BigInt(_anObject);\n\t\t\treturn ((_self % i) + i) % i;\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "negate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, -1n);
  }, ["self"]),
  "{ :self |\n\t\tself * -1L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "hyphenMinus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, -1n);
  }, ["self"]),
  "{ :self |\n\t\tself * -1L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "normalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallIntegerValuedNumber.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "numberOfDigitsInBase",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _size_1(_integerDigits_2(_self, _radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.integerDigits(radix).size\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "numerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "one",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
  "{ :unused |\n\t\t1L\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "plus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self + BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _plus_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self + BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "plusSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self + BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _plus_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self + BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "power",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isInteger_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _power_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isInteger.if {\n\t\t\tself.raisedToInteger(anObject)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, power/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "circumflexAccent",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isInteger_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _anObject);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _power_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isInteger.if {\n\t\t\tself.raisedToInteger(anObject)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, power/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeString\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "promoteBinary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "quotient",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self / BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_operand)) {\n\t\t\treturn _self / BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, quotient/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "solidusSolidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self / BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_operand)) {\n\t\t\treturn _self / BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, quotient/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "radixString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _radixString_2(_SmallInteger_1(_self), _SmallInteger_1(_radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tradixString(\n\t\t\tSmallInteger(self),\n\t\t\tSmallInteger(radix)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "raisedToInteger",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNegative_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          1n,
          _raisedToPositiveInteger_2(_self, _negate_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToPositiveInteger_2(_self, _operand);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isNegative.if {\n\t\t\t1L / self.raisedToPositiveInteger(-operand)\n\t\t} {\n\t\t\tself.raisedToPositiveInteger(operand)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "raisedToPositiveInteger",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _uncheckedRaisedToPositiveInteger_2(_self, _Integer_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.uncheckedRaisedToPositiveInteger(\n\t\t\tInteger(operand)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "remainder",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self % BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_operand)) {\n\t\t\treturn _self % BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, remainder/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "reverseSolidusReverseSolidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self % BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_operand)) {\n\t\t\treturn _self % BigInt(_operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, remainder/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "signedInteger",
  ["self", "bitCount"],
  sl.annotateFunction(function (_self, _bitCount) {
    /* Primitive */
    return BigInt.asIntN(
      sl.toFloat(_bitCount),
      _self,
    );
  }, ["self", "bitCount"]),
  "{ :self :bitCount |\n\t\t<primitive:\n\t\treturn BigInt.asIntN(\n\t\t\tsl.toFloat(_bitCount),\n\t\t\t_self\n\t\t);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.storeStringLiteral\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "storeStringLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(_integerString_2(_self, 10n), "L");
  }, ["self"]),
  "{ :self |\n\t\tself.integerString(10) ++ 'L'\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "subtract",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self - BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _subtract_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self - BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "hyphenMinus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self - BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _subtract_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self - BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "times",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self * BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _times_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self * BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "asterisk",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self * BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _times_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\t/* Model: SmallInteger | Integer */\n\t\tif (sl.isInteger(_anObject)) {\n\t\t\treturn _self * BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "truncate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedGcd",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    let a = _self;
    let b = _anInteger;
    while (b !== 0n) {
      const r = a % b;
      a = b;
      b = r;
    }
    return a;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t<primitive:\n\t\tlet a = _self;\n\t\tlet b = _anInteger;\n\t\twhile (b !== 0n) {\n\t\t\tconst r = a % b;\n\t\t\ta = b;\n\t\t\tb = r;\n\t\t}\n\t\treturn a;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedIntegerString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    return _self.toString(
      sl.toFloat(_radix),
    ).toUpperCase();
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\t<primitive:\n\t\treturn _self.toString(\n\t\t\tsl.toFloat(_radix)\n\t\t).toUpperCase();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedRaisedToInteger",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self ** BigInt(_anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t<primitive:\n\t\treturn _self ** BigInt(_anInteger);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedRaisedToPositiveInteger",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self ** BigInt(_operand);
    }
    /* Statements */
    return _error_3(_self, "uncheckedRaisedToPositiveInteger: not integer", [
      _operand,
    ]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self ** BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('uncheckedRaisedToPositiveInteger: not integer', [operand])\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "uncheckedRemainder",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self % BigInt(_anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t<primitive:\n\t\treturn _self % BigInt(_anInteger);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "unsignedInteger",
  ["self", "bitCount"],
  sl.annotateFunction(function (_self, _bitCount) {
    /* Primitive */
    return BigInt.asUintN(sl.toFloat(_bitCount), _self);
  }, ["self", "bitCount"]),
  "{ :self :bitCount |\n\t\t<primitive:\n\t\treturn BigInt.asUintN(sl.toFloat(_bitCount), _self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "zero",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
  "{ :unused |\n\t\t0L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isFinite_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isSmallInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedInteger_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Integer: not SmallInteger");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isFinite.if {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isFinite_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isSmallInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedInteger_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Integer: not SmallInteger");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isFinite.if {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "floatToInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isFinite_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isSmallInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedInteger_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Integer: not SmallInteger");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isFinite.if {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "uncheckedInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return BigInt(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn BigInt(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Integer",
  "parseDecimalInteger",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDecimalIntegerString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseDecimalInteger_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isDecimalIntegerString.if {\n\t\t\tself.uncheckedParseDecimalInteger\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Integer",
  "parseDecimalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalInteger_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDecimalInteger: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseDecimalInteger {\n\t\t\tself.error('parseDecimalInteger: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Integer",
  "parseInteger",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    _ifTrue_2(
      _endsWith_2(_self, "L"),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _allButLast_1(_self);
      }, []),
    );
    return _if_3(
      _isDecimalIntegerString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseDecimalInteger_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.endsWith('L').ifTrue {\n\t\t\tself := self.allButLast\n\t\t};\n\t\tself.isDecimalIntegerString.if {\n\t\t\tself.uncheckedParseDecimalInteger\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Integer",
  "parseInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseInteger_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseInteger: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseInteger {\n\t\t\tself.error('parseInteger: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Integer",
  "uncheckedParseDecimalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return BigInt(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn BigInt(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Integer",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _Integer_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(Integer/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Integer",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _Integer_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(Integer/1)\n\t}",
);
