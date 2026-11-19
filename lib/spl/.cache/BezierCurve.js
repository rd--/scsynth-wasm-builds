sl.addType(
  false,
  "BezierCurve",
  "BezierCurve",
  ["@Object", "@Equal", "@Cache", "@Geometry"],
  ["controlPoints", "splineDegree", "cache"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BezierCurve",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BezierCurve",
);

sl.copyTraitMethodsToType(
  "@Cache",
  "BezierCurve",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "BezierCurve",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "approximation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "approximation",
      sl.annotateFunction(function () {
        /* Statements */
        return _catenate_1(_componentApproximationList_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('approximation') {\n\t\t\tself.componentApproximationList.catenate\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "arcLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "arcLength",
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_1(_componentArcLengthList_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('arcLength') {\n\t\t\tself.componentArcLengthList.sum\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_controlPoints_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.controlPoints.coordinateBoundingBox\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentApproximationList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentApproximationList",
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _componentApproximationSize_1(_self);
        return _collect_2(
          _componentCoordinatesList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _bezierApproximation_2(_each, _n);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('componentApproximationList') {\n\t\t\tlet n = self.componentApproximationSize;\n\t\t\tself.componentCoordinatesList.collect { :each |\n\t\t\t\teach.bezierApproximation(n)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentApproximationSize",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_splineDegree_1(_self), 64n);
  }, ["self"]),
  "{ :self |\n\t\tself.splineDegree * 64\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentArcLengthList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentArcLengthList",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_componentDistanceList_1(_self), _last_1);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('componentArcLengthList') {\n\t\t\tself.componentDistanceList.collect(last/1)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentCoordinatesList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentCoordinatesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _partition_3(
          _controlPoints_1(_self),
          _plusSign_2(_splineDegree_1(_self), 1n),
          _splineDegree_1(_self),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('componentCoordinatesList') {\n\t\t\tself.controlPoints.partition(\n\t\t\t\tself.splineDegree + 1,\n\t\t\t\tself.splineDegree\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_size_1(_controlPoints_1(_self)), 1n),
      _splineDegree_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.controlPoints.size - 1) / self.splineDegree\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentDerivativesList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentDerivativesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _bezierDerivatives_1(_componentCoordinatesList_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('componentDerivativesList') {\n\t\t\tself.componentCoordinatesList.bezierDerivatives\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "componentDistanceList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentDistanceList",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _componentApproximationList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _foldList_3(
              _adjacentPairsCollect_2(_each, _euclideanDistance_2),
              0n,
              _plusSign_2,
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('componentDistanceList') {\n\t\t\tself.componentApproximationList.collect { :each |\n\t\t\t\teach\n\t\t\t\t.adjacentPairsCollect(euclideanDistance/2)\n\t\t\t\t.foldList(0, +)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "distance",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "distance",
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        let _sum = 0n;
        _collect_2(
          _componentDistanceList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            _addAllLastInPlace_2(_answer, _plusSign_2(_each, _sum));
            return _sum = _last_1(_answer);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('distance') {\n\t\t\tlet answer = [];\n\t\t\tlet sum = 0;\n\t\t\tself.componentDistanceList.collect { :each |\n\t\t\t\tanswer.addAllLast!(each + sum);\n\t\t\t\tsum := answer.last\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "embeddingDimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "isComposite",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isValid_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSimple_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isValid & {\n\t\t\tself.isSimple.not\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "isSimple",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _size_1(_controlPoints_1(_self)),
      _plusSign_2(_splineDegree_1(_self), 1n),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.controlPoints.size = (self.splineDegree + 1)\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "isValid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_componentCount_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.componentCount.isIntegerValuedNumber\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_controlPoints_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.controlPoints.size\n\t}",
);

sl.addMethodToExistingType(
  "BezierCurve",
  "BezierCurve",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _n = _splineDegree_1(_self);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _svgFragment_2(_Line_1(_controlPoints_1(_self)), _options);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _precision = _at_2(_options, "precision");
        let _p = _controlPoints_1(_self);
        let _z = _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return "Q ";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_n, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                return "C ";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "not Q or C");
              }, []),
            );
          }, []),
        );
        let _c = _chunksOfFrom_3(_p, _n, 2n);
        let _d = _stringJoin_2([
          _format_2("M %,%", [
            _decimalStringToScale_2(_at_2(_at_2(_p, 1n), 1n), _precision),
            _decimalStringToScale_2(_at_2(_at_2(_p, 1n), 2n), _precision),
          ]),
          _collect_2(
            _c,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _plusSignPlusSign_2(
                _z,
                _asSvgPointList_2(_each, _options),
              );
            }, ["each"]),
          ),
        ], " ");
        return _format_2('<path d="%" />', [_d]);
      }, []),
    );
  }, ["self", "options"]),
  "{ :self :options |\n\t\tlet n = self.splineDegree;\n\t\t(n = 1).if {\n\t\t\tself.controlPoints.Line.svgFragment(options)\n\t\t} {\n\t\t\tlet precision = options['precision'];\n\t\t\tlet p = self.controlPoints;\n\t\t\tlet z = (n = 2).if {\n\t\t\t\t'Q '\n\t\t\t} {\n\t\t\t\t(n = 3).if {\n\t\t\t\t\t'C '\n\t\t\t\t} {\n\t\t\t\t\tself.error('not Q or C')\n\t\t\t\t}\n\t\t\t};\n\t\t\tlet c = p.chunksOfFrom(n, 2);\n\t\t\tlet d = [\n\t\t\t\t'M %,%'.format([\n\t\t\t\t\tp[1][1].decimalStringToScale(precision),\n\t\t\t\t\tp[1][2].decimalStringToScale(precision)\n\t\t\t\t]),\n\t\t\t\tc.collect { :each |\n\t\t\t\t\tz ++ each.asSvgPointList(options)\n\t\t\t\t}\n\t\t\t].stringJoin(' ');\n\t\t\t'<path d=\"%\" />'.format([d])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "BezierCurve",
  ["self", "degree"],
  sl.annotateFunction(function (_self, _degree) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _BezierCurve_2(_each, _degree);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_4(
          _newBezierCurve_0(),
          _self,
          _degree,
          _Record_0(),
        );
      }, []),
    );
  }, ["self", "degree"]),
  "{ :self :degree |\n\t\t(self.rank > 2).if {\n\t\t\tself.collect { :each |\n\t\t\t\tBezierCurve(each, degree)\n\t\t\t}\n\t\t} {\n\t\t\tnewBezierCurve().initializeSlots(self, degree, Record())\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "approximateCircularArc",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_self, 3n);
    let _c = _at_2(__SplVar1, 1n);
    let _u = _at_2(__SplVar1, 2n);
    let _v = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_c, 2n);
    let _xc = _at_2(__SplVar2, 1n);
    let _yc = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2(_u, 2n);
    let _x1 = _at_2(__SplVar3, 1n);
    let _y1 = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(_v, 2n);
    let _x4 = _at_2(__SplVar4, 1n);
    let _y4 = _at_2(__SplVar4, 2n);
    let _ax = _hyphenMinus_2(_x1, _xc);
    let _ay = _hyphenMinus_2(_y1, _yc);
    let _bx = _hyphenMinus_2(_x4, _xc);
    let _by = _hyphenMinus_2(_y4, _yc);
    let _q1 = _plusSign_2(_asterisk_2(_ax, _ax), _asterisk_2(_ay, _ay));
    let _q2 = _plusSign_2(
      _plusSign_2(_q1, _asterisk_2(_ax, _bx)),
      _asterisk_2(_ay, _by),
    );
    let _k2 = _solidus_2(
      _asterisk_2(
        _solidus_2(4n, 3n),
        _hyphenMinus_2(_sqrt_1(_asterisk_2(_asterisk_2(2n, _q1), _q2)), _q2),
      ),
      _hyphenMinus_2(_asterisk_2(_ax, _by), _asterisk_2(_ay, _bx)),
    );
    let _x2 = _hyphenMinus_2(_plusSign_2(_xc, _ax), _asterisk_2(_k2, _ay));
    let _y2 = _plusSign_2(_plusSign_2(_yc, _ay), _asterisk_2(_k2, _ax));
    let _x3 = _plusSign_2(_plusSign_2(_xc, _bx), _asterisk_2(_k2, _by));
    let _y3 = _hyphenMinus_2(_plusSign_2(_yc, _by), _asterisk_2(_k2, _bx));
    return _BezierCurve_2([[_x1, _y1], [_x2, _y2], [_x3, _y3], [_x4, _y4]], 3n);
  }, ["self"]),
  "{ :self |\n\t\tlet [c, u, v] = self;\n\t\tlet [xc, yc] = c;\n\t\tlet [x1, y1] = u;\n\t\tlet [x4, y4] = v;\n\t\tlet ax = x1 - xc;\n\t\tlet ay = y1 - yc;\n\t\tlet bx = x4 - xc;\n\t\tlet by = y4 - yc;\n\t\tlet q1 = (ax * ax) + (ay * ay);\n\t\tlet q2 = q1 + (ax * bx) + (ay * by);\n\t\tlet k2 = (4 / 3) * ((2 * q1 * q2).sqrt - q2) / ((ax * by) - (ay * bx));\n\t\tlet x2 = xc + ax - (k2 * ay);\n\t\tlet y2 = yc + ay + (k2 * ax);\n\t\tlet x3 = xc + bx + (k2 * by);\n\t\tlet y3 = yc + by - (k2 * bx);\n\t\tBezierCurve([x1 y1; x2 y2; x3 y3; x4 y4], 3)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "approximateCircularArc",
  ["c", "r", "a"],
  sl.annotateFunction(function (_c, _r, _a) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_a, 2n);
    let _a1 = _at_2(__SplVar5, 1n);
    let _a2 = _at_2(__SplVar5, 2n);
    let _u = _fromPolarCoordinates_1([_r, _a1]);
    let _v = _fromPolarCoordinates_1([_r, _a2]);
    return _approximateCircularArc_1([_c, _u, _v]);
  }, ["c", "r", "a"]),
  "{ :c :r :a |\n\t\tlet [a1, a2] = a;\n\t\tlet u = [r a1].fromPolarCoordinates;\n\t\tlet v = [r a2].fromPolarCoordinates;\n\t\t[c, u, v].approximateCircularArc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierApproximation",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _collect_2(
      _discretize_2(_hyphenMinusHyphenMinus_2(0n, 1n), _size),
      _bezierFunction_1(_self),
    );
  }, ["self", "size"]),
  "{ :self :size |\n\t\t(0 -- 1).discretize(size).collect(\n\t\t\tself.bezierFunction\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierDerivatives",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _p = _self;
    _downToDo_3(
      _size_1(_p),
      2n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        let _c = _hyphenMinus_2(_d, 1n);
        let _q = [];
        _toDo_3(
          1n,
          _c,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addInPlace_2(
              _q,
              _asterisk_2(
                _c,
                _hyphenMinus_2(_at_2(_p, _plusSign_2(_j, 1n)), _at_2(_p, _j)),
              ),
            );
          }, ["j"]),
        );
        _addInPlace_2(_answer, _q);
        return _p = _q;
      }, ["d"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = [];\n\t\tlet p = self;\n\t\tp.size.downToDo(2) { :d |\n\t\t\tlet c = d - 1;\n\t\t\tlet q = [];\n\t\t\t1.toDo(c) { :j |\n\t\t\t\tq.add!(c * (p[j + 1] - p[j]))\n\t\t\t};\n\t\t\tanswer.add!(q);\n\t\t\tp := q\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierDistanceTable",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let _muList = _discretize_2(_hyphenMinusHyphenMinus_2(0n, 1n), _size);
    return [
      _muList,
      _foldList_3(
        _adjacentPairsCollect_2(
          _collect_2(_muList, _bezierFunction_1(_self)),
          _euclideanDistance_2,
        ),
        0n,
        _plusSign_2,
      ),
    ];
  }, ["self", "size"]),
  "{ :self :size |\n\t\tlet muList = (0 -- 1).discretize(size);\n\t\t[\n\t\t\tmuList,\n\t\t\tmuList\n\t\t\t.collect(self.bezierFunction)\n\t\t\t.adjacentPairsCollect(euclideanDistance/2)\n\t\t\t.foldList(0, +)\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierFunction",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _size_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _linearBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _quadraticBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _cubicBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_x) {
          /* Statements */
          return _deCasteljausAlgorithm_2(_self, _x);
        }, ["x"]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.size.caseOf([\n\t\t\t2 -> { { :x | self.linearBezierFunctionAt(x) } },\n\t\t\t3 -> { { :x | self.quadraticBezierFunctionAt(x) } },\n\t\t\t4 -> { { :x | self.cubicBezierFunctionAt(x) } }\n\t\t]) {\n\t\t\t{ :x | self.deCasteljausAlgorithm(x) }\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierFunctionAt",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _bezierFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet f/1 = self.bezierFunction;\n\t\tf(x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierFunctionAtBernsteinBasis",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _b = _collect_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _bernsteinBasis_3(_n, _d, _x);
      }, ["d"]),
    );
    return _sum_1(_asterisk_2(_b, _self));
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet n = self.size - 1;\n\t\tlet b = 0.to(n).collect { :d |\n\t\t\tn.bernsteinBasis(d, x)\n\t\t};\n\t\t(b * self).sum\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierHull",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _p = _self;
    let _q = _copy_1(_p);
    let _i = _plusSign_2(_size_1(_p), 1n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_size_1(_p), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = [];
        let _l = _hyphenMinus_2(_size_1(_p), 1n);
        _toDo_3(
          1n,
          _hyphenMinus_2(_size_1(_p), 1n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _z = _linearInterpolation_3(
              _at_2(_p, _j),
              _at_2(_p, _plusSign_2(_j, 1n)),
              _x,
            );
            _addLastInPlace_2(_q, _z);
            return _addLastInPlace_2(_r, _z);
          }, ["j"]),
        );
        return _p = _r;
      }, []),
    );
    return _q;
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet p = self;\n\t\tlet q = p.copy;\n\t\tlet i = p.size + 1;\n\t\t{ p.size > 1 }.whileTrue {\n\t\t\tlet r = [];\n\t\t\tlet l = p.size - 1;\n\t\t\t1.toDo(p.size - 1) { :j |\n\t\t\t\tlet z = linearInterpolation(p[j], p[j + 1], x);\n\t\t\t\tq.addLast!(z);\n\t\t\t\tr.addLast!(z)\n\t\t\t};\n\t\t\tp := r\n\t\t};\n\t\tq\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierSplitAt",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _left = [];
    let _right = [];
    let _deCasteljaus_2 = sl.annotateFunction(function (_p, _t) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_size_1(_p), 1n),
        sl.annotateFunction(function () {
          /* Statements */
          _addLastInPlace_2(_left, _at_2(_p, 1n));
          return _addFirstInPlace_2(_right, _at_2(_p, 1n));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _k = _hyphenMinus_2(_size_1(_p), 1n);
          return _deCasteljaus_2(
            _collect_2(
              _to_2(1n, _k),
              sl.annotateFunction(function (_i) {
                /* Statements */
                _ifTrue_2(
                  _equalsSign_2(_i, 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addLastInPlace_2(_left, _at_2(_p, _i));
                  }, []),
                );
                _ifTrue_2(
                  _equalsSign_2(_i, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addFirstInPlace_2(
                      _right,
                      _at_2(_p, _plusSign_2(_i, 1n)),
                    );
                  }, []),
                );
                return _plusSign_2(
                  _asterisk_2(_hyphenMinus_2(1n, _t), _at_2(_p, _i)),
                  _asterisk_2(_t, _at_2(_p, _plusSign_2(_i, 1n))),
                );
              }, ["i"]),
            ),
            _t,
          );
        }, []),
      );
    }, ["p", "t"]);
    sl.splArityCheck(_deCasteljaus_2, 2, "Initializer: _deCasteljaus_2");
    _deCasteljaus_2(_self, _x);
    return [_left, _right];
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet left = [];\n\t\tlet right = [];\n\t\tlet deCasteljaus = { :p :t |\n\t\t\t(p.size = 1).if {\n\t\t\t\tleft.addLast!(p[1]);\n\t\t\t\tright.addFirst!(p[1])\n\t\t\t} {\n\t\t\t\tlet k = p.size - 1;\n\t\t\t\t1.to(k).collect { :i |\n\t\t\t\t\t(i = 1).ifTrue {\n\t\t\t\t\t\tleft.addLast!(p[i])\n\t\t\t\t\t};\n\t\t\t\t\t(i = k).ifTrue {\n\t\t\t\t\t\tright.addFirst!(p[i + 1])\n\t\t\t\t\t};\n\t\t\t\t\t((1 - t) * p[i]) + (t * p[i + 1])\n\t\t\t\t}.deCasteljaus(t)\n\t\t\t}\n\t\t};\n\t\tdeCasteljaus(self, x);\n\t\t[left, right]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "bezierTrace",
  ["self", "size"],
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_bezierDistanceTable_2(_self, _size), 2n);
    let _muList = _at_2(__SplVar6, 1n);
    let _d = _at_2(__SplVar6, 2n);
    let _arcLength = _last_1(_d);
    return _collect_2(
      _discretize_2(_hyphenMinusHyphenMinus_2(0.0, _arcLength), _size),
      _composeLeft_2(
        _bezierFunction_1(_self),
        _linearInterpolator_2(_d, _muList),
      ),
    );
  }, ["self", "size"]),
  "{ :self :size |\n\t\tlet [muList, d] = self.bezierDistanceTable(size);\n\t\tlet arcLength = d.last;\n\t\t(0.0 -- arcLength).discretize(size).collect(\n\t\t\tself.bezierFunction.composeLeft(\n\t\t\t\td.linearInterpolator(muList)\n\t\t\t)\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "cubicBezierFunctionAt",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 4n);
    let _p1 = _at_2(__SplVar7, 1n);
    let _p2 = _at_2(__SplVar7, 2n);
    let _p3 = _at_2(__SplVar7, 3n);
    let _p4 = _at_2(__SplVar7, 4n);
    let _u = _hyphenMinus_2(1.0, _x);
    let _x2 = _asterisk_2(_x, _x);
    let _x3 = _asterisk_2(_x2, _x);
    let _u2 = _asterisk_2(_u, _u);
    let _u3 = _asterisk_2(_u2, _u);
    return _plusSign_2(
      _plusSign_2(
        _plusSign_2(
          _asterisk_2(_p1, _u3),
          _asterisk_2(_p2, _asterisk_2(_asterisk_2(3.0, _u2), _x)),
        ),
        _asterisk_2(_p3, _asterisk_2(_asterisk_2(3.0, _u), _x2)),
      ),
      _asterisk_2(_p4, _x3),
    );
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet [p1, p2, p3, p4] = self;\n\t\tlet u = 1.0 - x;\n\t\tlet x2 = x * x;\n\t\tlet x3 = x2 * x;\n\t\tlet u2 = u * u;\n\t\tlet u3 = u2 * u;\n\t\t(p1 * u3) + (p2 * (3.0 * u2 * x)) + (p3 * (3.0 * u * x2)) + (p4 * x3)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "deCasteljausAlgorithm",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _deCasteljausAlgorithm_2(
          _collect_2(
            _to_2(1n, _hyphenMinus_2(_size_1(_self), 1n)),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _plusSign_2(
                _asterisk_2(_hyphenMinus_2(1.0, _x), _at_2(_self, _i)),
                _asterisk_2(_x, _at_2(_self, _plusSign_2(_i, 1n))),
              );
            }, ["i"]),
          ),
          _x,
        );
      }, []),
    );
  }, ["self", "x"]),
  "{ :self :x |\n\t\t(self.size = 1L).if {\n\t\t\tself[1L]\n\t\t} {\n\t\t\t1L.to(self.size - 1L).collect { :i |\n\t\t\t\t((1.0 - x) * self[i]) + (x * self[i + 1L])\n\t\t\t}.deCasteljausAlgorithm(x)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "linearBezierFunctionAt",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_self, 2n);
    let _p1 = _at_2(__SplVar8, 1n);
    let _p2 = _at_2(__SplVar8, 2n);
    let _u = _hyphenMinus_2(1n, _x);
    return _plusSign_2(_asterisk_2(_p1, _u), _asterisk_2(_p2, _x));
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet [p1, p2] = self;\n\t\tlet u = 1 - x;\n\t\t(p1 * u) + (p2 * x)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "quadraticBezierFunctionAt",
  ["self", "x"],
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 3n);
    let _p1 = _at_2(__SplVar9, 1n);
    let _p2 = _at_2(__SplVar9, 2n);
    let _p3 = _at_2(__SplVar9, 3n);
    let _x2 = _asterisk_2(_x, _x);
    let _u = _hyphenMinus_2(1n, _x);
    let _u2 = _asterisk_2(_u, _u);
    return _plusSign_2(
      _plusSign_2(
        _asterisk_2(_p1, _u2),
        _asterisk_2(_asterisk_2(_asterisk_2(_p2, 2n), _u), _x),
      ),
      _asterisk_2(_p3, _x2),
    );
  }, ["self", "x"]),
  "{ :self :x |\n\t\tlet [p1, p2, p3] = self;\n\t\tlet x2 = x * x;\n\t\tlet u = 1 - x;\n\t\tlet u2 = u * u;\n\t\t(p1 * u2) + (p2 * 2 * u * x) + (p3 * x2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "BezierCurve",
  "quadraticBezierToCubicBezier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 3n);
    let _q1 = _at_2(__SplVar10, 1n);
    let _q2 = _at_2(__SplVar10, 2n);
    let _q3 = _at_2(__SplVar10, 3n);
    let _c1 = _q1;
    let _c2 = _plusSign_2(
      _q1,
      _asterisk_2(_hyphenMinus_2(_q2, _q1), _solidus_2(2n, 3n)),
    );
    let _c3 = _plusSign_2(
      _q3,
      _asterisk_2(_hyphenMinus_2(_q2, _q3), _solidus_2(2n, 3n)),
    );
    let _c4 = _q3;
    return [_c1, _c2, _c3, _c4];
  }, ["self"]),
  "{ :self |\n\t\tlet [q1, q2, q3] = self;\n\t\tlet c1 = q1;\n\t\tlet c2 = q1 + ((q2 - q1) * (2 / 3));\n\t\tlet c3 = q3 + ((q2 - q3) * (2 / 3));\n\t\tlet c4 = q3;\n\t\t[c1, c2, c3, c4]\n\t}",
);
