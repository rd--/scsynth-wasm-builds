sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcCosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self >= 1) {
      return Math.acosh(_self);
    }
    /* Statements */
    return _arcCosh_1(_Complex_2(_self, 0n));
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\tif(_self >= 1) {\n\t\t\treturn Math.acosh(_self);\n\t\t}\n\t\t>\n\t\tComplex(self, 0).arcCosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcCoth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTanh_1(_solidus_2(1n, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1 / self).arcTanh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcCsch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcSinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcSech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_solidus_2(1.0, _self));
  }, ["self"]),
  "{ :self |\n\t\t(1.0 / self).arcCosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcSinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.asinh(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Math.asinh(_self)>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "arcTanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.atanh(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Math.atanh(_self)>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "cosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.cosh(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Math.cosh(_self);>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "coth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_cosh_1(_self), _sinh_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.cosh / self.sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolaCurve",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _hyphenMinus_2(
          _solidus_2(_square_1(_x), _square_1(_a)),
          _solidus_2(_square_1(_y), _square_1(_b)),
        ),
        1.0,
      );
    }, ["x", "y"]);
  }, ["a", "b"]),
  "{ :a :b |\n\t\t{ :x :y |\n\t\t\t(x.square / a.square) - (y.square / b.square) - 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "sinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.sinh(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Math.sinh(_self)>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "tanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.tanh(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return Math.tanh(_self)>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcCosh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _log_1(
      _plusSign_2(
        _z,
        _asterisk_2(
          _sqrt_1(_hyphenMinus_2(_z, _Complex_2(1.0, 0.0))),
          _sqrt_1(_plusSign_2(_z, _Complex_2(1.0, 0.0))),
        ),
      ),
    );
  }, ["z"]),
  "{ :z |\n\t\t(z + ((z - 1J0).sqrt * (z + 1J0).sqrt)).log\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcCoth",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcTanh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
  }, ["z"]),
  "{ :z |\n\t\t(1J0 / z).arcTanh /* ((z + 1.0).log - (z - 1.0).log) / 2 */\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcCsch",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcSinh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
  }, ["z"]),
  "{ :z |\n\t\t(1J0 / z).arcSinh /* ((1J0 / z) + ((1J0 / z.square) + 1J0).sqrt).log */\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcSech",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _isZero_1(_z),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _isZero_1(_imaginary_1(_z)),
          sl.annotateFunction(function () {
            /* Statements */
            return _imaginaryMutateInPlace_2(_z, _floatMin_1(_system));
          }, []),
        );
        return _arcCosh_1(_solidus_2(_Complex_2(1.0, 0.0), _z));
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\tz.isZero.if {\n\t\t\tInfinity\n\t\t} {\n\t\t\tz.imaginary.isZero.ifTrue {\n\t\t\t\tz.imaginary := system.floatMin\n\t\t\t};\n\t\t\t(1J0 / z).arcCosh\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcSinh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _log_1(
      _plusSign_2(
        _z,
        _sqrt_1(_plusSign_2(_square_1(_z), _Complex_2(1.0, 0.0))),
      ),
    );
  }, ["z"]),
  "{ :z |\n\t\t(z + (z.square + 1J0).sqrt).log\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "arcTanh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(
        _log_1(_plusSign_2(_z, 1.0)),
        _log_1(_hyphenMinus_2(1.0, _z)),
      ),
      2.0,
    );
  }, ["z"]),
  "{ :z |\n\t\t((z + 1.0).log - (1.0 - z).log) / 2.0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "cosh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _i = _imaginary_1(_z);
    let _r = _real_1(_z);
    return _Complex_2(
      _asterisk_2(_cosh_1(_r), _cos_1(_i)),
      _asterisk_2(_sinh_1(_r), _sin_1(_i)),
    );
  }, ["z"]),
  "{ :z |\n\t\tlet i = z.imaginary;\n\t\tlet r = z.real;\n\t\tComplex(\n\t\t\tr.cosh * i.cos,\n\t\t\tr.sinh * i.sin\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "coth",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _n = _exp_1(_asterisk_2(2.0, _z));
    return _solidus_2(_plusSign_2(_n, 1.0), _hyphenMinus_2(_n, 1.0));
  }, ["z"]),
  "{ :z |\n\t\tlet n = (2.0 * z).exp;\n\t\t(n + 1.0) / (n - 1.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "sinh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    let _i = _imaginary_1(_z);
    let _r = _real_1(_z);
    return _Complex_2(
      _asterisk_2(_sinh_1(_r), _cos_1(_i)),
      _asterisk_2(_cosh_1(_r), _sin_1(_i)),
    );
  }, ["z"]),
  "{ :z |\n\t\tlet i = z.imaginary;\n\t\tlet r = z.real;\n\t\tComplex(\n\t\t\tr.sinh * i.cos,\n\t\t\tr.cosh * i.sin\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "tanh",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _negate_1(_i_1(_tan_1(_i_1(_z))));
  }, ["z"]),
  "{ :z |\n\t\tz.i.tan.i.negate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "csch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sinh_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "csch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sinh_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "sech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cosh_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "sech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _cosh_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1.0 / self.cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "HyperbolicFunctions",
  "gudermannian",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _arcTan_1(_sinh_1(_z));
  }, ["z"]),
  "{ :z |\n\t\tz.sinh.arcTan\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "HyperbolicFunctions",
  "inverseGudermannian",
  ["z"],
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _isVeryClose_2(_z, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _log_1(_tan_1(_plusSign_2(_asterisk_2(_z, 0.5), _pi_1(0.25))));
      }, []),
    );
  }, ["z"]),
  "{ :z |\n\t\tz.isVeryClose(0.0).if {\n\t\t\t0.0\n\t\t} {\n\t\t\t((z * 0.5) + 0.25.pi).tan.log\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicArcCosine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.arcCosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicArcCosine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.arcCosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicArcSine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.arcSinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicArcSine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.arcSinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicCosine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicCosine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coth_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.coth\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicCotangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coth_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.coth\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicSecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sech_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.sech\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicSecant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sech_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.sech\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicSine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sinh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicSine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sinh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "HyperbolicFunctions",
  "hyperbolicTangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tanh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.tanh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "HyperbolicFunctions",
  "hyperbolicTangent",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tanh_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.tanh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcCosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCosh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCosh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcCoth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCoth_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCoth/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcCsch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcCsch_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcCsch/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcSech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSech_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcSech/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcSinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcSinh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcSinh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "arcTanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _arcTanh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(arcTanh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "cosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cosh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(cosh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "coth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _coth_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(coth/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "sech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sech_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sech/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "sinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sinh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sinh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "HyperbolicFunctions",
  "tanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _tanh_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(tanh/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcCosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCosh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcCoth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCoth_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCoth\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcCsch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcCsch_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcCsch\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcSech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSech_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcSech\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcSinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcSinh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcSinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "arcTanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _arcTanh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).arcTanh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "cosh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cosh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cosh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "coth",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coth_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).coth\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "csch",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _csch_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).csch\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "sech",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sech_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sech\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "sinh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sinh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sinh\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@ImplicitFloat",
  "HyperbolicFunctions",
  "tanh",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tanh_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).tanh\n\t}",
);
