sl.addType(
  true,
  "MessageEvent",
  "MessageEvent",
  ["@Object", "@Event"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "MessageEvent",
);

sl.copyTraitMethodsToType(
  "@Event",
  "MessageEvent",
);

sl.addMethodToExistingType(
  "MessageEvent",
  "MessageEvent",
  "data",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.data;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.data;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "MessageEvent",
  "MessageEvent",
  "lastEventId",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.lastEventId;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.lastEventId;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "MessageEvent",
  "MessageEvent",
  "origin",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.origin;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.origin;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "MessageEvent",
  "MessageEvent",
  "ports",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ports;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.ports;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "MessageEvent",
  "MessageEvent",
  "source",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.source;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.source;\n\t\t>\n\t}",
);
