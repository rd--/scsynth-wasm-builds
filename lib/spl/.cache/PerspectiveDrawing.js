sl.addType(
  false,
  "PerspectiveDrawing",
  "PerspectiveDrawing",
  ["@Object"],
  ["geometryList", "metadata"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PerspectiveDrawing",
);

sl.addMethodToExistingType(
  "PerspectiveDrawing",
  "PerspectiveDrawing",
  "LineDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _projection = _at_2(_metadata_1(_self), "projection");
    return _LineDrawing_2(
      _collect_2(
        _geometryList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _project_2(_each, _projection);
        }, ["each"]),
      ),
      _metadata_1(_self),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet projection = self.metadata['projection'];\n\t\tLineDrawing(\n\t\t\tself.geometryList.collect { :each |\n\t\t\t\teach.project(projection)\n\t\t\t},\n\t\t\tself.metadata\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "PerspectiveDrawing",
  "PerspectiveDrawing",
  "drawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_LineDrawing_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.LineDrawing.drawing\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PerspectiveDrawing",
  "PerspectiveDrawing",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _initializeSlots_3(
      _newPerspectiveDrawing_0(),
      _flatten_1(_self),
      _options,
    );
  }, ["self", "options"]),
  "{ :self :options |\n\t\tnewPerspectiveDrawing().initializeSlots(\n\t\t\tself.flatten,\n\t\t\toptions\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PerspectiveDrawing",
  "PerspectiveDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_2(
      _self,
      _Record_1([[
        "projection",
        _AxonometricProjection_6(
          _pi_1(_Fraction_2(1n, 6n)),
          0n,
          0n,
          0.5,
          1n,
          -1n,
        ),
      ], ["height", 100n]]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.PerspectiveDrawing(\n\t\t\t(\n\t\t\t\tprojection: AxonometricProjection(\n\t\t\t\t\t1/6.pi, 0, 0,\n\t\t\t\t\t0.5, 1, -1\n\t\t\t\t),\n\t\t\t\theight: 100\n\t\t\t)\n\t\t)\n\t}",
);
