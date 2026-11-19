/*  Requires: RegularExpression String  */

sl.addType(
  true,
  "Float",
  "Float",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Json",
    "@Equal",
    "@Compare",
    "@Number",
    "@Binary",
    "@ImplicitInteger",
  ],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Json",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Float",
);

sl.copyTraitMethodsToType(
  "@Binary",
  "Float",
);

sl.copyTraitMethodsToType(
  "@ImplicitInteger",
  "Float",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "quotientFloat",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _quotientBy_3(_self, _operand, _truncateFloat_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.quotientBy(operand, truncateFloat/1)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "Float",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "F",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "SmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>SmallInteger: not integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Float>>SmallInteger: not integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "normalInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>SmallInteger: not integer");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallInteger.if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Float>>SmallInteger: not integer')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "absoluteValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.abs(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.abs(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "abs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.abs(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.abs(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "adaptToIntegerAndApply",
  ["self", "anInteger", "aBlock/2"],
  sl.annotateFunction(function (_self, _anInteger, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _anInteger, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Float_1(_anInteger), _self);
  }, ["self", "anInteger", "aBlock/2"]),
  "{ :self :anInteger :aBlock/2 |\n\t\taBlock(Float(anInteger), self)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "assertIsFinite",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _assert_3(
      _self,
      _message,
      sl.annotateFunction(function () {
        /* Statements */
        return _isFinite_1(_self);
      }, []),
    );
  }, ["self", "message"]),
  "{ :self :message |\n\t\tself.assert(message) {\n\t\t\tself.isFinite\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "assertIsSmallInteger",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _assert_3(
      _self,
      _message,
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallInteger_1(_self);
      }, []),
    );
  }, ["self", "message"]),
  "{ :self :message |\n\t\tself.assert(message) {\n\t\t\tself.isSmallInteger\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitAnd",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self & aFloat;
    }
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitAnd_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Float>>bitAnd", [_operand]);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self & aFloat;\n\t\t}\n\t\t>\n\t\tself.isBinary.if {\n\t\t\toperand.adaptToNumberAndApply(self, bitAnd/2)\n\t\t} {\n\t\t\tself.error('Float>>bitAnd', [operand])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitNot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (sl.isBitwise(_self)) {
      return ~_self;
    }
    /* Statements */
    return _error_2(_self, "Float>>bitNot: not binary");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(sl.isBitwise(_self)) {\n\t\t\treturn ~_self;\n\t\t}\n\t\t>\n\t\tself.error('Float>>bitNot: not binary')\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitOr",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self | aFloat;
    }
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitOr_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Float>>bitOr", [_operand]);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self | aFloat;\n\t\t}\n\t\t>\n\t\tself.isBinary.if {\n\t\t\toperand.adaptToNumberAndApply(self, bitOr/2)\n\t\t} {\n\t\t\tself.error('Float>>bitOr', [operand])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitShiftLeft",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedBitShiftLeft_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isIntegerValuedNumber.if {\n\t\t\tcheckedBitShiftLeft(self, operand)\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftLeft/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "lessThanSignLessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedBitShiftLeft_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isIntegerValuedNumber.if {\n\t\t\tcheckedBitShiftLeft(self, operand)\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftLeft/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitShiftRight",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedBitShiftRight_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitShiftRight_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isIntegerValuedNumber.if {\n\t\t\tcheckedBitShiftRight(self, operand)\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftRight/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "greaterThanSignGreaterThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedBitShiftRight_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitShiftRight_2);
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isIntegerValuedNumber.if {\n\t\t\tcheckedBitShiftRight(self, operand)\n\t\t} {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftRight/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitShiftRightUnsigned",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self >>> aFloat;
    }
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(
          _operand,
          _self,
          _bitShiftRightUnsigned_2,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>bitShiftRightUnsigned");
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self >>> aFloat;\n\t\t}\n\t\t>\n\t\tself.isBinary.if {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftRightUnsigned/2)\n\t\t} {\n\t\t\tself.error('Float>>bitShiftRightUnsigned')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "greaterThanSignGreaterThanSignGreaterThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self >>> aFloat;
    }
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(
          _operand,
          _self,
          _bitShiftRightUnsigned_2,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>bitShiftRightUnsigned");
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self >>> aFloat;\n\t\t}\n\t\t>\n\t\tself.isBinary.if {\n\t\t\toperand.adaptToNumberAndApply(self, bitShiftRightUnsigned/2)\n\t\t} {\n\t\t\tself.error('Float>>bitShiftRightUnsigned')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitTest",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _exclamationMarkEqualsSign_2(
      _bitAnd_2(
        _self,
        _lessThanSignLessThanSign_2(1n, _hyphenMinus_2(_anInteger, 1n)),
      ),
      0n,
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.bitAnd(1 << (anInteger - 1)) != 0\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "bitXor",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self ^ aFloat;
    }
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _bitXor_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>bitXor");
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self ^ aFloat;\n\t\t}\n\t\t>\n\t\tself.isBinary.if {\n\t\t\toperand.adaptToNumberAndApply(self, bitXor/2)\n\t\t}{\n\t\t\tself.error('Float>>bitXor')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ceiling",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self) ? BigInt(Math.ceil(_self)) : _self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self) ? BigInt(Math.ceil(_self)) : _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ceilingDivide",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _ceiling_1(_solidus_2(_a, _b));
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(a / b).ceiling\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ceilingFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.ceil(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.ceil(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "checkedBitShiftLeft",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self << aFloat;
    }
    /* Statements */
    return _error_3(_self, "bitShiftLeft", [_operand]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self << aFloat;\n\t\t}\n\t\t>\n\t\tself.error('bitShiftLeft', [operand])\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "checkedBitShiftRight",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return _self >> aFloat;
    }
    /* Statements */
    return _error_2(_self, "bitShiftRight");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn _self >> aFloat;\n\t\t}\n\t\t>\n\t\tself.error('bitShiftRight')\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "chop",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_abs_1(_self), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\t(self.abs < epsilon).if {\n\t\t\t0.0\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "chop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chop_2(_self, _times_2(1.0, _power_2(10.0, -10.0)));
  }, ["self"]),
  "{ :self |\n\t\tself.chop(1.0E-10)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFloatString_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedFloatString(10)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "continuedFraction",
  ["self", "limit"],
  sl.annotateFunction(function (_self, _limit) {
    /* Statements */
    let _answer = [];
    let _i = _floor_1(_self);
    let _f = _hyphenMinus_2(_self, _i);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_limit, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isVeryClose_2(_f, 0.0));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _L_1(_i));
        _f = _solidus_2(1.0, _f);
        _i = _floor_1(_f);
        _f = _hyphenMinus_2(_f, _i);
        return _limit = _hyphenMinus_2(_limit, 1n);
      }, []),
    );
    _addInPlace_2(_answer, _L_1(_i));
    return _answer;
  }, ["self", "limit"]),
  "{ :self :limit |\n\t\tlet answer = [];\n\t\tlet i = self.floor;\n\t\tlet f = self - i;\n\t\t{\n\t\t\t(limit > 1) & {\n\t\t\t\tf.isVeryClose(0.0).not\n\t\t\t}\n\t\t}.whileTrue {\n\t\t\tanswer.add!(i.L);\n\t\t\tf := 1.0 / f;\n\t\t\ti := f.floor;\n\t\t\tf := f - i;\n\t\t\tlimit := limit - 1\n\t\t};\n\t\tanswer.add!(i.L);\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "continuedFraction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuedFraction_2(_self, 24n);
  }, ["self"]),
  "{ :self |\n\t\tself.continuedFraction(24)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "countLeadingOnes",
  ["self", "base", "wordSize"],
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _countLeadingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  }, ["self", "base", "wordSize"]),
  "{ :self :base :wordSize |\n\t\tself.bitNot.countLeadingZeroes(base, wordSize)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "countLeadingZeroes",
  ["self", "base", "wordSize"],
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_base, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_wordSize, 32n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCountLeadingZeroes_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _countLeadingZeroes_3(_Integer_1(_self), _base, _wordSize);
      }, []),
    );
  }, ["self", "base", "wordSize"]),
  "{ :self :base :wordSize |\n\t\t(\n\t\t\tbase = 2 & {\n\t\t\t\twordSize = 32\n\t\t\t}\n\t\t).if {\n\t\t\tself.uncheckedCountLeadingZeroes\n\t\t} {\n\t\t\tInteger(self).countLeadingZeroes(base, wordSize)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "countTrailingOnes",
  ["self", "base", "wordSize"],
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _countTrailingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  }, ["self", "base", "wordSize"]),
  "{ :self :base :wordSize |\n\t\tself.bitNot.countTrailingZeroes(base, wordSize)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "countTrailingZeroes",
  ["self", "base", "wordSize"],
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_base, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_wordSize, 32n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCountTrailingZeroes_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "countTrailingZeroes");
      }, []),
    );
  }, ["self", "base", "wordSize"]),
  "{ :self :base :wordSize |\n\t\t(\n\t\t\tbase = 2 & {\n\t\t\t\twordSize = 32\n\t\t\t}\n\t\t).if {\n\t\t\tself.uncheckedCountTrailingZeroes\n\t\t} {\n\t\t\tself.error('countTrailingZeroes')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "cubeRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.cbrt(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.cbrt(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "decimalStringToPrecision",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    const aFloat = sl.toFloat(_anInteger);
    if (sl.isSmallInteger(aFloat)) {
      return _self.toPrecision(aFloat);
    }
    /* Statements */
    return _error_3(_self, "decimalStringToPrecision: not integer precision", [
      _anInteger,
    ]);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_anInteger);\n\t\tif(sl.isSmallInteger(aFloat)) {\n\t\t\treturn _self.toPrecision(aFloat);\n\t\t}\n\t\t>\n\t\tself.error('decimalStringToPrecision: not integer precision', [anInteger])\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "decimalStringToScale",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    const aFloat = sl.toFloat(_anInteger);
    if (sl.isSmallInteger(aFloat)) {
      return _self.toFixed(aFloat);
    }
    /* Statements */
    return _error_3(_self, "decimalStringToScale: not integer precision", [
      _anInteger,
    ]);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_anInteger);\n\t\tif(sl.isSmallInteger(aFloat)) {\n\t\t\treturn _self.toFixed(aFloat);\n\t\t}\n\t\t>\n\t\tself.error('decimalStringToScale: not integer precision', [anInteger])\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "decimalStringToScaleWithoutPrimitive",
  ["self", "places"],
  sl.annotateFunction(function (_self, _places) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_places, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerString_1(_round_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _rounder = _circumflexAccent_2(10.0, _places);
        let _round = _round_2(_self, _reciprocal_1(_rounder));
        let _prefix = _if_3(
          _isNegative_1(_round),
          sl.annotateFunction(function () {
            /* Statements */
            return "-";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
        );
        let _roundFractionPart = _round_1(
          _asterisk_2(_fractionalPart_1(_abs_1(_round)), _rounder),
        );
        return _stringCatenate_1([
          _prefix,
          _integerString_1(_integerPart_1(_abs_1(_round))),
          ".",
          _padLeft_3(_integerString_1(_roundFractionPart), [_places], "0"),
        ]);
      }, []),
    );
  }, ["self", "places"]),
  "{ :self :places |\n\t\t(places <= 0).if {\n\t\t\tself.round.integerString\n\t\t} {\n\t\t\tlet rounder = 10.0 ^ places;\n\t\t\tlet round = self.round(rounder.reciprocal);\n\t\t\tlet prefix = round.isNegative.if { '-' } { '' };\n\t\t\tlet roundFractionPart = (round.abs.fractionalPart * rounder).round; /* truncate? */\n\t\t\t[\n\t\t\t\tprefix,\n\t\t\t\tround.abs.integerPart.integerString,\n\t\t\t\t'.',\n\t\t\t\troundFractionPart.integerString.padLeft([places], '0')\n\t\t\t].stringCatenate\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "denominator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "denominator: not integer valued number");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\t1L\n\t\t} {\n\t\t\tself.error('denominator: not integer valued number')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "divide",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self / _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divide_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self / _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, divide/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "divideFloat",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self / _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divide_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self / _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, divide/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "solidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self / _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divide_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self / _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, divide/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "divideFraction",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      if (_operand === 0.0) {
        return Infinity;
      }
      if (Number.isSafeInteger(_self) && Number.isSafeInteger(_operand)) {
        return _Fraction_2(BigInt(_self), BigInt(_operand));
      }
      return _self / _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divideFraction_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tif(_operand === 0.0) {\n\t\t\t\treturn Infinity;\n\t\t\t}\n\t\t\tif(Number.isSafeInteger(_self) && Number.isSafeInteger(_operand)) {\n\t\t\t\treturn _Fraction_2(BigInt(_self), BigInt(_operand));\n\t\t\t}\n\t\t\treturn _self / _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, divideFraction/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "encodeJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floatToJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.uncheckedEncodeJson\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "exp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.exp(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.exp(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floatString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _uncheckedFloatString_2(_self, _radix);
        _ifTrue_2(
          _isSmallInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSignPlusSign_2(_answer, ".0");
          }, []),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_radix, _self, _floatString_2);
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tradix.isIntegerValuedNumber.if {\n\t\t\tlet answer = self.uncheckedFloatString(radix);\n\t\t\tself.isSmallInteger.ifTrue {\n\t\t\t\tanswer := answer ++ '.0'\n\t\t\t};\n\t\t\tanswer\n\t\t} {\n\t\t\tradix.adaptToNumberAndApply(self, floatString/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floatString",
  ["self", "radix", "k"],
  sl.annotateFunction(function (_self, _radix, _k) {
    /* Statements */
    let _i = _integerPart_1(_self);
    return _if_3(
      _lessThanSignEqualsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerString_2(_i, _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _hyphenMinus_2(_self, _i);
        return _format_2("%.%", [
          _integerString_2(_i, _radix),
          _take_2(_drop_2(_floatString_2(_f, _radix), 2n), _k),
        ]);
      }, []),
    );
  }, ["self", "radix", "k"]),
  "{ :self :radix :k |\n\t\tlet i = self.integerPart;\n\t\t(k <= 0).if {\n\t\t\ti.integerString(radix)\n\t\t} {\n\t\t\tlet f = self - i;\n\t\t\t'%.%'.format(\n\t\t\t\t[\n\t\t\t\t\ti.integerString(radix),\n\t\t\t\t\tf.floatString(radix).drop(2).take(k)\n\t\t\t\t]\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floor",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self) ? BigInt(Math.floor(_self)) : _self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self) ? BigInt(Math.floor(_self)) : _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floorDivide",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _floor_1(_solidus_2(_a, _b));
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(a / b).floor\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "floorFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.floor(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.floor(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "fractionExponent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const value = _self;
    if (value === 0) {
      return [value, 0];
    }
    const data = new DataView(new ArrayBuffer(8));
    data.setFloat64(0, value);
    let bits = (data.getUint32(0) >>> 20) & 0x7FF;
    if (bits === 0) {
      data.setFloat64(0, value * Math.pow(2, 64));
      bits = ((data.getUint32(0) >>> 20) & 0x7FF) - 64;
    }
    let exponent = bits - 1022;
    let mantissa = _ldexp_2(value, -exponent);
    return [mantissa, exponent];
  }, ["self"]),
  "{ :self |\n\t\t/* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */\n\t\t<primitive:\n\t\tconst value = _self;\n\t\tif (value === 0) {\n\t\t\treturn [value, 0];\n\t\t}\n\t\tconst data = new DataView(new ArrayBuffer(8));\n\t\tdata.setFloat64(0, value);\n\t\tlet bits = (data.getUint32(0) >>> 20) & 0x7FF;\n\t\tif (bits === 0) {\n\t\t\tdata.setFloat64(0, value * Math.pow(2, 64));\n\t\t\tbits = ((data.getUint32(0) >>> 20) & 0x7FF) - 64;\n\t\t}\n\t\tlet exponent = bits - 1022;\n\t\tlet mantissa = _ldexp_2(value, -exponent);\n\t\treturn [mantissa, exponent];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "frexp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const value = _self;
    if (value === 0) {
      return [value, 0];
    }
    const data = new DataView(new ArrayBuffer(8));
    data.setFloat64(0, value);
    let bits = (data.getUint32(0) >>> 20) & 0x7FF;
    if (bits === 0) {
      data.setFloat64(0, value * Math.pow(2, 64));
      bits = ((data.getUint32(0) >>> 20) & 0x7FF) - 64;
    }
    let exponent = bits - 1022;
    let mantissa = _ldexp_2(value, -exponent);
    return [mantissa, exponent];
  }, ["self"]),
  "{ :self |\n\t\t/* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */\n\t\t<primitive:\n\t\tconst value = _self;\n\t\tif (value === 0) {\n\t\t\treturn [value, 0];\n\t\t}\n\t\tconst data = new DataView(new ArrayBuffer(8));\n\t\tdata.setFloat64(0, value);\n\t\tlet bits = (data.getUint32(0) >>> 20) & 0x7FF;\n\t\tif (bits === 0) {\n\t\t\tdata.setFloat64(0, value * Math.pow(2, 64));\n\t\t\tbits = ((data.getUint32(0) >>> 20) & 0x7FF) - 64;\n\t\t}\n\t\tlet exponent = bits - 1022;\n\t\tlet mantissa = _ldexp_2(value, -exponent);\n\t\treturn [mantissa, exponent];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "fractionalPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self % 1;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self % 1;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "hypotenuse",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.hypot(_self, _operand);
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _hypotenuse_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.hypot(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, hypotenuse/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "i32BitRotateLeft",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return (_self << aFloat) | (_self >>> (32 - aFloat));
    }
    /* Statements */
    return _error_3(_self, "Float>>i32BitRotateLeft", [_anInteger]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn (_self << aFloat) | (_self >>> (32 - aFloat));\n\t\t}\n\t\t>\n\t\tself.error('Float>>i32BitRotateLeft', [anInteger])\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "i32BitRotateRight",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return (_self >> aFloat) | (_self << (32 - aFloat));
    }
    /* Statements */
    return _error_3(_self, "Float>>i32BitRotateRight", [_anInteger]);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst aFloat = sl.toFloat(_operand);\n\t\tif(sl.isBitwise(_self) && sl.isBitwise(aFloat)) {\n\t\t\treturn (_self >> aFloat) | (_self << (32 - aFloat));\n\t\t}\n\t\t>\n\t\tself.error('Float>>i32BitRotateRight', [anInteger])\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "i32Plus",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _wrapExclusive_3(
      _plusSign_2(_a, _b),
      -2147483648n,
      _plusSign_2(2147483647n, 1n),
    );
  }, ["a", "b"]),
  "{ :a :b |\n\t\t(a + b).wrapExclusive(-2147483648, 2147483647 + 1)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "i32Times",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Primitive */
    return Math.imul(_m, _n);
  }, ["m", "n"]),
  "{ :m :n |\n\t\t/*\n\t\t<primitive:\n\t\treturn ((_m & 0xffff) * _n) + ((((_m >>> 16) * _n) & 0xffff) << 16);\n\t\t>\n\t\t*/\n\t\t<primitive:\n\t\treturn Math.imul(_m, _n);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ieeeRemainder",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _uncheckedIeeeRemainder_2(_self, _Float_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tuncheckedIeeeRemainder(self, Float(operand))\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedIeeeRemainder",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const dividend = _self;
    const divisor = _operand;
    if (
      Object.is(divisor, 0) ||
      !Number.isFinite(dividend) ||
      Number.isNaN(dividend) ||
      Number.isNaN(divisor)
    ) {
      return NaN;
    }
    if (
      !Number.isFinite(divisor) ||
      Object.is(dividend, 0)
    ) {
      return dividend;
    }
    const exactQuotient = dividend / divisor;
    let roundedQuotient = Math.round(exactQuotient);
    if (Math.abs(exactQuotient - roundedQuotient) === 0.5) {
      if (roundedQuotient % 2 !== 0) {
        roundedQuotient = roundedQuotient +
          (exactQuotient > roundedQuotient ? 1 : -1);
      }
    }
    const remainder = dividend - (divisor * roundedQuotient);
    return remainder;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst dividend = _self;\n\t\tconst divisor = _operand;\n\t\tif (Object.is(divisor, 0)\n\t\t\t|| !Number.isFinite(dividend)\n\t\t\t|| Number.isNaN(dividend)\n\t\t\t|| Number.isNaN(divisor)\n\t\t) {\n\t\t\treturn NaN;\n\t\t}\n\t\tif (!Number.isFinite(divisor)\n\t\t\t|| Object.is(dividend, 0)\n\t\t) {\n\t\t\treturn dividend;\n\t\t}\n\t\tconst exactQuotient = dividend / divisor;\n\t\tlet roundedQuotient = Math.round(exactQuotient);\n\t\tif (Math.abs(exactQuotient - roundedQuotient) === 0.5) {\n\t\t\tif (roundedQuotient % 2 !== 0) {\n\t\t\t\troundedQuotient = roundedQuotient + (exactQuotient > roundedQuotient ? 1 : -1);\n\t\t\t}\n\t\t}\n\t\tconst remainder = dividend - (divisor * roundedQuotient);\n\t\treturn remainder;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ifNaN",
  ["self", "whenNaN/0", "whenNotNaN/1"],
  sl.annotateFunction(function (_self, _whenNaN_0, _whenNotNaN_1) {
    sl.splArityCheck(
      _whenNaN_0,
      0,
      "Block definition: _self, _whenNaN_0, _whenNotNaN_1",
    );
    sl.splArityCheck(
      _whenNotNaN_1,
      1,
      "Block definition: _self, _whenNaN_0, _whenNotNaN_1",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenNaN_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenNotNaN_1(_self);
      }, []),
    );
  }, ["self", "whenNaN/0", "whenNotNaN/1"]),
  "{ :self :whenNaN/0 :whenNotNaN/1 |\n\t\tself.isNaN.if {\n\t\t\twhenNaN()\n\t\t} {\n\t\t\twhenNotNaN(self)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "integerChop",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _nearestInteger = _round_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _nearestInteger)), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _nearestInteger;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tlet nearestInteger = self.round;\n\t\t((self - nearestInteger).abs < epsilon).if {\n\t\t\tnearestInteger\n\t\t} {\n\t\t\tself\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "integerChop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerChop_2(_self, _times_2(1n, _power_2(10n, -10n)));
  }, ["self"]),
  "{ :self |\n\t\tself.integerChop(1E-10)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "integerDigits",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    _assertIsSmallInteger_2(_self, "Float>>integerDigits");
    return _caseOf_3(
      _base,
      [
        _hyphenMinusGreaterThanSign_2(
          -2n,
          sl.annotateFunction(function () {
            /* Statements */
            return _negabinaryExpansion_1(_self);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _unaryExpansion_1(_self);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_base),
          sl.annotateFunction(function () {
            /* Statements */
            let _numberOfDigits = _if_3(
              _isZero_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSign_2(
                  _truncate_1(
                    _plusSign_2(
                      _solidus_2(_log_1(_abs_1(_self)), _log_1(_base)),
                      0.0000000001,
                    ),
                  ),
                  1n,
                );
              }, []),
            );
            return _integerDigits_3(_self, _base, _numberOfDigits);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToNumberAndApply_3(_base, _self, _integerDigits_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "base"]),
  "{ :self :base |\n\t\tself.assertIsSmallInteger('Float>>integerDigits');\n\t\tbase.caseOf(\n\t\t\t[\n\t\t\t\t-2 -> { self.negabinaryExpansion },\n\t\t\t\t1 -> { self.unaryExpansion }\n\t\t\t]\n\t\t) {\n\t\t\tbase.isIntegerValuedNumber.if {\n\t\t\t\tlet numberOfDigits = self.isZero.if {\n\t\t\t\t\t1L\n\t\t\t\t} {\n\t\t\t\t\t(self.abs.log / base.log + 0.0000000001).truncate + 1L\n\t\t\t\t};\n\t\t\t\tself.integerDigits(\n\t\t\t\t\tbase,\n\t\t\t\t\tnumberOfDigits\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tbase.adaptToNumberAndApply(self, integerDigits/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "integerPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self) ? BigInt(Math.trunc(_self)) : _self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self) ? BigInt(Math.trunc(_self)) : _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "truncate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self) ? BigInt(Math.trunc(_self)) : _self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self) ? BigInt(Math.trunc(_self)) : _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "integerSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_sqrt_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.floor\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_sqrt_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sqrt.floor\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isBinary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isBitwise(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isBitwise(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isCloseBy",
  ["self", "aNumber", "epsilon"],
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _if_3(
      _not_1(_isNumber_1(_aNumber)),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_abs_1(_aNumber), _epsilon);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_aNumber, 0.0),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_abs_1(_self), _epsilon);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _other = _Float_1(_aNumber);
                return _verticalLine_2(
                  _equalsSign_2(_self, _other),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _z = _abs_1(_self);
                    return _if_3(
                      _lessThanSign_2(_z, _epsilon),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_abs_1(_other), _epsilon);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(
                          _solidus_2(
                            _abs_1(_hyphenMinus_2(_self, _other)),
                            _max_2(_z, _abs_1(_other)),
                          ),
                          _epsilon,
                        );
                      }, []),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aNumber", "epsilon"]),
  "{ :self :aNumber :epsilon |\n\t\taNumber.isNumber.not.if {\n\t\t\tfalse\n\t\t} {\n\t\t\t(self = 0.0).if {\n\t\t\t\taNumber.abs < epsilon\n\t\t\t} {\n\t\t\t\t(aNumber = 0.0).if {\n\t\t\t\t\tself.abs < epsilon\n\t\t\t\t} {\n\t\t\t\t\tlet other = Float(aNumber);\n\t\t\t\t\tself = other | {\n\t\t\t\t\t\tlet z = self.abs;\n\t\t\t\t\t\t(z < epsilon).if {\n\t\t\t\t\t\t\tother.abs < epsilon\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t(self - other).abs / (z.max(other.abs)) < epsilon\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isEqual",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFloat_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _isIdentical_2(_self, _operand);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToNumberAndApply_3(_operand, _self, _isEqual_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isNumber & {\n\t\t\toperand.isFloat.if {\n\t\t\t\tisIdentical(self, operand)\n\t\t\t} {\n\t\t\t\toperand.adaptToNumberAndApply(self, isEqual/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "equalsSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFloat_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _isIdentical_2(_self, _operand);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToNumberAndApply_3(_operand, _self, _isEqual_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.isNumber & {\n\t\t\toperand.isFloat.if {\n\t\t\t\tisIdentical(self, operand)\n\t\t\t} {\n\t\t\t\toperand.adaptToNumberAndApply(self, isEqual/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isEven",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (Number.isInteger(_self)) {
      if (!Number.isSafeInteger(_self)) {
        throw new Error("isEven: unsafe");
      }
      return (_self % 2) === 0;
    }
    return false;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(Number.isInteger(_self)) {\n\t\t\tif(!Number.isSafeInteger(_self)) {\n\t\t\t\tthrow new Error('isEven: unsafe');\n\t\t\t};\n\t\t\treturn (_self % 2) === 0;\n\t\t};\n\t\treturn false;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isExact",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSmallInteger_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isSmallInteger\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isFinite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isRealValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isIeeeInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isInteger(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isInteger(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isSafeInteger(_self);
  }, ["self"]),
  "{ :self |\n\t\t/* self.abs <= 9_007_199_254_740_991 */\n\t\t<primitive:\n\t\treturn Number.isSafeInteger(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isLess",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self < _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLess_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self < _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, isLess/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "lessThanSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self < _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLess_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self < _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, isLess/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isLessOrEqual",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self <= _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLessOrEqual_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self <= _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, isLessOrEqual/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "lessThanSignEqualsSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self <= _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLessOrEqual_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self <= _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, isLessOrEqual/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
  "{ :self |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isNaN",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isNaN(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isNaN(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isNearInteger",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _lessThanSign_2(
      _abs_1(_hyphenMinus_2(_self, _round_1(_self))),
      _epsilon,
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\t(self - self.round).abs < epsilon\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isNegativeZero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.is(_self, -0);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.is(_self, -0);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isOdd",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (Number.isInteger(_self)) {
      if (!Number.isSafeInteger(_self)) {
        throw new Error("isOdd: unsafe");
      }
      return Math.abs(_self % 2) === 1;
    }
    return false;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(Number.isInteger(_self)) {\n\t\t\tif(!Number.isSafeInteger(_self)) {\n\t\t\t\tthrow new Error('isOdd: unsafe');\n\t\t\t};\n\t\t\treturn Math.abs(_self % 2) === 1;\n\t\t};\n\t\treturn false;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isRational",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isSmallInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isSafeInteger(_self);
  }, ["self"]),
  "{ :self |\n\t\t/* self.abs <= 9_007_199_254_740_991 */\n\t\t<primitive:\n\t\treturn Number.isSafeInteger(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isSmallIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isSafeInteger(_self);
  }, ["self"]),
  "{ :self |\n\t\t/* self.abs <= 9_007_199_254_740_991 */\n\t\t<primitive:\n\t\treturn Number.isSafeInteger(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "isSquare",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSquare_1(_Integer_1(_n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\tn.isSmallInteger.if {\n\t\t\tInteger(n).isSquare\n\t\t} {\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "loadExponent",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    let mantissa = _self;
    let exponent = sl.toFloat(_operand);
    let steps = Math.min(3, Math.ceil(Math.abs(exponent) / 1023));
    let result = mantissa;
    for (let i = 0; i < steps; i++) {
      result *= Math.pow(2, Math.floor((exponent + i) / steps));
    }
    return result;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */\n\t\t<primitive:\n\t\tlet mantissa = _self;\n\t\tlet exponent = sl.toFloat(_operand);\n\t\tlet steps = Math.min(3, Math.ceil(Math.abs(exponent) / 1023));\n\t\tlet result = mantissa;\n\t\tfor (let i = 0; i < steps; i++) {\n\t\t\tresult *= Math.pow(2, Math.floor((exponent + i) / steps));\n\t\t}\n\t\treturn result;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "ldexp",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    let mantissa = _self;
    let exponent = sl.toFloat(_operand);
    let steps = Math.min(3, Math.ceil(Math.abs(exponent) / 1023));
    let result = mantissa;
    for (let i = 0; i < steps; i++) {
      result *= Math.pow(2, Math.floor((exponent + i) / steps));
    }
    return result;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t/* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */\n\t\t<primitive:\n\t\tlet mantissa = _self;\n\t\tlet exponent = sl.toFloat(_operand);\n\t\tlet steps = Math.min(3, Math.ceil(Math.abs(exponent) / 1023));\n\t\tlet result = mantissa;\n\t\tfor (let i = 0; i < steps; i++) {\n\t\t\tresult *= Math.pow(2, Math.floor((exponent + i) / steps));\n\t\t}\n\t\treturn result;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "log",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self >= 0.0) {
      return Math.log(_self);
    }
    /* Statements */
    return _log_1(_Complex_2(_self, 0.0));
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(_self >= 0.0) {\n\t\t\treturn Math.log(_self)\n\t\t}\n\t\t>\n\t\tComplex(self, 0.0).log\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "log",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Primitive */
    return Math.log(_self) / Math.log(sl.toFloat(_base));
  }, ["self", "base"]),
  "{ :self :base |\n\t\t<primitive:\n\t\treturn Math.log(_self) / Math.log(sl.toFloat(_base))\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "log10",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.log10(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.log10(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "log2",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.log2(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.log2(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "mantissaExponent",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    let _i = _integerPart_1(_x);
    let _k = _integerLength_2(_i, _b);
    return [_solidus_2(_x, _circumflexAccent_2(_b, _k)), _k];
  }, ["x", "b"]),
  "{ :x :b |\n\t\tlet i = x.integerPart;\n\t\tlet k = i.integerLength(b);\n\t\t[\n\t\t\tx / (b ^ k),\n\t\t\tk\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "maximum",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.max(_self, _operand);
    }
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _max_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.max(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.isCollection.if {\n\t\t\toperand.adaptToNumberAndApply(self, max/2)\n\t\t} {\n\t\t\t(self > operand).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\toperand\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "max",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.max(_self, _operand);
    }
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _max_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.max(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.isCollection.if {\n\t\t\toperand.adaptToNumberAndApply(self, max/2)\n\t\t} {\n\t\t\t(self > operand).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\toperand\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "minimum",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.min(_self, _operand);
    }
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _min_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.min(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.isCollection.if {\n\t\t\toperand.adaptToNumberAndApply(self, min/2)\n\t\t} {\n\t\t\t(self <= operand).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\toperand\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "min",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.min(_self, _operand);
    }
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _min_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.min(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.isCollection.if {\n\t\t\toperand.adaptToNumberAndApply(self, min/2)\n\t\t} {\n\t\t\t(self <= operand).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\toperand\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "minkowskiQuestionMark",
  ["x"],
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _p = _percentSign_2(_x, 1.0);
    let _q = _hyphenMinus_2(1.0, _p);
    let _d = 0.5;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_plusSign_2(_y, _d), _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _if_3(
          _lessThanSign_2(_p, _q),
          sl.annotateFunction(function () {
            /* Statements */
            return _q = _hyphenMinus_2(_q, _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _p = _hyphenMinus_2(_p, _q);
            return _y = _plusSign_2(_y, _d);
          }, []),
        );
        return _d = _solidus_2(_d, 2.0);
      }, []),
    );
    return _y;
  }, ["x"]),
  "{ :x |\n\t\tlet y = (x / 1.0).floorFloat;\n\t\tlet p = x % 1.0;\n\t\tlet q = 1.0 - p;\n\t\tlet d = 0.5;\n\t\t{\n\t\t\ty + d > y\n\t\t}.whileTrue {\n\t\t\t(p < q).if {\n\t\t\t\tq := q - p\n\t\t\t} {\n\t\t\t\tp := p - q;\n\t\t\t\ty := y + d\n\t\t\t};\n\t\t\td := d / 2.0\n\t\t};\n\t\ty\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "mod",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return ((_self % _operand) + _operand) % _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _mod_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn ((_self % _operand) + _operand) % _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "percentSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return ((_self % _operand) + _operand) % _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _mod_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn ((_self % _operand) + _operand) % _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, mod/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "newtonRaphsonMethod",
  ["epsilon", "tolerance", "iterationCount", "x0", "f/1", "fPrime/1"],
  sl.annotateFunction(
    function (_epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1) {
      sl.splArityCheck(
        _f_1,
        1,
        "Block definition: _epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1",
      );
      sl.splArityCheck(
        _fPrime_1,
        1,
        "Block definition: _epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1",
      ); /* Statements */
      return _withReturn_1(sl.annotateFunction(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Block definition: _return_1",
        ); /* Statements */
        _timesRepeat_2(
          _iterationCount,
          sl.annotateFunction(function () {
            /* Statements */
            let _y = _f_1(_x0);
            let _yPrime = _fPrime_1(_x0);
            let _x1 = _if_3(
              _greaterThanSign_2(_abs_1(_yPrime), _epsilon),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_x0, _solidus_2(_y, _yPrime));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_ε, "newtonRaphsonMethod: y < ε", [
                  _tolerance,
                  _iterationCount,
                ]);
              }, []),
            );
            _ifTrue_2(
              _lessThanSignEqualsSign_2(
                _abs_1(_hyphenMinus_2(_x1, _x0)),
                _tolerance,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_x1);
              }, []),
            );
            return _x0 = _x1;
          }, []),
        );
        return _error_1("newtonRaphsonMethod: failed to converge");
      }, ["return/1"]));
    },
    ["epsilon", "tolerance", "iterationCount", "x0", "f/1", "fPrime/1"],
  ),
  "{ :epsilon :tolerance :iterationCount :x0 :f/1 :fPrime/1 |\n\t\twithReturn { :return/1 |\n\t\t\titerationCount.timesRepeat {\n\t\t\t\tlet y = f(x0);\n\t\t\t\tlet yPrime = fPrime(x0);\n\t\t\t\tlet x1 = (yPrime.abs > epsilon).if {\n\t\t\t\t\tx0 - (y / yPrime)\n\t\t\t\t} {\n\t\t\t\t\tε.error('newtonRaphsonMethod: y < ε', [tolerance, iterationCount])\n\t\t\t\t};\n\t\t\t\t((x1 - x0).abs <= tolerance).ifTrue {\n\t\t\t\t\tx1.return\n\t\t\t\t};\n\t\t\t\tx0 := x1\n\t\t\t};\n\t\t\t'newtonRaphsonMethod: failed to converge'.error\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "nthRoot",
  ["self", "aPositiveInteger"],
  sl.annotateFunction(function (_self, _aPositiveInteger) {
    /* Statements */
    _ifTrue_2(
      _verticalLine_2(
        _not_1(_isIntegerValuedNumber_1(_aPositiveInteger)),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aPositiveInteger);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("nthRoot: only defined for positive integers");
      }, []),
    );
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_aPositiveInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(
              _circumflexAccent_2(
                _negate_1(_self),
                _Float_1(_solidus_2(1n, _aPositiveInteger)),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1(
              "nthRoot: negative numbers do not have even roots.",
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(
          _self,
          _Float_1(_solidus_2(1n, _aPositiveInteger)),
        );
      }, []),
    );
  }, ["self", "aPositiveInteger"]),
  "{ :self :aPositiveInteger |\n\t\t(\n\t\t\taPositiveInteger.isIntegerValuedNumber.not | {\n\t\t\t\taPositiveInteger.isNegative\n\t\t\t}\n\t\t).ifTrue {\n\t\t\t'nthRoot: only defined for positive integers'.error\n\t\t};\n\t\tself.isNegative.if {\n\t\t\taPositiveInteger.isOdd.if {\n\t\t\t\t(self.negate ^ Float(1 / aPositiveInteger)).negate\n\t\t\t} {\n\t\t\t\t'nthRoot: negative numbers do not have even roots.'.error\n\t\t\t}\n\t\t} {\n\t\t\tself ^ Float(1 / aPositiveInteger)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "numerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Integer_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tInteger(self)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "one",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1.0;
  }, ["self"]),
  "{ :self |\n\t\t1.0\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "plus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self + _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "+",
        _plus_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _plus_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self + _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '+', _plus_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "plusSign",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self + _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "+",
        _plus_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _plus_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self + _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '+', _plus_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, plus/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "power",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isFloat_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _raisedToInteger_2(_self, _Integer_1(_anObject));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_Complex_2(_self, 0.0), _anObject);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFloat_2(_self, _anObject);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_anObject, _self, _power_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isFloat.if {\n\t\t\tanObject.isIntegerValuedNumber.if {\n\t\t\t\tself.raisedToInteger(\n\t\t\t\t\tInteger(anObject)\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tself.isNegative.if {\n\t\t\t\t\tComplex(self, 0.0) ^ anObject\n\t\t\t\t} {\n\t\t\t\t\tself.raisedToFloat(anObject)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tanObject.adaptToNumberAndApply(self, power/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "circumflexAccent",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isFloat_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _raisedToInteger_2(_self, _Integer_1(_anObject));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_Complex_2(_self, 0.0), _anObject);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFloat_2(_self, _anObject);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_anObject, _self, _power_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isFloat.if {\n\t\t\tanObject.isIntegerValuedNumber.if {\n\t\t\t\tself.raisedToInteger(\n\t\t\t\t\tInteger(anObject)\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tself.isNegative.if {\n\t\t\t\t\tComplex(self, 0.0) ^ anObject\n\t\t\t\t} {\n\t\t\t\t\tself.raisedToFloat(anObject)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tanObject.adaptToNumberAndApply(self, power/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floatString_2(_self, 10n);
  }, ["self"]),
  "{ :self |\n\t\tself.floatString(10)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "printStringToAtMostPlaces",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _decimalStringToScale_2(_self, _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tself.printString\n\t\t} {\n\t\t\tself.decimalStringToScale(anInteger)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "printStringWithCommas",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.toLocaleString("en-US");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.toLocaleString('en-US');\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "promoteBinary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBinary_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBinary.if {\n\t\t\tself\n\t\t} {\n\t\t\tInteger(self)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "radixString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    _self = _SmallInteger_1(_self);
    _radix = _SmallInteger_1(_radix);
    return _if_3(
      _equalsSign_2(_radix, 10n),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _unsignedAnswer = _format_2("%b%", [
          _integerString_2(_radix, 10n),
          _integerString_2(_abs_1(_self), _radix),
        ]);
        return _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2("-", _unsignedAnswer);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _unsignedAnswer;
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self SmallInteger :radix SmallInteger |\n\t\t(radix = 10L).if {\n\t\t\tself.printString\n\t\t} {\n\t\t\tlet unsignedAnswer = '%b%'.format(\n\t\t\t\t[\n\t\t\t\t\tradix.integerString(10),\n\t\t\t\t\tself.abs.integerString(radix)\n\t\t\t\t]\n\t\t\t);\n\t\t\tself.isNegative.if {\n\t\t\t\t'-' ++ unsignedAnswer\n\t\t\t} {\n\t\t\t\tunsignedAnswer\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "raisedToFloat",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      let answer = Math.pow(_self, _operand);
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "^",
        _power_2,
      );
    }
    /* Statements */
    return _error_1("Float>>raisedToFloat: not Float");
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tlet answer = Math.pow(_self, _operand);\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '^', _power_2);\n\t\t}\n\t\t>\n\t\t'Float>>raisedToFloat: not Float'.error\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "raisedToPositiveSmallInteger",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _uncheckedPower_2(_self, _operand);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tself.uncheckedPower(operand)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "realDigits",
  ["self", "base", "size"],
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_base, 10n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Float>>realDigits: not implemented unless base=10",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _abs_1(_self);
        return _if_3(
          _equalsSign_2(_x, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [_List_2(_size, 0.0), 1.0];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _exponent = _round_1(_plusSign_2(_log10_1(_x), 1.0));
            return [
              _integerDigits_3(
                _round_1(
                  _asterisk_2(
                    _x,
                    _circumflexAccent_2(10.0, _hyphenMinus_2(_size, _exponent)),
                  ),
                ),
                10n,
                _size,
              ),
              _exponent,
            ];
          }, []),
        );
      }, []),
    );
  }, ["self", "base", "size"]),
  "{ :self :base :size |\n\t\t(base != 10).if {\n\t\t\tself.error('Float>>realDigits: not implemented unless base=10')\n\t\t} {\n\t\t\tlet x = self.abs;\n\t\t\t(x = 0).if {\n\t\t\t\t[List(size, 0.0), 1.0]\n\t\t\t} {\n\t\t\t\tlet exponent = (x.log10 + 1.0).round;\n\t\t\t\t[\n\t\t\t\t\t(\n\t\t\t\t\t\t(x * (10.0 ^ (size - exponent)))\n\t\t\t\t\t\t.round\n\t\t\t\t\t\t.integerDigits(10L, size)\n\t\t\t\t\t),\n\t\t\t\t\texponent\n\t\t\t\t]\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "realExponent",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _log_2(_abs_1(_x), _b);
  }, ["x", "b"]),
  "{ :x :b |\n\t\tx.abs.log(b)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "remainder",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self % _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self % _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, remainder/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "reverseSolidusReverseSolidus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return _self % _operand;
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn _self % _operand;\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, remainder/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "replaceNaN",
  ["x", "y"],
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _if_3(
      _isNaN_1(_x),
      sl.annotateFunction(function () {
        /* Statements */
        return _y;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
    );
  }, ["x", "y"]),
  "{ :x :y |\n\t\tx.isNaN.if {\n\t\t\ty\n\t\t} {\n\t\t\tx\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "round",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self) ? BigInt(Math.round(_self)) : _self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.isFinite(_self) ? BigInt(Math.round(_self)) : _self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "roundFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.round(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.round(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "roundTiesEven",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_fractionalPart_1(_n), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(2n, _round_1(_solidus_2(_n, 2n)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_n);
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n.fractionalPart = 0.5).if {\n\t\t\t2 * (n / 2).round\n\t\t} {\n\t\t\tn.round\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "shallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "sign",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sign(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.sign(_self);\n\t\t>\n\t\t/*\n\t\t(self < 0).if {\n\t\t\t-1\n\t\t} {\n\t\t\t(self > 0).if {\n\t\t\t\t1\n\t\t\t} {\n\t\t\t\t0\n\t\t\t}\n\t\t}\n\t\t*/\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "signExponentMantissa",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const float = new Float64Array(1);
    const bytes = new Uint8Array(float.buffer);
    float[0] = _self;
    const sign = bytes[7] >> 7;
    const exponent = ((bytes[7] & 0x7f) << 4 | bytes[6] >> 4) - 0x3ff;
    bytes[7] = 0x3f;
    bytes[6] |= 0xf0;
    return [sign, exponent, float[0]];
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst float = new Float64Array(1);\n\t\tconst bytes = new Uint8Array(float.buffer);\n\t\tfloat[0] = _self;\n\t\tconst sign = bytes[7] >> 7;\n\t\tconst exponent = ((bytes[7] & 0x7f) << 4 | bytes[6] >> 4) - 0x3ff;\n\t\tbytes[7] = 0x3f;\n\t\tbytes[6] |= 0xf0;\n\t\treturn [sign, exponent, float[0]];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "signedPower",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      if (_self < 0) {
        return 0 - Math.pow(0.0 - _self, _operand);
      }
      {
        return Math.pow(_self, _operand);
      }
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _signedPower_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isFloat(_operand)) {\n\t\t\tif(_self < 0) {\n\t\t\t\treturn 0 - Math.pow(0.0 - _self, _operand);\n\t\t\t} {\n\t\t\t\treturn Math.pow(_self, _operand);\n\t\t\t}\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, signedPower/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "circumflexAccentAsterisk",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      if (_self < 0) {
        return 0 - Math.pow(0.0 - _self, _operand);
      }
      {
        return Math.pow(_self, _operand);
      }
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _signedPower_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif (sl.isFloat(_operand)) {\n\t\t\tif(_self < 0) {\n\t\t\t\treturn 0 - Math.pow(0.0 - _self, _operand);\n\t\t\t} {\n\t\t\t\treturn Math.pow(_self, _operand);\n\t\t\t}\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, signedPower/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "squareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _sqrt_1(_Complex_2(_self, 0.0));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSquareRoot_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.if {\n\t\t\tComplex(self, 0.0).sqrt\n\t\t} {\n\t\t\tself.uncheckedSquareRoot\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "sqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _sqrt_1(_Complex_2(_self, 0.0));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSquareRoot_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.if {\n\t\t\tComplex(self, 0.0).sqrt\n\t\t} {\n\t\t\tself.uncheckedSquareRoot\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "storeString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.printString\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "subtract",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self - _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "-",
        _subtract_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _subtract_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self - _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '-', _subtract_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "hyphenMinus",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self - _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "-",
        _subtract_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _subtract_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self - _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '-', _subtract_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, subtract/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "surd",
  ["x", "n"],
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_x, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(0n, _surd_2(_hyphenMinus_2(0n, _x), _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_x, _Float_1(_solidus_2(1n, _n)));
      }, []),
    );
  }, ["x", "n"]),
  "{ :x :n |\n\t\t(x < 0).if {\n\t\t\t0 - surd(0 - x, n)\n\t\t} {\n\t\t\tx ^ Float(1 / n)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "times",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self * _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "*",
        _times_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _times_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self * _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '*', _times_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "asterisk",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self * _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "*",
        _times_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _times_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\tconst answer = _self * _operand;\n\t\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '*', _times_2);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, times/2)\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "truncateFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.trunc(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.trunc(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitAnd",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self & sl.toFloat(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self & sl.toFloat(_anObject);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitNot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return ~_self;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn ~_self;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitShiftLeft",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self << sl.toFloat(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self << sl.toFloat(_anObject);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitShiftRight",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self >> sl.toFloat(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self >> sl.toFloat(_anObject);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitShiftRightUnsigned",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self >>> sl.toFloat(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self >>> sl.toFloat(_anObject);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedBitXor",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self ^ sl.toFloat(_anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self ^ sl.toFloat(_anObject);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedCountLeadingZeroes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (sl.isBitwise(_self)) {
      return Math.clz32(_self);
    }
    /* Statements */
    return _error_2(_self, "Float>>uncheckedCountLeadingZeroes");
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(sl.isBitwise(_self)) {\n\t\t\treturn Math.clz32(_self);\n\t\t}\n\t\t>\n\t\tself.error('Float>>uncheckedCountLeadingZeroes')\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedCountTrailingZeroes",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let n = _self;
    n >>>= 0;
    if (n === 0) {
      return 32;
    }
    n &= -n;
    return 31 - Math.clz32(n);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tlet n = _self;\n\t\tn >>>= 0;\n\t\tif (n === 0) {\n\t\t\treturn 32;\n\t\t}\n\t\tn &= -n;\n\t\treturn 31 - Math.clz32(n);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedDivide",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return _self / _operand;
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\treturn _self / _operand;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedFloatString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    if (Object.is(_self, -0)) {
      return "-0";
    }
    if (Number.isFinite(_self)) {
      return _self.toString(
        sl.toFloat(_radix),
      ).toUpperCase();
    }
    return _self.toString();
  }, ["self", "radix"]),
  '{ :self :radix |\n\t\t<primitive:\n\t\tif(Object.is(_self, -0)) {\n\t\t\treturn "-0"\n\t\t};\n\t\tif(Number.isFinite(_self)) {\n\t\t\treturn _self.toString(\n\t\t\t\tsl.toFloat(_radix)\n\t\t\t).toUpperCase();\n\t\t};\n\t\treturn _self.toString();\n\t\t>\n\t}',
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedPower",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const answer = Math.pow(_self, _operand);
    return sl.checkSmallIntegerOverflow(_self, _operand, answer, "^", _power_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tconst answer = Math.pow(_self, _operand);\n\t\treturn sl.checkSmallIntegerOverflow(_self, _operand, answer, '^', _power_2);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "uncheckedSquareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sqrt(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.sqrt(_self)\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "unsigned32BitWordList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const f64 = new Float64Array(1);
    const u32 = new Uint32Array(f64.buffer);
    f64[0] = _self;
    return [u32[0], u32[1]];
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tconst f64 = new Float64Array(1);\n\t\tconst u32 = new Uint32Array(f64.buffer);\n\t\tf64[0] = _self;\n\t\treturn [u32[0], u32[1]];\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "Float",
  "Float",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0.0;
  }, ["self"]),
  "{ :self |\n\t\t0.0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Float",
  "isNaN",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _isNaN_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(isNaN/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "isRadixIntegerString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _radix,
          [
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-1+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-3+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              8n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-7+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              10n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-9+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              16n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-9A-Fa-f+-]+$");
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _characters_1(_self);
            _ifTrue_2(
              _verticalLine_2(
                _equalsSign_2(_at_2(_c, 1n), "-"),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_c, 1n), "+");
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _removeAtInPlace_2(_c, 1n);
              }, []),
            );
            return _allTrue_2(
              _collect_2(_c, _digitValue_1),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _ampersand_2(
                  _greaterThanSignEqualsSign_2(_each, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(_each, _radix);
                  }, []),
                );
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.isEmpty.if {\n\t\t\tfalse\n\t\t} {\n\t\t\tradix.caseOf(\n\t\t\t\t[\n\t\t\t\t\t2L -> {\n\t\t\t\t\t\tself.matchesRegularExpression('^[0-1+-]+$')\n\t\t\t\t\t},\n\t\t\t\t\t4L -> {\n\t\t\t\t\t\tself.matchesRegularExpression('^[0-3+-]+$')\n\t\t\t\t\t},\n\t\t\t\t\t8L -> {\n\t\t\t\t\t\tself.matchesRegularExpression('^[0-7+-]+$')\n\t\t\t\t\t},\n\t\t\t\t\t10L -> {\n\t\t\t\t\t\tself.matchesRegularExpression('^[0-9+-]+$')\n\t\t\t\t\t},\n\t\t\t\t\t16L -> {\n\t\t\t\t\t\tself.matchesRegularExpression('^[0-9A-Fa-f+-]+$')\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t) {\n\t\t\t\tlet c = self.characters;\n\t\t\t\t(\n\t\t\t\t\tc[1] = '-' | {\n\t\t\t\t\t\tc[1] = '+'\n\t\t\t\t\t}\n\t\t\t\t).ifTrue {\n\t\t\t\t\tc.removeAt!(1)\n\t\t\t\t};\n\t\t\t\tc.collect(digitValue/1).allTrue { :each |\n\t\t\t\t\teach >= 0L & {\n\t\t\t\t\t\teach < radix\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseDecimalNumeral",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDecimalNumeralString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseNumber_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isDecimalNumeralString.if {\n\t\t\tself.uncheckedParseNumber\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseDecimalNumeral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalNumeral_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDecimalNumeral: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseDecimalNumeral {\n\t\t\tself.error('parseDecimalNumeral: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseNumber",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isFloatString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseNumber_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isFloatString.if {\n\t\t\tself.uncheckedParseNumber\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseNumber_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseNumber: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseNumber {\n\t\t\tself.error('parseNumber: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseScientificNotation",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isScientificNotationString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseNumber_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isScientificNotationString.if {\n\t\t\tself.uncheckedParseNumber\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseScientificNotation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseScientificNotation_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseScientificNotation: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseScientificNotation {\n\t\t\tself.error('parseScientificNotation: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseSexagesimal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, ";"), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(
      _collect_2(
        [_a, _b],
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _collect_2(_splitOn_2(_each, ","), _parseDecimalInteger_1);
        }, ["each"]),
      ),
      2n,
    );
    let _p = _at_2(__SplVar2, 1n);
    let _q = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2(_collect_2([_p, _q], _size_1), 2n);
    let _m = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    return _plusSign_2(
      _sum_1(
        _asterisk_2(
          _p,
          _circumflexAccent_2(60n, _toBy_3(_hyphenMinus_2(_m, 1n), 0n, -1n)),
        ),
      ),
      _sum_1(_solidus_2(_q, _circumflexAccent_2(60n, _to_2(1n, _n)))),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.splitOn(';');\n\t\tlet [p, q] = [a, b].collect { :each |\n\t\t\teach.splitOn(',').collect(parseDecimalInteger/1)\n\t\t};\n\t\tlet [m, n] = [p, q].collect(size/1);\n\t\t(p * (60L ^ (m - 1L).toBy(0L, -1L))).sum + (q / (60L ^ 1L.to(n))).sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseSmallInteger",
  ["self", "radix", "elseClause/0"],
  sl.annotateFunction(function (_self, _radix, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _radix, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _isBetween_3(_radix, 1n, 36n),
            sl.annotateFunction(function () {
              /* Statements */
              return _isRadixIntegerString_2(_self, _radix);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _uncheckedParseSmallInteger_2(_self, _radix);
            return _if_3(
              _isSmallInteger_1(_answer),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _elseClause_0();
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "radix", "elseClause/0"]),
  "{ :self :radix :elseClause/0 |\n\t\tradix.isIntegerValuedNumber.if {\n\t\t\t(\n\t\t\t\tradix.isBetween(1L, 36L) & {\n\t\t\t\t\tself.isRadixIntegerString(radix)\n\t\t\t\t}\n\t\t\t).if {\n\t\t\t\tlet answer = self.uncheckedParseSmallInteger(radix);\n\t\t\t\tanswer.isSmallInteger.if {\n\t\t\t\t\tanswer\n\t\t\t\t} {\n\t\t\t\t\telseClause()\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\telseClause()\n\t\t\t}\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "parseSmallInteger",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _parseSmallInteger_3(
      _self,
      _radix,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseSmallInteger: invalid input");
      }, []),
    );
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tself.parseSmallInteger(radix) {\n\t\t\tself.error('parseSmallInteger: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "uncheckedParseNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.parseFloat(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Number.parseFloat(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Float",
  "uncheckedParseSmallInteger",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    return Number.parseInt(_self, sl.toFloat(_radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\t<primitive:\n\t\treturn Number.parseInt(_self, sl.toFloat(_radix));\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Float",
  "fromSignExponentMantissa",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_self, 3n);
    let _s = _at_2(__SplVar4, 1n);
    let _e = _at_2(__SplVar4, 2n);
    let _m = _at_2(__SplVar4, 3n);
    return _asterisk_2(
      _asterisk_2(
        _circumflexAccent_2(-1n, _s),
        _Float_1(_circumflexAccent_2(2n, _e)),
      ),
      _m,
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [s, e, m] = self;\n\t\t(-1L ^ s) * Float(2L ^ e) * m\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Float",
  "eulersNumber",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _exp_1(1.0);
  }, []),
  "{\n\t\t1.0.exp\n\t}",
);
