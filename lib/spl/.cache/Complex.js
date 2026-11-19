/*  Requires: Compare List Number Object  */

sl.addType(
  false,
  "Complex",
  "Complex",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Number"],
  ["real", "imaginary"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Complex",
);

sl.copyTraitMethodsToType(
  "@Copy",
  "Complex",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Complex",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Complex",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "Complex",
);

sl.copyTraitMethodsToType(
  "@Number",
  "Complex",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "assertIsComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "Float",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToFloat: not real value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isRealValuedNumber.if {\n\t\t\tFloat(self.real)\n\t\t} {\n\t\t\tself.error('complexToFloat: not real value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "F",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToFloat: not real value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isRealValuedNumber.if {\n\t\t\tFloat(self.real)\n\t\t} {\n\t\t\tself.error('complexToFloat: not real value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "complexToFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToFloat: not real value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isRealValuedNumber.if {\n\t\t\tFloat(self.real)\n\t\t} {\n\t\t\tself.error('complexToFloat: not real value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "Integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToInteger: not real integer value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.real)\n\t\t} {\n\t\t\tself.error('complexToInteger: not real integer value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "L",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToInteger: not real integer value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.real)\n\t\t} {\n\t\t\tself.error('complexToInteger: not real integer value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "complexToInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToInteger: not real integer value");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self.real)\n\t\t} {\n\t\t\tself.error('complexToInteger: not real integer value')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "Record",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["real", _real_1(_self)], [
      "imaginary",
      _imaginary_1(_self),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(real: self.real, imaginary: self.imaginary)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "complexToRecord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["real", _real_1(_self)], [
      "imaginary",
      _imaginary_1(_self),
    ]]);
  }, ["self"]),
  "{ :self |\n\t\t(real: self.real, imaginary: self.imaginary)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "absoluteValue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_absoluteValueSquare_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.absoluteValueSquare.sqrt\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "abs",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_absoluteValueSquare_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.absoluteValueSquare.sqrt\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "absoluteValueArgument",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_absoluteValue_1(_self), _argument_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.absoluteValue, self.argument]\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "absArg",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_absoluteValue_1(_self), _argument_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.absoluteValue, self.argument]\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "absoluteValueSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y));
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.real;\n\t\tlet y = self.imaginary;\n\t\t(x * x) + (y * y)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "absSquare",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y));
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.real;\n\t\tlet y = self.imaginary;\n\t\t(x * x) + (y * y)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "adaptToFractionAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Complex_2(_Float_1(_operand), 0.0), _self);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(\n\t\t\tComplex(Float(operand), 0.0),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "adaptToIntegerAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(_Complex_2(_Float_1(_operand), 0.0), _self);
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\taBlock(\n\t\t\tComplex(Float(operand), 0.0),\n\t\t\tself\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "adaptToNumberAndApply",
  ["self", "operand", "aBlock/2"],
  sl.annotateFunction(function (_self, _operand, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _operand, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_Complex_2(_Float_1(_operand), 0.0), _self);
      }, []),
    );
  }, ["self", "operand", "aBlock/2"]),
  "{ :self :operand :aBlock/2 |\n\t\toperand.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\taBlock(\n\t\t\t\tComplex(Float(operand), 0.0),\n\t\t\t\tself\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "argument",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcTan_2(_real_1(_self), _imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t/* self.error('Zero has no argument') */\n\t\t\t0.0\n\t\t} {\n\t\t\tself.real.arcTan(self.imaginary)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "arg",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcTan_2(_real_1(_self), _imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t/* self.error('Zero has no argument') */\n\t\t\t0.0\n\t\t} {\n\t\t\tself.real.arcTan(self.imaginary)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "ceiling",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _ceilingFloat_1(_real_1(_self)),
      _ceilingFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.ceilingFloat,\n\t\t\tself.imaginary.ceilingFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "chop",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_y), _times_2(1n, _power_2(10n, -10n))),
      sl.annotateFunction(function () {
        /* Statements */
        return _chop_2(_x, _epsilon);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(_chop_2(_x, _epsilon), _y);
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tlet x = self.real;\n\t\tlet y = self.imaginary;\n\t\t(y.abs < 1E-10).if {\n\t\t\tx.chop(epsilon)\n\t\t} {\n\t\t\tComplex(\n\t\t\t\tx.chop(epsilon),\n\t\t\t\ty\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "chop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chop_2(_self, _times_2(1n, _power_2(10n, -10n)));
  }, ["self"]),
  "{ :self |\n\t\tself.chop(1E-10)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "compare",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _realImaginary_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tcompareOn(self, operand, realImaginary/1)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "lexicographicCompare",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _realImaginary_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tcompareOn(self, operand, realImaginary/1)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "compareMagnitudes",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _abs_1);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tcompareOn(self, operand, abs/1)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "compareOn",
  ["self", "operand", "f/1"],
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _self, _operand, _f_1",
    ); /* Statements */
    return _if_3(
      _isComplex_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _compare_2(_f_1(_self), _f_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "compareOn: not Complex", [_operand]);
      }, []),
    );
  }, ["self", "operand", "f/1"]),
  "{ :self :operand :f/1 |\n\t\toperand.isComplex.if {\n\t\t\tcompare(f(self), f(operand))\n\t\t} {\n\t\t\tself.error('compareOn: not Complex', [operand])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "complexModulus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.abs\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "norm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.abs\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isRealValuedNumber_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _concisePrintString_1(_real_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isPurelyImaginary_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSignPlusSign_2(
            _concisePrintString_1(_imaginary_1(_self)),
            "I",
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _stringIntercalate_2([
            _concisePrintString_1(_real_1(_self)),
            _concisePrintString_1(_imaginary_1(_self)),
          ], "J");
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\t{ self.isRealValuedNumber } -> { self.real.concisePrintString },\n\t\t\t{ self.isPurelyImaginary } -> { self.imaginary.concisePrintString ++ 'I' },\n\t\t\t{ true } -> {\n\t\t\t\t[\n\t\t\t\t\tself.real.concisePrintString,\n\t\t\t\t\tself.imaginary.concisePrintString\n\t\t\t\t].stringIntercalate('J')\n\t\t\t}\n\t\t].which\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "conjugate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_real_1(_self), _negate_1(_imaginary_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real,\n\t\t\tself.imaginary.negate\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "decimalStringToScale",
  ["self", "k"],
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _stringIntercalate_2([
      _decimalStringToScale_2(_real_1(_self), _k),
      _decimalStringToScale_2(_imaginary_1(_self), _k),
    ], "J");
  }, ["self", "k"]),
  "{ :self :k |\n\t\t[\n\t\t\tself.real.decimalStringToScale(k),\n\t\t\tself.imaginary.decimalStringToScale(k)\n\t\t].stringIntercalate('J')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "divide",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(
          _solidus_2(
            _plusSign_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
          _solidus_2(
            _hyphenMinus_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\t((a * c) + (b * d)) / ((c * c) + (d * d)),\n\t\t\t\t((b * c) - (a * d)) / ((c * c) + (d * d))\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, divide/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "solidus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(
          _solidus_2(
            _plusSign_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
          _solidus_2(
            _hyphenMinus_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\t((a * c) + (b * d)) / ((c * c) + (d * d)),\n\t\t\t\t((b * c) - (a * d)) / ((c * c) + (d * d))\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, divide/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "exp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      _exp_1(_real_1(_self)),
      _plusSign_2(
        _cos_1(_imaginary_1(_self)),
        _I_1(_sin_1(_imaginary_1(_self))),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.real.exp * (self.imaginary.cos + self.imaginary.sin.I)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "floor",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _floorFloat_1(_real_1(_self)),
      _floorFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.floorFloat,\n\t\t\tself.imaginary.floorFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "fractionalPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _fractionalPart_1(_real_1(_self)),
      _fractionalPart_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.fractionalPart,\n\t\t\tself.imaginary.fractionalPart\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "i",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_negate_1(_imaginary_1(_self)), _real_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.imaginary.negate,\n\t\t\tself.real\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "integerChop",
  ["self", "epsilon"],
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _x = _integerChop_2(_real_1(_self), _epsilon);
    let _y = _integerChop_2(_imaginary_1(_self), _epsilon);
    return _if_3(
      _isZero_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(_x, _y);
      }, []),
    );
  }, ["self", "epsilon"]),
  "{ :self :epsilon |\n\t\tlet x = self.real.integerChop(epsilon);\n\t\tlet y = self.imaginary.integerChop(epsilon);\n\t\ty.isZero.if {\n\t\t\tx\n\t\t} {\n\t\t\tComplex(x, y)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "integerChop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerChop_2(_self, _times_2(1n, _power_2(10n, -10n)));
  }, ["self"]),
  "{ :self |\n\t\tself.integerChop(1E-10)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "integerPart",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _truncateFloat_1(_real_1(_self)),
      _truncateFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.truncateFloat,\n\t\t\tself.imaginary.truncateFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "truncate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _truncateFloat_1(_real_1(_self)),
      _truncateFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.truncateFloat,\n\t\t\tself.imaginary.truncateFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isCloseBy",
  ["self", "anObject", "epsilon"],
  sl.annotateFunction(function (_self, _anObject, _epsilon) {
    /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isComplex_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isCloseBy_3(_real_1(_self), _real_1(_anObject), _epsilon),
              sl.annotateFunction(function () {
                /* Statements */
                return _isCloseBy_3(
                  _imaginary_1(_self),
                  _imaginary_1(_anObject),
                  _epsilon,
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToComplexAndApply_3(
              _anObject,
              _self,
              sl.annotateFunction(function (_p, _q) {
                /* Statements */
                return _isCloseBy_3(_p, _q, _epsilon);
              }, ["p", "q"]),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "epsilon"]),
  "{ :self :anObject :epsilon |\n\t\tanObject.isNumber.if {\n\t\t\tanObject.isComplex.if {\n\t\t\t\tself.real.isCloseBy(anObject.real, epsilon) & {\n\t\t\t\t\tself.imaginary.isCloseBy(anObject.imaginary, epsilon)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tanObject.adaptToComplexAndApply(self) { :p :q |\n\t\t\t\t\tp.isCloseBy(q, epsilon)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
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
          _isComplex_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _aBlock_2(_real_1(_self), _real_1(_anObject)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aBlock_2(_imaginary_1(_self), _imaginary_1(_anObject));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToComplexAndApply_3(_anObject, _self, _aBlock_2);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "aBlock/2"]),
  "{ :self :anObject :aBlock/2 |\n\t\tanObject.isNumber.if {\n\t\t\tanObject.isComplex.if {\n\t\t\t\taBlock(self.real, anObject.real) & {\n\t\t\t\t\taBlock(self.imaginary, anObject.imaginary)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tanObject.adaptToComplexAndApply(self, aBlock/2)\n\t\t\t}\n\t\t} {\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isExact",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isExact_1(_real_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isExact_1(_imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.real.isExact & {\n\t\t\tself.imaginary.isExact\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isFinite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isFinite_1(_arg_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.arg.isFinite\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isGaussianInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_real_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.real.isIntegerValuedNumber & {\n\t\t\tself.imaginary.isIntegerValuedNumber\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isGaussianUnit",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2([
      _Complex_2(1.0, 0.0),
      _Complex_2(-1.0, 0.0),
      _Complex_2(0.0, 1.0),
      _Complex_2(0.0, -1.0),
    ], _self);
  }, ["self"]),
  "{ :self |\n\t\t[1J0 -1J0 0J1 0J-1].includes(self)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isIntegerValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallInteger_1(_real_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isRealValuedNumber & {\n\t\t\tself.real.isSmallInteger\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isLiteral",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isNaN",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isNearInteger",
  ["unusedSelf", "unusedEpsilon"],
  sl.annotateFunction(function (_unusedSelf, _unusedEpsilon) {
    /* Statements */
    return false;
  }, ["unusedSelf", "unusedEpsilon"]),
  "{ :unusedSelf :unusedEpsilon |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isNegative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isPurelyImaginary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_real_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.real.isZero\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isRational",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isRealValuedNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_imaginary_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.imaginary.isZero\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "isVeryClose",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isCloseBy_3(_self, _anObject, 0.000000000001);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself.isCloseBy(anObject, 0.000000000001)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "log",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return -Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _real_1(_self);
        let _y = _imaginary_1(_self);
        return _Complex_2(
          _asterisk_2(
            0.5,
            _log_1(
              _plusSign_2(
                _circumflexAccent_2(_x, 2.0),
                _circumflexAccent_2(_y, 2.0),
              ),
            ),
          ),
          _arg_1(_self),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t-Infinity\n\t\t} {\n\t\t\t/* self.abs.log + self.arg.I */\n\t\t\tlet x = self.real;\n\t\t\tlet y = self.imaginary;\n\t\t\tComplex(\n\t\t\t\t0.5 * ((x ^ 2.0) + (y ^ 2.0)).log,\n\t\t\t\tself.arg\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "log",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _solidus_2(_log_1(_self), _log_1(_aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.log / aNumber.log\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "matrixForm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _real_1(_self);
    let _b = _imaginary_1(_self);
    return [[_a, _negate_1(_b)], [_b, _a]];
  }, ["self"]),
  "{ :self |\n\t\tlet a = self.real;\n\t\tlet b = self.imaginary;\n\t\t[a b.negate; b a]\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "negate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _negate_1(_real_1(_self)),
      _negate_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.negate,\n\t\t\tself.imaginary.negate\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "hyphenMinus",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _negate_1(_real_1(_self)),
      _negate_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.negate,\n\t\t\tself.imaginary.negate\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "normalize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(0.0, 0.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_self, _abs_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t0J0\n\t\t} {\n\t\t\tself / self.abs\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "one",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(1.0, 0.0);
  }, ["self"]),
  "{ :self |\n\t\tComplex(1.0, 0.0)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "plus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_plusSign_2(_a, _c), _plusSign_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _plus_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\ta + c,\n\t\t\t\tb + d\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, plus/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "plusSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_plusSign_2(_a, _c), _plusSign_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _plus_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\ta + c,\n\t\t\t\tb + d\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, plus/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "power",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isCollection_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _aNumber,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _circumflexAccent_2(_self, _each);
            }, ["each"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isComplex_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isZero_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return NaN;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _raisedToInteger_2(_self, _Integer_1(_aNumber));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
        }, []),
      ),
    ]);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t[\n\t\t\t{ aNumber.isCollection } -> {\n\t\t\t\taNumber.collect { :each |\n\t\t\t\t\tself ^ each\n\t\t\t\t}\n\t\t\t},\n\t\t\t{ aNumber.isComplex } -> {\n\t\t\t\tself.isZero.if {\n\t\t\t\t\tNaN\n\t\t\t\t} {\n\t\t\t\t\t(aNumber * self.log).exp\n\t\t\t\t}\n\t\t\t},\n\t\t\t{ aNumber.isIntegerValuedNumber } -> {\n\t\t\t\tself.raisedToInteger(Integer(aNumber))\n\t\t\t},\n\t\t\t{ true } -> {\n\t\t\t\t(aNumber * self.log).exp\n\t\t\t}\n\t\t].which\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "circumflexAccent",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isCollection_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _aNumber,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _circumflexAccent_2(_self, _each);
            }, ["each"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isComplex_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isZero_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return NaN;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _raisedToInteger_2(_self, _Integer_1(_aNumber));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
        }, []),
      ),
    ]);
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\t[\n\t\t\t{ aNumber.isCollection } -> {\n\t\t\t\taNumber.collect { :each |\n\t\t\t\t\tself ^ each\n\t\t\t\t}\n\t\t\t},\n\t\t\t{ aNumber.isComplex } -> {\n\t\t\t\tself.isZero.if {\n\t\t\t\t\tNaN\n\t\t\t\t} {\n\t\t\t\t\t(aNumber * self.log).exp\n\t\t\t\t}\n\t\t\t},\n\t\t\t{ aNumber.isIntegerValuedNumber } -> {\n\t\t\t\tself.raisedToInteger(Integer(aNumber))\n\t\t\t},\n\t\t\t{ true } -> {\n\t\t\t\t(aNumber * self.log).exp\n\t\t\t}\n\t\t].which\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _printString_1(_real_1(_self)),
      _printString_1(_imaginary_1(_self)),
    ], "J");
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.real.printString,\n\t\t\tself.imaginary.printString\n\t\t].stringIntercalate('J')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "quotient",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "quotient");
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.shouldNotImplement('quotient')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "solidusSolidus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "quotient");
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.shouldNotImplement('quotient')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "realImaginary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_real_1(_self), _imaginary_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.real, self.imaginary]\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "components",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_real_1(_self), _imaginary_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.real, self.imaginary]\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "reciprocal",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_Complex_2(1.0, 0.0), _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t/* self.error('reciprocal: zero divide') */\n\t\t\tInfinity\n\t\t} {\n\t\t\t1J0 / self\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "remainder",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "remainder");
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.shouldNotImplement('remainder')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "reverseSolidusReverseSolidus",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "remainder");
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.shouldNotImplement('remainder')\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "round",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _roundFloat_1(_real_1(_self)),
      _roundFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.roundFloat,\n\t\t\tself.imaginary.roundFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "gaussianInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _roundFloat_1(_real_1(_self)),
      _roundFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
  "{ :self |\n\t\tComplex(\n\t\t\tself.real.roundFloat,\n\t\t\tself.imaginary.roundFloat\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "sign",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, _abs_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself / self.abs\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "square",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _self);
  }, ["self"]),
  "{ :self |\n\t\tself * self\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "squareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _if_3(
      _isZero_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNonNegative_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_sqrt_1(_x), 0.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(0.0, _sqrt_1(_negate_1(_x)));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sqrt_1(_plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y)));
        let _u = _sqrt_1(_plusSign_2(_a, _x));
        let _v = _asterisk_2(_sign_1(_y), _sqrt_1(_hyphenMinus_2(_a, _x)));
        return _asterisk_2(_asterisk_2(0.5, _sqrt_1(2n)), _Complex_2(_u, _v));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.real;\n\t\tlet y = self.imaginary;\n\t\ty.isZero.if {\n\t\t\tx.isNonNegative.if {\n\t\t\t\tComplex(x.sqrt, 0.0)\n\t\t\t} {\n\t\t\t\tComplex(0.0, -x.sqrt)\n\t\t\t}\n\t\t} {\n\t\t\tlet a = ((x * x) + (y * y)).sqrt;\n\t\t\tlet u = (a + x).sqrt;\n\t\t\tlet v = y.sign * (a - x).sqrt;\n\t\t\t0.5 * 2.sqrt * Complex(u, v)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "sqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _if_3(
      _isZero_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNonNegative_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_sqrt_1(_x), 0.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(0.0, _sqrt_1(_negate_1(_x)));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sqrt_1(_plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y)));
        let _u = _sqrt_1(_plusSign_2(_a, _x));
        let _v = _asterisk_2(_sign_1(_y), _sqrt_1(_hyphenMinus_2(_a, _x)));
        return _asterisk_2(_asterisk_2(0.5, _sqrt_1(2n)), _Complex_2(_u, _v));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet x = self.real;\n\t\tlet y = self.imaginary;\n\t\ty.isZero.if {\n\t\t\tx.isNonNegative.if {\n\t\t\t\tComplex(x.sqrt, 0.0)\n\t\t\t} {\n\t\t\t\tComplex(0.0, -x.sqrt)\n\t\t\t}\n\t\t} {\n\t\t\tlet a = ((x * x) + (y * y)).sqrt;\n\t\t\tlet u = (a + x).sqrt;\n\t\t\tlet v = y.sign * (a - x).sqrt;\n\t\t\t0.5 * 2.sqrt * Complex(u, v)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "subtract",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_hyphenMinus_2(_a, _c), _hyphenMinus_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _subtract_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\ta - c,\n\t\t\t\tb - d\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, subtract/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "hyphenMinus",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_hyphenMinus_2(_a, _c), _hyphenMinus_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _subtract_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tComplex(\n\t\t\t\ta - c,\n\t\t\t\tb - d\n\t\t\t)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, subtract/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "times",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        let _r = _hyphenMinus_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d));
        let _i = _plusSign_2(_asterisk_2(_a, _d), _asterisk_2(_b, _c));
        return _Complex_2(_r, _i);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _times_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tlet r = (a * c) - (b * d);\n\t\t\tlet i = (a * d) + (b * c);\n\t\t\tComplex(r, i)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, times/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "asterisk",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        let _r = _hyphenMinus_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d));
        let _i = _plusSign_2(_asterisk_2(_a, _d), _asterisk_2(_b, _c));
        return _Complex_2(_r, _i);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _times_2);
      }, []),
    );
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.isComplex.if {\n\t\t\tlet a = self.real;\n\t\t\tlet b = self.imaginary;\n\t\t\tlet c = anObject.real;\n\t\t\tlet d = anObject.imaginary;\n\t\t\tlet r = (a * c) - (b * d);\n\t\t\tlet i = (a * d) + (b * c);\n\t\t\tComplex(r, i)\n\t\t} {\n\t\t\tanObject.adaptToComplexAndApply(self, times/2)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Complex",
  "Complex",
  "zero",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(0.0, 0.0);
  }, ["self"]),
  "{ :self |\n\t\tComplex(0.0, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "Complex",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _if_3(
      _isFloat_1(_imaginary),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedComplex_2(_real, _imaginary);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_imaginary, _real, _Complex_2);
      }, []),
    );
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\timaginary.isFloat.if {\n\t\t\tcheckedComplex(real, imaginary)\n\t\t} {\n\t\t\timaginary.adaptToNumberAndApply(real, Complex/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "J",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _if_3(
      _isFloat_1(_imaginary),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedComplex_2(_real, _imaginary);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_imaginary, _real, _Complex_2);
      }, []),
    );
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\timaginary.isFloat.if {\n\t\t\tcheckedComplex(real, imaginary)\n\t\t} {\n\t\t\timaginary.adaptToNumberAndApply(real, Complex/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "GaussianInteger",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    _ifFalse_2(
      _isSmallInteger_1(_real),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_real, "GaussianInteger: not small integer", [
          _imaginary,
        ]);
      }, []),
    );
    return _if_3(
      _isCollection_1(_imaginary),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_imaginary, _real, _Complex_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedComplex_2(_real, _SmallInteger_1(_imaginary));
      }, []),
    );
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\treal.isSmallInteger.ifFalse {\n\t\t\treal.error('GaussianInteger: not small integer', [imaginary])\n\t\t};\n\t\timaginary.isCollection.if {\n\t\t\timaginary.adaptToIntegerAndApply(real, Complex/2)\n\t\t} {\n\t\t\tuncheckedComplex(\n\t\t\t\treal,\n\t\t\t\tSmallInteger(imaginary)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "I",
  ["imaginary"],
  sl.annotateFunction(function (_imaginary) {
    /* Statements */
    return _Complex_2(0.0, _imaginary);
  }, ["imaginary"]),
  "{ :imaginary |\n\t\tComplex(0.0, imaginary)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "Polar",
  ["rho", "phi"],
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _if_3(
      _isFloat_1(_phi),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(
          _asterisk_2(_rho, _cos_1(_phi)),
          _asterisk_2(_rho, _sin_1(_phi)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_phi, _rho, _Polar_2);
      }, []),
    );
  }, ["rho", "phi"]),
  "{ :rho :phi |\n\t\tphi.isFloat.if {\n\t\t\tComplex(rho * phi.cos, rho * phi.sin)\n\t\t} {\n\t\t\tphi.adaptToNumberAndApply(rho, Polar/2)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "adaptToComplexAndApply",
  ["self", "aComplexNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aComplexNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aComplexNumber, _aBlock_2",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aBlock_2(_aComplexNumber, _uncheckedComplex_2(_self, 0.0));
      }, []),
    );
  }, ["self", "aComplexNumber", "aBlock/2"]),
  "{ :self :aComplexNumber :aBlock/2 |\n\t\tself.isNaN.if {\n\t\t\tNaN\n\t\t} {\n\t\t\taBlock(\n\t\t\t\taComplexNumber,\n\t\t\t\tuncheckedComplex(self, 0.0)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "checkedComplex",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isNaN_1(_real),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNaN_1(_imaginary);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedComplex_2(_real, _imaginary);
      }, []),
    );
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\t(\n\t\t\treal.isNaN | {\n\t\t\t\timaginary.isNaN\n\t\t\t}\n\t\t).if {\n\t\t\tNaN\n\t\t} {\n\t\t\tuncheckedComplex(\n\t\t\t\treal,\n\t\t\t\timaginary\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "realToComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_self, 0.0);
  }, ["self"]),
  "{ :self |\n\t\tComplex(self, 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "uncheckedComplex",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _initializeSlots_3(_newComplex_0(), _real, _imaginary);
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\tnewComplex().initializeSlots(\n\t\t\treal,\n\t\t\timaginary\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "Complex",
  "Polar",
  ["rho", "phi"],
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _Polar_2(_Float_1(_rho), _phi);
  }, ["rho", "phi"]),
  "{ :rho :phi |\n\t\tPolar(Float(rho), phi)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "Complex",
  "Complex",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _Complex_2(_Float_1(_real), _imaginary);
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\tComplex(Float(real), imaginary)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "Complex",
  "J",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _Complex_2(_Float_1(_real), _imaginary);
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\tComplex(Float(real), imaginary)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "Complex",
  "I",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedComplex_2(0.0, _Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tuncheckedComplex(\n\t\t\t0.0,\n\t\t\tFloat(self)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "Complex",
  "adaptToComplexAndApply",
  ["self", "aComplexNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aComplexNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aComplexNumber, _aBlock_2",
    ); /* Statements */
    return _aBlock_2(
      _aComplexNumber,
      _uncheckedComplex_2(_Float_1(_self), 0.0),
    );
  }, ["self", "aComplexNumber", "aBlock/2"]),
  "{ :self :aComplexNumber :aBlock/2 |\n\t\taBlock(\n\t\t\taComplexNumber,\n\t\t\tuncheckedComplex(Float(self), 0.0)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Complex",
  "GaussianInteger",
  ["real", "imaginary"],
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _GaussianInteger_2(_SmallInteger_1(_real), _imaginary);
  }, ["real", "imaginary"]),
  "{ :real :imaginary |\n\t\tGaussianInteger(SmallInteger(real), imaginary)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "cayleyTransform",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_z, _Complex_2(0.0, 1.0)),
      _plusSign_2(_z, _Complex_2(0.0, 1.0)),
    );
  }, ["z"]),
  "{ :z |\n\t\t(z - 0J1) / (z + 0J1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "conjugate",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "imaginary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zero_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.zero\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "isGaussianInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "isPurelyImaginary",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "real",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Complex",
  "realToComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_Float_1(_self), 0.0);
  }, ["self"]),
  "{ :self |\n\t\tComplex(Float(self), 0.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Complex",
  "adaptToComplexAndApply",
  ["self", "aComplexNumber", "aBlock/2"],
  sl.annotateFunction(function (_self, _aComplexNumber, _aBlock_2) {
    sl.splArityCheck(
      _aBlock_2,
      2,
      "Block definition: _self, _aComplexNumber, _aBlock_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aBlock_2(_aComplexNumber, _each);
      }, ["each"]),
    );
  }, ["self", "aComplexNumber", "aBlock/2"]),
  "{ :self :aComplexNumber :aBlock/2 |\n\t\tself.collect { :each |\n\t\t\taComplexNumber.aBlock(each)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Complex",
  "realToComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _realToComplex_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(realToComplex/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Complex",
  "Complex",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Complex_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, Complex/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Complex",
  "J",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Complex_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, Complex/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Complex",
  "GaussianInteger",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _GaussianInteger_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, GaussianInteger/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Complex",
  "Polar",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Polar_2);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject.adaptToCollectionAndApply(self, Polar/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Complex",
  "Complex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        return _Complex_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [a, b] = each;\n\t\t\tComplex(a, b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Complex",
  "listToComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        return _Complex_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [a, b] = each;\n\t\t\tComplex(a, b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Complex",
  "GaussianInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar2, 1n);
        let _b = _at_2(__SplVar2, 2n);
        return _GaussianInteger_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [a, b] = each;\n\t\t\tGaussianInteger(a, b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Complex",
  "listToGaussianInteger",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar2, 1n);
        let _b = _at_2(__SplVar2, 2n);
        return _GaussianInteger_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atVectorOrElementwise { :each |\n\t\t\tlet [a, b] = each;\n\t\t\tGaussianInteger(a, b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Complex",
  "isComplexString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _parts = _splitOn_2(_self, "J");
    return _ampersand_2(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_parts, _isFloatString_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_beginsWith_2(_at_2(_parts, 2n), "-"));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet parts = self.splitOn('J');\n\t\tparts.size = 2 & {\n\t\t\tparts.allSatisfy(isFloatString/1) & {\n\t\t\t\tparts[2].beginsWith('-').not\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Complex",
  "parseComplex",
  ["self", "elseClause/0"],
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Block definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isComplexString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_splitOn_2(_self, "J"), 2n);
        let _real = _at_2(__SplVar3, 1n);
        let _imaginary = _at_2(__SplVar3, 2n);
        return _Complex_2(
          _parseNumber_2(_real, _elseClause_0),
          _parseNumber_2(_imaginary, _elseClause_0),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
  "{ :self :elseClause/0 |\n\t\tself.isComplexString.if {\n\t\t\tlet [real, imaginary] = self.splitOn('J');\n\t\t\tComplex(\n\t\t\t\treal.parseNumber(elseClause/0),\n\t\t\t\timaginary.parseNumber(elseClause/0)\n\t\t\t)\n\t\t} {\n\t\t\telseClause()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Complex",
  "parseComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseComplex_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseComplex: invalid input");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.parseComplex {\n\t\t\tself.error('parseComplex: invalid input')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "Complex",
  "parseComplex",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_keys_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        ["real", "imaginary"],
        sl.annotateFunction(function () {
          /* Statements */
          return _Complex_2(_at_2(_self, "real"), _at_2(_self, "imaginary"));
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\tself.keys.caseOf(\n\t\t\t[\n\t\t\t\t['real' 'imaginary'] -> { Complex(self['real'], self['imaginary']) }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Complex",
  "polyominoes",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    _n = _SmallInteger_1(_n);
    let _rot_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _asterisk_2(_Complex_2(0.0, 1.0), _p);
    }, ["p"]);
    sl.splArityCheck(_rot_1, 1, "Initializer: _rot_1");
    let _ref_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _collect_2(
        _p,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _hyphenMinus_2(_x, _asterisk_2(2.0, _real_1(_x)));
        }, ["x"]),
      );
    }, ["p"]);
    sl.splArityCheck(_ref_1, 1, "Initializer: _ref_1");
    let _cyclic_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _i = _p;
      let _a = [_p];
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _i = _rot_1(_i);
          return _exclamationMarkEqualsSign_2(_i, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _addInPlace_2(_a, _i);
        }, []),
      );
      return _a;
    }, ["p"]);
    sl.splArityCheck(_cyclic_1, 1, "Initializer: _cyclic_1");
    let _dihedral_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _catenate_1(
        _collect_2(
          _cyclic_1(_p),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return [_x, _ref_1(_x)];
          }, ["x"]),
        ),
      );
    }, ["p"]);
    sl.splArityCheck(_dihedral_1, 1, "Initializer: _dihedral_1");
    let _canonical_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _a = _min_1(_real_1(_p));
      let _b = _min_1(_imaginary_1(_p));
      return _unique_2(
        _collect_2(
          _p,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(
              _x,
              _plusSign_2(_a, _asterisk_2(_b, _Complex_2(0.0, 1.0))),
            );
          }, ["x"]),
        ),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_canonical_1, 1, "Initializer: _canonical_1");
    let _allPieces_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _unique_2(
        _collect_2(_dihedral_1(_p), _canonical_1),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_allPieces_1, 1, "Initializer: _allPieces_1");
    return _if_3(
      _isOne_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_Complex_2(0.0, 0.0)]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = [];
        let _fig = _partition_2(
          _flatten_1(
            _collect_2(
              _polyominoes_1(_hyphenMinus_2(_n, 1.0)),
              sl.annotateFunction(function (_f) {
                /* Statements */
                return _collect_2(
                  _f,
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return [
                      _f,
                      _plusSign_2(_x, 1.0),
                      _f,
                      _plusSign_2(_x, _Complex_2(0.0, 1.0)),
                      _f,
                      _hyphenMinus_2(_x, 1.0),
                      _f,
                      _hyphenMinus_2(_x, _Complex_2(0.0, 1.0)),
                    ];
                  }, ["x"]),
                );
              }, ["f"]),
            ),
          ),
          _n,
        );
        let _f = _select_2(
          _unique_2(_collect_2(_fig, _canonical_1), _equalsSign_2),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _equalsSign_2(_size_1(_x), _n);
          }, ["x"]),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_f, []);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _g = _at_2(_f, 1n);
            _a = [_a, _g];
            return _f = _complement_2(_f, _allPieces_1(_g));
          }, []),
        );
        return _partition_2(_flatten_1(_a), _n);
      }, []),
    );
  }, ["n"]),
  "{ :n SmallInteger |\n\t\tlet rot = { :p |\n\t\t\t1I * p\n\t\t};\n\t\tlet ref = { :p |\n\t\t\tp.collect { :x |\n\t\t\t\tx - (2.0 * x.real)\n\t\t\t}\n\t\t};\n\t\tlet cyclic = { :p |\n\t\t\tlet i = p;\n\t\t\tlet a = [p];\n\t\t\t{\n\t\t\t\ti := rot(i);\n\t\t\t\ti != p\n\t\t\t}.whileTrue {\n\t\t\t\ta.add!(i)\n\t\t\t};\n\t\t\ta\n\t\t};\n\t\tlet dihedral = { :p |\n\t\t\tp.cyclic.collect { :x |\n\t\t\t\t[x, ref(x)]\n\t\t\t}.catenate\n\t\t};\n\t\tlet canonical = { :p |\n\t\t\tlet a = p.real.min;\n\t\t\tlet b = p.imaginary.min;\n\t\t\tp.collect { :x |\n\t\t\t\tx - (a + (b * 1I))\n\t\t\t}.unique(=)\n\t\t};\n\t\tlet allPieces = { :p |\n\t\t\tp.dihedral.collect(canonical/1).unique(=)\n\t\t};\n\t\tn.isOne.if {\n\t\t\t[[0J0]]\n\t\t} {\n\t\t\tlet a = [];\n\t\t\tlet fig = (n - 1.0).polyominoes.collect { :f |\n\t\t\t\tf.collect { :x |\n\t\t\t\t\t[f, x + 1.0, f, x + 1I, f, x - 1.0, f, x - 1I]\n\t\t\t\t}\n\t\t\t}.flatten.partition(n);\n\t\t\tlet f = fig.collect(canonical/1).unique(=).select { :x |\n\t\t\t\tx.size = n\n\t\t\t};\n\t\t\t{\n\t\t\t\tf != []\n\t\t\t}.whileTrue {\n\t\t\t\tlet g = f[1];\n\t\t\t\ta := [a, g];\n\t\t\t\tf := complement(f, allPieces(g))\n\t\t\t};\n\t\t\ta.flatten.partition(n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Complex",
  "polyominoes",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    _n = _SmallInteger_1(_n);
    let _rot_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _asterisk_2(_Complex_2(0.0, 1.0), _p);
    }, ["p"]);
    sl.splArityCheck(_rot_1, 1, "Initializer: _rot_1");
    let _ref_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _collect_2(
        _p,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _hyphenMinus_2(_x, _asterisk_2(2.0, _real_1(_x)));
        }, ["x"]),
      );
    }, ["p"]);
    sl.splArityCheck(_ref_1, 1, "Initializer: _ref_1");
    let _cyclic_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _i = _p;
      let _a = [_p];
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _i = _rot_1(_i);
          return _exclamationMarkEqualsSign_2(_i, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _addInPlace_2(_a, _i);
        }, []),
      );
      return _a;
    }, ["p"]);
    sl.splArityCheck(_cyclic_1, 1, "Initializer: _cyclic_1");
    let _dihedral_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _catenate_1(
        _collect_2(
          _cyclic_1(_p),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return [_x, _ref_1(_x)];
          }, ["x"]),
        ),
      );
    }, ["p"]);
    sl.splArityCheck(_dihedral_1, 1, "Initializer: _dihedral_1");
    let _canonical_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _a = _min_1(_real_1(_p));
      let _b = _min_1(_imaginary_1(_p));
      return _unique_2(
        _collect_2(
          _p,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(
              _x,
              _plusSign_2(_a, _asterisk_2(_b, _Complex_2(0.0, 1.0))),
            );
          }, ["x"]),
        ),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_canonical_1, 1, "Initializer: _canonical_1");
    let _allPieces_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _unique_2(
        _collect_2(_dihedral_1(_p), _canonical_1),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_allPieces_1, 1, "Initializer: _allPieces_1");
    return _if_3(
      _isOne_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_Complex_2(0.0, 0.0)]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = [];
        let _fig = _partition_2(
          _flatten_1(
            _collect_2(
              _polyominoes_1(_hyphenMinus_2(_n, 1.0)),
              sl.annotateFunction(function (_f) {
                /* Statements */
                return _collect_2(
                  _f,
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return [
                      _f,
                      _plusSign_2(_x, 1.0),
                      _f,
                      _plusSign_2(_x, _Complex_2(0.0, 1.0)),
                      _f,
                      _hyphenMinus_2(_x, 1.0),
                      _f,
                      _hyphenMinus_2(_x, _Complex_2(0.0, 1.0)),
                    ];
                  }, ["x"]),
                );
              }, ["f"]),
            ),
          ),
          _n,
        );
        let _f = _select_2(
          _unique_2(_collect_2(_fig, _canonical_1), _equalsSign_2),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _equalsSign_2(_size_1(_x), _n);
          }, ["x"]),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_f, []);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _g = _at_2(_f, 1n);
            _a = [_a, _g];
            return _f = _complement_2(_f, _allPieces_1(_g));
          }, []),
        );
        return _partition_2(_flatten_1(_a), _n);
      }, []),
    );
  }, ["n"]),
  "{ :n SmallInteger |\n\t\tlet rot = { :p |\n\t\t\t1I * p\n\t\t};\n\t\tlet ref = { :p |\n\t\t\tp.collect { :x |\n\t\t\t\tx - (2.0 * x.real)\n\t\t\t}\n\t\t};\n\t\tlet cyclic = { :p |\n\t\t\tlet i = p;\n\t\t\tlet a = [p];\n\t\t\t{\n\t\t\t\ti := rot(i);\n\t\t\t\ti != p\n\t\t\t}.whileTrue {\n\t\t\t\ta.add!(i)\n\t\t\t};\n\t\t\ta\n\t\t};\n\t\tlet dihedral = { :p |\n\t\t\tp.cyclic.collect { :x |\n\t\t\t\t[x, ref(x)]\n\t\t\t}.catenate\n\t\t};\n\t\tlet canonical = { :p |\n\t\t\tlet a = p.real.min;\n\t\t\tlet b = p.imaginary.min;\n\t\t\tp.collect { :x |\n\t\t\t\tx - (a + (b * 1I))\n\t\t\t}.unique(=)\n\t\t};\n\t\tlet allPieces = { :p |\n\t\t\tp.dihedral.collect(canonical/1).unique(=)\n\t\t};\n\t\tn.isOne.if {\n\t\t\t[[0J0]]\n\t\t} {\n\t\t\tlet a = [];\n\t\t\tlet fig = (n - 1.0).polyominoes.collect { :f |\n\t\t\t\tf.collect { :x |\n\t\t\t\t\t[f, x + 1.0, f, x + 1I, f, x - 1.0, f, x - 1I]\n\t\t\t\t}\n\t\t\t}.flatten.partition(n);\n\t\t\tlet f = fig.collect(canonical/1).unique(=).select { :x |\n\t\t\t\tx.size = n\n\t\t\t};\n\t\t\t{\n\t\t\t\tf != []\n\t\t\t}.whileTrue {\n\t\t\t\tlet g = f[1];\n\t\t\t\ta := [a, g];\n\t\t\t\tf := complement(f, allPieces(g))\n\t\t\t};\n\t\t\ta.flatten.partition(n)\n\t\t}\n\t}",
);
