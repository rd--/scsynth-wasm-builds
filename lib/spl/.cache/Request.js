sl.addType(
  true,
  "Request",
  "Request",
  ["@Object"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Request",
);

sl.addMethodToExistingType(
  "Request",
  "Request",
  "url",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.url;\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Request",
  "Request",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Request(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn new Request(_self);\n\t\t>\n\t}",
);
