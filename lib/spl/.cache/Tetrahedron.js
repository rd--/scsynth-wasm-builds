sl.addType(
  false,
  "Tetrahedron",
  "Tetrahedron",
  ["@Object", "@Store", "@Equal", "@Geometry", "@PolygonMesh"],
  ["vertexCoordinates"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Tetrahedron",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Tetrahedron",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Tetrahedron",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "Tetrahedron",
);

sl.copyTraitMethodsToType(
  "@PolygonMesh",
  "Tetrahedron",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "PerspectiveDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_1(_Polyhedron_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.Polyhedron.PerspectiveDrawing\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "Polyhedron",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polyhedron_2(_vertexCoordinates_1(_self), _faceIndices_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tPolyhedron(\n\t\t\tself.vertexCoordinates,\n\t\t\tself.faceIndices\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "circumcenter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _center_1(_circumsphere_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.circumsphere.center\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "circumradius",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radius_1(_circumsphere_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.circumsphere.radius\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "circumsphere",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    let _a = _determinant_1(_arrayPad_3(_v, [[0.0, 0.0], [0.0, 1.0]], 1.0));
    let _vSquareSum = _collect_2(
      _square_1(_v),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _enclose_1(_sum_1(_each));
      }, ["each"]),
    );
    let _c = _join_2([_vSquareSum, _v], 2.0);
    let _d = _arrayPad_3(_c, [[0.0, 0.0], [0.0, 1.0]], 1.0);
    let _f_2 = sl.annotateFunction(function (_m, _i) {
      /* Statements */
      return _asterisk_2(
        _determinant_1(
          _submatrix_3(
            _d,
            _iota_1(4n),
            _withoutInPlace_2(_iota_1(5n), _plusSign_2(_i, 1n)),
          ),
        ),
        _m,
      );
    }, ["m", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    let _dx = _f_2(1.0, 1n);
    let _dy = _f_2(-1.0, 2n);
    let _dz = _f_2(1.0, 3n);
    let _r = _solidus_2(
      _sqrt_1(
        _hyphenMinus_2(
          _plusSign_2(
            _plusSign_2(_square_1(_dx), _square_1(_dy)),
            _square_1(_dz),
          ),
          _asterisk_2(_asterisk_2(4n, _a), _determinant_1(_c)),
        ),
      ),
      _asterisk_2(2.0, _abs_1(_a)),
    );
    return _Sphere_2(_solidus_2([_dx, _dy, _dz], _asterisk_2(_a, 2.0)), _r);
  }, ["self"]),
  "{ :self |\n\t\tlet v = self.vertexCoordinates;\n\t\tlet a = v.arrayPad([0.0 0.0; 0.0 1.0], 1.0).determinant;\n\t\tlet vSquareSum = v.square.collect { :each |\n\t\t\teach.sum.enclose\n\t\t};\n\t\tlet c = [vSquareSum, v].join(2.0);\n\t\tlet d = c.arrayPad([0.0 0.0; 0.0 1.0], 1.0);\n\t\tlet f = { :m :i |\n\t\t\td.submatrix(\n\t\t\t\t4L.iota,\n\t\t\t\t5L.iota.without!(i + 1L)\n\t\t\t).determinant * m\n\t\t};\n\t\tlet dx = f(1.0, 1L);\n\t\tlet dy = f(-1.0, 2L);\n\t\tlet dz = f(1.0, 3L);\n\t\tlet r = (dx.square + dy.square + dz.square - (4 * a * c.determinant)).sqrt / (2.0 * a.abs);\n\t\tSphere(\n\t\t\t[dx dy dz] / (a * 2.0),\n\t\t\tr\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "faceIndices",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [[2n, 3n, 4n], [3n, 2n, 1n], [4n, 1n, 2n], [1n, 4n, 3n]];
  }, ["unused"]),
  "{ :unused |\n\t\t[\n\t\t\t2L 3L 4L;\n\t\t\t3L 2L 1L;\n\t\t\t4L 1L 2L;\n\t\t\t1L 4L 3L\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "fromBarycentricCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    return sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _sum_1(_asterisk_2(_v, _lambda));
    }, ["lambda"]);
  }, ["self"]),
  "{ :self |\n\t\tlet v = self.vertexCoordinates;\n\t\t{ :lambda |\n\t\t\t(v * lambda).sum\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "project",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _project_2(_Polyhedron_1(_self), _projection);
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tPolyhedron(self).project(projection)\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "toBarycentricCoordinates",
  ["self", "c"],
  sl.annotateFunction(function (_self, _c) {
    /* Statements */
    let _f_1 = _toBarycentricCoordinates_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_c);
  }, ["self", "c"]),
  "{ :self :c |\n\t\tlet f/1 = self.toBarycentricCoordinates;\n\t\tf(c)\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "toBarycentricCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    return _toBarycentricCoordinates_4(_a, _b, _c, _d);
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b, c, d] = self.vertexCoordinates;\n\t\ttoBarycentricCoordinates(a, b, c, d)\n\t}",
);

sl.addMethodToExistingType(
  "Tetrahedron",
  "Tetrahedron",
  "translate",
  ["self", "v"],
  sl.annotateFunction(function (_self, _v) {
    /* Statements */
    return _Tetrahedron_1(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _v);
        }, ["each"]),
      ),
    );
  }, ["self", "v"]),
  "{ :self :v |\n\t\tTetrahedron(\n\t\t\tself.vertexCoordinates.collect { :each |\n\t\t\t\teach + v\n\t\t\t}\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Tetrahedron",
  "Tetrahedron",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_shape_1(_self), [4n, 3n]),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_2(_newTetrahedron_0(), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Tetrahedron: invalid matrix");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self.shape = [4L, 3L]).if {\n\t\t\tnewTetrahedron().initializeSlots(self)\n\t\t} {\n\t\t\tself.error('Tetrahedron: invalid matrix')\n\t\t}\n\t}",
);
