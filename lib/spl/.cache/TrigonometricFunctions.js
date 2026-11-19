sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcCos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1.0, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedArcCos_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcCos_1(_Complex_2(_self, 0.0));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBetween(-1.0, 1.0).if {\n\t\t\tself.uncheckedArcCos\n\t\t} {\n\t\t\tComplex(self, 0.0).arcCos\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcCsc",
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
        return _arcSin_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\t(1.0 / self).arcSin\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcCosecant",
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
        return _arcSin_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\t(1.0 / self).arcSin\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcSec",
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
        return _arcCos_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\t(1.0 / self).arcCos\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcSecant",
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
        return _arcCos_1(_solidus_2(1.0, _self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\t(1.0 / self).arcCos\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcSin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1.0, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedArcSin_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcSin_1(_Complex_2(_self, 0.0));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isBetween(-1.0, 1.0).if {\n\t\t\tself.uncheckedArcSin\n\t\t} {\n\t\t\tComplex(self, 0.0).arcSin\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcTan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.atan(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.atan(_self)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcTan",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atan2_2(_operand, _self);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.atan2(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "atan2",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return Math.atan2(_self, _operand);
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _atan2_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\t<primitive:\n\t\tif(sl.isFloat(_operand)) {\n\t\t\treturn Math.atan2(_self, _operand);\n\t\t}\n\t\t>\n\t\toperand.adaptToNumberAndApply(self, atan2/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "cos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.cos(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.cos(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "cot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _tan_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.tan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "cotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _tan_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.tan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "csc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "cosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "sec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "secant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "sin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sin(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.sin(_self)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "tan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.tan(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.tan(_self)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "uncheckedArcCos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.acos(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.acos(_self)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "uncheckedArcSin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.asin(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.asin(_self)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcCos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_imaginary_1(_self), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _if_3(
                _lessThanSign_2(_real_1(_self), 0.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _pi_1(1.0);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0.0;
                }, []),
              ),
              _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_arcCos_1(_real_1(_self)), 0.0);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
        let _delta = _plusSign_2(
          _square_1(_tmp),
          _square_1(_imaginary_1(_self)),
        );
        let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
        let _shy = _sqrt_1(_sh2y);
        let _ch2y = _plusSign_2(1.0, _sh2y);
        let _chy = _sqrt_1(_ch2y);
        return _Complex_2(
          _arcCos_1(_solidus_2(_real_1(_self), _chy)),
          _copySign_2(_imaginary_1(_self), _negate_1(_arcSinh_1(_shy))),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.imaginary = 0.0).if {\n\t\t\t(self.real.abs > 1.0).if {\n\t\t\t\tComplex(\n\t\t\t\t\t(self.real < 0.0).if {\n\t\t\t\t\t\t1.0.pi\n\t\t\t\t\t} {\n\t\t\t\t\t\t0.0\n\t\t\t\t\t},\n\t\t\t\t\tself.real.copySign(self.real.abs.arcCosh)\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tComplex(\n\t\t\t\t\tself.real.arcCos,\n\t\t\t\t\t0.0\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\tlet tmp = (self.absSquare - 1.0) / 2.0;\n\t\t\tlet delta = tmp.square + self.imaginary.square;\n\t\t\tlet sh2y = tmp + delta.sqrt;\n\t\t\tlet shy = sh2y.sqrt;\n\t\t\tlet ch2y = 1.0 + sh2y;\n\t\t\tlet chy = ch2y.sqrt;\n\t\t\tComplex(\n\t\t\t\t(self.real / chy).arcCos,\n\t\t\t\tself.imaginary.copySign(shy.arcSinh.negate)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcCsc",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _asterisk_2(_Complex_2(0.0, -1.0), _b);
  }, ["z"]),
  "{ :z |\n\t\tlet a = (1J0 - (1J0 / z.square)).sqrt;\n\t\tlet b = (a + (1I / z)).log;\n\t\t-1I * b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcCosecant",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _asterisk_2(_Complex_2(0.0, -1.0), _b);
  }, ["z"]),
  "{ :z |\n\t\tlet a = (1J0 - (1J0 / z.square)).sqrt;\n\t\tlet b = (a + (1I / z)).log;\n\t\t-1I * b\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcSec",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _plusSign_2(_pi_1(0.5), _asterisk_2(_Complex_2(0.0, 1.0), _b));
  }, ["z"]),
  "{ :z |\n\t\tlet a = (1J0 - (1J0 / z.square)).sqrt;\n\t\tlet b = (a + (1I / z)).log;\n\t\t0.5.pi + (1I * b)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcSecant",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _a = _sqrt_1(
      _hyphenMinus_2(
        _Complex_2(1.0, 0.0),
        _solidus_2(_Complex_2(1.0, 0.0), _square_1(_z)),
      ),
    );
    let _b = _log_1(_plusSign_2(_a, _solidus_2(_Complex_2(0.0, 1.0), _z)));
    return _plusSign_2(_pi_1(0.5), _asterisk_2(_Complex_2(0.0, 1.0), _b));
  }, ["z"]),
  "{ :z |\n\t\tlet a = (1J0 - (1J0 / z.square)).sqrt;\n\t\tlet b = (a + (1I / z)).log;\n\t\t0.5.pi + (1I * b)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcSin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_imaginary_1(_self), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_abs_1(_real_1(_self)), 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _asterisk_2(_pi_1(0.5), _sign_1(_real_1(_self))),
              _negate_1(
                _copySign_2(_real_1(_self), _arcCosh_1(_abs_1(_real_1(_self)))),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_arcSin_1(_real_1(_self)), 0.0);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tmp = _solidus_2(_hyphenMinus_2(_absSquare_1(_self), 1.0), 2.0);
        let _delta = _plusSign_2(
          _square_1(_tmp),
          _square_1(_imaginary_1(_self)),
        );
        let _sh2y = _plusSign_2(_tmp, _sqrt_1(_delta));
        let _shy = _sqrt_1(_sh2y);
        let _ch2y = _plusSign_2(1.0, _sh2y);
        let _chy = _sqrt_1(_ch2y);
        return _Complex_2(
          _arcSin_1(_solidus_2(_real_1(_self), _chy)),
          _copySign_2(_imaginary_1(_self), _arcSinh_1(_shy)),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.imaginary = 0.0).if {\n\t\t\t(self.real.abs > 1.0).if {\n\t\t\t\tComplex(\n\t\t\t\t\t0.5.pi * self.real.sign,\n\t\t\t\t\tself.real.copySign(self.real.abs.arcCosh).negate\n\t\t\t\t)\n\t\t\t} {\n\t\t\t\tComplex(\n\t\t\t\t\tself.real.arcSin,\n\t\t\t\t\t0.0\n\t\t\t\t)\n\t\t\t}\n\t\t} {\n\t\t\tlet tmp = (self.absSquare) - 1.0 / 2.0;\n\t\t\tlet delta = tmp.square + self.imaginary.square;\n\t\t\tlet sh2y = tmp + delta.sqrt;\n\t\t\tlet shy = sh2y.sqrt;\n\t\t\tlet ch2y = 1.0 + sh2y;\n\t\t\tlet chy = ch2y.sqrt;\n\t\t\tComplex(\n\t\t\t\t(self.real / chy).arcSin,\n\t\t\t\tself.imaginary.copySign(shy.arcSinh)\n\t\t\t)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcTan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r2 = _absSquare_1(_self);
    return _Complex_2(
      _solidus_2(
        _arcTan_2(_hyphenMinus_2(1.0, _r2), _asterisk_2(_real_1(_self), 2.0)),
        2.0,
      ),
      _solidus_2(
        _log_1(
          _solidus_2(
            _plusSign_2(
              _plusSign_2(_r2, _asterisk_2(_imaginary_1(_self), 2.0)),
              1.0,
            ),
            _plusSign_2(
              _hyphenMinus_2(_r2, _asterisk_2(_imaginary_1(_self), 2.0)),
              1.0,
            ),
          ),
        ),
        4.0,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet r2 = self.absSquare;\n\t\tComplex(\n\t\t\t(1.0 - r2).arcTan(self.real * 2.0) / 2.0,\n\t\t\t((r2 + (self.imaginary * 2.0) + 1.0) / (r2 - (self.imaginary * 2.0) + 1.0)).log / 4.0\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcTan",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isZero_1(_aNumber),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(0.0, 0.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(
              _solidus_2(_pi_1(1.0), _copySign_2(_real_1(_aNumber), 2.0)),
              0.0,
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _arcTan_1(_solidus_2(_aNumber, _self));
        return _if_3(
          _lessThanSign_2(_real_1(_self), 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_answer, _pi_1(1.0));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_real_1(_answer), _pi_1(1.0)),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_answer, _pi_1(2.0));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tself.isZero.if {\n\t\t\taNumber.isZero.if {\n\t\t\t\tComplex(0.0, 0.0)\n\t\t\t} {\n\t\t\t\tComplex(1.0.pi / aNumber.real.copySign(2.0), 0.0)\n\t\t\t}\n\t\t} {\n\t\t\tlet answer = (aNumber / self).arcTan;\n\t\t\t(self.real < 0.0).if {\n\t\t\t\tanswer + 1.0.pi\n\t\t\t} {\n\t\t\t\t(answer.real > 1.0.pi).if {\n\t\t\t\t\tanswer - 2.0.pi\n\t\t\t\t} {\n\t\t\t\t\tanswer\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "cos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_i_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.i.cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "csc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "cosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sin_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "sec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "secant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cos_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "sin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _negate_1(_i_1(_sinh_1(_i_1(_self))));
  }, ["self"]),
  "{ :self |\n\t\tself.i.sinh.i.negate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "tan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_sin_1(_self), _cos_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sin / self.cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcCot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcCot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "arcHarversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t2.0 * self.sqrt.arcSin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "arcHarversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t2.0 * self.sqrt.arcSin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "inverseHaversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t2.0 * self.sqrt.arcSin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "inverseHaversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2.0, _arcSin_1(_sqrt_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t2.0 * self.sqrt.arcSin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "haversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(0.5, _hyphenMinus_2(1.0, _cos_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t0.5 * (1.0 - self.cos)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "TrigonometricFunctions",
  "haversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(0.5, _hyphenMinus_2(1.0, _cos_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t0.5 * (1.0 - self.cos)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "TrigonometricFunctions",
  "cosDegrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sin_1(
      _degreesToRadians_1(
        _hyphenMinus_2(
          90.0,
          _abs_1(
            _hyphenMinus_2(
              _percentSign_2(_plusSign_2(180.0, _self), 360.0),
              180.0,
            ),
          ),
        ),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\t(90.0 - (180.0 + self % 360.0 - 180.0).abs).degreesToRadians.sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "TrigonometricFunctions",
  "sinDegrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosDegrees_1(_hyphenMinus_2(90.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(90.0 - self).cosDegrees\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "TrigonometricFunctions",
  "sincHistorical",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_sin_1(_self), _self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isZero.if {\n\t\t\t1\n\t\t} {\n\t\t\tself.sin / self\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "TrigonometricFunctions",
  "sincNormalized",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sincHistorical_1(_pi_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.pi.sincHistorical\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "TrigonometricFunctions",
  "sobolevaModifiedTanh",
  ["a", "b", "c", "d"],
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _hyphenMinus_2(
          _exp_1(_asterisk_2(_a, _x)),
          _exp_1(_asterisk_2(_negate_1(_b), _x)),
        ),
        _plusSign_2(
          _exp_1(_asterisk_2(_c, _x)),
          _exp_1(_asterisk_2(_negate_1(_d), _x)),
        ),
      );
    }, ["x"]);
  }, ["a", "b", "c", "d"]),
  "{ :a :b :c :d |\n\t\t{ :x |\n\t\t\t((a * x).exp - (b.negate * x).exp) / ((c * x).exp + (d.negate * x).exp)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcCos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCos_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCos/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcCot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCot_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCot/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCot_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCot/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcCsc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCsc_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCsc/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcCosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCsc_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCsc/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcSec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSec_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcSec/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcSecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSec_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcSec/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcSin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSin_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcSin/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "arcTan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcTan_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcTan/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "cos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cos_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(cos/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "cosDegrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cosDegrees_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(cosDegrees/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "cot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cot_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(cot/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "cotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cot_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(cot/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "csc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _csc_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(csc/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "cosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _csc_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(csc/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "haversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _haversine_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(haversine/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "inverseHaversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _inverseHaversine_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(inverseHaversine/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "sec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sec_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sec/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "secant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sec_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sec/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "sin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sin_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sin/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "sinDegrees",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sinDegrees_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sinDegrees/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "sincHistorical",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sincHistorical_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sincHistorical/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "TrigonometricFunctions",
  "sincNormalized",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sincNormalized_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sincNormalized/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "TrigonometricFunctions",
  "arcTan",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _arcTan_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, arcTan/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "TrigonometricFunctions",
  "atan2",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _atan2_2);
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\toperand.adaptToCollectionAndApply(self, atan2/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "sec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sec_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sec\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "secant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sec_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sec\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "cot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cot_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "cotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cot_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "inverseHaversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _inverseHaversine_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).inverseHaversine\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcCos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCos_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcCot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCot_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCot_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcCsc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCsc_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCsc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcCosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCsc_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCsc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcSec",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSec_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcSec\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcSecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSec_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcSec\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcSin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSin_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcSin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcTan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTan_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "arcTan",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _arcTan_2(_Float_1(_self), _Float_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tFloat(self).arcTan(\n\t\t\tFloat(operand)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "atan2",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _atan2_2(_Float_1(_self), _Float_1(_operand));
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tFloat(self).atan2(\n\t\t\tFloat(operand)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "cos",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "csc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "cosecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cos_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cos\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "haversine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _haversine_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).haversine\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "sin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sin_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sin\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "TrigonometricFunctions",
  "tan",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tan_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).tan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "cosDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t(self % 4L).caseOf(\n\t\t\t[\n\t\t\t\t0L -> { cos/1 },\n\t\t\t\t1L -> { { :x | 0.0 - x.sin } },\n\t\t\t\t2L -> { { :x | 0.0 - x.cos } },\n\t\t\t\t3L -> { sin/1 }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TrigonometricFunctions",
  "cosDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t(self % 4L).caseOf(\n\t\t\t[\n\t\t\t\t0L -> { cos/1 },\n\t\t\t\t1L -> { { :x | 0.0 - x.sin } },\n\t\t\t\t2L -> { { :x | 0.0 - x.cos } },\n\t\t\t\t3L -> { sin/1 }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TrigonometricFunctions",
  "sinDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t(self % 4L).caseOf(\n\t\t\t[\n\t\t\t\t0L -> { sin/1 },\n\t\t\t\t1L -> { cos/1 },\n\t\t\t\t2L -> { { :x | 0.0 - x.sin } },\n\t\t\t\t3L -> { { :x | 0.0 - x.cos } }\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "TrigonometricFunctions",
  "sinDerivative",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_percentSign_2(_self, 4n), [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _sin_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _cos_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _sin_1(_x));
          }, ["x"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(0.0, _cos_1(_x));
          }, ["x"]);
        }, []),
      ),
    ]);
  }, ["self"]),
  "{ :self |\n\t\t(self % 4L).caseOf(\n\t\t\t[\n\t\t\t\t0L -> { sin/1 },\n\t\t\t\t1L -> { cos/1 },\n\t\t\t\t2L -> { { :x | 0.0 - x.sin } },\n\t\t\t\t3L -> { { :x | 0.0 - x.cos } }\n\t\t\t]\n\t\t)\n\t}",
);
