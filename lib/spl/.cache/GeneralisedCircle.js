sl.addType(
  false,
  "GeneralisedCircle",
  "GeneralisedCircle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["c", "alpha", "d"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "GeneralisedCircle",
);

sl.copyTraitMethodsToType(
  "@Store",
  "GeneralisedCircle",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "GeneralisedCircle",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "GeneralisedCircle",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "assertIsCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not circle",
      sl.annotateFunction(function () {
        /* Statements */
        return _isCircle_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assert('GeneralisedCircle: not circle') { self.isCircle }\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "assertIsLine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not line",
      sl.annotateFunction(function () {
        /* Statements */
        return _isLine_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assert('GeneralisedCircle: not line') { self.isLine }\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "assertIsPoint",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not point",
      sl.annotateFunction(function () {
        /* Statements */
        return _isPoint_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.assert('GeneralisedCircle: not point') { self.isPoint }\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "coefficientList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_c_1(_self), _alpha_1(_self), _d_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.c, self.alpha, self.d]\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "discriminant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coefficientList_1(_self), 3n);
    let _c = _at_2(__SplVar1, 1n);
    let _alpha = _at_2(__SplVar1, 2n);
    let _d = _at_2(__SplVar1, 3n);
    return _hyphenMinus_2(_square_1(_abs_1(_alpha)), _asterisk_2(_c, _d));
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, d] = self.coefficientList;\n\t\talpha.abs.square - (c * d)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "distanceFromOrigin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsLine_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar2, 1n);
    let _alpha = _at_2(__SplVar2, 2n);
    let _d = _at_2(__SplVar2, 3n);
    return _if_3(
      _greaterThanSign_2(_abs_1(_alpha), _times_2(1.0, _power_2(10.0, -12.0))),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_abs_1(_d), _asterisk_2(2n, _abs_1(_alpha)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, d] = self.assertIsLine.coefficientList;\n\t\t(alpha.abs > 1.0E-12).if {\n\t\t\td.abs / (2 * alpha.abs)\n\t\t} {\n\t\t\tInfinity\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "embeddingDimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "Circle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsCircle_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar3, 1n);
    let _alpha = _at_2(__SplVar3, 2n);
    let __SplUnused12 = _at_2(__SplVar3, 3n);
    let __SplVar4 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    return _Circle_2(
      _solidus_2([_negate_1(_a), _b], _c),
      _sqrt_1(_solidus_2(_discriminant_1(_self), _square_1(_c))),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, _] = self.assertIsCircle.coefficientList;\n\t\tlet [a, b] = alpha.realImaginary;\n\t\tCircle(\n\t\t\t[a.negate, b] / c,\n\t\t\t(self.discriminant / c.square).sqrt\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "generalisedCircleToCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsCircle_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar3, 1n);
    let _alpha = _at_2(__SplVar3, 2n);
    let __SplUnused12 = _at_2(__SplVar3, 3n);
    let __SplVar4 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    return _Circle_2(
      _solidus_2([_negate_1(_a), _b], _c),
      _sqrt_1(_solidus_2(_discriminant_1(_self), _square_1(_c))),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, _] = self.assertIsCircle.coefficientList;\n\t\tlet [a, b] = alpha.realImaginary;\n\t\tCircle(\n\t\t\t[a.negate, b] / c,\n\t\t\t(self.discriminant / c.square).sqrt\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "InfiniteLine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    let _c = _at_2(__SplVar5, 3n);
    return _InfiniteLine_3(_a, _b, _c);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c] = self.lineEquation;\n\t\tInfiniteLine(a, b, c)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "generalisedCircleToInfiniteLine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    let _c = _at_2(__SplVar5, 3n);
    return _InfiniteLine_3(_a, _b, _c);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c] = self.lineEquation;\n\t\tInfiniteLine(a, b, c)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "Point",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsPoint_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar6, 1n);
    let _alpha = _at_2(__SplVar6, 2n);
    let __SplUnused13 = _at_2(__SplVar6, 3n);
    let __SplVar7 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _r = _at_2(__SplVar7, 1n);
    let _i = _at_2(__SplVar7, 2n);
    return _Point_1(_solidus_2([_negate_1(_r), _i], _c));
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, _] = self.assertIsPoint.coefficientList;\n\t\tlet [r, i] = alpha.realImaginary;\n\t\tPoint(\n\t\t\t[r.negate, i] / c\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "generalisedCircleToPoint",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsPoint_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar6, 1n);
    let _alpha = _at_2(__SplVar6, 2n);
    let __SplUnused13 = _at_2(__SplVar6, 3n);
    let __SplVar7 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _r = _at_2(__SplVar7, 1n);
    let _i = _at_2(__SplVar7, 2n);
    return _Point_1(_solidus_2([_negate_1(_r), _i], _c));
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, _] = self.assertIsPoint.coefficientList;\n\t\tlet [r, i] = alpha.realImaginary;\n\t\tPoint(\n\t\t\t[r.negate, i] / c\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "implicitEquation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_coefficientList_1(_self), 3n);
    let _c = _at_2(__SplVar8, 1n);
    let _alpha = _at_2(__SplVar8, 2n);
    let _d = _at_2(__SplVar8, 3n);
    let __SplVar9 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar9, 1n);
    let _b = _at_2(__SplVar9, 2n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _plusSign_2(
        _plusSign_2(
          _asterisk_2(_c, _plusSign_2(_square_1(_x), _square_1(_y))),
          _asterisk_2(
            2.0,
            _hyphenMinus_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
          ),
        ),
        _d,
      );
    }, ["x", "y"]);
  }, ["self"]),
  "{ :self |\n\t\tlet [c, alpha, d] = self.coefficientList;\n\t\tlet [a, b] = alpha.realImaginary;\n\t\t{ :x :y |\n\t\t\t(c * (x.square + y.square)) + (2.0 * ((a * x) - (b * y))) + d\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "isCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isLine_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(
          _discriminant_1(_self),
          _times_2(1.0, _power_2(10.0, -12.0)),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isLine.not & {\n\t\t\tself.discriminant > 1.0E-12\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "isLine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_c_1(_self), 0n);
  }, ["self"]),
  "{ :self |\n\t\tself.c.isVeryClose(0)\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "isPoint",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isLine_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(_discriminant_1(_self), 0n);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isLine.not & {\n\t\t\tself.discriminant.isVeryClose(0)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "GeneralisedCircle",
  "GeneralisedCircle",
  "lineEquation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsLine_1(_self)),
      3n,
    );
    let __SplUnused14 = _at_2(__SplVar10, 1n);
    let _alpha = _at_2(__SplVar10, 2n);
    let _d = _at_2(__SplVar10, 3n);
    let __SplVar11 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar11, 1n);
    let _b = _at_2(__SplVar11, 2n);
    return [_a, _asterisk_2(-1.0, _b), _solidus_2(_d, 2.0)];
  }, ["self"]),
  "{ :self |\n\t\tlet [_, alpha, d] = self.assertIsLine.coefficientList;\n\t\tlet [a, b] = alpha.realImaginary;\n\t\t[a, -1.0 * b, d / 2.0]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GeneralisedCircle",
  "uncheckedGeneralisedCircle",
  ["c", "alpha", "d"],
  sl.annotateFunction(function (_c, _alpha, _d) {
    /* Statements */
    return _initializeSlots_4(_newGeneralisedCircle_0(), _c, _alpha, _d);
  }, ["c", "alpha", "d"]),
  "{ :c :alpha :d |\n\t\tnewGeneralisedCircle().initializeSlots(c, alpha, d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "GeneralisedCircle",
  "GeneralisedCircle",
  ["c", "alpha", "d"],
  sl.annotateFunction(function (_c, _alpha, _d) {
    /* Statements */
    return _uncheckedGeneralisedCircle_3(
      _Float_1(_c),
      _assertIsComplex_1(_alpha),
      _Float_1(_d),
    );
  }, ["c", "alpha", "d"]),
  "{ :c :alpha :d |\n\t\tuncheckedGeneralisedCircle(\n\t\t\tFloat(c),\n\t\t\talpha.assertIsComplex,\n\t\t\tFloat(d)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "GeneralisedCircle",
  "GeneralisedCircle",
  ["c", "alpha", "d"],
  sl.annotateFunction(function (_c, _alpha, _d) {
    /* Statements */
    return _uncheckedGeneralisedCircle_3(
      _Float_1(_c),
      _assertIsComplex_1(_alpha),
      _Float_1(_d),
    );
  }, ["c", "alpha", "d"]),
  "{ :c :alpha :d |\n\t\tuncheckedGeneralisedCircle(\n\t\t\tFloat(c),\n\t\t\talpha.assertIsComplex,\n\t\t\tFloat(d)\n\t\t)\n\t}",
);
