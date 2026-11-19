/*  Requires: PolygonMesh  */

sl.addType(
  false,
  "Polyhedron",
  "Polyhedron",
  ["@Object", "@Store", "@Equal", "@Geometry", "@PolygonMesh"],
  ["vertexCoordinates", "faceIndices"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Polyhedron",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Polyhedron",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Polyhedron",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "Polyhedron",
);

sl.copyTraitMethodsToType(
  "@PolygonMesh",
  "Polyhedron",
);

sl.addMethodToExistingType(
  "Polyhedron",
  "Polyhedron",
  "project",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PolygonMesh_2(
      _collect_2(_vertexCoordinates_1(_self), _unaryBlock_1(_projection)),
      _faceIndices_1(_self),
    );
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tPolygonMesh(\n\t\t\tself.vertexCoordinates.collect(projection.unaryBlock),\n\t\t\tself.faceIndices\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Polyhedron",
  "Polyhedron",
  "translate",
  ["self", "v"],
  sl.annotateFunction(function (_self, _v) {
    /* Statements */
    return _Polyhedron_2(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _v);
        }, ["each"]),
      ),
      _faceIndices_1(_self),
    );
  }, ["self", "v"]),
  "{ :self :v |\n\t\tPolyhedron(\n\t\t\tself.vertexCoordinates.collect { :each | each + v },\n\t\t\tself.faceIndices\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "Cuboid",
  ["p", "q"],
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _m = _hyphenMinus_2(_q, _p);
    let _c = _unitCube_1([0.5, 0.5, 0.5]);
    return _Polyhedron_2(
      _collect_2(
        _vertexCoordinates_1(_c),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_asterisk_2(_each, _m), _p);
        }, ["each"]),
      ),
      _faceIndices_1(_c),
    );
  }, ["p", "q"]),
  "{ :p :q |\n\t\tlet m = q - p;\n\t\tlet c = [0.5 0.5 0.5].unitCube;\n\t\tPolyhedron(\n\t\t\tc.vertexCoordinates.collect { :each |\n\t\t\t\t(each * m) + p\n\t\t\t},\n\t\t\tc.faceIndices\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "Cuboid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atMatrixOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _p = _at_2(__SplVar1, 1n);
        let _q = _at_2(__SplVar1, 2n);
        return _Cuboid_2(_p, _q);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.atMatrixOrElementwise { :each |\n\t\t\tlet [p, q] = each;\n\t\t\tCuboid(p, q)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "Polyhedron",
  ["vertexCoordinates", "faceIndices"],
  sl.annotateFunction(function (_vertexCoordinates, _faceIndices) {
    /* Statements */
    return _initializeSlots_3(
      _newPolyhedron_0(),
      _vertexCoordinates,
      _faceIndices,
    );
  }, ["vertexCoordinates", "faceIndices"]),
  "{ :vertexCoordinates :faceIndices |\n\t\tnewPolyhedron().initializeSlots(vertexCoordinates, faceIndices)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "unitCube",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2(
        _hyphenMinus_2([
          [0n, 0n, 0n],
          [1n, 0n, 0n],
          [1n, 1n, 0n],
          [0n, 1n, 0n],
          [0n, 0n, 1n],
          [1n, 0n, 1n],
          [1n, 1n, 1n],
          [0n, 1n, 1n],
        ], 0.5),
        _center,
      ),
      _plusSign_2([
        [0n, 1n, 2n, 3n],
        [4n, 5n, 6n, 7n],
        [2n, 3n, 7n, 6n],
        [0n, 1n, 5n, 4n],
        [0n, 4n, 7n, 3n],
        [1n, 2n, 6n, 5n],
      ], 1n),
    );
  }, ["center"]),
  "{ :center |\n\t\tPolyhedron(\n\t\t\t[\n\t\t\t\t0 0 0;\n\t\t\t\t1 0 0;\n\t\t\t\t1 1 0;\n\t\t\t\t0 1 0;\n\t\t\t\t0 0 1;\n\t\t\t\t1 0 1;\n\t\t\t\t1 1 1;\n\t\t\t\t0 1 1\n\t\t\t] - 0.5 + center,\n\t\t\t[\n\t\t\t\t0 1 2 3;\n\t\t\t\t4 5 6 7;\n\t\t\t\t2 3 7 6;\n\t\t\t\t0 1 5 4;\n\t\t\t\t0 4 7 3;\n\t\t\t\t1 2 6 5\n\t\t\t] + 1\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "unitDodecahedron",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2([
        [-1.37638, 0n, 0.262866],
        [1.37638, 0n, -0.262866],
        [-0.425325, -1.30902, 0.262866],
        [-0.425325, 1.30902, 0.262866],
        [1.11352, -0.809017, 0.262866],
        [1.11352, 0.809017, 0.262866],
        [-0.262866, -0.809017, 1.11352],
        [-0.262866, 0.809017, 1.11352],
        [-0.688191, -0.5, -1.11352],
        [-0.688191, 0.5, -1.11352],
        [0.688191, -0.5, 1.11352],
        [0.688191, 0.5, 1.11352],
        [0.850651, 0n, -1.11352],
        [-1.11352, -0.809017, -0.262866],
        [-1.11352, 0.809017, -0.262866],
        [-0.850651, 0n, 1.11352],
        [0.262866, -0.809017, -1.11352],
        [0.262866, 0.809017, -1.11352],
        [0.425325, -1.30902, -0.262866],
        [0.425325, 1.30902, -0.262866],
      ], _center),
      [
        [15n, 10n, 9n, 14n, 1n],
        [2n, 6n, 12n, 11n, 5n],
        [5n, 11n, 7n, 3n, 19n],
        [11n, 12n, 8n, 16n, 7n],
        [12n, 6n, 20n, 4n, 8n],
        [6n, 2n, 13n, 18n, 20n],
        [2n, 5n, 19n, 17n, 13n],
        [4n, 20n, 18n, 10n, 15n],
        [18n, 13n, 17n, 9n, 10n],
        [17n, 19n, 3n, 14n, 9n],
        [3n, 7n, 16n, 1n, 14n],
        [16n, 8n, 4n, 15n, 1n],
      ],
    );
  }, ["center"]),
  "{ :center |\n\t\tPolyhedron(\n\t\t\t[\n\t\t\t\t-1.37638 0 0.262866;\n\t\t\t\t1.37638 0 -0.262866;\n\t\t\t\t-0.425325 -1.30902 0.262866;\n\t\t\t\t-0.425325 1.30902 0.262866;\n\t\t\t\t1.11352 -0.809017 0.262866;\n\t\t\t\t1.11352 0.809017 0.262866;\n\t\t\t\t-0.262866 -0.809017 1.11352;\n\t\t\t\t-0.262866 0.809017 1.11352;\n\t\t\t\t-0.688191 -0.5 -1.11352;\n\t\t\t\t-0.688191 0.5 -1.11352;\n\t\t\t\t0.688191 -0.5 1.11352;\n\t\t\t\t0.688191 0.5 1.11352;\n\t\t\t\t0.850651 0 -1.11352;\n\t\t\t\t-1.11352 -0.809017 -0.262866;\n\t\t\t\t-1.11352 0.809017 -0.262866;\n\t\t\t\t-0.850651 0 1.11352;\n\t\t\t\t0.262866 -0.809017 -1.11352;\n\t\t\t\t0.262866 0.809017 -1.11352;\n\t\t\t\t0.425325 -1.30902 -0.262866;\n\t\t\t\t0.425325 1.30902 -0.262866\n\t\t\t] + center,\n\t\t\t[\n\t\t\t\t15 10 9 14 1;\n\t\t\t\t2 6 12 11 5;\n\t\t\t\t5 11 7 3 19;\n\t\t\t\t11 12 8 16 7;\n\t\t\t\t12 6 20 4 8;\n\t\t\t\t6 2 13 18 20;\n\t\t\t\t2 5 19 17 13;\n\t\t\t\t4 20 18 10 15;\n\t\t\t\t18 13 17 9 10;\n\t\t\t\t17 19 3 14 9;\n\t\t\t\t3 7 16 1 14;\n\t\t\t\t16 8 4 15 1\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "unitIcosahedron",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2([
      [0n, 0n, -0.951057],
      [0n, 0n, 0.951057],
      [-0.850651, 0n, -0.425325],
      [0.850651, 0n, 0.425325],
      [0.688191, -0.5, -0.425325],
      [0.688191, 0.5, -0.425325],
      [-0.688191, -0.5, 0.425325],
      [-0.688191, 0.5, 0.425325],
      [-0.262866, -0.809017, -0.425325],
      [-0.262866, 0.809017, -0.425325],
      [0.262866, -0.809017, 0.425325],
      [0.262866, 0.809017, 0.425325],
    ], [
      [2n, 12n, 8n],
      [2n, 8n, 7n],
      [2n, 7n, 11n],
      [2n, 11n, 4n],
      [2n, 4n, 12n],
      [5n, 9n, 1n],
      [6n, 5n, 1n],
      [10n, 6n, 1n],
      [3n, 10n, 1n],
      [9n, 3n, 1n],
      [12n, 10n, 8n],
      [8n, 3n, 7n],
      [7n, 9n, 11n],
      [11n, 5n, 4n],
      [4n, 6n, 12n],
      [5n, 11n, 9n],
      [6n, 4n, 5n],
      [10n, 12n, 6n],
      [3n, 8n, 10n],
      [9n, 7n, 3n],
    ]);
  }, ["center"]),
  "{ :center |\n\t\tPolyhedron(\n\t\t\t[\n\t\t\t\t0 0 -0.951057;\n\t\t\t\t0 0 0.951057;\n\t\t\t\t-0.850651 0 -0.425325;\n\t\t\t\t0.850651 0 0.425325;\n\t\t\t\t0.688191 -0.5 -0.425325;\n\t\t\t\t0.688191 0.5 -0.425325;\n\t\t\t\t-0.688191 -0.5 0.425325;\n\t\t\t\t-0.688191 0.5 0.425325;\n\t\t\t\t-0.262866 -0.809017 -0.425325;\n\t\t\t\t-0.262866 0.809017 -0.425325;\n\t\t\t\t0.262866 -0.809017 0.425325;\n\t\t\t\t0.262866 0.809017 0.425325\n\t\t\t],\n\t\t\t[\n\t\t\t\t2 12 8;\n\t\t\t\t2 8 7;\n\t\t\t\t2 7 11;\n\t\t\t\t2 11 4;\n\t\t\t\t2 4 12;\n\t\t\t\t5 9 1;\n\t\t\t\t6 5 1;\n\t\t\t\t10 6 1;\n\t\t\t\t3 10 1;\n\t\t\t\t9 3 1;\n\t\t\t\t12 10 8;\n\t\t\t\t8 3 7;\n\t\t\t\t7 9 11;\n\t\t\t\t11 5 4;\n\t\t\t\t4 6 12;\n\t\t\t\t5 11 9;\n\t\t\t\t6 4 5;\n\t\t\t\t10 12 6;\n\t\t\t\t3 8 10;\n\t\t\t\t9 7 3\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "unitOctahedron",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2(
        _asterisk_2([[-1n, 0n, 0n], [0n, 1n, 0n], [0n, 0n, -1n], [0n, 0n, 1n], [
          0n,
          -1n,
          0n,
        ], [1n, 0n, 0n]], 0.707107),
        _center,
      ),
      [
        [4n, 5n, 6n],
        [4n, 6n, 2n],
        [4n, 2n, 1n],
        [4n, 1n, 5n],
        [5n, 1n, 3n],
        [5n, 3n, 6n],
        [3n, 1n, 2n],
        [6n, 3n, 2n],
      ],
    );
  }, ["center"]),
  "{ :center |\n\t\tPolyhedron(\n\t\t\t[\n\t\t\t\t-1 0  0;\n\t\t\t\t0  1  0;\n\t\t\t\t0  0 -1;\n\t\t\t\t0  0  1;\n\t\t\t\t0 -1  0;\n\t\t\t\t1  0  0\n\t\t\t] * 0.707107 + center,\n\t\t\t[\n\t\t\t\t4 5 6;\n\t\t\t\t4 6 2;\n\t\t\t\t4 2 1;\n\t\t\t\t4 1 5;\n\t\t\t\t5 1 3;\n\t\t\t\t5 3 6;\n\t\t\t\t3 1 2;\n\t\t\t\t6 3 2\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Polyhedron",
  "unitTetrahedron",
  ["center"],
  sl.annotateFunction(function (_center) {
    /* Statements */
    let _a = 1n;
    let _halfA = _solidus_2(_a, 2n);
    let _negativeHalfA = _hyphenMinus_2(0n, _halfA);
    let _x = _asterisk_2(_asterisk_2(_Fraction_2(1n, 3n), _sqrt_1(3n)), _a);
    let _r = _asterisk_2(_asterisk_2(_Fraction_2(1n, 12n), _sqrt_1(6n)), _a);
    let _negativeR = _hyphenMinus_2(0n, _r);
    let _capitalR = _asterisk_2(
      _asterisk_2(_Fraction_2(1n, 4n), _sqrt_1(6n)),
      _a,
    );
    let _d = _asterisk_2(_asterisk_2(_Fraction_2(1n, 6n), _sqrt_1(3n)), _a);
    let _negativeD = _hyphenMinus_2(0n, _d);
    return _Polyhedron_2(
      _plusSign_2([
        [0n, 0n, _capitalR],
        [_negativeD, _negativeHalfA, _negativeR],
        [_negativeD, _halfA, _negativeR],
        [_x, 0n, _negativeR],
      ], _center),
      [[2n, 3n, 4n], [3n, 2n, 1n], [4n, 1n, 2n], [1n, 4n, 3n]],
    );
  }, ["center"]),
  "{ :center |\n\t\tlet a = 1;\n\t\tlet halfA = a / 2;\n\t\tlet negativeHalfA = 0 - halfA;\n\t\tlet x = 1/3 * 3.sqrt * a;\n\t\tlet r = 1/12 * 6.sqrt * a;\n\t\tlet negativeR = 0 - r;\n\t\tlet capitalR = 1/4 * 6.sqrt * a;\n\t\tlet d = 1/6 * 3.sqrt * a;\n\t\tlet negativeD = 0 - d;\n\t\tPolyhedron(\n\t\t\t[\n\t\t\t\t0 0 capitalR;\n\t\t\t\tnegativeD negativeHalfA negativeR;\n\t\t\t\tnegativeD halfA negativeR;\n\t\t\t\tx 0 negativeR\n\t\t\t] + center,\n\t\t\t[\n\t\t\t\t2 3 4;\n\t\t\t\t3 2 1;\n\t\t\t\t4 1 2;\n\t\t\t\t1 4 3\n\t\t\t]\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Polyhedron",
  "oloid",
  ["nPolygons"],
  sl.annotateFunction(function (_nPolygons) {
    /* Statements */
    let _n = _plusSign_2(_solidus_2(_nPolygons, 4.0), 1.0);
    let _v = [];
    let _f = [];
    let _index_1 = sl.annotateFunction(function (_i) {
      /* Statements */
      _ifTrue_2(
        _greaterThanSign_2(_i, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1.0);
        }, []),
      );
      _ifTrue_2(
        _equalsSign_2(_i, _hyphenMinus_2(_asterisk_2(_n, 4.0), 2.0)),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1.0);
        }, []),
      );
      return _plusSign_2(1.0, _i);
    }, ["i"]);
    sl.splArityCheck(_index_1, 1, "Initializer: _index_1");
    _toDo_3(
      0.0,
      _hyphenMinus_2(_n, 1.0),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _s = _solidus_2(_i, _hyphenMinus_2(_n, 1.0));
        let _t = _asterisk_2(
          _pi_1(_Fraction_2(2n, 3n)),
          _hyphenMinus_2(
            _asterisk_2(3.0, _s),
            _asterisk_2(2.0, _circumflexAccent_2(_s, 1.5)),
          ),
        );
        let _a = [_sin_1(_t), _hyphenMinus_1(_cos_1(_t)), 0.0];
        let _b = [
          0.0,
          _solidus_2(1.0, _plusSign_2(1.0, _cos_1(_t))),
          _solidus_2(
            _sqrt_1(_plusSign_2(1.0, _asterisk_2(2.0, _cos_1(_t)))),
            _plusSign_2(1.0, _cos_1(_t)),
          ),
        ];
        _addInPlace_2(_v, _a);
        _ifTrue_2(
          _greaterThanSign_2(_i, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_a, [-1.0, 1.0, 1.0]));
          }, []),
        );
        _addInPlace_2(_v, _b);
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_i, _hyphenMinus_2(_n, 1.0)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_b, [1.0, 1.0, -1.0]));
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      0.0,
      _hyphenMinus_2(_n, 2.0),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _plusSign_2(_i, 1.0);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 0.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 0.0)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 0.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 0.0)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 1.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 1.0)),
        ]);
        return _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 1.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 1.0)),
        ]);
      }, ["i"]),
    );
    return _Polyhedron_2(_v, _f);
  }, ["nPolygons"]),
  "{ :nPolygons |\n\t\t/* https://www.cs.cmu.edu/~kmcrane/Projects/ModelRepository/#oloid */\n\t\tlet n = nPolygons / 4.0 + 1.0;\n\t\tlet v = [];\n\t\tlet f = [];\n\t\tlet index = { :i |\n\t\t\t(i > 0.0).ifTrue {\n\t\t\t\ti := i - 1.0\n\t\t\t};\n\t\t\t(i = (n * 4.0 - 2.0)).ifTrue {\n\t\t\t\ti := i - 1.0\n\t\t\t};\n\t\t\t1.0 + i\n\t\t};\n\t\t0.0.toDo(n - 1.0) { :i |\n\t\t\tlet s = i / (n - 1.0);\n\t\t\tlet t = 2/3.pi * ((3.0 * s) - (2.0 * (s ^ 1.5)));\n\t\t\tlet a = [\n\t\t\t\tt.sin,\n\t\t\t\tt.cos.-,\n\t\t\t\t0.0\n\t\t\t];\n\t\t\tlet b = [\n\t\t\t\t0.0,\n\t\t\t\t1.0 / (1.0 + t.cos),\n\t\t\t\t(1.0 + (2.0 * t.cos)).sqrt / (1.0 + t.cos)\n\t\t\t];\n\t\t\tv.add!(a);\n\t\t\t(i > 0.0).ifTrue {\n\t\t\t\tv.add!(a * [-1.0, 1.0, 1.0])\n\t\t\t};\n\t\t\tv.add!(b);\n\t\t\t(i != (n - 1.0)).ifTrue {\n\t\t\t\tv.add!(b * [1.0, 1.0, -1.0])\n\t\t\t}\n\t\t};\n\t\t0.0.toDo(n - 2.0) { :i |\n\t\t\tlet j = i + 1.0;\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(j * 4.0 + 0.0),\n\t\t\t\t\tindex(j * 4.0 + 2.0),\n\t\t\t\t\tindex(i * 4.0 + 2.0),\n\t\t\t\t\tindex(i * 4.0 + 0.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(i * 4.0 + 0.0),\n\t\t\t\t\tindex(i * 4.0 + 3.0),\n\t\t\t\t\tindex(j * 4.0 + 3.0),\n\t\t\t\t\tindex(j * 4.0 + 0.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(i * 4.0 + 1.0),\n\t\t\t\t\tindex(i * 4.0 + 2.0),\n\t\t\t\t\tindex(j * 4.0 + 2.0),\n\t\t\t\t\tindex(j * 4.0 + 1.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(j * 4.0 + 1.0),\n\t\t\t\t\tindex(j * 4.0 + 3.0),\n\t\t\t\t\tindex(i * 4.0 + 3.0),\n\t\t\t\t\tindex(i * 4.0 + 1.0)\n\t\t\t\t]\n\t\t\t)\n\t\t};\n\t\tPolyhedron(v, f)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Polyhedron",
  "oloid",
  ["nPolygons"],
  sl.annotateFunction(function (_nPolygons) {
    /* Statements */
    let _n = _plusSign_2(_solidus_2(_nPolygons, 4.0), 1.0);
    let _v = [];
    let _f = [];
    let _index_1 = sl.annotateFunction(function (_i) {
      /* Statements */
      _ifTrue_2(
        _greaterThanSign_2(_i, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1.0);
        }, []),
      );
      _ifTrue_2(
        _equalsSign_2(_i, _hyphenMinus_2(_asterisk_2(_n, 4.0), 2.0)),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1.0);
        }, []),
      );
      return _plusSign_2(1.0, _i);
    }, ["i"]);
    sl.splArityCheck(_index_1, 1, "Initializer: _index_1");
    _toDo_3(
      0.0,
      _hyphenMinus_2(_n, 1.0),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _s = _solidus_2(_i, _hyphenMinus_2(_n, 1.0));
        let _t = _asterisk_2(
          _pi_1(_Fraction_2(2n, 3n)),
          _hyphenMinus_2(
            _asterisk_2(3.0, _s),
            _asterisk_2(2.0, _circumflexAccent_2(_s, 1.5)),
          ),
        );
        let _a = [_sin_1(_t), _hyphenMinus_1(_cos_1(_t)), 0.0];
        let _b = [
          0.0,
          _solidus_2(1.0, _plusSign_2(1.0, _cos_1(_t))),
          _solidus_2(
            _sqrt_1(_plusSign_2(1.0, _asterisk_2(2.0, _cos_1(_t)))),
            _plusSign_2(1.0, _cos_1(_t)),
          ),
        ];
        _addInPlace_2(_v, _a);
        _ifTrue_2(
          _greaterThanSign_2(_i, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_a, [-1.0, 1.0, 1.0]));
          }, []),
        );
        _addInPlace_2(_v, _b);
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_i, _hyphenMinus_2(_n, 1.0)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_b, [1.0, 1.0, -1.0]));
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      0.0,
      _hyphenMinus_2(_n, 2.0),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _plusSign_2(_i, 1.0);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 0.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 0.0)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 0.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 0.0)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 1.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 2.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 1.0)),
        ]);
        return _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 1.0)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 3.0)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4.0), 1.0)),
        ]);
      }, ["i"]),
    );
    return _Polyhedron_2(_v, _f);
  }, ["nPolygons"]),
  "{ :nPolygons |\n\t\t/* https://www.cs.cmu.edu/~kmcrane/Projects/ModelRepository/#oloid */\n\t\tlet n = nPolygons / 4.0 + 1.0;\n\t\tlet v = [];\n\t\tlet f = [];\n\t\tlet index = { :i |\n\t\t\t(i > 0.0).ifTrue {\n\t\t\t\ti := i - 1.0\n\t\t\t};\n\t\t\t(i = (n * 4.0 - 2.0)).ifTrue {\n\t\t\t\ti := i - 1.0\n\t\t\t};\n\t\t\t1.0 + i\n\t\t};\n\t\t0.0.toDo(n - 1.0) { :i |\n\t\t\tlet s = i / (n - 1.0);\n\t\t\tlet t = 2/3.pi * ((3.0 * s) - (2.0 * (s ^ 1.5)));\n\t\t\tlet a = [\n\t\t\t\tt.sin,\n\t\t\t\tt.cos.-,\n\t\t\t\t0.0\n\t\t\t];\n\t\t\tlet b = [\n\t\t\t\t0.0,\n\t\t\t\t1.0 / (1.0 + t.cos),\n\t\t\t\t(1.0 + (2.0 * t.cos)).sqrt / (1.0 + t.cos)\n\t\t\t];\n\t\t\tv.add!(a);\n\t\t\t(i > 0.0).ifTrue {\n\t\t\t\tv.add!(a * [-1.0, 1.0, 1.0])\n\t\t\t};\n\t\t\tv.add!(b);\n\t\t\t(i != (n - 1.0)).ifTrue {\n\t\t\t\tv.add!(b * [1.0, 1.0, -1.0])\n\t\t\t}\n\t\t};\n\t\t0.0.toDo(n - 2.0) { :i |\n\t\t\tlet j = i + 1.0;\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(j * 4.0 + 0.0),\n\t\t\t\t\tindex(j * 4.0 + 2.0),\n\t\t\t\t\tindex(i * 4.0 + 2.0),\n\t\t\t\t\tindex(i * 4.0 + 0.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(i * 4.0 + 0.0),\n\t\t\t\t\tindex(i * 4.0 + 3.0),\n\t\t\t\t\tindex(j * 4.0 + 3.0),\n\t\t\t\t\tindex(j * 4.0 + 0.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(i * 4.0 + 1.0),\n\t\t\t\t\tindex(i * 4.0 + 2.0),\n\t\t\t\t\tindex(j * 4.0 + 2.0),\n\t\t\t\t\tindex(j * 4.0 + 1.0)\n\t\t\t\t]\n\t\t\t);\n\t\t\tf.add!(\n\t\t\t\t[\n\t\t\t\t\tindex(j * 4.0 + 1.0),\n\t\t\t\t\tindex(j * 4.0 + 3.0),\n\t\t\t\t\tindex(i * 4.0 + 3.0),\n\t\t\t\t\tindex(i * 4.0 + 1.0)\n\t\t\t\t]\n\t\t\t)\n\t\t};\n\t\tPolyhedron(v, f)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Polyhedron",
  "fradinPolyhedraCatalogue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "FradinPolyhedraCatalogue");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'FradinPolyhedraCatalogue'\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Polyhedron",
  "holmesPolyhedraCatalogue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "HolmesPolyhedraCatalogue");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'HolmesPolyhedraCatalogue'\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Polyhedron",
  "levskayaPolyhedraCatalogue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "LevskayaPolyhedraCatalogue");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'LevskayaPolyhedraCatalogue'\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "Polyhedron",
  "mcClurePolyhedraCatalogue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "McClurePolyhedraCatalogue");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'McClurePolyhedraCatalogue'\n\t\t)\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "FradinPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/fradin/FradinPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertex"),
                _plusSign_2(_catenate_1(_at_2(_each, "face")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "HolmesPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/holmes/HolmesPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_at_2(_each, "faceIndices"), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "LevskayaPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/levskaya/LevskayaPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_at_2(_each, "faceIndices"), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "McClurePolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/mclure/mcClurePolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_at_2(_each, "faceIndices"), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
