sl.addType(
  false,
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  ["@Object", "@Equal"],
  ["coordinates"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "GeodeticCoordinates",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "GeodeticCoordinates",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "elevation",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[3]\n\t}",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "h",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[3]\n\t}",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "lambda",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[2]\n\t}",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "latitude",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[1]\n\t}",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "longitude",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[2]\n\t}",
);

sl.addMethodToExistingType(
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  "phi",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.coordinates[1]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "GeodeticCoordinates",
  "GeodeticCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _copy_1(_self);
    _ifTrue_2(
      _equalsSign_2(_size_1(_c), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addLastInPlace_2(_c, 0n);
      }, []),
    );
    return _initializeSlots_2(_newGeodeticCoordinates_0(), _c);
  }, ["self"]),
  "{ :self |\n\t\tlet c = self.copy;\n\t\t(c.size = 2).ifTrue {\n\t\t\tc.addLast!(0)\n\t\t};\n\t\tnewGeodeticCoordinates().initializeSlots(c)\n\t}",
);
