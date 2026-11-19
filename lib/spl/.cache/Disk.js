sl.addType(
  false,
  "Disk",
  "Disk",
  ["@Object", "@Equal", "@Geometry"],
  ["center", "radius"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Disk",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Disk",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "Disk",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "Circle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _radius_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCircle(self.center, self.radius)\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "diskToCircle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _radius_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCircle(self.center, self.radius)\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_Circle_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tCircle(self).boundingBox\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "dimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "embeddingDimension",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "randomPoint",
  ["self", "rng", "shape"],
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitDisk_0();
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _rng), _r), _c);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
  "{ :self :rng :shape |\n\t\tlet c = self.center;\n\t\tlet r = self.radius;\n\t\tlet u = UnitDisk();\n\t\t{\n\t\t\tu.randomPoint(rng) * r + c\n\t\t} ! shape\n\t}",
);

sl.addMethodToExistingType(
  "Disk",
  "Disk",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(
      _AnnotatedGeometry_2(
        _Circle_1(_self),
        _Record_1([["fillColour", _RgbColour_2([0n, 0n, 0n], 1n)]]),
      ),
      _options,
    );
  }, ["self", "options"]),
  "{ :self :options |\n\t\tCircle(self).AnnotatedGeometry(\n\t\t\t(\n\t\t\t\tfillColour: RgbColour([0 0 0], 1)\n\t\t\t)\n\t\t).svgFragment(options)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Disk",
  "Disk",
  ["center", "radius"],
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_center), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_center, _nest_1(_radius), _Disk_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_3(_newDisk_0(), _center, _radius);
      }, []),
    );
  }, ["center", "radius"]),
  "{ :center :radius |\n\t\t(center.rank > 1).if {\n\t\t\tcenter.withCollect(radius.nest, Disk/2)\n\t\t} {\n\t\t\tnewDisk().initializeSlots(center, radius)\n\t\t}\n\t}",
);

sl.addType(
  false,
  "UnitDisk",
  "Disk",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "UnitDisk",
);

sl.addMethodToExistingType(
  "UnitDisk",
  "Disk",
  "randomPoint",
  ["self", "r"],
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _x1 = null;
    let _x2 = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        return _x2 = _hyphenMinus_2(
          _asterisk_2(_nextRandomFloat_1(_r), 2n),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(
          _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2)),
          1n,
        );
      }, []),
    );
    return [_x1, _x2];
  }, ["self", "r"]),
  "{ :self :r |\n\t\tlet x1 = nil;\n\t\tlet x2 = nil;\n\t\t{\n\t\t\tx1 := r.nextRandomFloat * 2 - 1;\n\t\t\tx2 := r.nextRandomFloat * 2 - 1\n\t\t}.doWhileTrue {\n\t\t\t(x1 * x1) + (x2 * x2) > 1\n\t\t};\n\t\t[x1 x2]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "Disk",
  "UnitDisk",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _newUnitDisk_0();
  }, []),
  "{\n\t\tnewUnitDisk()\n\t}",
);
