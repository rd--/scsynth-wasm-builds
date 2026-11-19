sl.addType(
  false,
  "Circle",
  "Circle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radius"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Circle",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Circle",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Circle",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "Circle",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "arcLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumference_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.circumference\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "area",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pi_1(_square_1(_radius_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.radius.square.pi\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "GeneralisedCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = 1n;
    let __SplVar1 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _r = _at_2(__SplVar1, 1n);
    let _i = _at_2(__SplVar1, 2n);
    let _alpha = _Complex_2(_negate_1(_r), _i);
    let _d = _hyphenMinus_2(
      _square_1(_abs_1(_alpha)),
      _square_1(_radius_1(_self)),
    );
    return _GeneralisedCircle_3(_c, _alpha, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet c = 1;\n\t\tlet [r, i] = self.center;\n\t\tlet alpha = Complex(r.negate, i);\n\t\tlet d = alpha.abs.square - self.radius.square;\n\t\tGeneralisedCircle(c, alpha, d)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "circleToGeneralisedCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = 1n;
    let __SplVar1 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _r = _at_2(__SplVar1, 1n);
    let _i = _at_2(__SplVar1, 2n);
    let _alpha = _Complex_2(_negate_1(_r), _i);
    let _d = _hyphenMinus_2(
      _square_1(_abs_1(_alpha)),
      _square_1(_radius_1(_self)),
    );
    return _GeneralisedCircle_3(_c, _alpha, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet c = 1;\n\t\tlet [r, i] = self.center;\n\t\tlet alpha = Complex(r.negate, i);\n\t\tlet d = alpha.abs.square - self.radius.square;\n\t\tGeneralisedCircle(c, alpha, d)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _hyphenMinus_2(_center_1(_self), _radius_1(_self)),
      _plusSign_2(_center_1(_self), _radius_1(_self)),
    ];
  }, ["self"]),
  "{ :self |\n\t\t[\n\t\t\tself.center - self.radius,\n\t\t\tself.center + self.radius\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "centroid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _center_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.center\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "circumference",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pi_1(_asterisk_2(_radius_1(_self), 2n));
  }, ["self"]),
  "{ :self |\n\t\t(self.radius * 2).pi\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "containsPoint",
  ["self", "p"],
  sl.annotateFunction(function (_self, _p) {
    /* Statements */
    return _lessThanSignEqualsSign_2(
      _euclideanDistance_2(_p, _center_1(_self)),
      _radius_1(_self),
    );
  }, ["self", "p"]),
  "{ :self :p |\n\t\tp.euclideanDistance(self.center) <= self.radius\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "curvature",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _radius_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t1 / self.radius\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "diameter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_radius_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.radius * 2\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "dimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
  "{ :unused |\n\t\t1\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "eccentricity",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
  "{ :unused |\n\t\t0\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_center_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.center.size\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "implicitEquation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _rSquared = _square_1(_radius_1(_self));
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _plusSign_2(
          _square_1(_hyphenMinus_2(_x, _a)),
          _square_1(_hyphenMinus_2(_y, _b)),
        ),
        _rSquared,
      );
    }, ["x", "y"]);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.center;\n\t\tlet rSquared = self.radius.square;\n\t\t{ :x :y |\n\t\t\t(x - a).square + (y - b).square - rSquared\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "inversiveDistance",
  ["c1", "c2"],
  sl.annotateFunction(function (_c1, _c2) {
    /* Statements */
    let _a = _radius_1(_c1);
    let _b = _radius_1(_c2);
    let _c = _norm_1(_hyphenMinus_2(_center_1(_c2), _center_1(_c1)));
    return _solidus_2(
      _hyphenMinus_2(
        _hyphenMinus_2(_square_1(_c), _square_1(_a)),
        _square_1(_b),
      ),
      _asterisk_2(_asterisk_2(2.0, _a), _b),
    );
  }, ["c1", "c2"]),
  "{ :c1 :c2 |\n\t\tlet a = c1.radius;\n\t\tlet b = c2.radius;\n\t\tlet c = (c2.center - c1.center).norm;\n\t\t(c.square - a.square - b.square) / (2.0 * a * b)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "inversiveDistanceDelta",
  ["c1", "c2"],
  sl.annotateFunction(function (_c1, _c2) {
    /* Statements */
    return _arcCosh_1(_abs_1(_inversiveDistance_2(_c1, _c2)));
  }, ["c1", "c2"]),
  "{ :c1 :c2 |\n\t\tc1.inversiveDistance(c2).abs.arcCosh\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "isOrthogonalCircle",
  ["self", "operand"],
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _r1 = _radius_1(_self);
    let _r2 = _radius_1(_operand);
    let _c1 = _center_1(_self);
    let _c2 = _center_1(_operand);
    return _isVeryClose_2(
      _plusSign_2(_square_1(_r1), _square_1(_r2)),
      _square_1(_norm_1(_hyphenMinus_2(_c2, _c1))),
    );
  }, ["self", "operand"]),
  "{ :self :operand |\n\t\tlet r1 = self.radius;\n\t\tlet r2 = operand.radius;\n\t\tlet c1 = self.center;\n\t\tlet c2 = operand.center;\n\t\t(r1.square + r2.square).isVeryClose(\n\t\t\t(c2 - c1).norm.square\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "perimeter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumference_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.circumference\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "randomPoint",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitCircle_0();
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _rng), _r), _c);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet c = self.center;\n\t\tlet r = self.radius;\n\t\tlet u = UnitCircle();\n\t\t{\n\t\t\tu.randomPoint(rng) * r + c\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "scale",
  ["self", "m"],
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    return _Circle_2(_center_1(_self), _asterisk_2(_radius_1(_self), _m));
  }, ["self", "m"]),
  "{ :self :m |\n\t\tCircle(self.center, self.radius * m)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    return _format_2('<circle cx="%" cy="%" r="%" />', [
      _decimalStringToScale_2(_at_2(_center_1(_self), 1n), _precision),
      _decimalStringToScale_2(_at_2(_center_1(_self), 2n), _precision),
      _decimalStringToScale_2(_radius_1(_self), _precision),
    ]);
  }, ["self", "options"]),
  '{ :self :options |\n\t\tlet precision = options[\'precision\'];\n\t\t\'<circle cx="%" cy="%" r="%" />\'.format(\n\t\t\t[\n\t\t\t\tself.center[1].decimalStringToScale(precision),\n\t\t\t\tself.center[2].decimalStringToScale(precision),\n\t\t\t\tself.radius.decimalStringToScale(precision)\n\t\t\t]\n\t\t)\n\t}',
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "translate",
  ["self", "factor"],
  sl.annotateFunction(function (_self, _factor) {
    /* Statements */
    return _centerMutateInPlace_2(
      _self,
      _plusSign_2(_center_1(_self), _factor),
    );
  }, ["self", "factor"]),
  "{ :self :factor |\n\t\tself.center := self.center + factor\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "translate",
  ["self", "factor"],
  sl.annotateFunction(function (_self, _factor) {
    /* Statements */
    return _Circle_2(_plusSign_2(_center_1(_self), _factor), _radius_1(_self));
  }, ["self", "factor"]),
  "{ :self :factor |\n\t\tCircle(self.center + factor, self.radius)\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "x",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_center_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.center[1]\n\t}",
);

