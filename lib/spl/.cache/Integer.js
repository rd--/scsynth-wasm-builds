/*  Requires: List Float String  */

sl.addType(
  true,
  "Integer",
  "Integer",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Json",
    "@Equal",
    "@Compare",
    "@Binary",
    "@Number",
    "@Integer",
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
  "@Json",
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
  "@Integer",
  "Integer",
);

sl.copyTraitMethodsToType(
  "@ImplicitFloat",
  "Integer",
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
  "largeIntegerToFloat",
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
      _isSmallInteger_1(_self),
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
  "{ :self |\n\t\tself.isSmallInteger.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself.error('Integer>>SmallInteger: not small integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "largeIntegerToSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_self),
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
  "{ :self |\n\t\tself.isSmallInteger.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself.error('Integer>>SmallInteger: not small integer')\n\t\t}\n\t}",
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
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_Integer_1(_aNumber), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_aNumber, _Float_1(_self));
      }, []),
    );
  }, ["self", "aNumber", "aBlock/2"]),
  "{ :self :aNumber :aBlock/2 |\n\t\taNumber.isInteger.if {\n\t\t\taBlock(Integer(aNumber), self)\n\t\t} {\n\t\t\taBlock(aNumber, Float(self))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "atRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextRandomSmallInteger_3(_system, 1, _Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.nextRandomSmallInteger(1, Float(self))\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitAnd",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self & _anObject;
    } else if (sl.isFloat(_anObject)) {
      return _self & BigInt(_anObject);
    }
    /* Statements */
    return _error_2(_self, "bitAnd: operand not a Integer or Float");
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject)) {\n\t\t\treturn _self & _anObject;\n\t\t} else if(sl.isFloat(_anObject)) {\n\t\t\treturn _self & BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tself.error('bitAnd: operand not a Integer or Float')\n\t}",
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
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self | _anObject;
    } else if (sl.isFloat(_anObject)) {
      return _self | BigInt(_anObject);
    }
    /* Statements */
    return _error_2(_self, "bitOr: operand not a Integer or Float");
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject)) {\n\t\t\treturn _self | _anObject;\n\t\t} else if(sl.isFloat(_anObject)) {\n\t\t\treturn _self | BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tself.error('bitOr: operand not a Integer or Float')\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitShiftLeft",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self << BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _bitShiftLeft_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self << BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, bitShiftLeft/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "lessThanSignLessThanSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self << BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _bitShiftLeft_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self << BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, bitShiftLeft/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitShiftRight",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self >> BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _bitShiftRight_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self >> BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, bitShiftRight/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "greaterThanSignGreaterThanSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self >> BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _bitShiftRight_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self >> BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, bitShiftRight/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "bitXor",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject)) {
      return _self ^ _anObject;
    } else if (sl.isFloat(_anObject)) {
      return _self ^ BigInt(_anObject);
    }
    /* Statements */
    return _error_2(_self, "bitXor: operand not a Integer or Float");
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif(sl.isInteger(_anObject)) {\n\t\t\treturn _self ^ _anObject;\n\t\t} else if(sl.isFloat(_anObject)) {\n\t\t\treturn _self ^ BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tself.error('bitXor: operand not a Integer or Float')\n\t}",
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
    return 0;
  }, ["unused"]),
  "{ :unused |\n\t\t0\n\t}",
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
        return _Fraction_2(_self, _Integer_1(_anObject));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isInteger.if {\n\t\t\tFraction(\n\t\t\t\tself,\n\t\t\t\tInteger(anObject)\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, divide/2)\n\t\t}\n\t}",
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
        return _Fraction_2(_self, _Integer_1(_anObject));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isInteger.if {\n\t\t\tFraction(\n\t\t\t\tself,\n\t\t\t\tInteger(anObject)\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToIntegerAndApply(self, divide/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "floatToJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "floorLog",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Integer>>floorLog: is only defined for x > 0", [
          _radix,
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_numberOfDigitsInBase_2(_self, _radix), 1);
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\t(self <= 0).if {\n\t\t\tself.error('Integer>>floorLog: is only defined for x > 0', [radix])\n\t\t} {\n\t\t\tself.numberOfDigitsInBase(radix) - 1\n\t\t}\n\t}",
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
          return _equalsSign_2(_lastDigit, 0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _realLength = _hyphenMinus_2(_realLength, 1);
          return _ifTrue_2(
            _equalsSign_2(_realLength, 0),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0);
            }, []),
          );
        }, []),
      );
      return _plusSign_2(
        _highBitOfByte_1(_Float_1(_lastDigit)),
        _asterisk_2(8, _hyphenMinus_2(_realLength, 1)),
      );
    }, ["return/1"]));
  }, ["self"]),
  "{ :self |\n\t\twithReturn { :return/1 |\n\t\t\tlet realLength = self.digitLength;\n\t\t\tlet lastDigit = self.digitAt(realLength);\n\t\t\t{\n\t\t\t\tlastDigit = 0\n\t\t\t}.whileTrue {\n\t\t\t\trealLength := realLength - 1;\n\t\t\t\t(realLength = 0).ifTrue {\n\t\t\t\t\t0.return\n\t\t\t\t}\n\t\t\t};\n\t\t\tFloat(lastDigit).highBitOfByte + (8 * (realLength - 1))\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerDigits",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _collect_2(
      _if_3(
        _isBetween_3(_radix, 2, 36),
        sl.annotateFunction(function () {
          /* Statements */
          return _digitValue_1(
            _characters_1(_uncheckedPrintString_2(_abs_1(_self), _radix)),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _integerDigits_2(_SmallInteger_1(_self), _radix);
        }, []),
      ),
      _Integer_1,
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tradix.isBetween(2, 36).if {\n\t\t\tself.abs.uncheckedPrintString(radix).characters.digitValue\n\t\t} {\n\t\t\tSmallInteger(self).integerDigits(radix)\n\t\t}.collect(Integer/1)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "integerLength",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _size_1(_uncheckedPrintString_2(_self, _radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.uncheckedPrintString(radix).size\n\t}",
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
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self === BigInt(_anObject);
    }
    /* Statements */
    return false;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self === BigInt(_anObject);\n\t\t};\n\t\t>\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self === BigInt(_anObject);
    }
    /* Statements */
    return false;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self === BigInt(_anObject);\n\t\t};\n\t\t>\n\t\tfalse\n\t}",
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
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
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
  "isInteger",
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
  "isSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(
      _abs_1(_self),
      _hyphenMinus_2(_circumflexAccent_2(2n, 53), 1),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.abs <= (2L ^ 53 - 1)\n\t}",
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
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      const i = BigInt(_anObject);
      return ((_self % i) + i) % i;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _mod_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\tconst i = BigInt(_anObject);\n\t\t\treturn ((_self % i) + i) % i;\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "percentSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      const i = BigInt(_anObject);
      return ((_self % i) + i) % i;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _mod_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\tconst i = BigInt(_anObject);\n\t\t\treturn ((_self % i) + i) % i;\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "normalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_self),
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
  "{ :self |\n\t\tself.isSmallInteger.if {\n\t\t\tFloat(self)\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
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
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self + BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _plus_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self + BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "plusSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self + BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _plus_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self + BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, plus/2)\n\t}",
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
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self / BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self / BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, quotient/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "solidusSolidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self / BigInt(_operand);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self / BigInt(_operand);\n\t\t};\n\t\t>\n\t\toperand.adaptToIntegerAndApply(self, quotient/2)\n\t}",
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
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self ** BigInt(_operand);
    }
    /* Statements */
    return _error_2(_self, "raisedToPositiveInteger: not integer");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self ** BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('raisedToPositiveInteger: not integer')\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "remainder",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self % BigInt(_operand);
    }
    /* Statements */
    return _error_2(_self, "remainder: not integer");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self % BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('remainder: not integer')\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "reverseSolidusReverseSolidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {
      return _self % BigInt(_operand);
    }
    /* Statements */
    return _error_2(_self, "remainder: not integer");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isInteger(_operand) || sl.isSmallInteger(_operand)) {\n\t\t\treturn _self % BigInt(_operand);\n\t\t}\n\t\t>\n\t\tself.error('remainder: not integer')\n\t}",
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
    return _plusSignPlusSign_2(_uncheckedPrintString_2(_self, 10), "L");
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedPrintString(10) ++ 'L'\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "subtract",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self - BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _subtract_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self - BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "hyphenMinus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self - BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _subtract_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self - BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "times",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self * BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _times_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self * BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Integer",
  "Integer",
  "asterisk",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    if (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {
      return _self * BigInt(_anObject);
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_anObject, _self, _times_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\tif (sl.isInteger(_anObject) || sl.isSmallInteger(_anObject)) {\n\t\t\treturn _self * BigInt(_anObject);\n\t\t}\n\t\t>\n\t\tanObject.adaptToIntegerAndApply(self, times/2)\n\t}",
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
  "uncheckedPrintString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    return _self.toString(Number(_radix)).toUpperCase();
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\t<primitive:\n\t\treturn _self.toString(Number(_radix)).toUpperCase();\n\t\t>\n\t}",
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
    return BigInt.asUintN(_bitCount, _self);
  }, ["self", "bitCount"]),
  "{ :self :bitCount |\n\t\t<primitive:\n\t\treturn BigInt.asUintN(_bitCount, _self);\n\t\t>\n\t}",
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
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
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
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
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
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Integer",
  "floatToInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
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
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\tself.isSmallInteger.if {\n\t\t\t\tself.uncheckedInteger\n\t\t\t} {\n\t\t\t\tself.error('Integer: not SmallInteger')\n\t\t\t}\n\t\t}\n\t}",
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
        return _uncheckedParseInteger_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.endsWith('L').ifTrue {\n\t\t\tself := self.allButLast\n\t\t};\n\t\tself.isDecimalIntegerString.if {\n\t\t\tself.uncheckedParseInteger\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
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
  "uncheckedParseInteger",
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
