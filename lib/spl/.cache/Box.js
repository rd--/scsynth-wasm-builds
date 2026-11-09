sl.addType(
  false,
  "Box",
  "Box",
  ["@Object", "@Store", "@Equal"],
  ["contents"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Box",
);

sl.copyTraitMethodsToType(
  "@Store",
  "Box",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Box",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "Box",
  "Box",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newBox_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewBox().initializeSlots(self)\n\t}",
);
