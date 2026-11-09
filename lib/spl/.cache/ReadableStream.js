sl.addType(
  true,
  "ReadableStream",
  "ReadableStream",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ReadableStream",
);

sl.addMethodToExistingType(
  "ReadableStream",
  "ReadableStream",
  "locked",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.locked;
  }, ["self"]),
  "{ :self |\n\t\t<primitive: return _self.locked;>\n\t}",
);