sl.addMethodToExistingType(
  "Circle",
  "Circle",
  "y",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_center_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.center[2]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "Circle",
  ["center", "radius"],
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_center), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_center, _nest_1(_radius), _Circle_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCircle_2(_center, _radius);
      }, []),
    );
  }, ["center", "radius"]),
  "{ :center :radius |\n\t\t(center.rank > 1).if {\n\t\t\tcenter.withCollect(radius.nest, Circle/2)\n\t\t} {\n\t\t\tuncheckedCircle(center, radius)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "circleThrough",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_k, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_k, 3n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "circleThrough");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_k, [
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar3 = _assertIsOfSize_2(_self, 2n);
              let _a = _at_2(__SplVar3, 1n);
              let _b = _at_2(__SplVar3, 2n);
              let _c = _solidus_2(_plusSign_2(_a, _b), 2n);
              let _r = _solidus_2(_euclideanDistance_2(_a, _b), 2n);
              return _Circle_2(_c, _r);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar4 = _assertIsOfSize_2(_Complex_1(_self), 3n);
              let _z1 = _at_2(__SplVar4, 1n);
              let _z2 = _at_2(__SplVar4, 2n);
              let _z3 = _at_2(__SplVar4, 3n);
              let _w = _solidus_2(
                _hyphenMinus_2(_z3, _z1),
                _hyphenMinus_2(_z2, _z1),
              );
              let _c = _plusSign_2(
                _solidus_2(
                  _asterisk_2(
                    _hyphenMinus_2(_z2, _z1),
                    _hyphenMinus_2(_w, _circumflexAccent_2(_abs_1(_w), 2n)),
                  ),
                  _asterisk_2(_Complex_2(0.0, 2.0), _imaginary_1(_w)),
                ),
                _z1,
              );
              let _r = _abs_1(_hyphenMinus_2(_z1, _c));
              return _Circle_2(_realImaginary_1(_c), _r);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet k = self.size;\n\t\t(k < 2 | { k > 3 }).if {\n\t\t\tself.error('circleThrough')\n\t\t} {\n\t\t\tk.caseOf([\n\t\t\t\t2 -> {\n\t\t\t\t\tlet [a, b] = self;\n\t\t\t\t\tlet c = (a + b) / 2;\n\t\t\t\t\tlet r = a.euclideanDistance(b) / 2;\n\t\t\t\t\tCircle(c, r)\n\t\t\t\t},\n\t\t\t\t3 -> {\n\t\t\t\t\tlet [z1, z2, z3] = Complex(self);\n\t\t\t\t\tlet w = (z3 - z1) / (z2 - z1);\n\t\t\t\t\tlet c = (z2 - z1) * (w - (w.abs ^ 2)) / (0J2 * w.imaginary) + z1;\n\t\t\t\t\tlet r = (z1 - c).abs;\n\t\t\t\t\tCircle(c.realImaginary, r)\n\t\t\t\t}\n\t\t\t])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "isDescartesQuadruple",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_size_1(_self), 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _asterisk_2(2n, _sum_1(_square_1(_self))),
          _square_1(_sum_1(_self)),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.size = 4 & {\n\t\t\t(2 * self.square.sum) = self.sum.square\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "uncheckedCircle",
  ["center", "radius"],
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _initializeSlots_3(_newCircle_0(), _center, _radius);
  }, ["center", "radius"]),
  "{ :center :radius |\n\t\tnewCircle().initializeSlots(center, radius)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "unitCircle",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Circle_2(_center, 1n);
  }, ["center"]),
  "{ :center |\n\t\tCircle(center, 1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "welzlAlgorithm",
  ["p", "r"],
  sl.annotateFunction(function (_p, _r) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_p),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_size_1(_r), 3n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _size_1(_r),
          [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _Circle_2([0n, 0n], 0n);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _Circle_2(_at_2(_r, 1n), 0n);
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _circleThrough_1(_r);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _first_1(_p);
        let _c = _welzlAlgorithm_2(_allButFirst_1(_p), _copy_1(_r));
        return _if_3(
          _containsPoint_2(_c, _x),
          sl.annotateFunction(function () {
            /* Statements */
            return _c;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _welzlAlgorithm_2(
              _allButFirst_1(_p),
              _plusSignPlusSign_2(_r, [_x]),
            );
          }, []),
        );
      }, []),
    );
  }, ["p", "r"]),
  "{ :p :r |\n\t\t(p.isEmpty | { r.size = 3 }).if {\n\t\t\tr.size.caseOf([\n\t\t\t\t0 -> { Circle([0 0], 0) },\n\t\t\t\t1 -> { Circle(r[1], 0) }\n\t\t\t]) {\n\t\t\t\tr.circleThrough\n\t\t\t}\n\t\t} {\n\t\t\tlet x = p.first;\n\t\t\tlet c = welzlAlgorithm(p.allButFirst, r.copy);\n\t\t\tc.containsPoint(x).if {\n\t\t\t\tc\n\t\t\t} {\n\t\t\t\twelzlAlgorithm(p.allButFirst, r ++ [x])\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "welzlAlgorithm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _shuffle_2(_self, _system);
    return _welzlAlgorithm_2(_p, []);
  }, ["self"]),
  "{ :self |\n\t\tlet p = self.shuffle(system);\n\t\twelzlAlgorithm(p, [])\n\t}",
);

