sl.addType(
  false,
  "HalfLine",
  "HalfLine",
  ["@Object", "@Equal"],
  ["point", "vector"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "HalfLine",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "HalfLine",
);

sl.addMethodToExistingType(
  "HalfLine",
  "HalfLine",
  "dimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
  "{ :self |\n\t\t1\n\t}",
);

sl.addMethodToExistingType(
  "HalfLine",
  "HalfLine",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_point_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.point.size\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "HalfLine",
  "HalfLine",
  ["aPoint", "aVector"],
  sl.annotateFunction(function (_aPoint, _aVector) {
    /* Statements */
    return _initializeSlots_3(_newHalfLine_0(), _aPoint, _aVector);
  }, ["aPoint", "aVector"]),
  "{ :aPoint :aVector |\n\t\tnewHalfLine().initializeSlots(aPoint, aVector)\n\t}",
);
