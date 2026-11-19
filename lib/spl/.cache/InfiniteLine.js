sl.addType(
  false,
  "InfiniteLine",
  "InfiniteLine",
  ["@Object", "@Store", "@Equal"],
  ["point", "vector"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "InfiniteLine",
);

sl.copyTraitMethodsToType(
  "@Store",
  "InfiniteLine",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "InfiniteLine",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "GeneralisedCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    return _GeneralisedCircle_3(
      0n,
      _Complex_2(_a, _asterisk_2(-1n, _b)),
      _asterisk_2(2n, _c),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c] = self.lineEquation;\n\t\tGeneralisedCircle(0, Complex(a, -1 * b), 2 * c)\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "infiniteLineToGeneralisedCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    return _GeneralisedCircle_3(
      0n,
      _Complex_2(_a, _asterisk_2(-1n, _b)),
      _asterisk_2(2n, _c),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c] = self.lineEquation;\n\t\tGeneralisedCircle(0, Complex(a, -1 * b), 2 * c)\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "dimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
  "{ :self |\n\t\t1\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_point_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.point.size\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "implicitEquation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _c = _at_2(__SplVar2, 3n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _plusSign_2(
        _plusSign_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
        _c,
      );
    }, ["x", "y"]);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c] = self.lineEquation;\n\t\t{ :x :y |\n\t\t\t(a * x) + (b * y) + c\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "lineEquation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 2n);
    let _p = _at_2(__SplVar3, 1n);
    let _q = _at_2(__SplVar3, 2n);
    return _lineEquation_2(_p, _q);
  }, ["self"]),
  "{ :self |\n\t\tlet [p, q] = self.vertexCoordinates;\n\t\tlineEquation(p, q)\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "polynomial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_point_1(_self), 2n);
    let _x = _at_2(__SplVar4, 1n);
    let _y = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    let _m = _solidus_2(_j, _i);
    let _c = _hyphenMinus_2(_y, _asterisk_2(_m, _x));
    return _UnivariatePolynomial_1([_c, _m]);
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y] = self.point;\n\t\tlet [i, j] = self.vector;\n\t\tlet m = j / i;\n\t\tlet c = y - (m * x);\n\t\tUnivariatePolynomial([c, m])\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "slope",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _x = _at_2(__SplVar6, 1n);
    let _y = _at_2(__SplVar6, 2n);
    return _solidus_2(_y, _x);
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y] = self.vector;\n\t\ty / x\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "slopeInterceptForm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_point_1(_self), 2n);
    let _x = _at_2(__SplVar7, 1n);
    let _y = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_vector_1(_self), 2n);
    let _i = _at_2(__SplVar8, 1n);
    let _j = _at_2(__SplVar8, 2n);
    let _m = _solidus_2(_j, _i);
    let _c = _hyphenMinus_2(_y, _asterisk_2(_m, _x));
    return [_m, _c];
  }, ["self"]),
  "{ :self |\n\t\tlet [x, y] = self.point;\n\t\tlet [i, j] = self.vector;\n\t\tlet m = j / i;\n\t\tlet c = y - (m * x);\n\t\t[m, c]\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "theta",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(
      _toPolarCoordinates_1(_vector_1(_self)),
      2n,
    );
    let __SplUnused11 = _at_2(__SplVar9, 1n);
    let _theta = _at_2(__SplVar9, 2n);
    return _theta;
  }, ["self"]),
  "{ :self |\n\t\tlet [_, theta] = self.vector.toPolarCoordinates;\n\t\ttheta\n\t}",
);

sl.addMethodToExistingType(
  "InfiniteLine",
  "InfiniteLine",
  "vertexCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _point_1(_self);
    let _q = _plusSign_2(_p, _vector_1(_self));
    return [_p, _q];
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.point;\n\t\tlet q = p + self.vector;\n\t\t[p, q]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "InfiniteLine",
  "InfiniteLine",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 2n);
    let _p1 = _at_2(__SplVar10, 1n);
    let _p2 = _at_2(__SplVar10, 2n);
    return _InfiniteLine_2(_p1, _hyphenMinus_2(_p2, _p1));
  }, ["self"]),
  "{ :self |\n\t\tlet [p1, p2] = self;\n\t\tInfiniteLine(p1, p2 - p1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "InfiniteLine",
  "InfiniteLine",
  ["aPoint", "aVector"],
  sl.annotateFunction(function (_aPoint, _aVector) {
    /* Statements */
    return _initializeSlots_3(_newInfiniteLine_0(), _aPoint, _aVector);
  }, ["aPoint", "aVector"]),
  "{ :aPoint :aVector |\n\t\tnewInfiniteLine().initializeSlots(aPoint, aVector)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "InfiniteLine",
  "InfiniteLine",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2([_a, _b, _c], "a=b=0");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _y = _solidus_2(_hyphenMinus_1(_c), _b);
            return _InfiniteLine_1([[0n, _y], [1n, _y]]);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _solidus_2(_hyphenMinus_1(_c), _a);
            return _InfiniteLine_1([[_x, 0n], [_x, 1n]]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _y1 = _solidus_2(_hyphenMinus_1(_c), _b);
            let _y2 = _solidus_2(_hyphenMinus_2(_hyphenMinus_1(_c), _a), _b);
            return _InfiniteLine_1([[0n, _y1], [1n, _y2]]);
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t(a = 0L).if {\n\t\t\t(b = 0L).if {\n\t\t\t\t[a b c].error('a=b=0')\n\t\t\t} {\n\t\t\t\tlet y = c.- / b;\n\t\t\t\tInfiniteLine([0L y; 1L y])\n\t\t\t}\n\t\t} {\n\t\t\t(b = 0L).if {\n\t\t\t\tlet x = c.- / a;\n\t\t\t\tInfiniteLine([x 0L; x 1L])\n\t\t\t} {\n\t\t\t\tlet y1 = c.- / b;\n\t\t\t\tlet y2 = (c.- - a) / b;\n\t\t\t\tInfiniteLine([0L y1; 1L y2])\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "InfiniteLine",
  "InfiniteLine",
  ["a", "b", "c"],
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2([_a, _b, _c], "a=b=0");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _y = _solidus_2(_hyphenMinus_1(_c), _b);
            return _InfiniteLine_1([[0n, _y], [1n, _y]]);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _x = _solidus_2(_hyphenMinus_1(_c), _a);
            return _InfiniteLine_1([[_x, 0n], [_x, 1n]]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _y1 = _solidus_2(_hyphenMinus_1(_c), _b);
            let _y2 = _solidus_2(_hyphenMinus_2(_hyphenMinus_1(_c), _a), _b);
            return _InfiniteLine_1([[0n, _y1], [1n, _y2]]);
          }, []),
        );
      }, []),
    );
  }, ["a", "b", "c"]),
  "{ :a :b :c |\n\t\t(a = 0L).if {\n\t\t\t(b = 0L).if {\n\t\t\t\t[a b c].error('a=b=0')\n\t\t\t} {\n\t\t\t\tlet y = c.- / b;\n\t\t\t\tInfiniteLine([0L y; 1L y])\n\t\t\t}\n\t\t} {\n\t\t\t(b = 0L).if {\n\t\t\t\tlet x = c.- / a;\n\t\t\t\tInfiniteLine([x 0L; x 1L])\n\t\t\t} {\n\t\t\t\tlet y1 = c.- / b;\n\t\t\t\tlet y2 = (c.- - a) / b;\n\t\t\t\tInfiniteLine([0L y1; 1L y2])\n\t\t\t}\n\t\t}\n\t}",
);