sl.addType(
  false,
  "UnitCircle",
  "Circle",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "UnitCircle",
);

sl.addMethodToExistingType(
  "UnitCircle",
  "Circle",
  "randomPoint",
  ["self", "r"],
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _x1 = null;
    let _x2 = null;
    let _sum = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        _x2 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        return _sum = _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_sum, 1n);
      }, []),
    );
    let _z = _hyphenMinus_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2));
    return [
      _solidus_2(_z, _sum),
      _solidus_2(_asterisk_2(_asterisk_2(2n, _x1), _x2), _sum),
    ];
  }, ["self", "r"]),
  "{ :self :r |\n\t\tlet x1 = nil;\n\t\tlet x2 = nil;\n\t\tlet sum = nil;\n\t\t{\n\t\t\tx1 := r.nextRandomFloat * 2 - 1;\n\t\t\tx2 := r.nextRandomFloat * 2 - 1;\n\t\t\tsum := (x1 * x1) + (x2 * x2)\n\t\t}.doWhileTrue {\n\t\t\tsum >= 1\n\t\t};\n\t\tlet z = (x1 * x1) - (x2 * x2);\n\t\t[\n\t\t\tz / sum,\n\t\t\t2 * x1 * x2 / sum\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "UnitCircle",
  "Circle",
  "randomPoint",
  ["self", "r", "shape"],
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomPoint_2(_self, _r);
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
  "{ :self :r :shape |\n\t\t{\n\t\t\tself.randomPoint(r)\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Circle",
  "UnitCircle",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _newUnitCircle_0();
  }, []),
  "{\n\t\tnewUnitCircle()\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Circle",
  "fordCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _h = _at_2(__SplVar5, 1n);
    let _k = _at_2(__SplVar5, 2n);
    let _r = _solidus_2(1n, _asterisk_2(2n, _square_1(_k)));
    return _Circle_2([_solidus_2(_h, _k), _r], _r);
  }, ["self"]),
  "{ :self |\n\t\tlet [h, k] = self.numeratorDenominator;\n\t\tlet r = 1 / (2 * k.square);\n\t\tCircle([h / k, r], r)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "fordCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _fordCircle_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(fordCircle/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Circle",
  "Circle",
  "circleInversion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    return sl.annotateFunction(function (_u) {
      /* Statements */
      return _if_3(
        _isVeryClose_2(_u, _c),
        sl.annotateFunction(function () {
          /* Statements */
          return Infinity;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _v = _hyphenMinus_2(_u, _c);
          let _w = _norm_1(_v);
          return _plusSign_2(
            _c,
            _solidus_2(_asterisk_2(_square_1(_r), _v), _square_1(_w)),
          );
        }, []),
      );
    }, ["u"]);
  }, ["self"]),
  "{ :self |\n\t\tlet c = self.center;\n\t\tlet r = self.radius;\n\t\t{ :u |\n\t\t\tu.isVeryClose(c).if {\n\t\t\t\tInfinity\n\t\t\t} {\n\t\t\t\tlet v = u - c;\n\t\t\t\tlet w = v.norm;\n\t\t\t\tc + ((r.square * v) / w.square)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Circle",
  "Circle",
  "circleInversion",
  ["self", "reference"],
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _x = _at_2(__SplVar6, 1n);
    let _y = _at_2(__SplVar6, 2n);
    let _a = _radius_1(_self);
    let __SplVar7 = _assertIsOfSize_2(_center_1(_reference), 2n);
    let _x0 = _at_2(__SplVar7, 1n);
    let _y0 = _at_2(__SplVar7, 2n);
    let _k = _radius_1(_reference);
    let _s = _solidus_2(
      _square_1(_k),
      _hyphenMinus_2(
        _plusSign_2(
          _square_1(_hyphenMinus_2(_x, _x0)),
          _square_1(_hyphenMinus_2(_y, _y0)),
        ),
        _square_1(_a),
      ),
    );
    return _Circle_2([
      _plusSign_2(_x0, _asterisk_2(_s, _hyphenMinus_2(_x, _x0))),
      _plusSign_2(_y0, _asterisk_2(_s, _hyphenMinus_2(_y, _y0))),
    ], _asterisk_2(_abs_1(_s), _a));
  }, ["self", "reference"]),
  "{ :self :reference |\n\t\tlet [x, y] = self.center;\n\t\tlet a = self.radius;\n\t\tlet [x0, y0] = reference.center;\n\t\tlet k = reference.radius;\n\t\tlet s = k.square / ((x - x0).square + (y - y0).square - a.square);\n\t\tCircle(\n\t\t\t[\n\t\t\t\tx0 + (s * (x - x0)),\n\t\t\t\ty0 + (s * (y - y0))\n\t\t\t],\n\t\t\ts.abs * a\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Circle",
  "Circle",
  "circlePower",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    return sl.annotateFunction(function (_u) {
      /* Statements */
      return _hyphenMinus_2(
        _square_1(_norm_1(_hyphenMinus_2(_u, _c))),
        _square_1(_r),
      );
    }, ["u"]);
  }, ["self"]),
  "{ :self |\n\t\tlet c = self.center;\n\t\tlet r = self.radius;\n\t\t{ :u |\n\t\t\t(u - c).norm.square - r.square\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "circleInversion",
  ["self", "circle"],
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    let _f_1 = _circleInversion_1(_circle);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _f_1);
      }, []),
    );
  }, ["self", "circle"]),
  "{ :self :circle |\n\t\tlet f/1 = circle.circleInversion;\n\t\tself.isVector.if {\n\t\t\tf(self)\n\t\t} {\n\t\t\tself.collect(f/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Circle",
  "circlePower",
  ["self", "circle"],
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    let _f_1 = _circlePower_1(_circle);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _f_1);
      }, []),
    );
  }, ["self", "circle"]),
  "{ :self :circle |\n\t\tlet f/1 = circle.circlePower;\n\t\tself.isVector.if {\n\t\t\tf(self)\n\t\t} {\n\t\t\tself.collect(f/1)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Circle",
  "annularSteinerChain",
  ["n", "c", "r"],
  sl.annotateFunction(function (_n, _c, _r) {
    /* Statements */
    let _theta = _solidus_2(_pi_1(1n), _n);
    let _rho = _solidus_2(
      _asterisk_2(_r, _sin_1(_theta)),
      _hyphenMinus_2(1.0, _sin_1(_theta)),
    );
    let _rr = _asterisk_2(
      _square_1(_plusSign_2(_sec_1(_theta), _tan_1(_theta))),
      _r,
    );
    return _GeometryCollection_1([
      _Circle_2(_c, _r),
      _Circle_2(_c, _rr),
      _collect_2(
        _circlePoints_4(_n, _c, _plusSign_2(_r, _rho), 0.0),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _Circle_2(_each, _rho);
        }, ["each"]),
      ),
    ]);
  }, ["n", "c", "r"]),
  "{ :n :c :r |\n\t\tlet theta = 1.pi / n;\n\t\tlet rho = (r * theta.sin) / (1.0 - theta.sin);\n\t\tlet rr = (theta.sec + theta.tan).square * r;\n\t\t[\n\t\t\tCircle(c, r),\n\t\t\tCircle(c, rr),\n\t\t\tn.circlePoints(c, r + rho, 0.0)\n\t\t\t.collect { :each |\n\t\t\t\tCircle(each, rho)\n\t\t\t}\n\t\t].GeometryCollection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Circle",
  "annularSteinerChain",
  ["n", "c", "r"],
  sl.annotateFunction(function (_n, _c, _r) {
    /* Statements */
    let _theta = _solidus_2(_pi_1(1n), _n);
    let _rho = _solidus_2(
      _asterisk_2(_r, _sin_1(_theta)),
      _hyphenMinus_2(1.0, _sin_1(_theta)),
    );
    let _rr = _asterisk_2(
      _square_1(_plusSign_2(_sec_1(_theta), _tan_1(_theta))),
      _r,
    );
    return _GeometryCollection_1([
      _Circle_2(_c, _r),
      _Circle_2(_c, _rr),
      _collect_2(
        _circlePoints_4(_n, _c, _plusSign_2(_r, _rho), 0.0),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _Circle_2(_each, _rho);
        }, ["each"]),
      ),
    ]);
  }, ["n", "c", "r"]),
  "{ :n :c :r |\n\t\tlet theta = 1.pi / n;\n\t\tlet rho = (r * theta.sin) / (1.0 - theta.sin);\n\t\tlet rr = (theta.sec + theta.tan).square * r;\n\t\t[\n\t\t\tCircle(c, r),\n\t\t\tCircle(c, rr),\n\t\t\tn.circlePoints(c, r + rho, 0.0)\n\t\t\t.collect { :each |\n\t\t\t\tCircle(each, rho)\n\t\t\t}\n\t\t].GeometryCollection\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Circle",
  "circleInversion",
  ["self", "circle"],
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, Infinity),
      sl.annotateFunction(function () {
        /* Statements */
        return _center_1(_circle);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "circleInversion?");
      }, []),
    );
  }, ["self", "circle"]),
  "{ :self :circle |\n\t\t(self = Infinity).if {\n\t\t\tcircle.center\n\t\t} {\n\t\t\tself.error('circleInversion?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Circle",
  "circleInversion",
  ["self", "circle"],
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, Infinity),
      sl.annotateFunction(function () {
        /* Statements */
        return _center_1(_circle);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "circleInversion?");
      }, []),
    );
  }, ["self", "circle"]),
  "{ :self :circle |\n\t\t(self = Infinity).if {\n\t\t\tcircle.center\n\t\t} {\n\t\t\tself.error('circleInversion?')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Circle",
  "circleInversion",
  ["self", "circle"],
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _Complex_1(_circleInversion_2(_realImaginary_1(_self), _circle));
  }, ["self", "circle"]),
  "{ :self :circle |\n\t\tself.realImaginary.circleInversion(circle).Complex\n\t}",
);
